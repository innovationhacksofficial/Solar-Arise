import { business } from '../../config/business.js';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-900 text-white py-10" role="contentinfo">
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center gap-2 text-xs text-white/50">
          <p>© {year} {business.name}. All rights reserved.</p>
          <p>
            Designed &amp; developed by{' '}
            <a
              href="https://www.innovationhacks.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-solar-500 hover:text-solar-400 font-semibold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-solar-500"
            >
              Innovation Hacks
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
