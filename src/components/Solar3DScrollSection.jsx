import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

const VIDEO_SOURCES = {
  desktop: {
    src: '/videos/solar-arise-desktop.mp4',
    poster: '/videos/poster-desktop.jpg',
    label: 'Desktop Showcase',
  },
  mobile: {
    src: '/videos/solar-arise-mobile.mp4',
    poster: '/videos/poster-mobile.jpg',
    label: 'Mobile Showcase',
  },
};

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

function getBufferedPercentage(video) {
  if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return 0;
  const { buffered, currentTime, duration } = video;
  if (!buffered || buffered.length === 0) return 0;

  let maxEnd = 0;
  for (let i = 0; i < buffered.length; i += 1) {
    const start = buffered.start(i);
    const end = buffered.end(i);
    if (currentTime >= start && currentTime <= end) {
      return Math.min(100, Math.max(0, (end / duration) * 100));
    }
    if (end > maxEnd) maxEnd = end;
  }
  return Math.min(100, Math.max(0, (maxEnd / duration) * 100));
}

export default function Solar3DScrollSection() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const scrubberRef = useRef(null);
  const userPausedRef = useRef(false);
  const isSeekingRef = useRef(false);
  const inViewRef = useRef(true);
  const dragCleanupRef = useRef(null);
  const hideTimerRef = useRef(null);

  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
    return window.matchMedia('(max-width: 767px)').matches;
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isBuffering, setIsBuffering] = useState(false);
  const [isSeeking, setIsSeeking] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [isHoveringControls, setIsHoveringControls] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [bufferedPct, setBufferedPct] = useState(0);

  const activeMedia = isMobile ? VIDEO_SOURCES.mobile : VIDEO_SOURCES.desktop;
  const videoSrc = activeMedia.src;
  const posterSrc = activeMedia.poster;

  // Responsive viewport detection — only mounts & loads the active mobile or desktop video
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return undefined;
    const mq = window.matchMedia('(max-width: 767px)');
    const handleChange = (event) => {
      setIsMobile(event.matches);
    };
    setIsMobile(mq.matches);
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', handleChange);
      return () => mq.removeEventListener('change', handleChange);
    }
    mq.addListener(handleChange);
    return () => mq.removeListener(handleChange);
  }, []);

  // Reset player state cleanly whenever the responsive video source switches
  useEffect(() => {
    userPausedRef.current = false;
    isSeekingRef.current = false;
    setIsSeeking(false);
    setIsPlaying(false);
    setIsLoading(true);
    setIsBuffering(false);
    setCurrentTime(0);
    setDuration(0);
    setBufferedPct(0);

    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
    }
    if (video && video.readyState >= 3) {
      setIsLoading(false);
      if (Number.isFinite(video.duration) && video.duration > 0) {
        setDuration(video.duration);
      }
      setBufferedPct(getBufferedPercentage(video));
      if (inViewRef.current) {
        video.play().catch(() => setIsPlaying(false));
      }
    }
  }, [videoSrc]);

  const attemptPlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setIsPlaying(false);
      });
    }
  }, []);

  const scheduleHideControls = useCallback(() => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
    }
    setControlsVisible(true);
    hideTimerRef.current = setTimeout(() => {
      setControlsVisible(false);
      hideTimerRef.current = null;
    }, 2200);
  }, []);

  useEffect(() => () => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
    }
  }, []);

  // Auto-pause when scrolled off-screen and auto-resume when back in view (unless user paused)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const visible = entry.isIntersecting;
        inViewRef.current = visible;
        const video = videoRef.current;
        if (!video) return;

        if (visible) {
          scheduleHideControls();
          if (!userPausedRef.current && video.paused) {
            attemptPlay();
          }
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [attemptPlay, scheduleHideControls, videoSrc]);

  // Smooth 60fps progress bar updates via requestAnimationFrame while playing
  useEffect(() => {
    if (!isPlaying) return undefined;
    let rafId = 0;

    const tick = () => {
      const video = videoRef.current;
      if (video && !isSeekingRef.current) {
        setCurrentTime(video.currentTime || 0);
        if (Number.isFinite(video.duration) && video.duration > 0) {
          setDuration(video.duration);
        }
        setBufferedPct(getBufferedPercentage(video));
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const handleTogglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused || video.ended) {
      userPausedRef.current = false;
      attemptPlay();
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  }, [attemptPlay]);

  const handleRestart = useCallback((e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    userPausedRef.current = false;
    video.currentTime = 0;
    setCurrentTime(0);
    attemptPlay();
  }, [attemptPlay]);

  const seekToClientX = useCallback((clientX) => {
    const track = scrubberRef.current;
    const video = videoRef.current;
    if (!track || !video || !Number.isFinite(video.duration) || video.duration <= 0) return;

    const rect = track.getBoundingClientRect();
    if (rect.width <= 0) return;

    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const nextTime = ratio * video.duration;
    video.currentTime = nextTime;
    setCurrentTime(nextTime);
    setBufferedPct(getBufferedPercentage(video));
  }, []);

  useEffect(() => () => dragCleanupRef.current?.(), []);

  const handleScrubberPointerDown = useCallback(
    (e) => {
      e.stopPropagation();
      dragCleanupRef.current?.();
      isSeekingRef.current = true;
      setIsSeeking(true);
      seekToClientX(e.clientX);

      const handlePointerMove = (moveEvent) => {
        seekToClientX(moveEvent.clientX);
      };

      const finishSeek = () => {
        isSeekingRef.current = false;
        setIsSeeking(false);
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('pointerup', finishSeek);
        window.removeEventListener('pointercancel', finishSeek);
        dragCleanupRef.current = null;
      };

      dragCleanupRef.current = finishSeek;
      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', finishSeek);
      window.addEventListener('pointercancel', finishSeek);
    },
    [seekToClientX]
  );

  const handleScrubberKeyDown = useCallback(
    (e) => {
      const video = videoRef.current;
      if (!video) return;

      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        e.stopPropagation();
        handleTogglePlay();
        return;
      }

      if (!Number.isFinite(video.duration) || video.duration <= 0) return;

      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        e.stopPropagation();
        const delta = e.key === 'ArrowRight' ? 2 : -2;
        const nextTime = Math.min(video.duration, Math.max(0, video.currentTime + delta));
        video.currentTime = nextTime;
        setCurrentTime(nextTime);
      } else if (e.key === 'Home') {
        e.preventDefault();
        e.stopPropagation();
        video.currentTime = 0;
        setCurrentTime(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        e.stopPropagation();
        video.currentTime = video.duration;
        setCurrentTime(video.duration);
      }
    },
    [handleTogglePlay]
  );

  const progressPct = duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;
  const showLoadingOverlay = isLoading || isBuffering;
  const loadingBarWidth = bufferedPct > 8 ? bufferedPct : 22;
  const showControlsDock = !showLoadingOverlay && (!isPlaying || isSeeking || isHoveringControls || controlsVisible);

  return (
    <section
      ref={sectionRef}
      id="3d-solar-experience"
      className="relative w-full h-[100dvh] overflow-hidden bg-[#04102E] select-none"
      aria-label="Solar Arise Showcase Video"
    >
      {/* Full-Screen Responsive Video Stage (Desktop 16:9 | Mobile 9:16) */}
      <div
        onClick={() => {
          scheduleHideControls();
          handleTogglePlay();
        }}
        onPointerMove={(e) => {
          if (e.pointerType !== 'touch') {
            scheduleHideControls();
          }
        }}
        onMouseLeave={() => {
          if (hideTimerRef.current) {
            clearTimeout(hideTimerRef.current);
            hideTimerRef.current = null;
          }
          setIsHoveringControls(false);
          setControlsVisible(false);
        }}
        className="group relative h-full w-full overflow-hidden bg-[#04102E] cursor-pointer"
      >
        <video
          key={videoSrc}
          ref={videoRef}
          src={videoSrc}
          poster={posterSrc}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          controlsList="nofullscreen nodownload noremoteplayback"
          disablePictureInPicture
          onLoadStart={() => {
            setIsLoading(true);
          }}
          onLoadedMetadata={(e) => {
            const v = e.currentTarget;
            if (Number.isFinite(v.duration) && v.duration > 0) {
              setDuration(v.duration);
            }
            setBufferedPct(getBufferedPercentage(v));
          }}
          onDurationChange={(e) => {
            const v = e.currentTarget;
            if (Number.isFinite(v.duration) && v.duration > 0) {
              setDuration(v.duration);
            }
          }}
          onLoadedData={(e) => {
            const v = e.currentTarget;
            setIsLoading(false);
            setIsBuffering(false);
            setBufferedPct(getBufferedPercentage(v));
            if (!userPausedRef.current && inViewRef.current && v.paused) {
              attemptPlay();
            }
          }}
          onCanPlay={(e) => {
            const v = e.currentTarget;
            setIsLoading(false);
            setIsBuffering(false);
            setBufferedPct(getBufferedPercentage(v));
            if (!userPausedRef.current && inViewRef.current && v.paused) {
              attemptPlay();
            }
          }}
          onCanPlayThrough={(e) => {
            setIsLoading(false);
            setIsBuffering(false);
            setBufferedPct(getBufferedPercentage(e.currentTarget));
          }}
          onProgress={(e) => {
            setBufferedPct(getBufferedPercentage(e.currentTarget));
          }}
          onWaiting={() => {
            setIsBuffering(true);
          }}
          onPlaying={() => {
            setIsLoading(false);
            setIsBuffering(false);
            setIsPlaying(true);
          }}
          onPlay={() => {
            setIsPlaying(true);
          }}
          onPause={() => {
            setIsPlaying(false);
          }}
          onTimeUpdate={(e) => {
            if (!isSeekingRef.current) {
              setCurrentTime(e.currentTarget.currentTime || 0);
            }
          }}
          onError={() => {
            setIsLoading(false);
            setIsBuffering(false);
            setIsPlaying(false);
          }}
          className="block h-full w-full object-cover"
        />

        {/* Minimal Bottom-Aligned Loading Pill (keeps video subject completely clear) */}
        {showLoadingOverlay && (
          <div
            className="pointer-events-none absolute inset-0 z-20 flex items-end justify-center pb-7 sm:pb-20 md:pb-6 px-4"
            role="status"
            aria-live="polite"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-black/35 px-3.5 py-2 shadow-lg backdrop-blur-xl">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#70D943] animate-pulse" />
              <div className="relative h-1.5 w-24 sm:w-28 overflow-hidden rounded-full bg-white/20">
                <div
                  className="relative h-full rounded-full bg-gradient-to-r from-[#0866C6] via-[#00AAEE] to-[#70D943] transition-[width] duration-200 ease-out"
                  style={{ width: `${loadingBarWidth}%` }}
                >
                  <div className="animate-light-sweep absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
                </div>
              </div>
              <span className="font-mono-modular text-[10px] sm:text-[11px] font-bold text-white/90 tabular-nums">
                {bufferedPct > 0 ? `${Math.round(bufferedPct)}%` : 'Loading'}
              </span>
            </div>
          </div>
        )}

        {/* Ambient Subtle Bottom Scrim (fades smoothly with controls) */}
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-black/35 via-black/10 to-transparent transition-opacity duration-300 ${
            showControlsDock ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden="true"
        />

        {/* Hairline Edge-to-Edge Progress Bar (always clean, zero box clutter) */}
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[3px] bg-white/15 transition-opacity duration-300 ${
            showControlsDock ? 'opacity-0' : 'opacity-100'
          }`}
          aria-hidden="true"
        >
          <div
            className="h-full bg-gradient-to-r from-[#0866C6] via-[#00AAEE] to-[#70D943]"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Sleek Single-Row Frosted Glass Control Pill (aligned between Call & WhatsApp on mobile & desktop) */}
        <div
          onClick={(e) => e.stopPropagation()}
          onMouseEnter={() => setIsHoveringControls(true)}
          onMouseLeave={() => {
            setIsHoveringControls(false);
            scheduleHideControls();
          }}
          className={`absolute bottom-7 sm:bottom-20 md:bottom-6 left-1/2 z-30 w-[calc(100%-9.5rem)] max-w-[260px] sm:w-[calc(100%-2rem)] sm:max-w-sm md:w-[min(32rem,calc(100%-28rem))] md:max-w-lg -translate-x-1/2 rounded-full border border-white/25 bg-black/35 px-1.5 sm:px-3 py-1.5 shadow-[0_8px_28px_rgba(0,0,0,0.28)] backdrop-blur-xl transition-all duration-300 ${
            showControlsDock
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 translate-y-2 pointer-events-none'
          }`}
        >
          <div className="flex items-center gap-1.5 sm:gap-2.5 text-white">
            <button
              type="button"
              onClick={() => {
                scheduleHideControls();
                handleTogglePlay();
              }}
              aria-label={isPlaying ? 'Pause video' : 'Play video'}
              className={`flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full text-white transition-all focus:outline-none focus:ring-2 focus:ring-[#70D943]/60 cursor-pointer ${
                isPlaying
                  ? 'bg-white/15 hover:bg-[#0866C6]'
                  : 'bg-[#0866C6] ring-2 ring-[#70D943]/70 hover:bg-[#0654a3]'
              }`}
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5 fill-white" />
              ) : (
                <Play className="ml-0.5 h-3.5 w-3.5 fill-white" />
              )}
            </button>

            <button
              type="button"
              onClick={(e) => {
                scheduleHideControls();
                handleRestart(e);
              }}
              aria-label="Restart video"
              title="Restart video"
              className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-white/85 transition-all hover:bg-white/20 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/40 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>

            {/* Inline Interactive Scrubber */}
            <div
              ref={scrubberRef}
              role="slider"
              tabIndex={0}
              aria-label="Video playback progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progressPct)}
              onPointerDown={(e) => {
                scheduleHideControls();
                handleScrubberPointerDown(e);
              }}
              onKeyDown={(e) => {
                scheduleHideControls();
                handleScrubberKeyDown(e);
              }}
              className="group/bar relative flex h-7 flex-1 min-w-[24px] sm:min-w-[70px] cursor-pointer items-center touch-none focus:outline-none"
            >
              <div className="relative h-1 w-full overflow-hidden rounded-full bg-white/25 transition-all duration-150 group-hover/bar:h-1.5">
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-white/40 transition-[width] duration-200"
                  style={{ width: `${bufferedPct}%` }}
                />
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#00AAEE] to-[#70D943]"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div
                className={`pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#70D943] shadow-[0_0_10px_rgba(112,217,67,0.85)] transition-all duration-150 ${
                  isSeeking
                    ? 'h-3.5 w-3.5 scale-110 opacity-100'
                    : 'h-2.5 w-2.5 sm:h-3 sm:w-3 opacity-90 sm:opacity-0 sm:group-hover/bar:opacity-100'
                }`}
                style={{ left: `${progressPct}%` }}
              />
            </div>

            <span className="shrink-0 pr-1.5 font-mono-modular text-[10px] sm:text-xs font-semibold text-white/90 tabular-nums">
              {formatTime(currentTime)}
              <span className="hidden min-[390px]:inline text-white/45"> / </span>
              <span className="hidden min-[390px]:inline">{formatTime(duration)}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
