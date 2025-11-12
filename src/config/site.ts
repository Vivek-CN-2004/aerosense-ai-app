import {
  type LucideIcon,
  LayoutDashboard,
  AreaChart,
  GitCompare,
  Users,
  Database,
  Bell,
  BarChart,
  ShieldAlert,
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
    title: 'Admin View',
    href: '/dashboard/admin',
    icon: ShieldAlert,
  },
];

export const adminNavItems: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard/admin',
    icon: LayoutDashboard,
  },
  {
    title: 'City Management',
    href: '/dashboard/admin/cities',
    icon: Database,
  },
  {
    title: 'Broadcasts',
    href: '/dashboard/admin/broadcasts',
    icon: Bell,
  },
  {
    title: 'User Management',
    href: '/dashboard/admin/users',
    icon: Users,
  },
  {
    title: 'User View',
    href: '/dashboard/user',
    icon: BarChart,
  },
];
