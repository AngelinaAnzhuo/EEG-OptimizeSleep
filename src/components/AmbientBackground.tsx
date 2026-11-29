import { useApp } from '@/context/AppContext';

interface AmbientBackgroundProps {
  variant: 'home' | 'analytics' | 'smart' | 'profile';
}

const NIGHT_GLOW: Record<AmbientBackgroundProps['variant'], string> = {
  home: 'rgba(91,140,255,0.30), rgba(167,139,255,0.12)',
  analytics: 'rgba(167,139,255,0.28), rgba(244,114,208,0.12)',
  smart: 'rgba(45,212,191,0.26), rgba(91,140,255,0.14)',
  profile: 'rgba(167,139,255,0.24), rgba(91,140,255,0.12)',
};

export default function AmbientBackground({ variant }: AmbientBackgroundProps) {
  const { theme } = useApp();
  const isNight = theme === 'night';

  if (!isNight) {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-24 left-1/2 h-[300px] w-[420px] -translate-x-1/2 rounded-full opacity-70 blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(91,140,255,0.18), transparent 70%)' }}
        />
        <div className="absolute inset-0 bg-grid-day opacity-60" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-day-50 to-transparent" />
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute -top-24 left-1/2 h-[360px] w-[360px] -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: `radial-gradient(circle, ${NIGHT_GLOW[variant]})` }}
      />
      <div className="absolute left-[-60px] top-1/3 h-40 w-40 animate-breathe rounded-full bg-accent-blue/20 blur-3xl" />
      <div
        className="absolute right-[-50px] top-1/2 h-32 w-32 animate-breathe rounded-full bg-accent-pink/20 blur-3xl"
        style={{ animationDelay: '1.5s' }}
      />
      <div className="absolute inset-0 bg-grid-night opacity-40" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-night-950 to-transparent" />
    </div>
  );
}
