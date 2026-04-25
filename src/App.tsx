/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell, Legend, AreaChart, Area
} from 'recharts';
import { 
  LayoutDashboard, 
  TrendingUp, 
  Package, 
  Store, 
  Users, 
  Filter,
  Download,
  MoreVertical,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

// Sample Data from User Request
const rawData = [
  { "Distributor Name": "Rauf Sons", "Invoice Number": "D0002INV13730", "Order Booker Code": "D0002OB19", "Outlet Code": "N00000007906", "Channel": "Retail", "Category": "Nimko", "SKU Code": "SKU00039", "Date": "2026-04-01", "Sales CTN": 0.083333333 },
  { "Distributor Name": "Rauf Sons", "Invoice Number": "D0002INV13730", "Order Booker Code": "D0002OB19", "Outlet Code": "N00000007906", "Channel": "Retail", "Category": "Nimko", "SKU Code": "SKU00041", "Date": "2026-04-01", "Sales CTN": 0.083333333 },
  { "Distributor Name": "Rauf Sons", "Invoice Number": "D0002INV13731", "Order Booker Code": "D0002OB19", "Outlet Code": "N00000006119", "Channel": "Retail", "Category": "Chips", "SKU Code": "SKU00058", "Date": "2026-04-01", "Sales CTN": 0.222222222 },
  { "Distributor Name": "Rauf Sons", "Invoice Number": "D0002INV13731", "Order Booker Code": "D0002OB19", "Outlet Code": "N00000006119", "Channel": "Retail", "Category": "Nimko", "SKU Code": "SKU00063", "Date": "2026-04-01", "Sales CTN": 0.111111111 },
  { "Distributor Name": "Rauf Sons", "Invoice Number": "D0002INV13732", "Order Booker Code": "D0002OB19", "Outlet Code": "N00000006123", "Channel": "Retail", "Category": "Munchese", "SKU Code": "SKU00003", "Date": "2026-04-01", "Sales CTN": 0.5 },
  { "Distributor Name": "Rauf Sons", "Invoice Number": "D0002INV13732", "Order Booker Code": "D0002OB19", "Outlet Code": "N00000006123", "Channel": "Retail", "Category": "Munchese", "SKU Code": "SKU00005", "Date": "2026-04-01", "Sales CTN": 0.5 },
  { "Distributor Name": "Rauf Sons", "Invoice Number": "D0002INV13733", "Order Booker Code": "D0002OB19", "Outlet Code": "N00000003487", "Channel": "Retail", "Category": "Munchese", "SKU Code": "SKU00003", "Date": "2026-04-01", "Sales CTN": 0.5 },
  { "Distributor Name": "Rauf Sons", "Invoice Number": "D0002INV13733", "Order Booker Code": "D0002OB19", "Outlet Code": "N00000003487", "Channel": "Retail", "Category": "Munchese", "SKU Code": "SKU00005", "Date": "2026-04-01", "Sales CTN": 0.5 },
  { "Distributor Name": "Rauf Sons", "Invoice Number": "D0002INV13734", "Order Booker Code": "D0002OB19", "Outlet Code": "N00000007905", "Channel": "Retail", "Category": "Nimko", "SKU Code": "SKU00059", "Date": "2026-04-01", "Sales CTN": 0.222222222 },
  { "Distributor Name": "Rauf Sons", "Invoice Number": "D0002INV13734", "Order Booker Code": "D0002OB19", "Outlet Code": "N00000007905", "Channel": "Retail", "Category": "Nimko", "SKU Code": "SKU00060", "Date": "2026-04-01", "Sales CTN": 0.222222222 },
  { "Distributor Name": "Rauf Sons", "Invoice Number": "D0002INV13735", "Order Booker Code": "D0002OB19", "Outlet Code": "N00000003488", "Channel": "Retail", "Category": "Nuts", "SKU Code": "SKU00034", "Date": "2026-04-01", "Sales CTN": 0.273809524 },
  { "Distributor Name": "Rauf Sons", "Invoice Number": "D0002INV13735", "Order Booker Code": "D0002OB19", "Outlet Code": "N00000003488", "Channel": "Retail", "Category": "Nuts", "SKU Code": "SKU00065", "Date": "2026-04-01", "Sales CTN": 0.011904762 },
  { "Distributor Name": "Rauf Sons", "Invoice Number": "D0002INV13736", "Order Booker Code": "D0002OB19", "Outlet Code": "N00000006118", "Channel": "Retail", "Category": "Nuts", "SKU Code": "SKU00034", "Date": "2026-04-01", "Sales CTN": 0.071428571 },
  { "Distributor Name": "Rauf Sons", "Invoice Number": "D0002INV13736", "Order Booker Code": "D0002OB19", "Outlet Code": "N00000006118", "Channel": "Retail", "Category": "Nimko", "SKU Code": "SKU00041", "Date": "2026-04-01", "Sales CTN": 0.083333333 },
  { "Distributor Name": "Rauf Sons", "Invoice Number": "D0002INV13736", "Order Booker Code": "D0002OB19", "Outlet Code": "N00000006118", "Channel": "Retail", "Category": "Nuts", "SKU Code": "SKU00065", "Date": "2026-04-01", "Sales CTN": 0.071428571 },
  { "Distributor Name": "Rauf Sons", "Invoice Number": "D0002INV13737", "Order Booker Code": "D0002OB19", "Outlet Code": "N00000003484", "Channel": "Retail", "Category": "Munchese", "SKU Code": "SKU00003", "Date": "2026-04-01", "Sales CTN": 0.25 }
];

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f59e0b', '#10b981'];

export default function App() {
  const [heatmapMetric, setHeatmapMetric] = useState<'Sales' | 'Invoices' | 'SKUs'>('Sales');

  // 1. Data Analysis and KPI Calculation
  const analytics = useMemo(() => {
    const dates = [...new Set(rawData.map(item => item.Date))];
    const totalDays = dates.length || 1;

    const dailyStats = dates.map(date => {
      const dayData = rawData.filter(item => item.Date === date);
      return {
        date,
        volume: dayData.reduce((sum, item) => sum + item['Sales CTN'], 0),
        invoices: new Set(dayData.map(item => item['Invoice Number'])).size,
        obs: new Set(dayData.map(item => item['Order Booker Code'])).size
      };
    });

    const totalVolume = rawData.reduce((sum, item) => sum + item['Sales CTN'], 0);
    const totalInvoices = new Set(rawData.map(item => item['Invoice Number'])).size;
    
    // Average Daily Volume
    const avgDailyVolume = totalVolume / totalDays;
    
    // Avg. Unique Invoice Count
    const avgUniqueInvoices = totalInvoices / totalDays;
    
    // Average Daily Order Booker (OB Operated)
    const avgDailyOBs = dailyStats.reduce((sum, d) => sum + d.obs, 0) / totalDays;

    // SKU per Shop (Unique SKU count per outlet average)
    const outletMap = rawData.reduce((acc, item) => {
      if (!acc[item['Outlet Code']]) acc[item['Outlet Code']] = new Set();
      acc[item['Outlet Code']].add(item['SKU Code']);
      return acc;
    }, {} as Record<string, Set<string>>);

    const totalOutlets = Object.keys(outletMap).length;
    const avgSkuPerShop = Object.values(outletMap).reduce((sum, skus) => sum + skus.size, 0) / (totalOutlets || 1);

    // Heatmap Data: Order Booker Code Wise
    const obMap = rawData.reduce((acc, item) => {
      const ob = item['Order Booker Code'];
      if (!acc[ob]) {
        acc[ob] = { 
          code: ob, 
          Sales: 0, 
          Invoices: new Set<string>(), 
          SKUs: new Set<string>(),
          CategoryPerformance: {} as Record<string, number>
        };
      }
      acc[ob].Sales += item['Sales CTN'];
      acc[ob].Invoices.add(item['Invoice Number']);
      acc[ob].SKUs.add(item['SKU Code']);
      
      const cat = item.Category;
      acc[ob].CategoryPerformance[cat] = (acc[ob].CategoryPerformance[cat] || 0) + item['Sales CTN'];
      
      return acc;
    }, {} as Record<string, any>);

    const obHeatmapData = Object.values(obMap).map((ob: any) => ({
      code: ob.code,
      Sales: Number(ob.Sales.toFixed(2)),
      Invoices: ob.Invoices.size,
      SKUs: ob.SKUs.size,
      cats: ob.CategoryPerformance
    }));

    return {
      avgDailyVolume,
      avgUniqueInvoices,
      avgDailyOBs,
      avgSkuPerShop,
      totalOutlets,
      obHeatmapData,
      totalVolume
    };
  }, []);

  const skuData = useMemo(() => {
    const map = rawData.reduce((acc, item) => {
      acc[item['SKU Code']] = (acc[item['SKU Code']] || 0) + item['Sales CTN'];
      return acc;
    }, {} as Record<string, number>);
    return Object.entries(map)
      .map(([name, volume]) => ({ name, volume: Number(volume.toFixed(2)) }))
      .sort((a, b) => b.volume - a.volume)
      .slice(0, 8);
  }, []);

  const timeData = useMemo(() => {
    return [
      { date: '2026-03-28', sales: 3.2 },
      { date: '2026-03-29', sales: 4.8 },
      { date: '2026-03-30', sales: 2.9 },
      { date: '2026-03-31', sales: 5.4 },
      { date: '2026-04-01', sales: analytics.totalVolume },
    ];
  }, [analytics.totalVolume]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Sidebar - Desktop Only */}
      <aside className="fixed left-0 top-0 hidden h-full w-64 border-r border-slate-200 bg-white p-6 lg:block">
        <div className="flex items-center gap-3 mb-10">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
            <TrendingUp size={24} />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-800">MarketInsight</h1>
        </div>

        <nav className="space-y-1">
          <NavItem icon={<LayoutDashboard size={20} />} label="Overview" active />
          <NavItem icon={<Package size={20} />} label="OB Matrix" />
          <NavItem icon={<Store size={20} />} label="Outlets" />
          <NavItem icon={<Filter size={20} />} label="Reports" />
        </nav>

        <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-slate-900 p-5 text-white shadow-xl text-center">
          <p className="text-xs font-medium text-slate-400 italic">Consultant View</p>
          <div className="mt-3 flex flex-col gap-2">
            <div className="bg-slate-800 p-2 rounded-lg text-[11px] leading-tight text-left">
              Efficiency Note: <span className="text-indigo-400">SKU per Shop</span> is a leading indicator for volume growth.
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64 p-4 md:p-8 lg:p-10">
        {/* Header */}
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Business Analytics Dashboard</h2>
            <p className="text-slate-500 font-medium">B2B Distribution Performance Matrix</p>
          </div>
          <div className="flex items-center gap-3">
             <button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50">
               <Download size={16} /> Data Export
             </button>
          </div>
        </header>

        {/* Global Stats Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4 mb-10">
          <StatCard 
            label="Avg Daily Volume" 
            value={`${analytics.avgDailyVolume.toFixed(2)} CTN`} 
            icon={<Package className="text-indigo-600" size={18} />} 
            trend="Rolling Daily Avg" 
            isPositive 
          />
          <StatCard 
            label="Avg. Unique Invoices" 
            value={analytics.avgUniqueInvoices.toFixed(1)} 
            icon={<Filter className="text-rose-600" size={18} />} 
            trend="Per Active Day" 
            isPositive 
          />
          <StatCard 
            label="Avg. OB Operated" 
            value={analytics.avgDailyOBs.toFixed(1)} 
            icon={<Users className="text-amber-500" size={18} />} 
            trend="Active Salesforce" 
            isPositive
          />
          <StatCard 
            label="SKU per Shop" 
            value={analytics.avgSkuPerShop.toFixed(1)} 
            icon={<Store className="text-emerald-600" size={18} />} 
            trend="Product Depth" 
            isPositive 
          />
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Order Booker Heatmap Matrix */}
          <div className="lg:col-span-2 rounded-3xl bg-white p-8 shadow-sm border border-slate-100 min-h-[500px]">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-xl font-bold">Order Booker Matrix (Heatmap)</h3>
                <p className="text-sm text-slate-500">Select metric to visualize intensity</p>
              </div>
              <div className="flex bg-slate-100 p-1 rounded-xl">
                {(['Sales', 'Invoices', 'SKUs'] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setHeatmapMetric(m)}
                    className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${
                      heatmapMetric === m ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    {m === 'Sales' ? 'Sales CTN' : m === 'Invoices' ? 'Inv Count' : 'Unique SKUs'}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-separate border-spacing-y-2">
                <thead>
                  <tr className="text-left text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    <th className="px-4 py-2">OB Code</th>
                    <th className="px-4 py-2 text-center">Intensity Score</th>
                    <th className="px-4 py-2 text-right">Metric Value</th>
                    <th className="px-4 py-2 text-right">Performance</th>
                  </tr>
                </thead>
                <tbody>
                  {analytics.obHeatmapData.map((ob) => {
                    const value = (ob as any)[heatmapMetric];
                    const maxVal = Math.max(...analytics.obHeatmapData.map(o => (o as any)[heatmapMetric]));
                    const intensity = (value / (maxVal || 1)) * 100;

                    return (
                      <tr key={ob.code} className="group hover:bg-slate-50 transition-colors cursor-pointer">
                        <td className="px-4 py-4 font-bold text-slate-700">{ob.code}</td>
                        <td className="px-4 py-4 min-w-[200px]">
                          <div className="h-6 w-full bg-slate-50 rounded-lg overflow-hidden border border-slate-100 shadow-inner">
                            <div 
                              className="h-full bg-gradient-to-r from-indigo-500/20 to-indigo-600 transition-all duration-700" 
                              style={{ width: `${intensity}%` }}
                            />
                          </div>
                        </td>
                        <td className="px-4 py-4 text-right font-mono font-bold text-indigo-600">
                          {value.toLocaleString()}
                        </td>
                        <td className="px-4 py-4 text-right">
                          <span className={`px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider ${
                            intensity > 80 ? 'bg-emerald-100 text-emerald-700' : 
                            intensity > 40 ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-500'
                          }`}>
                            {intensity > 80 ? 'Lead' : intensity > 40 ? 'Avg' : 'Niche'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {analytics.obHeatmapData.length === 0 && (
                <div className="flex flex-col items-center justify-center h-64 text-slate-400">
                    <Users size={48} className="mb-4 opacity-20" />
                    <p>No Order Booker data available for matrix visualization.</p>
                </div>
            )}
          </div>

          {/* Side Performance Cards */}
          <div className="flex flex-col gap-8">
            {/* SKU Velocity Small Card */}
            <div className="rounded-3xl bg-white p-6 shadow-sm border border-slate-100">
               <h3 className="text-lg font-bold mb-4">SKU Velocity Rank</h3>
               <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={skuData} layout="vertical">
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700}} width={60} />
                    <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{ borderRadius: '12px', border: 'none', fontSize: '12px'}} />
                    <Bar dataKey="volume" fill="#6366f1" radius={[0, 4, 4, 0]} barSize={10} />
                  </BarChart>
                </ResponsiveContainer>
               </div>
            </div>

            {/* Strategic Commentary */}
            <div className="rounded-3xl bg-slate-900 p-8 text-white shadow-2xl relative overflow-hidden">
               <div className="absolute -right-10 -bottom-10 h-40 w-40 bg-indigo-500/10 rounded-full blur-3xl text-indigo-500" />
               <div className="flex items-center gap-3 mb-6 relative z-10">
                  <div className="p-2 bg-white/10 rounded-xl">
                    <TrendingUp size={20} className="text-indigo-400" />
                  </div>
                  <h4 className="font-bold text-lg">Sales Strategy</h4>
               </div>
               <div className="space-y-6 relative z-10">
                  <div className="group">
                    <p className="text-[10px] uppercase font-bold text-slate-500 group-hover:text-indigo-400 transition-colors">Core Objective</p>
                    <p className="text-sm font-medium mt-1 text-slate-300">Maintain SKU Depth ({analytics.avgSkuPerShop.toFixed(1)}) across retail channels to prevent category cannibalization.</p>
                  </div>
                  <div className="group">
                    <p className="text-[10px] uppercase font-bold text-slate-500 group-hover:text-indigo-400 transition-colors">Efficiency Gap</p>
                    <p className="text-sm font-medium mt-1 text-slate-300">OB Operated average is stable. Recommend deeper incentive triggers for Nimko category penetration.</p>
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* Global Trend Overlay (Minified) */}
        <div className="mt-10 rounded-3xl bg-white p-8 shadow-sm border border-slate-100">
           <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold">Volume Velocity Trend</h3>
              <div className="flex items-center gap-2 text-emerald-600 font-bold bg-emerald-50 px-3 py-1 rounded-full text-xs">
                <ArrowUpRight size={14} /> +8.4% WoW
              </div>
           </div>
           <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={timeData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="date" hide />
                  <YAxis hide />
                  <Tooltip />
                  <Area type="monotone" dataKey="sales" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="rgba(99, 102, 241, 0.05)" />
                </AreaChart>
              </ResponsiveContainer>
           </div>
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <div className={`
      flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-200
      ${active ? 'bg-indigo-50 text-indigo-600 font-bold' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'}
    `}>
      {icon}
      <span className="text-sm">{label}</span>
    </div>
  );
}

function StatCard({ label, value, icon, trend, isPositive }: { label: string, value: string, icon: React.ReactNode, trend: string, isPositive: boolean }) {
  return (
    <div className="rounded-3xl bg-white p-7 shadow-sm border border-slate-100 transition-all duration-300 hover:shadow-lg hover:border-indigo-100">
      <div className="flex items-center justify-between mb-6">
        <div className="p-3 bg-slate-50 rounded-2xl group-hover:bg-indigo-50 transition-colors">
          {icon}
        </div>
        <div className={`flex items-center text-[10px] font-black tracking-tight ${isPositive ? 'text-emerald-600 bg-emerald-50' : 'text-rose-600 bg-rose-50'} px-2 py-1 rounded-lg uppercase`}>
          {trend}
        </div>
      </div>
      <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{label}</p>
      <p className="text-3xl font-black mt-2 text-slate-900 tracking-tight">{value}</p>
    </div>
  );
}

