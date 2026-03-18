import type { ReactNode } from 'react';
import { Outlet } from 'react-router-dom';
import type { NavItem } from '@career-copilot/core';
import { Sidebar } from './Sidebar';

interface AppShellProps {
  navItems: NavItem[];
  children?: ReactNode;
}

export function AppShell({ navItems, children }: AppShellProps) {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-zinc-950 text-zinc-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-blue-600 focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>
      <Sidebar navItems={navItems} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <main id="main-content" tabIndex={-1} className="flex-1 overflow-hidden p-0">
          {children ?? <Outlet />}
        </main>
      </div>
    </div>
  );
}
