import { createContext, useContext } from 'react';

export type Lang = 'en' | 'zh';
export type Theme = 'night' | 'day';

export interface AppContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  theme: Theme;
  setTheme: (t: Theme) => void;
  t: (key: string) => string;
}

export const AppContext = createContext<AppContextValue | null>(null);

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppContext');
  return ctx;
}

type Dict = Record<string, { en: string; zh: string }>;

const DICT: Dict = {
  // brand / nav
  'brand.tag': { en: 'NEURAWAVE', zh: 'NEURAWAVE' },
  'tab.home': { en: 'Home', zh: '首页' },
  'tab.analytics': { en: 'Analytics', zh: '睡眠数据' },
  'tab.smarthome': { en: 'Smart Home', zh: '智能家居' },
  'tab.profile': { en: 'Profile', zh: '我的' },

  // toggles
  'toggle.night': { en: 'Night', zh: '夜间' },
  'toggle.day': { en: 'Day', zh: '日间' },
  'toggle.lang': { en: '中', zh: 'EN' },

  // home
  'home.greeting.evening': { en: 'Good evening, ready for deep rest?', zh: '晚上好，准备好进入深度休息了吗？' },
  'home.greeting.night': { en: 'Late night — let your brainwaves drift.', zh: '夜深了，让脑电波带你去远航。' },
  'home.greeting.morning': { en: 'Good morning, how did you sleep?', zh: '早上好，昨晚睡得怎么样？' },
  'home.greeting.day': { en: 'Afternoon — a mindful pause for your mind.', zh: '午后时光，给大脑一次有觉知的休息。' },
  'home.subgreeting': { en: 'Your EEG companion is warmed up', zh: '脑电伴侣已就绪' },
  'home.deviceTitle': { en: 'EEG Headband', zh: '脑电头环' },
  'home.deviceStatus': { en: 'Connected & Calibrated', zh: '已连接并校准' },
  'home.signal': { en: 'Signal', zh: '信号' },
  'home.wakeTitle': { en: 'Wake-up Window', zh: '唤醒窗口' },
  'home.wakeSubtitle': { en: 'System wakes you in the last light-sleep window before this time', zh: '系统会在该时间前的最后一个浅睡窗口温柔唤醒你' },
  'home.remaining': { en: 'Optimal sleep window', zh: '最佳睡眠窗口' },
  'home.remainingSuffix': { en: 'remaining', zh: '剩余' },
  'home.latestWake': { en: 'Latest wake time', zh: '最晚唤醒时间' },
  'home.optimalWindow': { en: 'Optimal window', zh: '最佳窗口' },
  'home.startMonitoring': { en: 'Start Sleep Monitoring', zh: '开始睡眠监测' },
  'home.stopMonitoring': { en: 'Stop Monitoring', zh: '停止监测' },
  'home.monitoring': { en: 'Monitoring brainwaves…', zh: '正在监测脑电波…' },
  'home.recorded': { en: 'recorded', zh: '已记录' },
  'home.lastNight': { en: 'Last night', zh: '昨晚总结' },
  'home.score': { en: 'Sleep Score', zh: '睡眠评分' },
  'home.duration': { en: 'Total sleep', zh: '总睡眠' },

  // morning check-in card
  'morning.title': { en: 'Good morning! How do you feel today?', zh: '早上好！今天感觉如何？' },
  'morning.subtitle': { en: 'Tap a feeling to unlock your day', zh: '点击一种感受，开启新的一天' },
  'morning.energized': { en: 'Energized', zh: '元气满满' },
  'morning.refreshing': { en: 'Refreshing', zh: '神清气爽' },
  'morning.normal': { en: 'Normal', zh: '还行' },
  'morning.drowsy': { en: 'Drowsy', zh: '犯困' },
  'morning.exhausted': { en: 'Exhausted', zh: '疲惫' },
  'morning.saved': { en: 'Got it · tuning your sleep plan', zh: '已记录 · 正在调整你的睡眠方案' },
  'morning.dismiss': { en: 'Maybe later', zh: '稍后再说' },
  'morning.followup': { en: '1 hour later · a quick re-check', zh: '一小时后 · 快速复检' },

  // analytics tiers
  'analytics.title': { en: 'Sleep & EEG Analytics', zh: '睡眠与脑电分析' },
  'analytics.tier1': { en: 'Last Night', zh: '昨夜睡眠' },
  'analytics.tier1Sub': { en: 'Tap to view detailed EEG & stages', zh: '点击查看脑电波形与睡眠分期' },
  'analytics.tier2': { en: 'Trends', zh: '趋势分析' },
  'analytics.tier3': { en: 'Insights & Science', zh: '长期洞察与科普' },
  'analytics.weeklyScore': { en: 'Weekly Score', zh: '本周评分' },
  'analytics.deepRatio': { en: 'Deep Sleep', zh: '深睡占比' },
  'analytics.remDur': { en: 'REM Duration', zh: 'REM 时长' },
  'analytics.waveform': { en: 'EEG Waveform', zh: '脑电波形' },
  'analytics.stages': { en: 'Sleep Stages', zh: '睡眠分期' },
  'analytics.delta': { en: 'Delta (deep)', zh: 'Delta 深睡' },
  'analytics.theta': { en: 'Theta (light)', zh: 'Theta 浅睡' },
  'analytics.alpha': { en: 'Alpha (relax)', zh: 'Alpha 放松' },
  'analytics.stage1': { en: 'Light', zh: '浅睡' },
  'analytics.stage2': { en: 'Stable', zh: '稳定' },
  'analytics.stage3': { en: 'Deep', zh: '深睡' },
  'analytics.stage4': { en: 'Very Deep', zh: '极深' },
  'analytics.rem': { en: 'REM', zh: 'REM' },
  'analytics.awake': { en: 'Awake', zh: '清醒' },
  'analytics.rangeWeek': { en: 'Week', zh: '本周' },
  'analytics.rangeMonth': { en: 'Month', zh: '本月' },
  'analytics.rangeYear': { en: 'Year', zh: '全年' },
  'analytics.scoreAxis': { en: 'Sleep Score', zh: '睡眠评分' },
  'analytics.moodAxis': { en: 'Morning Mood', zh: '晨起心情' },
  'analytics.habitsTitle': { en: 'Long-term Habits', zh: '长期习惯' },
  'analytics.favSleep': { en: 'Favorite sleep time', zh: '常入睡时间' },
  'analytics.favWake': { en: 'Favorite wake time', zh: '常起床时间' },
  'analytics.avgDur': { en: 'Avg duration', zh: '平均时长' },
  'analytics.consistency': { en: 'Consistency', zh: '作息规律度' },
  'analytics.scienceTitle': { en: 'Sleep Science', zh: '睡眠科普' },
  'analytics.article1.title': { en: 'Why deep sleep matters', zh: '为什么深睡如此重要' },
  'analytics.article1.body': { en: 'Deep sleep clears metabolic waste from the brain via the glymphatic system and consolidates memory.', zh: '深睡通过胶状淋巴系统清除大脑代谢废物，并巩固记忆。' },
  'analytics.article2.title': { en: 'The 90-minute sleep cycle', zh: '90 分钟睡眠周期' },
  'analytics.article2.body': { en: 'Each cycle moves through light, deep, and REM. Waking at the end of a cycle feels fresher.', zh: '每个周期经历浅睡、深睡与 REM，在周期末尾醒来更清爽。' },
  'analytics.article3.title': { en: 'Light, temperature & melatonin', zh: '光线、温度与褪黑素' },
  'analytics.article3.body': { en: 'Dim light and a cooler room trigger melatonin release — your body’s natural sleep signal.', zh: '昏暗光线与较低室温会促使褪黑素分泌，这是身体的天然入睡信号。' },
  'analytics.readMore': { en: 'Read more', zh: '查看详情' },

  // smart home devices
  'smart.title': { en: 'Smart Home', zh: '智能家居' },
  'smart.subtitle': { en: 'Automation & Sync', zh: '自动化联动' },
  'smart.alarm': { en: 'Alarm', zh: '智能闹钟' },
  'smart.lamp': { en: 'Bedside Lamp', zh: '床头灯' },
  'smart.overhead': { en: 'Overhead Light', zh: '顶灯' },
  'smart.curtains': { en: 'Curtains', zh: '窗帘' },
  'smart.window': { en: 'Smart Window', zh: '智能窗户' },
  'smart.bed': { en: 'Folding Bed', zh: '折叠床' },
  'smart.heater': { en: 'Water Heater', zh: '热水器' },
  'smart.on': { en: 'On', zh: '开启' },
  'smart.off': { en: 'Off', zh: '关闭' },
  'smart.syncWake': { en: 'Sync with Wake Trigger', zh: '跟随唤醒联动' },
  'smart.syncOn': { en: 'Synced', zh: '已联动' },
  'smart.devicesOn': { en: 'devices active', zh: '设备运行中' },
  'smart.scene': { en: 'Scenes', zh: '场景模式' },
  'smart.sceneSleep': { en: 'Sleep In', zh: '入眠模式' },
  'smart.sceneWake': { en: 'Wake Up', zh: '晨醒模式' },

  // profile
  'profile.title': { en: 'Profile', zh: '我的' },
  'profile.userData': { en: 'User Data', zh: '用户数据' },
  'profile.userDataSub': { en: 'Age, sleep preferences', zh: '年龄、睡眠偏好' },
  'profile.guardian': { en: 'Minor Guardian Mode', zh: '未成年守护模式' },
  'profile.guardianSub': { en: 'Parental sleep oversight', zh: '家长睡眠看护' },
  'profile.support': { en: 'Customer Support', zh: '客户支持' },
  'profile.supportSub': { en: 'Help center & contact', zh: '帮助中心与联系方式' },
  'profile.saved': { en: 'Saved Configurations', zh: '已保存配置' },
  'profile.savedSub': { en: 'Devices & routines', zh: '设备与睡眠方案' },
  'profile.version': { en: 'App Version', zh: '应用版本' },
  'profile.versionVal': { en: 'NEURAWAVE v1.2.0 (prototype)', zh: 'NEURAWAVE v1.2.0（原型）' },
  'profile.account': { en: 'Account', zh: '账户' },
  'profile.plan': { en: 'Pro · 365-day data', zh: 'Pro · 365 天数据' },
  'profile.signOut': { en: 'Sign Out', zh: '退出登录' },

  // login modal
  'login.welcome': { en: 'Welcome to NEURAWAVE', zh: '欢迎来到 NEURAWAVE' },
  'login.subtitle': { en: 'Let your brainwaves guide better sleep', zh: '让脑电波引领更好的睡眠' },
  'login.phone': { en: 'Phone Number', zh: '手机号' },
  'login.phonePh': { en: 'Enter your phone', zh: '请输入手机号' },
  'login.username': { en: 'Username', zh: '用户名' },
  'login.usernamePh': { en: 'Choose a username', zh: '设置用户名' },
  'login.password': { en: 'Password', zh: '密码' },
  'login.passwordPh': { en: 'Set a password', zh: '设置密码' },
  'login.apple': { en: 'Continue with Apple', zh: '通过 Apple 登录' },
  'login.create': { en: 'Create Account', zh: '创建账户' },
  'login.haveAccount': { en: 'Already have an account? Sign in', zh: '已有账户？去登录' },
  'login.or': { en: 'or', zh: '或' },
  'login.enter': { en: 'Enter', zh: '进入' },
  'login.demoNote': { en: 'Prototype — no real account is created', zh: '原型演示 · 不会创建真实账户' },

  // generic
  'common.demoData': { en: 'Simulated data', zh: '模拟数据' },
  'common.expand': { en: 'Expand', zh: '展开' },
  'common.collapse': { en: 'Collapse', zh: '收起' },
};

export function translate(key: string, lang: Lang): string {
  const entry = DICT[key];
  if (!entry) return key;
  return entry[lang];
}

export function greetingKey(): string {
  const h = new Date().getHours();
  if (h >= 5 && h < 11) return 'home.greeting.morning';
  if (h >= 11 && h < 18) return 'home.greeting.day';
  if (h >= 18 && h < 23) return 'home.greeting.evening';
  return 'home.greeting.night';
}
