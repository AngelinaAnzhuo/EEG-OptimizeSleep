import { useState } from 'react';
import { Brain, Phone, User, Lock, Apple, X, ArrowRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';

interface LoginModalProps {
  onClose: () => void;
}

export default function LoginModal({ onClose }: LoginModalProps) {
  const { t, theme } = useApp();
  const isNight = theme === 'night';
  const [mode, setMode] = useState<'create' | 'signin'>('create');
  const [phone, setPhone] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const inputCls = isNight
    ? 'bg-white/6 border-white/10 text-white placeholder:text-white/35 focus:border-accent-blue/50'
    : 'bg-day-100/80 border-day-200 text-day-600 placeholder:text-day-400 focus:border-accent-blue/50';

  return (
    <div className="absolute inset-0 z-50 flex items-end justify-center sm:items-center">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        className={`relative w-full animate-slideUp rounded-t-[32px] border p-6 sm:rounded-[32px] ${
          isNight ? 'glass-night border-white/10' : 'glass-day border-day-200'
        }`}
        style={{ maxHeight: '90%', overflowY: 'auto' }}
      >
        <button
          onClick={onClose}
          className={`absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full transition-colors ${isNight ? 'bg-white/8 text-white/60 hover:bg-white/12' : 'bg-day-200/70 text-day-500 hover:bg-day-200'}`}
          aria-label="Close"
        >
          <X className="h-4 w-4" strokeWidth={2.4} />
        </button>

        {/* Logo */}
        <div className="mb-5 flex flex-col items-center text-center">
          <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-blue to-accent-purple">
            <Brain className="h-7 w-7 text-white" strokeWidth={2} />
            <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-accent-cyan" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-accent-cyan ring-2 ring-night-900" />
            </span>
          </div>
          <h2 className={`mt-3 font-display text-xl font-semibold ${isNight ? 'text-white' : 'text-day-600'}`}>{t('login.welcome')}</h2>
          <p className={`mt-0.5 text-xs ${isNight ? 'text-white/50' : 'text-day-400'}`}>{t('login.subtitle')}</p>
        </div>

        {/* Form */}
        <div className="flex flex-col gap-3">
          <Field icon={Phone} placeholder={t('login.phonePh')} label={t('login.phone')} value={phone} onChange={setPhone} inputCls={inputCls} isNight={isNight} />
          {mode === 'create' && (
            <Field icon={User} placeholder={t('login.usernamePh')} label={t('login.username')} value={username} onChange={setUsername} inputCls={inputCls} isNight={isNight} />
          )}
          <Field icon={Lock} placeholder={t('login.passwordPh')} label={t('login.password')} value={password} onChange={setPassword} inputCls={inputCls} isNight={isNight} type="password" />
        </div>

        {/* Primary button */}
        <button
          onClick={onClose}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-accent-blue to-accent-purple py-3.5 text-sm font-semibold text-white transition-transform hover:scale-[1.01] active:scale-[0.99]"
        >
          {mode === 'create' ? t('login.create') : t('login.enter')}
          <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
        </button>

        {/* Divider */}
        <div className="my-4 flex items-center gap-3">
          <span className={`h-px flex-1 ${isNight ? 'bg-white/10' : 'bg-day-200'}`} />
          <span className={`text-xs ${isNight ? 'text-white/40' : 'text-day-400'}`}>{t('login.or')}</span>
          <span className={`h-px flex-1 ${isNight ? 'bg-white/10' : 'bg-day-200'}`} />
        </div>

        {/* Apple sign-in */}
        <button
          onClick={onClose}
          className={`flex w-full items-center justify-center gap-2 rounded-2xl py-3 text-sm font-medium transition-colors ${isNight ? 'bg-white/8 text-white hover:bg-white/12' : 'bg-day-900 text-white hover:bg-day-800'}`}
          style={isNight ? {} : { background: '#000' }}
        >
          <Apple className="h-4 w-4" strokeWidth={0} fill="currentColor" />
          {t('login.apple')}
        </button>

        {/* Toggle create/signin */}
        <button
          onClick={() => setMode((m) => (m === 'create' ? 'signin' : 'create'))}
          className={`mt-4 w-full text-center text-xs ${isNight ? 'text-accent-cyan/80 hover:text-accent-cyan' : 'text-accent-blue hover:text-accent-purple'}`}
        >
          {t('login.haveAccount')}
        </button>

        <p className={`mt-3 text-center text-[10px] ${isNight ? 'text-white/30' : 'text-day-400'}`}>{t('login.demoNote')}</p>
      </div>
    </div>
  );
}

function Field({
  icon: Icon,
  label,
  placeholder,
  value,
  onChange,
  inputCls,
  isNight,
  type = 'text',
}: {
  icon: typeof Phone;
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  inputCls: string;
  isNight: boolean;
  type?: string;
}) {
  return (
    <label className="block">
      <span className={`mb-1.5 block text-[11px] font-medium ${isNight ? 'text-white/55' : 'text-day-500'}`}>{label}</span>
      <span className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 transition-colors ${inputCls}`}>
        <Icon className={`h-4 w-4 shrink-0 ${isNight ? 'text-white/40' : 'text-day-400'}`} strokeWidth={2.2} />
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm outline-none"
        />
      </span>
    </label>
  );
}
