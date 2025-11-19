import {
  type LucideIcon,
  LayoutDashboard,
  AreaChart,
  GitCompare,
  Lightbulb,
} from 'lucide-react';

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  label?: string;
};

export const userNavItems: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard/user',
    icon: LayoutDashboard,
  },
  {
    title: 'Compare Cities',
    href: '/dashboard/user/compare',
    icon: GitCompare,
  },
  {
    title: 'AQI Trends',
    href: '/dashboard/user/trends',
    icon: AreaChart,
  },
  {
    title: 'Offline Estimator',
    href: '/dashboard/user/offline-estimator',
    icon: Lightbulb,
  },
];
