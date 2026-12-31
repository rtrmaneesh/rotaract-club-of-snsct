import { useState, useEffect } from 'react';
import { parseEventDate, getCountdown, CountdownResult } from '../utils/dateTimer';
import { Clock } from 'lucide-react';

interface EventCountdownTimerProps {
  date: string;
  time?: string;
  variant?: 'full' | 'compact' | 'inline' | 'card';
  showLabels?: boolean;
  onExpire?: () => void;
  className?: string;
}

export default function EventCountdownTimer({
  date,
  time,
  variant = 'compact',
  showLabels = true,
  onExpire,
  className = '',
}: EventCountdownTimerProps) {
  const targetDate = parseEventDate(date, time);
  const [countdown, setCountdown] = useState<CountdownResult>(() => getCountdown(targetDate));

  useEffect(() => {
    const currentCountdown = getCountdown(targetDate);
    setCountdown(currentCountdown);

    if (currentCountdown.isExpiredPast24Hours && onExpire) {
      onExpire();
    }

    const interval = setInterval(() => {
      const updated = getCountdown(targetDate);
      setCountdown(updated);
      if (updated.isExpiredPast24Hours && onExpire) {
        onExpire();
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [date, time, onExpire]);

  // Automatically remove countdown 24 hours after the event ends
  if (countdown.isExpiredPast24Hours) {
    return null;
  }

  const pad = (n: number) => String(n).padStart(2, '0');

  if (countdown.isLiveNow) {
    return (
      <span className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-rose-700 ${className}`}>
        <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
        <span>Happening Now</span>
      </span>
    );
  }

  if (countdown.isPast) {
    return (
      <span className={`inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 ${className}`}>
        <Clock className="w-3.5 h-3.5" />
        <span>Concluded ({countdown.hoursSinceConclusion}h ago)</span>
      </span>
    );
  }

  if (variant === 'card' || variant === 'compact') {
    const units = [
      { label: 'D', value: pad(countdown.days) },
      { label: 'H', value: pad(countdown.hours) },
      { label: 'M', value: pad(countdown.minutes) },
      { label: 'S', value: pad(countdown.seconds) },
    ];
    return (
      <div className={`inline-flex items-center gap-1.5 font-mono-code tabular-nums ${className}`}>
        {units.map((unit, idx) => (
          <div key={unit.label} className="inline-flex items-center gap-1.5">
            <div className="bg-slate-900 text-white px-2 py-1 rounded text-xs font-bold leading-none min-w-[34px] text-center">
              {unit.value}
              <span className="text-[9px] text-slate-400 ml-0.5 font-sans font-medium">{unit.label}</span>
            </div>
            {idx < units.length - 1 && <span className="text-slate-400 text-xs font-bold">:</span>}
          </div>
        ))}
      </div>
    );
  }

  if (variant === 'inline') {
    return (
      <span className={`inline-flex items-center gap-1.5 font-mono-code tabular-nums text-xs font-semibold text-[#002855] ${className}`}>
        <Clock className="w-3.5 h-3.5 text-slate-500" />
        <span>
          {countdown.days > 0 ? `${countdown.days}d ` : ''}
          {pad(countdown.hours)}h {pad(countdown.minutes)}m {pad(countdown.seconds)}s
        </span>
      </span>
    );
  }

  return (
    <div className={`grid grid-cols-4 gap-3 text-center ${className}`}>
      {[
        { label: 'Days', value: pad(countdown.days) },
        { label: 'Hours', value: pad(countdown.hours) },
        { label: 'Mins', value: pad(countdown.minutes) },
        { label: 'Secs', value: pad(countdown.seconds) },
      ].map((unit) => (
        <div key={unit.label} className="border border-slate-200 bg-white rounded-lg py-3 px-2">
          <div className="font-mono-code tabular-nums text-2xl font-bold text-slate-950 leading-none">
            {unit.value}
          </div>
          {showLabels && (
            <div className="text-[11px] uppercase tracking-wider text-slate-500 mt-1.5 font-medium">
              {unit.label}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
