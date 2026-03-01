import { ArrowDown } from 'lucide-react';

export default function Hero() {
  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/assets/generated/hero-banner.dim_1440x600.png')" }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-ink-dark/70" />
      {/* Subtle rose gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-rose-dark/20 via-transparent to-rose/10" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-8 max-w-4xl mx-auto animate-fade-in">
        <p className="font-body text-xs tracking-[0.35em] uppercase text-rose-light mb-6 opacity-90">
          Curated Aesthetic Finds
        </p>
        <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold text-cream-light leading-none tracking-tight mb-6">
          Attheaesthetic
          <span className="block text-rose-light italic font-semibold">store</span>
        </h1>
        <p className="font-body text-base sm:text-lg text-cream-dark/80 max-w-xl mx-auto mb-10 leading-relaxed">
          Discover handpicked pieces that define your aesthetic — bold, beautiful, and entirely you.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={scrollToProducts}
            className="group inline-flex items-center gap-2 bg-rose text-cream-light font-body text-sm tracking-widest uppercase px-8 py-3.5 hover:bg-rose-dark transition-all duration-300 shadow-rose"
          >
            Shop Now
            <ArrowDown size={14} className="group-hover:translate-y-0.5 transition-transform" />
          </button>
          <a
            href="https://www.pinterest.com/attheaestheticstore"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-cream-light/40 text-cream-light font-body text-sm tracking-widest uppercase px-8 py-3.5 hover:border-rose-light hover:text-rose-light transition-all duration-300"
          >
            Follow on Pinterest
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToProducts}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cream-light/50 hover:text-rose-light transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ArrowDown size={20} />
      </button>
    </section>
  );
}
