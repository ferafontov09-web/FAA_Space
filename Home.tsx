import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      className="relative flex flex-col items-center justify-center overflow-hidden"
      style={{ height: '100vh', zIndex: 1 }}
    >
      {/* Subtle nebula overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'url(/images/hero-bg-overlay.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.12,
          mixBlendMode: 'screen',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        {/* Eyebrow */}
        <p
          className="font-body font-medium text-sm tracking-[0.2em] uppercase text-mission-gold mb-6"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.8s ease-out 0.3s',
          }}
        >
          ПУТЬ ЧЕЛОВЕЧЕСТВА К ЗВЁЗДАМ
        </p>

        {/* Main title */}
        <h1
          className="font-display font-black uppercase text-glow-gold"
          style={{
            fontSize: 'clamp(52px, 10vw, 120px)',
            letterSpacing: '0.15em',
            lineHeight: 1.0,
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(40px)',
            transition: 'all 1.0s ease-out 0.5s',
          }}
        >
          КОСМОС
        </h1>

        {/* Subtitle */}
        <p
          className="font-body font-light text-star-dim mx-auto mt-6"
          style={{
            fontSize: 'clamp(16px, 2.2vw, 22px)',
            maxWidth: '600px',
            lineHeight: 1.6,
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s ease-out 0.8s',
          }}
        >
          От первого полёта Юрия Гагарина до миссии Артемида-2
        </p>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.6s ease-out 1.5s',
        }}
      >
        <ChevronDown
          className="w-6 h-6 text-star-dim animate-bounce-chevron"
        />
        <span
          className="font-body font-light text-xs tracking-[0.1em] uppercase text-star-dim"
        >
          Листайте вниз
        </span>
      </div>
    </section>
  );
}
