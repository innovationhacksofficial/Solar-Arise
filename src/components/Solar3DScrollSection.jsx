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

  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
    return window.matchMedia('(max-width: 767px)').matches;
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isBuffering, setIsBuffering] = useState(false);
  const [isSeeking, setIsSeeking] = useState(false);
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
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setIsPlaying(false);
      });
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
  }, [attemptPlay, videoSrc]);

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

  return (
    <section
      ref={sectionRef}
      id="3d-solar-experience"
      className="relative w-full h-[100dvh] overflow-hidden bg-[#04102E] select-none"
      aria-label="Solar Arise Showcase Video"
    >
      {/* Full-Screen Responsive Video Stage (Desktop 16:9 | Mobile 9:16) */}
      <div
        onClick={handleTogglePlay}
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

        {/* Professional Buffering / Loading Bar Overlay */}
        {showLoadingOverlay && (
          <div
            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-[#071B49]/45 backdrop-blur-[2px] px-5"
            role="status"
            aria-live="polite"
          >
            <div className="w-full max-w-xs rounded-2xl border border-white/20 bg-[#071B49]/85 p-4 shadow-2xl backdrop-blur-md">
              <div className="mb-2 flex items-center justify-between text-xs font-bold tracking-wide text-white">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#70D943] animate-pulse" />
                  Loading Video...
                </span>
                <span className="font-mono-modular text-[11px] text-[#70D943] tabular-nums">
                  {bufferedPct > 0 ? `${Math.round(bufferedPct)}%` : 'Buffering'}
                </span>
              </div>
              <div className="relative h-2 w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className="relative h-full rounded-full bg-gradient-to-r from-[#0866C6] via-[#00AAEE] to-[#70D943] transition-[width] duration-200 ease-out"
                  style={{ width: `${loadingBarWidth}%` }}
                >
                  <div className="animate-light-sweep absolute inset-0 bg-gradient-to-r from-transparent via-white/45 to-transparent" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Center Glassmorphic Play Button when Paused */}
        {!isPlaying && !showLoadingOverlay && (
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-[#071B49]/20 transition-opacity duration-200">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleTogglePlay();
              }}
              aria-label="Play video"
              className="pointer-events-auto flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full border border-white/30 bg-[#071B49]/75 text-white shadow-[0_12px_35px_rgba(8,102,198,0.5)] backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-[#70D943]/70 hover:bg-[#0866C6]/90 focus:outline-none focus:ring-4 focus:ring-[#70D943]/40 cursor-pointer"
            >
              <Play className="ml-1 h-7 w-7 sm:h-8 sm:w-8 fill-white" />
            </button>
          </div>
        )}

        {/* Subtle Bottom Contrast Vignette */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-44 bg-gradient-to-t from-[#04102E]/85 via-[#071B49]/35 to-transparent"
          aria-hidden="true"
        />

        {/* Centered Floating Glassmorphic Control Dock */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-20 md:bottom-6 left-1/2 z-30 w-[calc(100%-2rem)] max-w-lg md:w-[min(40rem,calc(100%-26rem))] md:max-w-2xl -translate-x-1/2 rounded-2xl border border-white/20 bg-[#071B49]/75 px-4 py-3 shadow-[0_14px_40px_rgba(0,0,0,0.5)] backdrop-blur-md"
        >
          {/* Dual-Layer Buffered + Playback Progress Bar */}
          <div
            ref={scrubberRef}
            role="slider"
            tabIndex={0}
            aria-label="Video playback progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progressPct)}
            onPointerDown={handleScrubberPointerDown}
            onKeyDown={handleScrubberKeyDown}
            className="group/bar relative mb-2.5 flex h-5 w-full cursor-pointer items-center touch-none focus:outline-none"
          >
            <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/20 transition-all duration-150 group-hover/bar:h-2">
              {/* Buffered / Loading Fill */}
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-white/40 transition-[width] duration-200"
                style={{ width: `${bufferedPct}%` }}
              />
              {/* Played Fill */}
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#0866C6] via-[#00AAEE] to-[#70D943]"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            {/* Scrubber Knob */}
            <div
              className={`pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#70D943] shadow-[0_0_12px_rgba(112,217,67,0.85)] transition-all duration-150 ${
                isSeeking
                  ? 'h-4 w-4 scale-110 opacity-100'
                  : 'h-3.5 w-3.5 opacity-85 sm:opacity-0 sm:group-hover/bar:opacity-100'
              }`}
              style={{ left: `${progressPct}%` }}
            />
          </div>

          {/* Control Buttons Row */}
          <div className="flex items-center justify-between gap-2 text-white">
            <div className="flex items-center gap-2 sm:gap-2.5">
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
                className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md transition-all hover:border-[#70D943]/70 hover:bg-[#0866C6] focus:outline-none focus:ring-2 focus:ring-[#70D943]/60 cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4 sm:h-4.5 sm:w-4.5 fill-white" />
                ) : (
                  <Play className="ml-0.5 h-4 w-4 sm:h-4.5 sm:w-4.5 fill-white" />
                )}
              </button>

              <button
                type="button"
                onClick={handleRestart}
                aria-label="Restart video"
                title="Restart video"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white/90 backdrop-blur-md transition-all hover:border-white/35 hover:bg-white/20 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/40 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
              </button>

              <span className="ml-1 font-mono-modular text-xs sm:text-[13px] font-semibold text-white/90 tabular-nums">
                {formatTime(currentTime)} <span className="text-white/45">/</span> {formatTime(duration)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white/90 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#70D943]" />
                Auto Loop • HD
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
