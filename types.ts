
export enum AppRoute {
  DASHBOARD = 'dashboard',
  SALES = 'sales',
  PRODUCTS = 'products',
  MARKETING = 'marketing',
  CUSTOMERS = 'customers',
  SETTINGS = 'settings',
  LOGIN = 'login'
}

export interface SalesMetric {
  date: string;
  revenue: number;
  orders: number;
  customers: number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  orders: number;
  stock: number;
  revenue: number;
  image: string;
}

export interface Order {
  id: string;
  customerName: string;
  date: string;
  amount: number;
  status: 'pending' | 'delivered' | 'cancelled' | 'shipped';
  channel: 'online' | 'store';
}

export interface KPI {
  label: string;
  value: string | number;
  trend: number;
  type: 'currency' | 'number' | 'percentage';
  description?: string;
}

export interface DashboardData {
  kpis: KPI[];
  salesTrend: SalesMetric[];
  topProducts: Product[];
  recentOrders: Order[];
  distribution: { name: string; value: number }[];
}
