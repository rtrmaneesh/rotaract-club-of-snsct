import { motion } from 'motion/react';

interface CinematicProgressBarProps {
  isNavigating: boolean;
  progress: number;
}

export default function CinematicProgressBar({ isNavigating, progress }: CinematicProgressBarProps) {
  if (!isNavigating && progress === 0) return null;

  return (
    <div
      id="cinematic-progress-bar-container"
      className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent pointer-events-none"
    >
      <motion.div
        className="h-full bg-[#002855]"
        initial={{ width: '0%', opacity: 1 }}
        animate={{
          width: `${progress}%`,
          opacity: progress >= 100 ? 0 : 1,
        }}
        transition={{
          width: { duration: 0.16, ease: [0.22, 1, 0.36, 1] },
          opacity: { duration: 0.2, delay: progress >= 100 ? 0.08 : 0 },
        }}
      />
    </div>
  );
}
