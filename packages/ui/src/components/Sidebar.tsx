import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import type { NavItem } from '@career-copilot/core';
import { cn } from '../utils/cn';

interface SidebarProps {
  navItems: NavItem[];
}

export function Sidebar({ navItems }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const navId = 'primary-navigation';

  return (
    <aside
      className={cn(
        'flex flex-col h-full border-r border-zinc-800 bg-zinc-950 transition-all duration-200',
        collapsed ? 'w-14' : 'w-56'
      )}
    >
      {/* Logo / Brand */}
      <div className="flex items-center gap-2 px-3 py-4 border-b border-zinc-800 h-14">
        <div className="w-7 h-7 rounded-md bg-blue-600 flex items-center justify-center shrink-0">
          <span className="text-white text-xs font-bold">CC</span>
        </div>
        {!collapsed && (
          <span className="text-zinc-100 text-sm font-semibold truncate">Career Co-Pilot</span>
        )}
      </div>

      {/* Nav Items */}
      <nav id={navId} aria-label="Primary" className="flex-1 px-2 py-3 overflow-y-auto">
        <ul className="space-y-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  aria-label={item.label}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 rounded-md px-2 py-2 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1 focus-visible:ring-offset-zinc-950',
                      isActive
                        ? 'bg-zinc-800 text-zinc-100'
                        : 'text-zinc-400 hover:bg-zinc-800/60 hover:text-zinc-200'
                    )
                  }
                  title={collapsed ? item.label : undefined}
                >
                  <Icon aria-hidden="true" className="w-4 h-4 shrink-0" />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Collapse Toggle */}
      <div className="px-2 py-3 border-t border-zinc-800">
        <button
          type="button"
          onClick={() => setCollapsed((c) => !c)}
          aria-controls={navId}
          aria-expanded={!collapsed}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="flex items-center gap-3 w-full rounded-md px-2 py-2 text-sm text-zinc-500 hover:bg-zinc-800/60 hover:text-zinc-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1 focus-visible:ring-offset-zinc-950"
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? (
            <PanelLeftOpen aria-hidden="true" className="w-4 h-4 shrink-0" />
          ) : (
            <>
              <PanelLeftClose aria-hidden="true" className="w-4 h-4 shrink-0" />
              <span className="text-xs">Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
