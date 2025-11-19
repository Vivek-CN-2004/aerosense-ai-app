'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SidebarMenuItem, SidebarMenu } from '@/components/ui/sidebar';
import { adminNavItems, userNavItems, type NavItem } from '@/config/site';
import { cn } from '@/lib/utils';

function MobileNav({
  navItems,
  className,
}: {
  navItems: NavItem[];
  className?: string;
}) {
  const pathname = usePathname();
  return (
    <nav className={cn('grid gap-2 text-lg font-medium', className)}>
      {navItems.map(item => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
            { 'text-primary bg-muted': pathname === item.href }
          )}
        >
          <item.icon className="h-4 w-4" />
          {item.title}
        </Link>
      ))}
    </nav>
  );
}

function DesktopNav({ navItems }: { navItems: NavItem[] }) {
  const pathname = usePathname();
  return (
    <SidebarMenu>
      {navItems.map(item => (
        <SidebarMenuItem key={item.href}>
          <Link
            href={item.href}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
              { 'text-primary bg-muted': pathname === item.href }
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.title}
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}

export function DashboardNav({ isMobile }: { isMobile: boolean }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith('/dashboard/admin');
  const navItems = isAdmin ? adminNavItems : userNavItems;

  if (isMobile) {
    return <MobileNav navItems={navItems} />;
  }

  return <DesktopNav navItems={navItems} />;
}
