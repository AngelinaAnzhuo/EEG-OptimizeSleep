import { useApp } from '@/context/AppContext';

interface ToggleProps {
  on: boolean;
  onClick: () => void;
  size?: 'sm' | 'md';
}

export default function Toggle({ on, onClick, size = 'md' }: ToggleProps) {
  const { theme } = useApp();
  const isNight = theme === 'night';
  const dims = size === 'sm' ? { w: 'w-9', h: 'h-5', knob: 'h-4 w-4', on: 'left-[18px]', off: 'left-0.5' } : { w: 'w-11', h: 'h-6', knob: 'h-5 w-5', on: 'left-[22px]', off: 'left-0.5' };

  return (
    <button
      onClick={onClick}
      role="switch"
      aria-checked={on}
      className={`relative ${dims.h} ${dims.w} shrink-0 rounded-full transition-colors duration-300 ${
        on
          ? 'bg-gradient-to-r from-accent-cyan to-accent-blue'
          : isNight
            ? 'bg-white/12'
            : 'bg-day-300'
      }`}
    >
      <span
        className={`absolute top-0.5 ${dims.knob} rounded-full ${
          isNight ? 'bg-white' : 'bg-white'
        } shadow-md transition-all duration-300 ${on ? dims.on : dims.off}`}
      />
    </button>
  );
}
