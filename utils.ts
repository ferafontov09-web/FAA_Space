import { useState, useRef, useCallback, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

interface Hypothesis {
  number: number;
  title: string;
  body: string;
  image: string;
}

const hypotheses: Hypothesis[] = [
  {
    number: 1,
    title: 'Парадокс Ферми',
    body: 'Если во Вселенной миллиарды звёзд и планет, где же все инопланетные цивилизации? За миллиарды лет разумная жизнь должна была появиться где-то ещё. Так почему мы до сих пор никого не встретили?',
    image: '/images/hypothesis-fermi.jpg',
  },
  {
    number: 2,
    title: 'Теория Великого Фильтра',
    body: 'Возможно, существует некий критический барьер — Великий Фильтр — который почти никакая цивилизация не преодолевает. Мы уже прошли его или он ждёт нас впереди?',
    image: '/images/hypothesis-filter.jpg',
  },
  {
    number: 3,
    title: 'Тёмная материя и тёмная энергия',
    body: '95% массы Вселенной невидимо. Тёмная материя притягивает, тёмная энергия разгоняет расширение. Мы знаем, что она есть, но не понимаем, что это.',
    image: '/images/hypothesis-darkmatter.jpg',
  },
  {
    number: 4,
    title: 'Мультивселенная',
    body: 'Нашей Вселенной может быть бесконечно много — параллельные реальности, где каждый возможный исход каждого события реализован где-то в другом мире.',
    image: '/images/hypothesis-multiverse.jpg',
  },
  {
    number: 5,
    title: 'Голографический принцип',
    body: 'Вся информация о том, что происходит внутри чёрной дыры, может кодироваться на её поверхности. А что, если наша Вселенная — тоже голограмма на далёкой границе?',
    image: '/images/hypothesis-hologram.jpg',
  },
];

function HypothesisCard({ hypothesis }: { hypothesis: Hypothesis }) {
  return (
    <div
      className="relative flex-shrink-0 rounded-2xl p-7 md:p-10 transition-all duration-400 group cursor-pointer"
      style={{
        width: 'clamp(300px, 30vw, 400px)',
        height: 'clamp(440px, 45vw, 520px)',
        backgroundColor: 'rgba(10, 10, 18, 0.9)',
        backdropFilter: 'blur(8px)',
        border: '1px solid rgba(107, 104, 128, 0.2)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-8px)';
        e.currentTarget.style.borderColor = 'rgba(201, 168, 76, 0.4)';
        e.currentTarget.style.boxShadow = '0 20px 60px rgba(45, 27, 78, 0.3), 0 0 40px rgba(201, 168, 76, 0.1)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.borderColor = 'rgba(107, 104, 128, 0.2)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Number badge */}
      <div
        className="absolute top-4 left-4 w-9 h-9 rounded-full flex items-center justify-center font-display font-bold"
        style={{
          backgroundColor: '#C9A84C',
          color: '#050508',
          fontSize: '16px',
        }}
      >
        {hypothesis.number}
      </div>

      {/* Content container */}
      <div className="flex flex-col items-center h-full pt-6">
        {/* Icon area */}
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center overflow-hidden transition-transform duration-400 group-hover:scale-110"
          style={{
            backgroundColor: 'rgba(201, 168, 76, 0.1)',
            border: '1px solid rgba(201, 168, 76, 0.3)',
          }}
        >
          <img
            src={hypothesis.image}
            alt={hypothesis.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>

        {/* Title */}
        <h3
          className="font-display font-bold text-stellar-white text-center mt-6"
          style={{ fontSize: 'clamp(18px, 2.2vw, 22px)' }}
        >
          {hypothesis.title}
        </h3>

        {/* Body */}
        <p
          className="font-body font-light text-star-dim text-center mt-4 flex-1"
          style={{
            fontSize: '15px',
            lineHeight: 1.7,
          }}
        >
          {hypothesis.body}
        </p>

        {/* Learn more */}
        <span
          className="font-body font-normal text-xs tracking-[0.08em] uppercase text-mission-gold mt-auto pt-6"
        >
          УЗНАТЬ БОЛЬШЕ →
        </span>
      </div>
    </div>
  );
}

export function HypothesesCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{ x: number; scrollLeft: number } | null>(null);
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal({ threshold: 0.3 });

  const cardWidth = 400;
  const gap = 24;
  const totalCardWidth = cardWidth + gap;

  const scrollToIndex = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(hypotheses.length - 1, index));
    setActiveIndex(clamped);

    if (trackRef.current) {
      const containerWidth = trackRef.current.parentElement?.offsetWidth || window.innerWidth;
      const offset = (containerWidth - cardWidth) / 2;
      trackRef.current.style.transform = `translateX(${offset - clamped * totalCardWidth}px)`;
    }
  }, [totalCardWidth]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        scrollToIndex(activeIndex - 1);
      } else if (e.key === 'ArrowRight') {
        scrollToIndex(activeIndex + 1);
      }
    };

    const el = carouselRef.current;
    if (el) {
      el.addEventListener('keydown', handleKeyDown);
      el.setAttribute('tabindex', '0');
    }

    return () => {
      if (el) {
        el.removeEventListener('keydown', handleKeyDown);
      }
    };
  }, [activeIndex, scrollToIndex]);

  // Drag handling
  const handleDragStart = useCallback((clientX: number) => {
    dragStartRef.current = {
      x: clientX,
      scrollLeft: activeIndex,
    };
  }, [activeIndex]);

  const handleDragMove = useCallback((clientX: number) => {
    if (!dragStartRef.current) return;

    const diff = dragStartRef.current.x - clientX;
    const threshold = totalCardWidth * 0.25;

    if (Math.abs(diff) > threshold) {
      const direction = diff > 0 ? 1 : -1;
      const newIndex = dragStartRef.current.scrollLeft + direction;
      scrollToIndex(newIndex);
      dragStartRef.current = null;
    }
  }, [scrollToIndex, totalCardWidth]);

  const handleDragEnd = useCallback(() => {
    dragStartRef.current = null;
  }, []);

  return (
    <section
      id="hypotheses"
      className="relative overflow-hidden"
      style={{
        zIndex: 1,
        backgroundColor: '#050508',
        paddingTop: 'clamp(60px, 8vw, 120px)',
        paddingBottom: 'clamp(80px, 12vw, 160px)',
        background: 'radial-gradient(ellipse at 50% 30%, rgba(45, 27, 78, 0.3) 0%, transparent 70%), #050508',
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Section header */}
        <div
          ref={headerRef}
          className="text-center mb-12 md:mb-16"
          style={{
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s ease-out',
          }}
        >
          <span className="font-body font-medium text-sm tracking-[0.2em] uppercase text-mission-gold">
            ГИПОТЕЗЫ
          </span>
          <h2
            className="font-display font-bold text-stellar-white mt-4"
            style={{
              fontSize: 'clamp(36px, 5vw, 64px)',
              letterSpacing: '0.08em',
              lineHeight: 1.1,
            }}
          >
            ЧТО, ЕСЛИ...?
          </h2>
          <p
            className="font-body font-light text-star-dim mt-4 max-w-[700px] mx-auto"
            style={{ fontSize: '18px' }}
          >
            Самые интригующие космические теории и парадоксы, над которыми ломают голову учёные всего мира
          </p>
        </div>
      </div>

      {/* Carousel */}
      <div
        ref={carouselRef}
        className="relative select-none"
        style={{
          opacity: headerVisible ? 1 : 0,
          transform: headerVisible ? 'translateY(0)' : 'translateY(40px)',
          transition: 'all 0.8s ease-out 0.3s',
        }}
        onMouseDown={(e) => handleDragStart(e.clientX)}
        onMouseMove={(e) => handleDragMove(e.clientX)}
        onMouseUp={handleDragEnd}
        onMouseLeave={handleDragEnd}
        onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
        onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
        onTouchEnd={handleDragEnd}
      >
        {/* Track */}
        <div className="overflow-hidden">
          <div
            ref={trackRef}
            className="flex gap-6 transition-transform duration-500 ease-out cursor-grab active:cursor-grabbing"
            style={{
              paddingLeft: 'calc(50vw - 200px)',
              paddingRight: 'calc(50vw - 200px)',
            }}
          >
            {hypotheses.map((h) => (
              <HypothesisCard key={h.number} hypothesis={h} />
            ))}
          </div>
        </div>

        {/* Navigation arrows */}
        <button
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 disabled:opacity-30 disabled:pointer-events-none"
          style={{
            backgroundColor: '#0A0A12',
            border: '1px solid #8B7340',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#C9A84C';
            e.currentTarget.style.backgroundColor = '#1A1025';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = '#8B7340';
            e.currentTarget.style.backgroundColor = '#0A0A12';
          }}
          onClick={() => scrollToIndex(activeIndex - 1)}
          disabled={activeIndex === 0}
          aria-label="Previous card"
        >
          <ChevronLeft className="w-5 h-5 text-stellar-white" />
        </button>

        <button
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 disabled:opacity-30 disabled:pointer-events-none"
          style={{
            backgroundColor: '#0A0A12',
            border: '1px solid #8B7340',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#C9A84C';
            e.currentTarget.style.backgroundColor = '#1A1025';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = '#8B7340';
            e.currentTarget.style.backgroundColor = '#0A0A12';
          }}
          onClick={() => scrollToIndex(activeIndex + 1)}
          disabled={activeIndex === hypotheses.length - 1}
          aria-label="Next card"
        >
          <ChevronRight className="w-5 h-5 text-stellar-white" />
        </button>
      </div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-3 mt-10">
        {hypotheses.map((_, i) => (
          <button
            key={i}
            className="w-2 h-2 rounded-full transition-colors duration-300"
            style={{
              backgroundColor: i === activeIndex ? '#C9A84C' : 'rgba(107, 104, 128, 0.4)',
            }}
            onClick={() => scrollToIndex(i)}
            aria-label={`Go to card ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
