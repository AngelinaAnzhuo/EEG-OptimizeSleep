import { Signal, Wifi, BatteryMedium } from 'lucide-react';
import { useApp } from '@/context/AppContext';

const NOW = new Date();
const TIME = NOW.toLocaleTimeString('en-US', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

export default function StatusBar() {
  const { theme } = useApp();
  const color = theme === 'night' ? 'text-white' : 'text-day-600';
  const sub = theme === 'night' ? 'text-white/90' : 'text-day-600/80';

  return (
    <div className={`flex items-center justify-between px-7 pt-3 ${color}`}>
      <span className="text-[15px] font-semibold tracking-tight tabular-nums">{TIME}</span>
      <div className={`flex items-center gap-1.5 ${sub}`}>
        <Signal className="h-[15px] w-[15px]" strokeWidth={2.4} />
        <Wifi className="h-[15px] w-[15px]" strokeWidth={2.4} />
        <BatteryMedium className="h-[17px] w-[17px]" strokeWidth={2.2} />
      </div>
    </div>
  );
}
