
import React, { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { Sparkles, RefreshCw, MoreHorizontal, ArrowRight } from 'lucide-react';
import { generateMockDashboard } from '../services/mockData';
import { getDashboardInsights } from '../services/gemini';
import { StatCard } from '../components/StatCard';
import { useStore } from '../store/useStore';
import { AppRoute } from '../types';

const COLORS = ['#6366f1', '#e2e8f0'];
const DARK_COLORS = ['#818cf8', '#334155'];

export const Dashboard = () => {
  const [insight, setInsight] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [timeRange, setTimeRange] = useState('Monthly');
  const { isDarkMode, setActiveRoute } = useStore();

  const { data, isLoading, refetch, isRefetching } = useQuery({
    queryKey: ['dashboardData'],
    queryFn: generateMockDashboard,
  });

  const handleGenerateInsights = async () => {
    if (!data) return;
    setIsGenerating(true);
    const result = await getDashboardInsights(data);
    setInsight(result);
    setIsGenerating(false);
  };

  // Simulate data filtering based on range
  const filteredSalesData = useMemo(() => {
    if (!data) return [];
    if (timeRange === 'Weekly') return data.salesTrend.slice(-4);
    if (timeRange === 'Yearly') return data.salesTrend;
    return data.salesTrend;
  }, [data, timeRange]);

  if (isLoading || !data) {
    return (
      <div className="p-8 space-y-8 animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => <div key={i} className="h-40 bg-slate-200 dark:bg-slate-800 rounded-3xl"></div>)}
        </div>
        <div className="h-96 bg-slate-200 dark:bg-slate-800 rounded-3xl"></div>
      </div>
    );
  }

  const activeColors = isDarkMode ? DARK_COLORS : COLORS;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium">Monitoring your e-commerce performance in real-time.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => refetch()}
            className={`p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors text-slate-500 ${isRefetching ? 'animate-spin' : ''}`}
          >
            <RefreshCw size={20} />
          </button>
          <button 
            onClick={handleGenerateInsights}
            disabled={isGenerating}
            className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100 dark:shadow-none disabled:opacity-50"
          >
            {isGenerating ? <RefreshCw className="animate-spin" size={18} /> : <Sparkles size={18} />}
            AI Insights
          </button>
        </div>
      </div>

      {insight && (
        <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white p-6 rounded-3xl shadow-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-10 transform translate-x-4 -translate-y-4">
            <Sparkles size={120} />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-indigo-500/30 p-2 rounded-lg">
                <Sparkles size={20} />
              </div>
              <h3 className="font-bold text-lg">AI Performance Analysis</h3>
            </div>
            <div className="prose prose-invert prose-sm max-w-none">
              <p className="text-indigo-100 whitespace-pre-wrap leading-relaxed">{insight}</p>
            </div>
            <button 
              onClick={() => setInsight(null)}
              className="mt-6 text-xs font-semibold text-indigo-300 hover:text-white transition-colors flex items-center gap-1"
            >
              Dismiss Insights <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* KPI Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard kpi={data.kpis[0]} colorClass="bg-indigo-50/30 dark:bg-indigo-900/10 text-slate-900 dark:text-white border-indigo-100/50 dark:border-indigo-500/20" />
        <StatCard kpi={data.kpis[1]} colorClass="bg-lime-50/30 dark:bg-lime-900/10 text-slate-900 dark:text-white border-lime-100/50 dark:border-lime-500/20" />
        <StatCard kpi={data.kpis[2]} colorClass="bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white border-slate-200 dark:border-slate-700" />
        <StatCard kpi={data.kpis[3]} colorClass="bg-rose-50/30 dark:bg-rose-900/10 text-slate-900 dark:text-white border-rose-100/50 dark:border-rose-500/20" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Sales Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-xl font-bold dark:text-white">Earning Analytics</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Monthly revenue trends</p>
            </div>
            <select 
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-sm rounded-xl px-4 py-2 outline-none font-medium text-slate-600 dark:text-slate-200 cursor-pointer"
            >
              <option value="Monthly">Monthly</option>
              <option value="Weekly">Weekly</option>
              <option value="Yearly">Yearly</option>
            </select>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={filteredSalesData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#818cf8" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#818cf8" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? "#334155" : "#f1f5f9"} />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dx={-10} tickFormatter={(val) => `$${val}`} />
                <Tooltip 
                  contentStyle={{
                    borderRadius: '16px', 
                    border: 'none', 
                    backgroundColor: isDarkMode ? '#1e293b' : '#ffffff',
                    color: isDarkMode ? '#ffffff' : '#000000',
                    boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', 
                    fontSize: '12px'
                  }} 
                  cursor={{stroke: isDarkMode ? '#475569' : '#e2e8f0'}}
                />
                <Area type="monotone" dataKey="revenue" stroke="#4f46e5" strokeWidth={4} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Order Distribution */}
        <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold dark:text-white">Mode of Order</h3>
            <button className="text-slate-400 hover:text-slate-600 transition-colors">
              <MoreHorizontal size={20} />
            </button>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center relative">
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data.distribution}
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {data.distribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={activeColors[index % activeColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{
                      borderRadius: '12px',
                      backgroundColor: isDarkMode ? '#1e293b' : '#ffffff',
                      border: 'none',
                      color: isDarkMode ? '#ffffff' : '#000000'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-10">
              <span className="text-3xl font-bold dark:text-white">30%</span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase">Offline</span>
            </div>
            <div className="mt-4 flex gap-6">
              {data.distribution.map((item, idx) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: activeColors[idx] }}></div>
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Top Selling Products Table */}
        <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold dark:text-white">Top Selling Products</h3>
            <button 
              onClick={() => setActiveRoute(AppRoute.PRODUCTS)}
              className="text-indigo-600 dark:text-indigo-400 text-sm font-semibold hover:underline"
            >
              View Products
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider border-b border-slate-50 dark:border-slate-700">
                  <th className="pb-4">Product</th>
                  <th className="pb-4">Price</th>
                  <th className="pb-4">Orders</th>
                  <th className="pb-4 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-700">
                {data.topProducts.map((product) => (
                  <tr key={product.id} className="group hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <img src={product.image} className="w-10 h-10 rounded-xl object-cover bg-slate-100 dark:bg-slate-700" />
                        <div>
                          <p className="text-sm font-bold text-slate-900 dark:text-white leading-none">{product.name}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{product.category}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 text-sm font-medium text-slate-600 dark:text-slate-300">${product.price}</td>
                    <td className="py-4 text-sm font-medium text-slate-600 dark:text-slate-300">{product.orders}</td>
                    <td className="py-4 text-sm font-bold text-slate-900 dark:text-white text-right">${product.revenue.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Orders List */}
        <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold dark:text-white">Recent Orders</h3>
            <button className="text-slate-400 hover:text-slate-600 transition-colors">
              <MoreHorizontal size={20} />
            </button>
          </div>
          <div className="space-y-6">
            {data.recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-900 font-bold overflow-hidden">
                    <img src={`https://picsum.photos/seed/${order.customerName}/40/40`} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white leading-none">{order.customerName}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{order.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-900 dark:text-white leading-none">${order.amount.toFixed(2)}</p>
                  <div className={`text-[10px] font-bold uppercase tracking-wider mt-1 flex items-center justify-end gap-1 ${
                    order.status === 'delivered' ? 'text-emerald-600' :
                    order.status === 'pending' ? 'text-amber-600' :
                    order.status === 'cancelled' ? 'text-rose-600' :
                    'text-indigo-600'
                  }`}>
                    <span className={`w-1 h-1 rounded-full ${
                      order.status === 'delivered' ? 'bg-emerald-600' :
                      order.status === 'pending' ? 'bg-amber-600' :
                      order.status === 'cancelled' ? 'bg-rose-600' :
                      'bg-indigo-600'
                    }`}></span>
                    {order.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button 
            onClick={() => setActiveRoute(AppRoute.SALES)}
            className="w-full mt-8 py-3 rounded-2xl border-2 border-slate-100 dark:border-slate-700 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:border-slate-200 dark:hover:border-slate-600 transition-all"
          >
            View All Transactions
          </button>
        </div>
      </div>
    </div>
  );
};
