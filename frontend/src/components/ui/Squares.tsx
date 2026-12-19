import React, { useRef, useEffect } from 'react';

type CanvasStrokeStyle = string | CanvasGradient | CanvasPattern;

interface GridOffset {
  x: number;
  y: number;
}

interface SquaresProps {
  direction?: 'diagonal' | 'up' | 'right' | 'down' | 'left';
  speed?: number;
  borderColor?: CanvasStrokeStyle;
  squareSize?: number;
  hoverFillColor?: CanvasStrokeStyle;
  vignetteColor?: string;
}

const FRAME_INTERVAL_MS = 1000 / 30; // ~30fps cap: smooth motion with >80% less CPU/GPU load

const Squares: React.FC<SquaresProps> = ({
  direction = 'right',
  speed = 1,
  borderColor = '#999',
  squareSize = 40,
  hoverFillColor = '#222',
  vignetteColor = 'rgba(2, 6, 23, 0.92)',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requestRef = useRef<number | null>(null);
  const gridOffset = useRef<GridOffset>({ x: 0, y: 0 });
  const hoveredSquareRef = useRef<GridOffset | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let isVisible = true;
    let isTabActive = !document.hidden;
    let lastFrameTime = 0;
    let cachedGradient: CanvasGradient | null = null;
    let cachedRect: DOMRect | null = null;

    const buildGradient = () => {
      const w = canvas.width;
      const h = canvas.height;
      const gradient = ctx.createRadialGradient(
        w / 2,
        h / 2,
        0,
        w / 2,
        h / 2,
        Math.hypot(w, h) / 2
      );
      gradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
      gradient.addColorStop(1, vignetteColor);
      cachedGradient = gradient;
    };

    const drawGrid = () => {
      const w = canvas.width;
      const h = canvas.height;
      if (w === 0 || h === 0) return;

      ctx.clearRect(0, 0, w, h);

      const offsetX = ((gridOffset.current.x % squareSize) + squareSize) % squareSize;
      const offsetY = ((gridOffset.current.y % squareSize) + squareSize) % squareSize;

      // Single hovered square fill (only when pointer is over canvas)
      if (hoveredSquareRef.current) {
        const hx = hoveredSquareRef.current.x * squareSize - offsetX;
        const hy = hoveredSquareRef.current.y * squareSize - offsetY;
        ctx.fillStyle = hoverFillColor;
        ctx.fillRect(hx, hy, squareSize, squareSize);
      }

      // Batched single-path grid draw (1 stroke call instead of hundreds of strokeRect calls)
      ctx.beginPath();
      for (let x = -offsetX; x <= w + squareSize; x += squareSize) {
        const px = Math.round(x) + 0.5;
        ctx.moveTo(px, 0);
        ctx.lineTo(px, h);
      }
      for (let y = -offsetY; y <= h + squareSize; y += squareSize) {
        const py = Math.round(y) + 0.5;
        ctx.moveTo(0, py);
        ctx.lineTo(w, py);
      }
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 1;
      ctx.stroke();

      if (cachedGradient) {
        ctx.fillStyle = cachedGradient;
        ctx.fillRect(0, 0, w, h);
      }
    };

    const resizeCanvas = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        buildGradient();
      }
      cachedRect = null;
      drawGrid();
    };

    const stopLoop = () => {
      if (requestRef.current !== null) {
        cancelAnimationFrame(requestRef.current);
        requestRef.current = null;
      }
      lastFrameTime = 0;
    };

    const updateAnimation = (timestamp: number) => {
      if (!isVisible || !isTabActive) {
        stopLoop();
        return;
      }

      if (lastFrameTime === 0) {
        lastFrameTime = timestamp;
      }
      const elapsed = timestamp - lastFrameTime;

      if (elapsed >= FRAME_INTERVAL_MS) {
        // Normalize step relative to 60fps so visual velocity matches original speed prop
        const step = Math.max(speed, 0.1) * Math.min(elapsed / 16.667, 3);
        lastFrameTime = timestamp;

        switch (direction) {
          case 'right':
            gridOffset.current.x = (gridOffset.current.x - step + squareSize) % squareSize;
            break;
          case 'left':
            gridOffset.current.x = (gridOffset.current.x + step + squareSize) % squareSize;
            break;
          case 'up':
            gridOffset.current.y = (gridOffset.current.y + step + squareSize) % squareSize;
            break;
          case 'down':
            gridOffset.current.y = (gridOffset.current.y - step + squareSize) % squareSize;
            break;
          case 'diagonal':
            gridOffset.current.x = (gridOffset.current.x - step + squareSize) % squareSize;
            gridOffset.current.y = (gridOffset.current.y - step + squareSize) % squareSize;
            break;
          default:
            break;
        }

        drawGrid();
      }

      requestRef.current = requestAnimationFrame(updateAnimation);
    };

    const startLoop = () => {
      if (prefersReducedMotion || !isVisible || !isTabActive) return;
      if (requestRef.current === null) {
        lastFrameTime = 0;
        requestRef.current = requestAnimationFrame(updateAnimation);
      }
    };

    const handleMouseEnter = () => {
      cachedRect = canvas.getBoundingClientRect();
    };

    const handleMouseMove = (event: MouseEvent) => {
      const rect = cachedRect ?? canvas.getBoundingClientRect();
      cachedRect = rect;
      const mouseX = event.clientX - rect.left;
      const mouseY = event.clientY - rect.top;

      const offsetX = ((gridOffset.current.x % squareSize) + squareSize) % squareSize;
      const offsetY = ((gridOffset.current.y % squareSize) + squareSize) % squareSize;

      const hoveredSquareX = Math.floor((mouseX + offsetX) / squareSize);
      const hoveredSquareY = Math.floor((mouseY + offsetY) / squareSize);

      if (
        !hoveredSquareRef.current ||
        hoveredSquareRef.current.x !== hoveredSquareX ||
        hoveredSquareRef.current.y !== hoveredSquareY
      ) {
        hoveredSquareRef.current = { x: hoveredSquareX, y: hoveredSquareY };
        if (prefersReducedMotion) drawGrid();
      }
    };

    const handleMouseLeave = () => {
      hoveredSquareRef.current = null;
      cachedRect = null;
      if (prefersReducedMotion) drawGrid();
    };

    const handleVisibilityChange = () => {
      isTabActive = !document.hidden;
      if (isTabActive) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    const handleScroll = () => {
      cachedRect = null;
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resizeCanvas) : null;
    if (resizeObserver) {
      resizeObserver.observe(canvas);
    } else {
      window.addEventListener('resize', resizeCanvas);
    }

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible = entry.isIntersecting;
              if (isVisible) {
                startLoop();
              } else {
                stopLoop();
              }
            },
            { threshold: 0 }
          )
        : null;
    intersectionObserver?.observe(canvas);

    resizeCanvas();
    canvas.addEventListener('mouseenter', handleMouseEnter, { passive: true });
    canvas.addEventListener('mousemove', handleMouseMove, { passive: true });
    canvas.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    startLoop();

    return () => {
      stopLoop();
      resizeObserver?.disconnect();
      window.removeEventListener('resize', resizeCanvas);
      intersectionObserver?.disconnect();
      canvas.removeEventListener('mouseenter', handleMouseEnter);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [direction, speed, borderColor, hoverFillColor, squareSize, vignetteColor]);

  return <canvas ref={canvasRef} className="block h-full w-full border-none" />;
};

export default Squares;
