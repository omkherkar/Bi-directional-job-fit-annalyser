import { getScoreColor } from '@/lib/matching-engine';
import { motion } from 'framer-motion';

interface ScoreCircleProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
}

const sizes = {
  sm: { container: 'w-14 h-14', text: 'text-sm', stroke: 3 },
  md: { container: 'w-20 h-20', text: 'text-lg', stroke: 4 },
  lg: { container: 'w-28 h-28', text: 'text-2xl', stroke: 5 },
};

const ScoreCircle = ({ score, size = 'md' }: ScoreCircleProps) => {
  const color = getScoreColor(score);
  const s = sizes[size];
  const radius = size === 'lg' ? 48 : size === 'md' ? 34 : 24;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const svgSize = radius * 2 + s.stroke * 2;

  const colorMap = {
    high: 'stroke-score-high',
    medium: 'stroke-score-medium',
    low: 'stroke-score-low',
  };

  const textColorMap = {
    high: 'text-score-high',
    medium: 'text-score-medium',
    low: 'text-score-low',
  };

  return (
    <div className={`${s.container} relative flex items-center justify-center`}>
      <svg width={svgSize} height={svgSize} className="absolute -rotate-90">
        <circle
          cx={svgSize / 2}
          cy={svgSize / 2}
          r={radius}
          fill="none"
          stroke="hsl(var(--border))"
          strokeWidth={s.stroke}
        />
        <motion.circle
          cx={svgSize / 2}
          cy={svgSize / 2}
          r={radius}
          fill="none"
          className={colorMap[color]}
          strokeWidth={s.stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </svg>
      <span className={`${s.text} font-display font-bold ${textColorMap[color]}`}>
        {score}%
      </span>
    </div>
  );
};

export default ScoreCircle;
