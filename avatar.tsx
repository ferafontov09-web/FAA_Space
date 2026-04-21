import { useRef, useEffect, useCallback } from 'react';

interface Star {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  size: number;
  opacity: number;
  phase: number;
  isGold: boolean;
}

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  angle: number;
  speed: number;
  opacity: number;
  life: number;
  maxLife: number;
}

interface StarfieldOptions {
  isMobile: boolean;
  prefersReducedMotion: boolean;
}

export function useStarfield({ isMobile, prefersReducedMotion }: StarfieldOptions) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const shootingStarsRef = useRef<ShootingStar[]>([]);
  const animFrameRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const nextShootingStarRef = useRef<number>(0);
  const isVisibleRef = useRef(true);
  const scrollYRef = useRef(0);

  const initStars = useCallback((width: number, height: number) => {
    const farCount = isMobile ? 300 : 600;
    const midCount = isMobile ? 400 : 700;
    const nearCount = isMobile ? 100 : 200;
    const total = farCount + midCount + nearCount;

    const stars: Star[] = [];

    for (let i = 0; i < total; i++) {
      let layer: number;
      let sizeRange: [number, number];
      let opacityRange: [number, number];

      if (i < farCount) {
        layer = 1;
        sizeRange = [0.5, 1.5];
        opacityRange = [0.2, 0.5];
      } else if (i < farCount + midCount) {
        layer = 2;
        sizeRange = [1, 2.5];
        opacityRange = [0.3, 0.7];
      } else {
        layer = 3;
        sizeRange = [2, 4];
        opacityRange = [0.5, 1.0];
      }

      const x = Math.random() * width;
      const y = Math.random() * height;

      stars.push({
        x,
        y,
        baseX: x,
        baseY: y,
        size: sizeRange[0] + Math.random() * (sizeRange[1] - sizeRange[0]),
        opacity: opacityRange[0] + Math.random() * (opacityRange[1] - opacityRange[0]),
        phase: Math.random() * Math.PI * 2,
        isGold: layer === 3 && Math.random() < 0.1,
      });
    }

    starsRef.current = stars;
  }, [isMobile]);

  const spawnShootingStar = useCallback((width: number, height: number) => {
    const angle = (15 + Math.random() * 30) * (Math.PI / 180);
    const speed = 8 + Math.random() * 7;
    const length = 80 + Math.random() * 70;
    const maxLife = (0.5 + Math.random() * 0.7) * 60;

    shootingStarsRef.current.push({
      x: Math.random() * width * 0.5,
      y: Math.random() * height * 0.3,
      length,
      angle,
      speed,
      opacity: 1,
      life: 0,
      maxLife,
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars(canvas.width, canvas.height);
    };

    resize();

    let resizeTimer: ReturnType<typeof setTimeout>;
    const debouncedResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 200);
    };

    window.addEventListener('resize', debouncedResize);

    const handleScroll = () => {
      scrollYRef.current = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // IntersectionObserver for visibility
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { rootMargin: '200px' }
    );
    observer.observe(canvas);

    const draw = (time: number) => {
      animFrameRef.current = requestAnimationFrame(draw);

      if (!isVisibleRef.current) return;

      lastTimeRef.current = time;

      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      const scrollY = scrollYRef.current;

      // Draw stars by layer
      const farCount = isMobile ? 300 : 600;
      const midCount = isMobile ? 400 : 700;

      // Batch draw far stars (layer 1)
      ctx.fillStyle = '#E8E6F0';
      ctx.beginPath();
      for (let i = 0; i < farCount; i++) {
        const star = starsRef.current[i];
        if (!star) continue;

        const parallaxY = (scrollY * 0.02) % h;
        let y = star.baseY - parallaxY;
        if (y < 0) y += h;
        if (y > h) y -= h;

        const parallaxX = (scrollY * 0.005) % w;
        let x = star.baseX - parallaxX;
        if (x < 0) x += w;
        if (x > w) x -= w;

        ctx.globalAlpha = star.opacity;
        ctx.moveTo(x + star.size / 2, y);
        ctx.arc(x, y, star.size / 2, 0, Math.PI * 2);
      }
      ctx.fill();

      // Batch draw mid stars (layer 2) with twinkle
      ctx.fillStyle = '#E8E6F0';
      ctx.beginPath();
      for (let i = farCount; i < farCount + midCount; i++) {
        const star = starsRef.current[i];
        if (!star) continue;

        const parallaxY = (scrollY * 0.05) % h;
        let y = star.baseY - parallaxY;
        if (y < 0) y += h;
        if (y > h) y -= h;

        const parallaxX = (scrollY * 0.01) % w;
        let x = star.baseX - parallaxX;
        if (x < 0) x += w;
        if (x > w) x -= w;

        let opacity = star.opacity;
        if (!prefersReducedMotion) {
          opacity += Math.sin(time * 0.0005 + star.phase) * 0.3;
        }
        opacity = Math.max(0, Math.min(1, opacity));

        ctx.globalAlpha = opacity;
        ctx.moveTo(x + star.size / 2, y);
        ctx.arc(x, y, star.size / 2, 0, Math.PI * 2);
      }
      ctx.fill();

      // Batch draw near stars (layer 3) with twinkle and drift
      ctx.beginPath();
      for (let i = farCount + midCount; i < starsRef.current.length; i++) {
        const star = starsRef.current[i];
        if (!star) continue;

        const parallaxY = (scrollY * 0.1) % h;
        let y = star.baseY - parallaxY;
        if (y < 0) y += h;
        if (y > h) y -= h;

        const parallaxX = ((scrollY * 0.02) + (prefersReducedMotion ? 0 : time * 0.0001)) % w;
        let x = star.baseX - parallaxX;
        if (x < 0) x += w;
        if (x > w) x -= w;

        let opacity = star.opacity;
        if (!prefersReducedMotion) {
          opacity += Math.sin(time * 0.0012 + star.phase) * 0.3;
        }
        opacity = Math.max(0, Math.min(1, opacity));

        ctx.globalAlpha = opacity;
        ctx.fillStyle = star.isGold ? '#C9A84C' : '#E8E6F0';
        ctx.moveTo(x + star.size / 2, y);
        ctx.arc(x, y, star.size / 2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;

      // Shooting stars
      if (!prefersReducedMotion) {
        if (time > nextShootingStarRef.current) {
          if (shootingStarsRef.current.length < 3) {
            spawnShootingStar(w, h);
          }
          nextShootingStarRef.current = time + (4000 + Math.random() * 4000);
        }

        for (let i = shootingStarsRef.current.length - 1; i >= 0; i--) {
          const ss = shootingStarsRef.current[i];
          ss.life++;
          ss.x += Math.cos(ss.angle) * ss.speed;
          ss.y += Math.sin(ss.angle) * ss.speed;
          ss.opacity = Math.max(0, 1 - ss.life / ss.maxLife);

          if (ss.opacity <= 0 || ss.x > w + ss.length || ss.y > h + ss.length) {
            shootingStarsRef.current.splice(i, 1);
            continue;
          }

          const tailX = ss.x - Math.cos(ss.angle) * ss.length;
          const tailY = ss.y - Math.sin(ss.angle) * ss.length;

          const gradient = ctx.createLinearGradient(tailX, tailY, ss.x, ss.y);
          gradient.addColorStop(0, `rgba(232, 230, 240, 0)`);
          gradient.addColorStop(0.7, `rgba(232, 230, 240, ${ss.opacity * 0.8})`);
          gradient.addColorStop(1, `rgba(201, 168, 76, ${ss.opacity})`);

          ctx.strokeStyle = gradient;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(ss.x, ss.y);
          ctx.stroke();
        }
      }
    };

    animFrameRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', debouncedResize);
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
      clearTimeout(resizeTimer);
    };
  }, [initStars, spawnShootingStar, isMobile, prefersReducedMotion]);

  return canvasRef;
}
