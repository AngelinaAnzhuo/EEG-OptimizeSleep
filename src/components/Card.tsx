import { useApp } from '@/context/AppContext';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export default function Card({ children, className = '', style }: CardProps) {
  const { theme } = useApp();
  const isNight = theme === 'night';
  return (
    <div
      style={style}
      className={`rounded-3xl border p-5 transition-colors ${
        isNight ? 'glass-night border-white/10' : 'glass-day border-day-200'
      } ${className}`}
    >
      {children}
    </div>
  );
}

interface TextProps {
  children: React.ReactNode;
  className?: string;
}

export function Heading({ children, className = '' }: TextProps) {
  const { theme } = useApp();
  return (
    <h2 className={`text-[15px] font-semibold ${theme === 'night' ? 'text-white' : 'text-day-600'} ${className}`}>
      {children}
    </h2>
  );
}

export function SubText({ children, className = '' }: TextProps) {
  const { theme } = useApp();
  return (
    <p className={`text-xs ${theme === 'night' ? 'text-white/45' : 'text-day-400'} ${className}`}>{children}</p>
  );
}
