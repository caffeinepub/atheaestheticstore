import { SiPinterest } from 'react-icons/si';
import { ExternalLink } from 'lucide-react';

export default function Profile() {
  return (
    <section className="py-20 bg-secondary/40">
      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-10">
          {/* Avatar */}
          <div className="flex-shrink-0">
            <div className="relative">
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden border-4 border-rose/30 shadow-rose">
                <img
                  src="/assets/generated/profile-avatar.dim_256x256.png"
                  alt="Attheaestheticstore profile"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Pinterest badge */}
              <div className="absolute -bottom-2 -right-2 bg-rose text-cream-light rounded-full p-2 shadow-md">
                <SiPinterest size={16} />
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 text-center md:text-left">
            <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-2">
              Pinterest Account
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4 tracking-tight">
              Attheaestheticstore
            </h2>
            <p className="font-body text-base text-muted-foreground leading-relaxed max-w-lg mb-6">
              Curating the most beautiful, bold, and aesthetic finds for your home, wardrobe, and lifestyle. 
              Every piece is handpicked with intention — because your space and style deserve nothing less.
            </p>
            <div className="flex flex-col sm:flex-row items-center md:items-start gap-3">
              <a
                href="https://www.pinterest.com/attheaestheticstore"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-rose text-cream-light font-body text-sm tracking-widest uppercase px-6 py-3 hover:bg-rose-dark transition-all duration-300 shadow-rose"
              >
                <SiPinterest size={15} />
                Follow on Pinterest
              </a>
              <a
                href="https://www.pinterest.com/attheaestheticstore"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-body text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                pinterest.com/attheaestheticstore
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
