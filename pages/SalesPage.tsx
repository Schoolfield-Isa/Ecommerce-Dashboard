
import React from 'react';
import { ShoppingCart, Download, Filter, Search } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { generateMockDashboard } from '../services/mockData';

export const SalesPage = () => {
  const { data } = useQuery({
    queryKey: ['dashboardData'],
    queryFn: generateMockDashboard,
  });

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Sales Analytics</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium">Manage and track your customer orders and revenue.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all">
            <Download size={18} /> Export
          </button>
          <button className="flex items-center gap-2 bg-slate-900 dark:bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:opacity-90 transition-all shadow-md">
            New Order
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Average Order Value</p>
          <h3 className="text-2xl font-bold dark:text-white">$142.50</h3>
          <div className="text-xs text-emerald-600 font-bold mt-2">+5.2% from last month</div>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Refund Rate</p>
          <h3 className="text-2xl font-bold dark:text-white">0.8%</h3>
          <div className="text-xs text-rose-600 font-bold mt-2">+0.1% from last month</div>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Lifetime Value (Avg)</p>
          <h3 className="text-2xl font-bold dark:text-white">$1,240</h3>
          <div className="text-xs text-emerald-600 font-bold mt-2">+12% from last month</div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 dark:border-slate-700 flex flex-col md:flex-row justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Filter by Order ID or Customer..." 
              className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-xl pl-10 pr-4 py-2.5 text-sm dark:text-white"
            />
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 bg-slate-50 dark:bg-slate-900 px-4 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400">
              <Filter size={16} /> Filters
            </button>
            <select className="bg-slate-50 dark:bg-slate-900 border-none rounded-xl px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 outline-none">
              <option>Status: All</option>
              <option>Status: Delivered</option>
              <option>Status: Pending</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 dark:bg-slate-900/50">
              <tr className="text-left text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Channel</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700">
              {data?.recentOrders.concat(data.recentOrders).map((order, idx) => (
                <tr key={`${order.id}-${idx}`} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-bold text-indigo-600 dark:text-indigo-400 cursor-pointer hover:underline">#{order.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex-shrink-0">
                        <img src={`https://picsum.photos/seed/${order.customerName}/32/32`} className="rounded-full w-full h-full object-cover" />
                      </div>
                      <span className="text-sm font-semibold dark:text-white">{order.customerName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-400">{order.date}</td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-bold uppercase text-slate-400 dark:text-slate-500">{order.channel}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      order.status === 'delivered' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                      order.status === 'pending' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                      'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-900 dark:text-white text-right">${order.amount.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
