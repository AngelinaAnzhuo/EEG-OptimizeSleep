import { useState } from 'react';
import {
  User, CakeSlice, ShieldCheck, LifeBuoy, Bookmark, Info, ChevronRight, Crown, LogOut, Sparkles,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import Card from '@/components/Card';
import LoginModal from '@/components/LoginModal';

export default function ProfilePage() {
  const { t, theme } = useApp();
  const isNight = theme === 'night';
  const [showLogin, setShowLogin] = useState(false);
  const sub = isNight ? 'text-white/45' : 'text-day-400';
  const title = isNight ? 'text-white' : 'text-day-600';

  const rows: { icon: typeof User; iconColor: string; bg: string; titleKey: string; subKey: string }[] = [
    { icon: CakeSlice, iconColor: 'text-accent-cyan', bg: 'from-accent-cyan/25 to-accent-blue/12', titleKey: 'profile.userData', subKey: 'profile.userDataSub' },
    { icon: ShieldCheck, iconColor: 'text-accent-purple', bg: 'from-accent-purple/25 to-accent-pink/12', titleKey: 'profile.guardian', subKey: 'profile.guardianSub' },
    { icon: LifeBuoy, iconColor: 'text-accent-blue', bg: 'from-accent-blue/25 to-accent-cyan/12', titleKey: 'profile.support', subKey: 'profile.supportSub' },
    { icon: Bookmark, iconColor: 'text-accent-pink', bg: 'from-accent-pink/25 to-accent-purple/12', titleKey: 'profile.saved', subKey: 'profile.savedSub' },
  ];

  return (
    <div className="flex flex-col gap-4 px-5 pb-4 pt-1">
      <header className="animate-slideUp">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-purple/80">{t('profile.account')}</p>
        <h1 className={`mt-2 font-display text-[22px] font-semibold ${title}`}>{t('profile.title')}</h1>
      </header>

      {/* Profile header */}
      <Card className="animate-slideUp" style={{ animationDelay: '60ms' }}>
        <div className="flex items-center gap-4">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-accent-purple to-accent-blue">
            <div className="absolute inset-0 flex items-center justify-center">
              <User className="h-7 w-7 text-white" strokeWidth={2} />
            </div>
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-amber-500 ring-2 ring-night-900">
              <Crown className="h-3 w-3 text-white" strokeWidth={2.4} />
            </span>
          </div>
          <div className="flex-1">
            <p className={`text-[17px] font-semibold ${title}`}>Alex Chen / 陈溪</p>
            <p className={`text-xs ${sub}`}>{t('profile.plan')}</p>
            <div className="mt-2 flex gap-2">
              <span className="rounded-full bg-accent-cyan/15 px-2.5 py-0.5 text-[11px] font-medium text-accent-cyan">Pro</span>
              <span className={`rounded-full px-2.5 py-0.5 text-[11px] ${isNight ? 'bg-white/8 text-white/60' : 'bg-day-200/60 text-day-500'}`}>42 {t('brand.tag')} days</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Settings list */}
      <Card className="animate-slideUp overflow-hidden p-2" style={{ animationDelay: '120ms' }}>
        <div className="flex flex-col">
          {rows.map((r, i) => {
            const Icon = r.icon;
            return (
              <button
                key={r.titleKey}
                className={`group flex items-center gap-3 rounded-2xl px-3 py-3 text-left transition-colors ${isNight ? 'hover:bg-white/5' : 'hover:bg-day-100/60'}`}
                style={{ borderTop: i === 0 ? 'none' : isNight ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(203,213,230,0.4)' }}
              >
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${r.bg}`}>
                  <Icon className={`h-4 w-4 ${r.iconColor}`} strokeWidth={2.2} />
                </span>
                <span className="flex-1">
                  <span className={`block text-sm font-medium ${title}`}>{t(r.titleKey)}</span>
                  <span className={`block text-xs ${sub}`}>{t(r.subKey)}</span>
                </span>
                <ChevronRight className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 ${isNight ? 'text-white/35' : 'text-day-300'}`} />
              </button>
            );
          })}
        </div>
      </Card>

      {/* Version row */}
      <Card className="animate-slideUp flex items-center justify-between p-4" style={{ animationDelay: '180ms' }}>
        <div className="flex items-center gap-3">
          <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${isNight ? 'bg-white/5' : 'bg-day-200/50'}`}>
            <Info className={`h-4 w-4 ${isNight ? 'text-white/50' : 'text-day-400'}`} strokeWidth={2.2} />
          </span>
          <span className={`text-sm ${title}`}>{t('profile.version')}</span>
        </div>
        <span className={`text-xs ${sub}`}>{t('profile.versionVal')}</span>
      </Card>

      {/* Onboarding / login trigger */}
      <button
        onClick={() => setShowLogin(true)}
        className="flex animate-slideUp items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-accent-blue to-accent-purple py-3.5 text-sm font-semibold text-white transition-transform hover:scale-[1.01] active:scale-[0.99]"
        style={{ animationDelay: '240ms' }}
      >
        <Sparkles className="h-4 w-4" strokeWidth={2.2} />
        {t('login.welcome')}
      </button>

      {/* Sign out */}
      <button
        className={`flex animate-slideUp items-center justify-center gap-2 rounded-2xl py-3 text-sm font-medium transition-colors ${isNight ? 'bg-white/5 text-white/55 hover:bg-white/8' : 'bg-day-200/50 text-day-500 hover:bg-day-200/80'}`}
        style={{ animationDelay: '280ms' }}
      >
        <LogOut className="h-4 w-4" strokeWidth={2.2} />
        {t('profile.signOut')}
      </button>

      <p className={`mt-1 text-center text-[11px] ${sub}`}>{t('common.demoData')}</p>

      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </div>
  );
}
