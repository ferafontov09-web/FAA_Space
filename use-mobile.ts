import { useScrollReveal } from '@/hooks/useScrollReveal';

export function Introduction() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.3 });

  return (
    <section
      className="relative"
      style={{
        zIndex: 1,
        background: 'linear-gradient(to bottom, transparent, rgba(5, 5, 8, 0.9) 30%, rgba(5, 5, 8, 1) 100%)',
      }}
    >
      <div
        ref={ref}
        className="max-w-[800px] mx-auto text-center px-6"
        style={{
          paddingTop: 'clamp(80px, 12vw, 160px)',
          paddingBottom: 'clamp(60px, 8vw, 120px)',
        }}
      >
        {/* Pull quote */}
        <blockquote
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s ease-out',
          }}
        >
          <p
            className="font-accent italic text-stellar-white"
            style={{
              fontSize: 'clamp(22px, 3vw, 28px)',
              lineHeight: 1.5,
            }}
          >
            Мы не собираемся бросать космос. Космос — это наше будущее.
          </p>
          <cite
            className="block font-body font-normal text-sm text-mission-gold mt-4 not-italic"
          >
            — Юрий Гагарин
          </cite>
        </blockquote>

        {/* Divider */}
        <div
          className="mx-auto my-12 bg-mission-gold-dim"
          style={{
            width: isVisible ? '60px' : '0',
            height: '1px',
            transition: 'width 0.6s ease-out 0.3s',
          }}
        />

        {/* Body paragraph */}
        <p
          className="font-body font-light text-star-dim"
          style={{
            fontSize: 'clamp(18px, 2.2vw, 22px)',
            lineHeight: 1.7,
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s ease-out 0.5s',
          }}
        >
          За последние шестьдесят пять лет человечество прошло путь от первого невесомого
          полёта до планирования постоянной базы на Луне. Каждая миссия — это не просто
          технологический прорыв, но и шаг к ответам на вечные вопросы: кто мы? Одиноки ли
          во Вселенной? Что скрывается за горизонтом событий чёрной дыры?
        </p>
      </div>
    </section>
  );
}
