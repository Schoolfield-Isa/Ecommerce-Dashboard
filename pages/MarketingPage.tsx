
import React from 'react';
import { Target, TrendingUp, DollarSign, MousePointer2, BarChart2, Zap } from 'lucide-react';

export const MarketingPage = () => {
  const channels = [
    { name: 'Google Search', spend: 2400, reach: '45.2k', roi: '4.2x', trend: 'up' },
    { name: 'Meta Ads', spend: 1850, reach: '120.4k', roi: '3.8x', trend: 'down' },
    { name: 'Email Marketing', spend: 400, reach: '12.1k', roi: '12.4x', trend: 'up' },
    { name: 'Affiliate', spend: 950, reach: '8.4k', roi: '5.1x', trend: 'up' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Marketing Performance</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium">Analyze campaign ROI and customer acquisition costs.</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-all shadow-md flex items-center gap-2">
            <Zap size={18} /> New Campaign
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <div className="p-3 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 w-fit rounded-2xl mb-4">
            <DollarSign size={20} />
          </div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Total Ad Spend</p>
          <h3 className="text-2xl font-bold dark:text-white">$5,600</h3>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <div className="p-3 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 w-fit rounded-2xl mb-4">
            <TrendingUp size={20} />
          </div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Return on Ad Spend</p>
          <h3 className="text-2xl font-bold dark:text-white">4.85x</h3>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <div className="p-3 bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 w-fit rounded-2xl mb-4">
            <MousePointer2 size={20} />
          </div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Avg. CPC</p>
          <h3 className="text-2xl font-bold dark:text-white">$0.42</h3>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <div className="p-3 bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 w-fit rounded-2xl mb-4">
            <Target size={20} />
          </div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">CPA (Avg)</p>
          <h3 className="text-2xl font-bold dark:text-white">$12.40</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <h3 className="text-xl font-bold dark:text-white mb-6">Channel Performance</h3>
          <div className="space-y-6">
            {channels.map((channel) => (
              <div key={channel.name} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center border border-slate-100 dark:border-slate-700 shadow-sm">
                    <BarChart2 size={20} className="text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold dark:text-white">{channel.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Reach: {channel.reach}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold dark:text-white">${channel.spend}</p>
                  <p className={`text-xs font-bold ${channel.roi.includes('12') ? 'text-emerald-500' : 'text-slate-500'}`}>
                    ROI: {channel.roi}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-indigo-600 p-8 rounded-3xl shadow-xl text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-20 transform translate-x-4 -translate-y-4">
            <TrendingUp size={160} />
          </div>
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-2">Q4 Growth Strategy</h3>
            <p className="text-indigo-100 text-sm mb-8 max-w-sm">Based on current performance, increasing Meta Ads spend by 15% during peak weekend hours could drive 2x conversion lift.</p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-white"></div>
                <span className="text-xs font-semibold">Identify high-converting SKUs for PPC</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-indigo-300"></div>
                <span className="text-xs font-semibold">Retarget abandoned cart users via Email</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-indigo-300"></div>
                <span className="text-xs font-semibold">Optimize Google Search keyword bids</span>
              </div>
            </div>

            <button className="mt-8 bg-white text-indigo-600 px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-indigo-50 transition-colors shadow-lg">
              View Growth Plan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
