import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface OrcaDivingLoaderProps {
  onComplete: () => void;
}

interface RippleRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  speed: number;
}

const DURATION = 2100;

export default function OrcaDivingLoader({ onComplete }: OrcaDivingLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const startTimeRef = useRef<number>(Date.now());
  const rafRef = useRef<number | null>(null);
  const ripplesRef = useRef<RippleRing[]>([]);
  const splashedRef = useRef(false);
  const finishedRef = useRef(false);

  const handleFinish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setIsExiting(true);
    setTimeout(() => {
      onComplete();
    }, 360);
  }, [onComplete]);

  // Allow skipping via Escape, Space, or Enter
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        handleFinish();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleFinish]);

  // Progress updater
  useEffect(() => {
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      const pct = Math.min(100, Math.round((elapsed / DURATION) * 100));
      setProgress(pct);

      if (elapsed >= DURATION) {
        clearInterval(interval);
        handleFinish();
      }
    }, 24);

    return () => clearInterval(interval);
  }, [handleFinish]);

  // Minimal hairline diving orca & concentric ripple animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = 420;
    const height = 160;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const waterY = 104;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const drawMinimalOrca = (
      x: number,
      y: number,
      angle: number,
      tailOffset: number,
      scale: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(scale, scale);

      // Clean monochrome Rotaract Navy silhouette
      ctx.beginPath();
      ctx.fillStyle = '#002855';

      // Snout tip
      ctx.moveTo(90, 0);
      // Forehead & blowhole curve
      ctx.bezierCurveTo(85, -20, 55, -30, 25, -30);
      // Tall dorsal fin
      ctx.lineTo(8, -30);
      ctx.bezierCurveTo(2, -74, -8, -84, -16, -86);
      ctx.bezierCurveTo(-14, -56, -10, -36, -18, -26);
      // Spine to tail stock
      ctx.bezierCurveTo(-50, -22, -85, -14 + tailOffset * 18, -125, -6 + tailOffset * 30);
      // Upper fluke
      ctx.bezierCurveTo(-140, -36 + tailOffset * 34, -158, -40 + tailOffset * 34, -152, -22 + tailOffset * 34);
      // Fluke notch
      ctx.bezierCurveTo(-142, -9 + tailOffset * 32, -138, tailOffset * 30, -142, 6 + tailOffset * 32);
      // Lower fluke
      ctx.bezierCurveTo(-158, 22 + tailOffset * 34, -140, 36 + tailOffset * 34, -125, 8 + tailOffset * 30);
      // Lower tail stock
      ctx.bezierCurveTo(-85, 14 + tailOffset * 18, -50, 24, -18, 28);
      // Pectoral fin
      ctx.bezierCurveTo(-8, 48, 8, 60, 22, 56);
      ctx.bezierCurveTo(28, 48, 22, 35, 26, 24);
      // Throat & lower jaw
      ctx.bezierCurveTo(58, 22, 80, 14, 90, 0);
      ctx.closePath();
      ctx.fill();

      // Clean white eye patch
      ctx.beginPath();
      ctx.fillStyle = '#FAFAF8';
      ctx.ellipse(50, -12, 14, 6.5, 0.12, 0, Math.PI * 2);
      ctx.fill();

      // Clean white ventral curve
      ctx.beginPath();
      ctx.fillStyle = '#FAFAF8';
      ctx.moveTo(86, 1);
      ctx.bezierCurveTo(72, 12, 52, 17, 28, 18);
      ctx.bezierCurveTo(10, 18, -12, 15, -34, 12);
      ctx.bezierCurveTo(-16, 8, 16, 7, 86, 1);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    };

    const spawnRipples = (rx: number) => {
      for (let i = 0; i < 3; i++) {
        ripplesRef.current.push({
          x: rx,
          y: waterY,
          radius: 6 + i * 12,
          maxRadius: 110 + i * 24,
          alpha: 0.45 - i * 0.1,
          speed: 1.6 + i * 0.25,
        });
      }
    };

    const render = () => {
      const elapsed = Date.now() - startTimeRef.current;
      const t = Math.min(1, elapsed / (DURATION * 0.92));

      ctx.clearRect(0, 0, width, height);

      // Hairline horizon line
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(28, waterY);
      ctx.lineTo(width - 28, waterY);
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.12)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      if (prefersReduced) {
        drawMinimalOrca(width / 2 + 8, waterY - 12, 0, 0, 0.38);
        return;
      }

      // Smooth arc path: emerge left -> crest center -> dive right
      const startX = 62;
      const apexX = width * 0.49;
      const endX = width - 58;
      const startY = waterY + 26;
      const apexY = 38;
      const endY = waterY + 34;

      let ox = startX;
      let oy = startY;
      let angle = -0.35;
      const tailOffset = Math.sin(elapsed * 0.01) * 0.14;

      if (t < 0.5) {
        const u = t / 0.5;
        const ease = 1 - Math.pow(1 - u, 1.35);
        const cx = 128;
        const cy = 22;
        const inv = 1 - ease;
        ox = inv * inv * startX + 2 * inv * ease * cx + ease * ease * apexX;
        oy = inv * inv * startY + 2 * inv * ease * cy + ease * ease * apexY;
        const dx = 2 * inv * (cx - startX) + 2 * ease * (apexX - cx);
        const dy = 2 * inv * (cy - startY) + 2 * ease * (apexY - cy);
        angle = Math.atan2(dy, dx);
      } else {
        const u = (t - 0.5) / 0.5;
        const ease = Math.pow(u, 1.15);
        const cx = width * 0.72;
        const cy = 28;
        const inv = 1 - ease;
        ox = inv * inv * apexX + 2 * inv * ease * cx + ease * ease * endX;
        oy = inv * inv * apexY + 2 * inv * ease * cy + ease * ease * endY;
        const dx = 2 * inv * (cx - apexX) + 2 * ease * (endX - cx);
        const dy = 2 * inv * (cy - apexY) + 2 * ease * (endY - cy);
        angle = Math.atan2(dy, dx);

        if (u > 0.36 && !splashedRef.current) {
          splashedRef.current = true;
          spawnRipples(ox + 12);
        }
      }

      // Trigger subtle emerge ripple at start
      if (elapsed > 140 && elapsed < 180 && ripplesRef.current.length === 0) {
        spawnRipples(112);
      }

      // Clip above water gently so dive feels submerged below the horizon
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, width, waterY + 2);
      ctx.clip();
      drawMinimalOrca(ox, oy, angle, tailOffset, 0.36);
      ctx.restore();

      // Draw faint submerged silhouette below waterline
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, waterY + 2, width, height - waterY);
      ctx.clip();
      ctx.globalAlpha = 0.14;
      drawMinimalOrca(ox, oy, angle, tailOffset, 0.36);
      ctx.restore();

      // Expanding minimal hairline ripples
      for (let i = ripplesRef.current.length - 1; i >= 0; i--) {
        const r = ripplesRef.current[i];
        r.radius += r.speed;
        const life = 1 - r.radius / r.maxRadius;
        if (life <= 0) {
          ripplesRef.current.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(r.x, r.y, r.radius, r.radius * 0.2, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0, 40, 85, ${life * r.alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }

      if (elapsed < DURATION + 200) {
        rafRef.current = requestAnimationFrame(render);
      }
    };

    rafRef.current = requestAnimationFrame(render);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          id="orca-diving-loader-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-[#FAFAF8] flex flex-col items-center justify-center px-6 select-none"
          role="status"
          aria-label="Loading Rotaract Club of SNS College of Technology"
        >
          {/* Quiet Skip Control */}
          <button
            type="button"
            onClick={handleFinish}
            className="absolute top-6 right-6 text-xs font-medium text-slate-400 hover:text-[#002855] transition-colors cursor-pointer"
          >
            Skip
          </button>

          {/* Centered Minimal Composition */}
          <div className="flex flex-col items-center text-center max-w-md w-full">
            <canvas
              ref={canvasRef}
              className="w-[320px] sm:w-[420px] h-[122px] sm:h-[160px]"
              aria-hidden="true"
            />

            <div className="mt-2 space-y-1">
              <div className="text-xl sm:text-2xl font-bold tracking-[0.28em] text-[#002855] pl-[0.28em]">
                ORCA
              </div>
              <p className="text-xs sm:text-sm text-slate-500">
                One Ripple And Countless Action
              </p>
            </div>

            {/* Hairline Progress Bar */}
            <div className="mt-8 w-44 h-[2px] bg-slate-200 overflow-hidden rounded-full">
              <div
                className="h-full bg-[#002855] transition-[width] duration-75 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="mt-4 text-[11px] uppercase tracking-[0.14em] text-slate-400">
              Rotaract Club of SNS College of Technology
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
