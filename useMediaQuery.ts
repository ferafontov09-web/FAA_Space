import { useEffect, useRef, useState } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  image: string;
}

const events: TimelineEvent[] = [
  {
    year: '1961',
    title: 'Восток-1',
    description: 'Юрий Гагарин становится первым человеком в космосе. Полёт продолжался 108 минут.',
    image: '/images/timeline-gagarin.jpg',
  },
  {
    year: '1965',
    title: 'Восход-2',
    description: 'Алексей Леонов совершает первый выход в открытый космос. Длительность — 12 минут.',
    image: '/images/timeline-moon.jpg',
  },
  {
    year: '1969',
    title: 'Аполлон-11',
    description: 'Нил Армстронг и Базз Олдрин становятся первыми людьми на Луне.',
    image: '/images/timeline-moon.jpg',
  },
  {
    year: '1971',
    title: 'Салют-1',
    description: 'Запуск первой орбитальной станции. Начало эры длительного пребывания в космосе.',
    image: '/images/timeline-iss.jpg',
  },
  {
    year: '1977',
    title: 'Вояджер-1 и 2',
    description: 'Запуск автоматических станций для изучения внешних планет. Вояджер-1 покинул Солнечную систему в 2012 году.',
    image: '/images/timeline-hubble.jpg',
  },
  {
    year: '1990',
    title: 'Хаббл',
    description: 'Вывод на орбиту космического телескопа Хаббл. Революция в астрономических наблюдениях.',
    image: '/images/timeline-hubble.jpg',
  },
  {
    year: '1998',
    title: 'МКС',
    description: 'Запуск первого модуля Международной космической станции. Совместный проект 15 стран.',
    image: '/images/timeline-iss.jpg',
  },
  {
    year: '2012',
    title: 'Curiosity',
    description: 'Посадка марсохода Curiosity. Поиск следов микробной жизни на Марсе.',
    image: '/images/timeline-moon.jpg',
  },
  {
    year: '2021',
    title: 'Джеймс Уэбб',
    description: 'Запуск телескопа нового поколения. Наблюдение за самыми далёкими галактиками.',
    image: '/images/timeline-webb.jpg',
  },
  {
    year: '2025',
    title: 'Артемида-2',
    description: 'Первая пилотируемая миссия программы Артемида. Облёт Луны с экипажем на борту.',
    image: '/images/timeline-webb.jpg',
  },
];

function TimelineCard({
  event,
  isActive,
  isLeft,
}: {
  event: TimelineEvent;
  isActive: boolean;
  isLeft: boolean;
}) {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.5 });

  return (
    <div
      ref={ref}
      className={`relative flex items-start ${isLeft ? 'md:flex-row-reverse' : 'md:flex-row'} flex-row`}
      style={{
        opacity: isVisible || isActive ? 1 : 0,
        transform: isVisible || isActive
          ? 'translateX(0)'
          : isLeft
            ? 'translateX(-40px)'
            : 'translateX(40px)',
        transition: 'all 0.7s ease-out',
      }}
    >
      {/* Card */}
      <div
        className="relative p-6 md:p-8 rounded-xl max-w-[420px] w-full md:w-auto transition-all duration-400 hover:border-mission-gold/30 hover:shadow-gold-glow"
        style={{
          backgroundColor: 'rgba(10, 10, 18, 0.8)',
          border: '1px solid rgba(107, 104, 128, 0.2)',
        }}
      >
        <div className="flex items-start gap-4">
          <div className="flex-1">
            <span
              className="font-display font-bold text-mission-gold"
              style={{
                fontSize: 'clamp(32px, 4vw, 48px)',
                letterSpacing: '0.1em',
                lineHeight: 1.0,
              }}
            >
              {event.year}
            </span>
            <h3
              className="font-display font-bold text-stellar-white mt-2"
              style={{
                fontSize: 'clamp(20px, 2.4vw, 24px)',
              }}
            >
              {event.title}
            </h3>
            <p
              className="font-body font-light text-star-dim mt-3"
              style={{
                fontSize: '16px',
                lineHeight: 1.6,
              }}
            >
              {event.description}
            </p>
          </div>
          <img
            src={event.image}
            alt={event.title}
            className="w-16 h-16 md:w-20 md:h-20 rounded-lg object-cover flex-shrink-0"
            loading="lazy"
          />
        </div>
      </div>

      {/* Connector line (desktop only) */}
      <div
        className="hidden md:block flex-shrink-0"
        style={{
          width: '40px',
          height: '2px',
          backgroundColor: isActive ? '#C9A84C' : '#8B7340',
          marginTop: '40px',
          opacity: isVisible || isActive ? 1 : 0,
          transition: 'all 0.5s ease-out',
        }}
      />
    </div>
  );
}

export function Timeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [fillProgress, setFillProgress] = useState(0);
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal({ threshold: 0.3 });

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current || !lineRef.current) return;

      const section = sectionRef.current;
      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      // Calculate how much of the section has been scrolled through
      const scrollStart = rect.top - viewportHeight * 0.5;
      const scrollEnd = rect.bottom - viewportHeight * 0.5;
      const scrollRange = scrollEnd - scrollStart;
      const currentScroll = -scrollStart;
      const progress = Math.max(0, Math.min(1, currentScroll / scrollRange));

      setFillProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className="relative"
      style={{
        zIndex: 1,
        backgroundColor: '#050508',
        paddingTop: 'clamp(60px, 8vw, 120px)',
        paddingBottom: 'clamp(80px, 12vw, 160px)',
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Section header */}
        <div
          ref={headerRef}
          className="mb-16 md:mb-24"
          style={{
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s ease-out',
          }}
        >
          <span className="font-body font-medium text-sm tracking-[0.2em] uppercase text-mission-gold">
            ИСТОРИЯ
          </span>
          <h2
            className="font-display font-bold text-stellar-white mt-4"
            style={{
              fontSize: 'clamp(36px, 5vw, 64px)',
              letterSpacing: '0.08em',
              lineHeight: 1.1,
            }}
          >
            ПУТЬ К ЗВЁЗДАМ
          </h2>
          <p
            className="font-body font-light text-star-dim mt-4 max-w-[600px]"
            style={{ fontSize: '18px' }}
          >
            От Востока-1 до Артемиды-2 — ключевые вехи освоения космоса
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line (desktop) / Left line (mobile) */}
          <div
            ref={lineRef}
            className="absolute md:left-1/2 left-6 top-0 bottom-0 md:-translate-x-1/2"
            style={{ width: '2px' }}
          >
            {/* Background line */}
            <div
              className="absolute inset-0"
              style={{ backgroundColor: '#8B7340' }}
            />
            {/* Fill line */}
            <div
              className="absolute top-0 left-0 right-0"
              style={{
                backgroundColor: '#C9A84C',
                height: `${fillProgress * 100}%`,
                transition: 'height 0.1s linear',
              }}
            />
          </div>

          {/* Events */}
          <div className="relative space-y-12 md:space-y-16">
            {events.map((event, index) => {
              const isLeft = index % 2 === 0;
              const nodePosition = (index + 1) / events.length;
              const isActive = fillProgress >= nodePosition - 0.05;

              return (
                <div
                  key={event.year}
                  className={`relative flex items-start ${
                    isLeft
                      ? 'md:justify-start md:pr-[calc(50%+24px)]'
                      : 'md:justify-end md:pl-[calc(50%+24px)]'
                  } justify-start pl-16 md:pl-0`}
                >
                  {/* Node */}
                  <div
                    className="absolute md:left-1/2 left-6 -translate-x-1/2 w-4 h-4 rounded-full transition-all duration-500"
                    style={{
                      top: '32px',
                      backgroundColor: isActive ? '#C9A84C' : '#0A0A12',
                      border: `2px solid ${isActive ? '#C9A84C' : '#8B7340'}`,
                      boxShadow: isActive ? '0 0 20px rgba(201, 168, 76, 0.6)' : 'none',
                    }}
                  />

                  {/* Card */}
                  <TimelineCard
                    event={event}
                    isActive={isActive}
                    isLeft={isLeft}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
