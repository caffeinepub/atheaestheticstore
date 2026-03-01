import { SiPinterest } from 'react-icons/si';
import { Heart } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(window.location.hostname || 'attheaestheticstore');

  return (
    <footer className="bg-ink-dark text-cream-dark/70 border-t border-cream-dark/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col items-center gap-6">
          {/* Brand */}
          <div className="text-center">
            <p className="font-display text-2xl font-bold text-cream-light tracking-tight mb-1">
              Attheaestheticstore
            </p>
            <p className="font-body text-xs tracking-[0.3em] uppercase text-rose-light/70">
              Curated Aesthetic Finds
            </p>
          </div>

          {/* Divider */}
          <div className="w-12 h-px bg-rose/40" />

          {/* Pinterest link */}
          <a
            href="https://www.pinterest.com/attheaestheticstore"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-rose-light hover:text-rose transition-colors font-body text-sm"
          >
            <SiPinterest size={18} />
            <span>@attheaestheticstore</span>
          </a>

          {/* Copyright & attribution */}
          <div className="flex flex-col items-center gap-2 text-center">
            <p className="font-body text-xs text-cream-dark/40">
              © {year} Attheaestheticstore. All rights reserved.
            </p>
            <p className="font-body text-xs text-cream-dark/30 flex items-center gap-1">
              Built with{' '}
              <Heart size={11} className="text-rose fill-rose" />{' '}
              using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-rose-light/60 hover:text-rose-light transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
