import { ChevronUp } from 'lucide-react';

export function Footer() {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="footer"
      className="relative text-center"
      style={{
        zIndex: 1,
        backgroundColor: '#050508',
        borderTop: '1px solid rgba(107, 104, 128, 0.15)',
        padding: 'clamp(48px, 6vw, 80px) 24px',
      }}
    >
      {/* Logo */}
      <h3
        className="font-display font-bold text-stellar-white"
        style={{
          fontSize: '24px',
          letterSpacing: '0.15em',
        }}
      >
        КОСМОС
      </h3>

      {/* Tagline */}
      <p
        className="font-body font-light text-star-dim mt-3"
        style={{ fontSize: '14px' }}
      >
        От Гагарина до Артемиды — путь продолжается
      </p>

      {/* Divider */}
      <div
        className="mx-auto my-8"
        style={{
          width: '40px',
          height: '1px',
          backgroundColor: '#8B7340',
        }}
      />

      {/* Credits */}
      <p
        className="font-body font-light text-star-dim"
        style={{ fontSize: '13px' }}
      >
        Сделано с любовью к космосу · 2025
      </p>

      {/* Back to top */}
      <button
        onClick={handleBackToTop}
        className="mt-6 transition-transform duration-300 hover:-translate-y-1 focus:outline-none"
        aria-label="Back to top"
        style={{
          outline: 'none',
        }}
      >
        <ChevronUp className="w-6 h-6 text-mission-gold" />
      </button>
    </footer>
  );
}
