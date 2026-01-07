
import React from 'react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  ShoppingCart, 
  Settings, 
  LogOut,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Megaphone
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { AppRoute } from '../types';

const NavItem: React.FC<{ icon: any; label: string; route: AppRoute; active: boolean }> = ({ 
  icon: Icon, 
  label, 
  route, 
  active 
}) => {
  const setActiveRoute = useStore((state) => state.setActiveRoute);
  const collapsed = useStore((state) => state.sidebarCollapsed);

  return (
    <button
      onClick={() => setActiveRoute(route)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
        active 
        ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-md' 
        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
      }`}
    >
      <Icon size={20} className={`${active ? 'text-white' : 'text-slate-500 dark:text-slate-500 group-hover:text-slate-900 dark:group-hover:text-white'}`} />
      {!collapsed && <span className="font-semibold text-sm">{label}</span>}
    </button>
  );
};

export const Sidebar = () => {
  const { activeRoute, sidebarCollapsed, setSidebarCollapsed } = useStore();

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', route: AppRoute.DASHBOARD },
    { icon: ShoppingBag, label: 'Products', route: AppRoute.PRODUCTS },
    { icon: ShoppingCart, label: 'Sales', route: AppRoute.SALES },
    { icon: Megaphone, label: 'Marketing', route: AppRoute.MARKETING },
    { icon: Settings, label: 'Settings', route: AppRoute.SETTINGS },
  ];

  return (
    <aside 
      className={`fixed left-0 top-0 h-screen bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-all duration-300 z-50 flex flex-col ${
        sidebarCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="p-6 flex items-center justify-between">
        {!sidebarCollapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-slate-900 dark:bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">G</span>
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">GOIPSU</span>
          </div>
        )}
        {sidebarCollapsed && (
          <div className="w-8 h-8 bg-slate-900 dark:bg-indigo-600 rounded-lg flex items-center justify-center mx-auto">
            <span className="text-white font-bold text-sm">G</span>
          </div>
        )}
      </div>

      <nav className="flex-1 px-3 space-y-1 mt-4">
        {navItems.map((item) => (
          <NavItem
            key={item.label}
            icon={item.icon}
            label={item.label}
            route={item.route}
            active={activeRoute === item.route}
          />
        ))}
      </nav>

      <div className="p-3 border-t border-slate-100 dark:border-slate-800">
        {!sidebarCollapsed && (
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 mb-4 border border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-indigo-50 dark:bg-indigo-900/30 rounded-lg text-indigo-600 dark:text-indigo-400">
                <TrendingUp size={16} />
              </div>
              <span className="font-bold text-[10px] text-indigo-900 dark:text-indigo-300 uppercase tracking-widest">Analytics Plus</span>
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 mb-3 leading-snug">Get AI-powered forecasting for your inventory.</p>
            <button className="w-full bg-indigo-600 dark:bg-indigo-500 text-white py-2 rounded-lg text-xs font-bold hover:bg-indigo-700 dark:hover:bg-indigo-600 transition-all shadow-sm">
              Upgrade
            </button>
          </div>
        )}
        
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-rose-50 dark:hover:bg-rose-900/20 hover:text-rose-600 dark:hover:text-rose-400 transition-all">
          <LogOut size={20} />
          {!sidebarCollapsed && <span className="font-semibold text-sm">Logout</span>}
        </button>
      </div>

      <button
        onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
        className="absolute -right-3 top-20 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full p-1 text-slate-400 hover:text-slate-600 shadow-sm hidden md:block"
        aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {sidebarCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>
    </aside>
  );
};
