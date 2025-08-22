import React from 'react';

interface TimerProps {
  timeLeft: number;
  totalTime: number;
}

const Timer: React.FC<TimerProps> = ({ timeLeft, totalTime }) => {
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const progress = totalTime > 0 ? timeLeft / totalTime : 0;
  const offset = circumference * (1 - progress);

  const getCircleColor = () => {
    if (progress > 0.5) return 'stroke-green-400';
    if (progress > 0.25) return 'stroke-yellow-400';
    return 'stroke-red-500';
  };

  return (
    <div className="relative w-16 h-16 flex items-center justify-center">
      <svg className="absolute w-full h-full" viewBox="0 0 60 60">
        <circle
          cx="30"
          cy="30"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          className="text-slate-700"
        />
        <circle
          cx="30"
          cy="30"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          transform="rotate(-90 30 30)"
          className={`transition-all duration-500 ${timeLeft > 0 ? 'ease-linear' : ''} ${getCircleColor()}`}
          style={{ strokeDasharray: circumference, strokeDashoffset: offset }}
        />
      </svg>
      <span className={`text-xl font-bold ${getCircleColor()}`}>{timeLeft}</span>
    </div>
  );
};

export default Timer;
