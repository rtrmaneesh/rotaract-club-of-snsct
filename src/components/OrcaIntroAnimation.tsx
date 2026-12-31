import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Waves, Sparkles, ChevronRight } from 'lucide-react';
import { CLUB_INFO } from '../data/clubData';
import ImageWithFallback from './ImageWithFallback';

interface OrcaIntroAnimationProps {
  onComplete: () => void;
  isReplay?: boolean;
}

export default function OrcaIntroAnimation({ onComplete, isReplay = false }: OrcaIntroAnimationProps) {
  const clubInfo = CLUB_INFO;
  const [phase, setPhase] = useState<number>(0); // 0: Abyss/First Ripple, 1: Orca Glide, 2: Countless Ripples, 3: ORCA Title Reveal, 4: Club Reveal, 5: Expanding Wave Transition
  const [progress, setProgress] = useState<number>(0);
  const [isSkipping, setIsSkipping] = useState<boolean>(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(Date.now());
  const orcaPosRef = useRef<{ x: number; y: number; angle: number; tailAngle: number; scale: number; opacity: number }>({
    x: -200,
    y: 0,
    angle: 0,
    tailAngle: 0,
    scale: 1,
    opacity: 0,
  });

  // Ripple state system
  interface Ripple {
    x: number;
    y: number;
    radius: number;
    maxRadius: number;
    opacity: number;
    speed: number;
    lineWidth: number;
    color: string;
  }
  const ripplesRef = useRef<Ripple[]>([]);

  const handleFinish = useCallback(() => {
    try {
      sessionStorage.setItem('rcsnsct_orca_intro_seen', 'true');
    } catch {
      // ignore in sandboxed environments
    }
    onComplete();
  }, [onComplete]);

  const handleSkip = useCallback(() => {
    setIsSkipping(true);
    setTimeout(() => {
      handleFinish();
    }, 400);
  }, [handleFinish]);

  // Handle keyboard ESC or Enter to skip
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        handleSkip();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleSkip]);

  // Check prefers-reduced-motion
  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // If reduced motion, show a very brief 1.5s fade
      const timer = setTimeout(() => {
        handleFinish();
      }, 1800);
      return () => clearTimeout(timer);
    }
  }, [handleFinish]);

  // Timeline driver
  useEffect(() => {
    const TOTAL_DURATION = 6800; // 6.8 seconds total for cinematic flow
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      const currentProgress = Math.min(100, (elapsed / TOTAL_DURATION) * 100);
      setProgress(currentProgress);

      if (elapsed < 1200) {
        setPhase(0); // Scene 1 & 2: Ocean abyss + First single ripple
      } else if (elapsed < 3200) {
        setPhase(1); // Scene 3: Orca swims across smoothly
      } else if (elapsed < 4400) {
        setPhase(2); // Scene 4: Tail creates expanding countless ripples
      } else if (elapsed < 5400) {
        setPhase(3); // Scene 5: ORCA Title + "One Ripple And Countless Action"
      } else if (elapsed < 6200) {
        setPhase(4); // Scene 6: Rotaract Club of SNS College of Technology branding
      } else if (elapsed < TOTAL_DURATION) {
        setPhase(5); // Scene 7: Smooth ripple wave expansion into homepage
      } else {
        clearInterval(interval);
        handleFinish();
      }
    }, 30);

    return () => clearInterval(interval);
  }, [handleFinish]);

  // Canvas Water Caustics and Ripple Physics Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Initial center ripple at 400ms
    setTimeout(() => {
      ripplesRef.current.push({
        x: width / 2,
        y: height / 2,
        radius: 5,
        maxRadius: Math.min(width, height) * 0.45,
        opacity: 0.8,
        speed: 1.8,
        lineWidth: 2,
        color: 'rgba(56, 189, 248, ', // sky-400
      });
      ripplesRef.current.push({
        x: width / 2,
        y: height / 2,
        radius: 0,
        maxRadius: Math.min(width, height) * 0.35,
        opacity: 0.6,
        speed: 1.4,
        lineWidth: 1.5,
        color: 'rgba(255, 255, 255, ',
      });
    }, 400);

    // Tail ripple generator during Orca transit (between 2.2s and 3.8s)
    const tailSpawnInterval = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      if (elapsed > 2000 && elapsed < 4200) {
        const orca = orcaPosRef.current;
        // spawn ripple at tail position
        const tailX = orca.x - Math.cos(orca.angle) * 70 * orca.scale;
        const tailY = orca.y - Math.sin(orca.angle) * 70 * orca.scale;

        ripplesRef.current.push({
          x: tailX,
          y: tailY,
          radius: 8,
          maxRadius: Math.min(width, height) * 0.55,
          opacity: 0.75,
          speed: 2.2 + Math.random() * 0.8,
          lineWidth: 1.5 + Math.random(),
          color: Math.random() > 0.4 ? 'rgba(56, 189, 248, ' : 'rgba(255, 255, 255, ',
        });

        // Countless secondary actions
        if (Math.random() > 0.5) {
          ripplesRef.current.push({
            x: tailX + (Math.random() - 0.5) * 40,
            y: tailY + (Math.random() - 0.5) * 40,
            radius: 4,
            maxRadius: Math.min(width, height) * 0.35,
            opacity: 0.5,
            speed: 1.6 + Math.random() * 0.6,
            lineWidth: 1.2,
            color: 'rgba(125, 211, 252, ',
          });
        }
      }
    }, 180);

    let frame = 0;

    const render = () => {
      frame++;
      ctx.clearRect(0, 0, width, height);

      const elapsed = Date.now() - startTimeRef.current;

      // 1. Deep Ocean Background Gradient
      const bgGrad = ctx.createRadialGradient(
        width / 2,
        height * 0.4,
        50,
        width / 2,
        height * 0.5,
        Math.max(width, height) * 0.85
      );
      bgGrad.addColorStop(0, '#04162e'); // Deep clear oceanic blue
      bgGrad.addColorStop(0.45, '#020d1c'); // Navy depths
      bgGrad.addColorStop(1, '#00050d'); // Oceanic midnight abyss
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Underwater Light Rays / Caustic Streams
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (let i = 0; i < 6; i++) {
        const rayAngle = -0.3 + (i * 0.12) + Math.sin(frame * 0.015 + i) * 0.03;
        const rayWidth = 90 + i * 25;
        const rayX = (width * 0.2) + (i * (width * 0.14));
        const rayGrad = ctx.createLinearGradient(rayX, 0, rayX + Math.tan(rayAngle) * height, height);
        const rayAlpha = (0.04 + Math.sin(frame * 0.02 + i * 1.5) * 0.02) * (elapsed < 6000 ? 1 : Math.max(0, (6800 - elapsed) / 800));
        rayGrad.addColorStop(0, `rgba(56, 189, 248, ${rayAlpha * 1.5})`);
        rayGrad.addColorStop(0.6, `rgba(14, 165, 233, ${rayAlpha * 0.8})`);
        rayGrad.addColorStop(1, 'rgba(2, 6, 23, 0)');

        ctx.fillStyle = rayGrad;
        ctx.beginPath();
        ctx.moveTo(rayX - rayWidth / 2, 0);
        ctx.lineTo(rayX + rayWidth / 2, 0);
        ctx.lineTo(rayX + rayWidth + Math.tan(rayAngle) * height, height);
        ctx.lineTo(rayX - rayWidth + Math.tan(rayAngle) * height, height);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // 3. Render Ripples
      for (let i = ripplesRef.current.length - 1; i >= 0; i--) {
        const r = ripplesRef.current[i];
        r.radius += r.speed;
        const life = 1 - r.radius / r.maxRadius;

        if (life <= 0) {
          ripplesRef.current.splice(i, 1);
          continue;
        }

        const alpha = life * r.opacity;
        ctx.save();
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `${r.color}${alpha})`;
        ctx.lineWidth = r.lineWidth * life + 0.5;
        ctx.stroke();

        // Inner harmonic crest
        if (r.radius > 25) {
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius * 0.88, 0, Math.PI * 2);
          ctx.strokeStyle = `${r.color}${alpha * 0.4})`;
          ctx.lineWidth = r.lineWidth * 0.7;
          ctx.stroke();
        }
        ctx.restore();
      }

      // 4. Update and Render ORCA Silhouette & Swimming Motion
      // Orca swims from bottom-left to upper-right in a majestic curved arc
      if (elapsed > 1100 && elapsed < 4800) {
        const orcaProgress = (elapsed - 1100) / 3400; // 0 to 1
        const scale = (width < 768 ? 0.75 : 1.1) * (0.85 + Math.sin(orcaProgress * Math.PI) * 0.25);
        
        // Parametric path: graceful upward swoop
        const startX = -120;
        const endX = width + 180;
        const currentX = startX + (endX - startX) * orcaProgress;
        
        const centerY = height * 0.52;
        const waveY = Math.sin(orcaProgress * Math.PI * 1.5) * (height * 0.14);
        const currentY = centerY - waveY;

        // Angle calculation for heading
        const nextProgress = orcaProgress + 0.01;
        const nextX = startX + (endX - startX) * nextProgress;
        const nextWaveY = Math.sin(nextProgress * Math.PI * 1.5) * (height * 0.14);
        const nextY = centerY - nextWaveY;
        const angle = Math.atan2(nextY - currentY, nextX - currentX);

        // Natural tail oscillation
        const tailFreq = 8;
        const tailOscillation = Math.sin(orcaProgress * tailFreq * Math.PI) * 0.24;

        // Opacity fade in and fade out
        let opacity = 1;
        if (orcaProgress < 0.15) {
          opacity = orcaProgress / 0.15;
        } else if (orcaProgress > 0.82) {
          opacity = (1 - orcaProgress) / 0.18;
        }

        orcaPosRef.current = {
          x: currentX,
          y: currentY,
          angle,
          tailAngle: tailOscillation,
          scale,
          opacity,
        };

        // Draw the Orca on canvas with clean crisp vector aesthetics
        drawOrca(ctx, currentX, currentY, angle, tailOscillation, scale, opacity);
      }

      // 5. Final transition iris wave
      if (elapsed > 6000) {
        const transProgress = (elapsed - 6000) / 800; // 0 to 1
        const maxWaveRadius = Math.hypot(width, height);
        const currentWaveRadius = maxWaveRadius * Math.pow(transProgress, 1.4);

        ctx.save();
        ctx.beginPath();
        ctx.arc(width / 2, height / 2, currentWaveRadius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${transProgress * 0.95})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(width / 2, height / 2, currentWaveRadius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(56, 189, 248, ${1 - transProgress})`;
        ctx.lineWidth = 12 * (1 - transProgress);
        ctx.stroke();
        ctx.restore();
      }

      animationFrameRef.current = requestAnimationFrame(render);
    };

    animationFrameRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearInterval(tailSpawnInterval);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  // Professional Anatomical & Stylized Vector Drawing of the ORCA
  const drawOrca = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    angle: number,
    tailAngle: number,
    scale: number,
    opacity: number
  ) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);
    ctx.globalAlpha = Math.max(0, Math.min(1, opacity));

    // Underwater ambient glow around orca
    ctx.save();
    ctx.shadowColor = 'rgba(56, 189, 248, 0.45)';
    ctx.shadowBlur = 24;
    ctx.restore();

    // 1. Black Dorsal Body
    ctx.beginPath();
    ctx.fillStyle = '#060a12'; // Deep lustrous onyx
    ctx.strokeStyle = '#38bdf8'; // Sky blue edge rim light
    ctx.lineWidth = 1.2;

    // Snout / Head
    ctx.moveTo(85, 0);
    // Forehead and blowhole curve
    ctx.bezierCurveTo(80, -18, 50, -28, 20, -28);
    // Dorsal Fin Base & Tall Dorsal Fin (Iconic Male/Apex Dorsal Fin)
    ctx.lineTo(5, -28);
    ctx.bezierCurveTo(0, -65, -8, -75, -15, -78); // Dorsal tip
    ctx.bezierCurveTo(-14, -50, -10, -32, -18, -25); // Back edge of dorsal fin
    // Spine to Fluke / Tail Stock
    ctx.bezierCurveTo(-45, -22, -80, -14 + tailAngle * 25, -115, -6 + tailAngle * 45);
    // Upper Tail Fluke
    ctx.bezierCurveTo(-130, -35 + tailAngle * 50, -145, -38 + tailAngle * 50, -142, -22 + tailAngle * 50);
    // Fluke Notch
    ctx.bezierCurveTo(-132, -10 + tailAngle * 48, -128, 0 + tailAngle * 45, -132, 5 + tailAngle * 48);
    // Lower Tail Fluke
    ctx.bezierCurveTo(-145, 22 + tailAngle * 50, -130, 35 + tailAngle * 50, -115, 8 + tailAngle * 45);
    // Ventral Lower Tail Stock to Pectoral
    ctx.bezierCurveTo(-75, 14 + tailAngle * 25, -45, 24, -15, 26);
    // Pectoral Fin (Paddle shaped)
    ctx.bezierCurveTo(-5, 45, 10, 58, 22, 55);
    ctx.bezierCurveTo(28, 48, 22, 35, 25, 24);
    // Throat & Lower Jaw
    ctx.bezierCurveTo(55, 22, 75, 14, 85, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 2. Grey/Ice Saddle Patch behind Dorsal Fin
    ctx.beginPath();
    ctx.fillStyle = 'rgba(148, 163, 184, 0.4)'; // Slate light saddle
    ctx.moveTo(-16, -24);
    ctx.bezierCurveTo(-25, -24, -38, -18, -42, -12);
    ctx.bezierCurveTo(-36, -6, -22, -10, -16, -18);
    ctx.closePath();
    ctx.fill();

    // 3. Signature White Eye Patch (Oval above & behind eye)
    ctx.beginPath();
    ctx.fillStyle = '#ffffff';
    ctx.ellipse(48, -12, 14, 6.5, 0.15, 0, Math.PI * 2);
    ctx.fill();

    // 4. White Ventral Underbelly & Chin
    ctx.beginPath();
    ctx.fillStyle = '#ffffff';
    ctx.moveTo(82, 0);
    ctx.bezierCurveTo(72, 10, 55, 16, 35, 18);
    ctx.bezierCurveTo(20, 19, -5, 16, -25, 14);
    // White belly flank lobe
    ctx.bezierCurveTo(-45, 12, -65, 8 + tailAngle * 10, -85, 3 + tailAngle * 20);
    ctx.bezierCurveTo(-65, -3 + tailAngle * 10, -40, 2, -15, 6);
    ctx.bezierCurveTo(15, 8, 45, 5, 82, 0);
    ctx.closePath();
    ctx.fill();

    // 5. Delicate Eye dot
    ctx.beginPath();
    ctx.fillStyle = '#0f172a';
    ctx.arc(62, -2, 2.2, 0, Math.PI * 2);
    ctx.fill();

    // 6. Subtle Water Shimmer stream off the fins
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.6)';
    ctx.lineWidth = 1;
    ctx.moveTo(82, -2);
    ctx.quadraticCurveTo(30, -32, -12, -74);
    ctx.stroke();

    ctx.restore();
  };

  return (
    <div
      id="orca-intro-overlay"
      className={`fixed inset-0 z-50 overflow-hidden flex items-center justify-center select-none transition-opacity duration-500 ${
        isSkipping ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{ backgroundColor: '#020617' }}
      aria-label="ORCA Signature Opening Animation"
    >
      {/* Background Interactive Water Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

      {/* Top Bar: Skip & Soundless Indicator */}
      <div className="absolute top-4 sm:top-6 inset-x-4 sm:inset-x-8 flex items-center justify-between z-30 pointer-events-auto">
        
        {/* Subtle Club Watermark Tag */}
        <div className="inline-flex items-center gap-2 bg-slate-950/70 border border-slate-800 text-sky-400 text-xs px-3.5 py-1.5 rounded-full backdrop-blur-md">
          <Waves className="w-3.5 h-3.5 animate-pulse" />
          <span className="font-bold tracking-widest text-[11px] uppercase">RCSNSCT • Signature Identity</span>
        </div>

        {/* Skip Intro Button */}
        <button
          id="skip-orca-intro-btn"
          onClick={handleSkip}
          className="group flex items-center gap-2 bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-full border border-slate-700 hover:border-sky-400 transition-all cursor-pointer backdrop-blur-md shadow-lg"
          title="Skip to Homepage"
        >
          <span>Skip Intro</span>
          <ChevronRight className="w-4 h-4 text-sky-400 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      {/* Centered Typography & Brand Reveal Content */}
      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center justify-center min-h-[50vh]">
        
        {/* Scene 2 Sub-headline: The First Ripple (0.4s to 2.4s) */}
        {phase === 0 && (
          <div className="space-y-3 animate-in fade-in zoom-in-95 duration-1000">
            <div className="w-12 h-12 mx-auto rounded-full bg-sky-500/10 border border-sky-400/30 flex items-center justify-center shadow-lg shadow-sky-500/20">
              <div className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-ping"></div>
            </div>
            <div className="text-sky-300/80 text-xs sm:text-sm uppercase tracking-[0.3em] font-extrabold">
              One Ripple
            </div>
            <p className="text-slate-400 text-xs font-medium max-w-xs mx-auto">
              Every transformative movement begins with a singular courageous action.
            </p>
          </div>
        )}

        {/* Scene 3: Orca Movement (1.2s to 3.2s) - Visual is primarily rendered by the canvas engine */}
        {phase === 1 && (
          <div className="animate-in fade-in duration-700 pointer-events-none">
            <div className="text-[11px] sm:text-xs text-sky-400/90 uppercase tracking-[0.35em] font-black drop-shadow-md">
              Strength • Purpose • Leadership
            </div>
          </div>
        )}

        {/* Scene 4: Countless Ripples Spreading (3.2s to 4.2s) */}
        {phase === 2 && (
          <div className="space-y-2 animate-in fade-in zoom-in-95 duration-700">
            <div className="inline-flex items-center gap-2 text-sky-300 text-xs sm:text-sm uppercase tracking-[0.25em] font-extrabold bg-sky-950/60 border border-sky-500/30 px-4 py-1.5 rounded-full backdrop-blur-xs">
              <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              <span>Countless Actions</span>
            </div>
            <div className="text-white text-base sm:text-lg font-bold tracking-tight text-slate-200">
              One ripple inspires the next.
            </div>
          </div>
        )}

        {/* Scene 5 & 6: The Full Signature ORCA & Rotaract Emblem Reveal (4.2s to 6.8s) */}
        {(phase >= 3) && (
          <div className="space-y-4 sm:space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            
            {/* The Signature ORCA Official Logo Graphic matching the Club Insignia */}
            <div className="relative inline-block w-full max-w-3xl mx-auto">
              <div className="bg-slate-900/90 border border-slate-700/80 rounded-2xl p-4 sm:p-6 shadow-2xl space-y-4">
                
                {/* Official Logo Image */}
                <div className="w-full flex items-center justify-center p-2">
                  <ImageWithFallback
                    src={clubInfo.logoUrl || "/assets/rotaract-official-logo.png"}
                    fallbackSrc="/assets/logo.png"
                    alt="Rotaract Club of SNS College of Technology Official Logo"
                    className="w-full max-w-2xl h-auto object-contain mx-auto rounded-xl bg-white p-3 sm:p-6 shadow-lg"
                  />
                </div>

              </div>
            </div>

            {/* Core Values Pill */}
            <div className="pt-1 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs text-slate-300 font-medium">
              <span className="flex items-center gap-1.5 text-white font-bold bg-slate-900/80 px-3 py-1 rounded-full border border-slate-800">
                <span className="w-2 h-2 rounded-full bg-sky-400"></span>
                Connect
              </span>
              <span className="text-slate-600">•</span>
              <span className="flex items-center gap-1.5 text-white font-bold bg-slate-900/80 px-3 py-1 rounded-full border border-slate-800">
                <span className="w-2 h-2 rounded-full bg-sky-400"></span>
                Serve
              </span>
              <span className="text-slate-600">•</span>
              <span className="flex items-center gap-1.5 text-white font-bold bg-slate-900/80 px-3 py-1 rounded-full border border-slate-800">
                <span className="w-2 h-2 rounded-full bg-sky-400"></span>
                Lead
              </span>
            </div>

          </div>
        )}

      </div>

      {/* Bottom Progress Bar */}
      <div className="absolute bottom-0 inset-x-0 h-1 bg-slate-900 z-30">
        <div
          className="h-full bg-gradient-to-r from-sky-500 via-sky-300 to-white transition-all duration-75"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Bottom Instruction Note */}
      <div className="absolute bottom-4 inset-x-0 text-center text-[10px] text-slate-500 pointer-events-none font-mono-code">
        Press ESC or click Skip to enter immediately
      </div>
    </div>
  );
}
