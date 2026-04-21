import { useStarfield } from '@/hooks/useStarfield';
import { useMediaQuery } from '@/hooks/useMediaQuery';

export function StarfieldBackground() {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const canvasRef = useStarfield({ isMobile, prefersReducedMotion });

  return (
    <>
      <canvas
        ref={canvasRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />
      {/* Nebula gradient blobs */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
          pointerEvents: 'none',
          overflow: 'hidden',
        }}
      >
        {/* Blob 1 - Purple */}
        <div
          className="absolute animate-drift1"
          style={{
            top: '10%',
            left: '20%',
            width: '600px',
            height: '400px',
            background: 'radial-gradient(ellipse, rgba(45, 27, 78, 0.4) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
        {/* Blob 2 - Blue */}
        <div
          className="absolute animate-drift2"
          style={{
            top: '50%',
            left: '60%',
            width: '500px',
            height: '350px',
            background: 'radial-gradient(ellipse, rgba(74, 127, 181, 0.2) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        {/* Blob 3 - Gold */}
        <div
          className="absolute animate-drift3"
          style={{
            top: '75%',
            left: '30%',
            width: '450px',
            height: '300px',
            background: 'radial-gradient(ellipse, rgba(201, 168, 76, 0.12) 0%, transparent 70%)',
            filter: 'blur(70px)',
          }}
        />
      </div>
    </>
  );
}
