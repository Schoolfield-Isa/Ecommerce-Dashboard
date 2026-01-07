
import React from 'react';
import { Package, Plus, Search, MoreVertical, TrendingUp, AlertCircle } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { generateMockDashboard } from '../services/mockData';

export const ProductsPage = () => {
  const { data } = useQuery({
    queryKey: ['dashboardData'],
    queryFn: generateMockDashboard,
  });

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Product Management</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium">Track inventory, pricing, and performance by SKU.</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-all shadow-md">
          <Plus size={18} /> Add Product
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase mb-2">Total SKUs</p>
          <div className="flex items-end gap-2">
            <h3 className="text-3xl font-bold dark:text-white">1,248</h3>
            <span className="text-xs font-bold text-emerald-600 mb-1">+42 new</span>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm border-l-amber-400 border-l-4">
          <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase mb-2">Low Stock</p>
          <div className="flex items-center gap-2">
            <h3 className="text-3xl font-bold text-amber-600">18</h3>
            <AlertCircle className="text-amber-400" size={20} />
          </div>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase mb-2">Top Performer</p>
          <div className="flex flex-col">
            <span className="text-sm font-bold dark:text-white truncate">Nike Dunk Shoes</span>
            <span className="text-xs text-indigo-600 font-bold">Best ROAS</span>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase mb-2">Inventory Value</p>
          <h3 className="text-3xl font-bold dark:text-white">$84.5k</h3>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search products by SKU, name or category..." 
            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm dark:text-white shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <select className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm font-medium dark:text-white shadow-sm outline-none cursor-pointer">
            <option>All Categories</option>
            <option>Footwear</option>
            <option>Electronics</option>
          </select>
          <select className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm font-medium dark:text-white shadow-sm outline-none cursor-pointer">
            <option>Price: High to Low</option>
            <option>Price: Low to High</option>
            <option>Orders: High to Low</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {data?.topProducts.map((product) => (
          <div key={product.id} className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all group overflow-hidden">
            <div className="h-48 bg-slate-100 dark:bg-slate-900 relative overflow-hidden">
              <img src={product.image.replace('40/40', '400/300')} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute top-3 right-3 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm p-1.5 rounded-lg text-slate-500 shadow-sm cursor-pointer hover:text-indigo-600 transition-colors">
                <MoreVertical size={16} />
              </div>
              {product.stock < 10 && (
                <div className="absolute bottom-3 left-3 bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
                  Low Stock ({product.stock})
                </div>
              )}
            </div>
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase">{product.category}</span>
                <span className="text-sm font-bold dark:text-white">${product.price}</span>
              </div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-4 line-clamp-1">{product.name}</h4>
              <div className="flex justify-between items-center text-xs">
                <div className="flex flex-col">
                  <span className="text-slate-400 dark:text-slate-500 font-medium">Orders</span>
                  <span className="font-bold dark:text-white">{product.orders}</span>
                </div>
                <div className="flex flex-col text-right">
                  <span className="text-slate-400 dark:text-slate-500 font-medium">Revenue</span>
                  <span className="font-bold text-emerald-600">${product.revenue.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
