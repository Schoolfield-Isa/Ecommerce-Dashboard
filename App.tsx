
import React, { useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { useStore } from './store/useStore';
import { Dashboard } from './pages/Dashboard';
import { SalesPage } from './pages/SalesPage';
import { ProductsPage } from './pages/ProductsPage';
import { MarketingPage } from './pages/MarketingPage';
import { SettingsPage } from './pages/SettingsPage';
import { AppRoute } from './types';

const App: React.FC = () => {
  const { activeRoute, sidebarCollapsed, isDarkMode } = useStore();

  useEffect(() => {
    // Correct way to toggle dark mode for Tailwind 'class' strategy
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const renderActivePage = () => {
    switch (activeRoute) {
      case AppRoute.DASHBOARD:
        return <Dashboard />;
      case AppRoute.SALES:
        return <SalesPage />;
      case AppRoute.PRODUCTS:
        return <ProductsPage />;
      case AppRoute.MARKETING:
        return <MarketingPage />;
      case AppRoute.SETTINGS:
        return <SettingsPage />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen flex text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <Sidebar />
      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${sidebarCollapsed ? 'pl-20' : 'pl-64'}`}>
        <Header />
        <main className="flex-1 pt-24 pb-12 px-6 sm:px-10 max-w-[1600px] mx-auto w-full">
          {renderActivePage()}
        </main>
      </div>
    </div>
  );
};

export default App;
