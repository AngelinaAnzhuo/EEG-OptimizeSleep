import type { LucideIcon } from 'lucide-react';

export type TabId = 'home' | 'analytics' | 'smart' | 'profile';

export interface TabItem {
  id: TabId;
  labelKey: string;
  icon: LucideIcon;
}
