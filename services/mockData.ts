
import { DashboardData, Product, Order, SalesMetric, KPI } from '../types';

const CATEGORIES = ['Footwear', 'Apparel', 'Accessories', 'Electronics'];

export const generateMockDashboard = (): DashboardData => {
  const salesTrend: SalesMetric[] = Array.from({ length: 12 }, (_, i) => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return {
      date: months[i],
      revenue: Math.floor(Math.random() * 5000) + 2000,
      orders: Math.floor(Math.random() * 200) + 50,
      customers: Math.floor(Math.random() * 150) + 30,
    };
  });

  const kpis: KPI[] = [
    { label: 'Total Sales', value: '$9,568.19', trend: 12.5, type: 'currency' },
    { label: 'Total Earnings', value: '$4,593.36', trend: 8.2, type: 'currency' },
    { label: 'Total Orders', value: '150,230', trend: -2.4, type: 'number' },
    { label: 'Conversion Rate', value: '3.2%', trend: 4.1, type: 'percentage' },
  ];

  const topProducts: Product[] = [
    { id: '1', name: 'Nike Revolution 3', category: 'Footwear', price: 250, orders: 47, stock: 23, revenue: 12560, image: 'https://picsum.photos/seed/nike1/40/40' },
    { id: '2', name: 'Green Plain T-shirt', category: 'Apparel', price: 79, orders: 98, stock: 7, revenue: 2368, image: 'https://picsum.photos/seed/shirt1/40/40' },
    { id: '3', name: 'Nike Dunk Shoes', category: 'Footwear', price: 579, orders: 26, stock: 3, revenue: 36987, image: 'https://picsum.photos/seed/dunk/40/40' },
    { id: '4', name: 'Apple Watch S8', category: 'Electronics', price: 399, orders: 15, stock: 12, revenue: 5985, image: 'https://picsum.photos/seed/watch/40/40' },
  ];

  const recentOrders: Order[] = [
    { id: 'ORD-001', customerName: 'Alex Rivera', date: '2023-10-24', amount: 250.00, status: 'delivered', channel: 'online' },
    { id: 'ORD-002', customerName: 'Sarah Jenkins', date: '2023-10-24', amount: 99.00, status: 'pending', channel: 'store' },
    { id: 'ORD-003', customerName: 'Michael Chen', date: '2023-10-23', amount: 139.50, status: 'shipped', channel: 'online' },
    { id: 'ORD-004', customerName: 'Emma Watson', date: '2023-10-23', amount: 79.00, status: 'delivered', channel: 'online' },
    { id: 'ORD-005', customerName: 'James Bond', date: '2023-10-22', amount: 250.00, status: 'cancelled', channel: 'store' },
  ];

  const distribution = [
    { name: 'Online orders', value: 70 },
    { name: 'Store orders', value: 30 },
  ];

  return { kpis, salesTrend, topProducts, recentOrders, distribution };
};
