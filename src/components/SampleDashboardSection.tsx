import React, { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  Users,
  Target,
  PieChart as PieChartIcon,
  Info,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

interface SampleDashboardSectionProps {
  darkMode: boolean;
}

const monthlyReservations = [
  { month: 'Mar', reservations: 18, target: 20 },
  { month: 'Apr', reservations: 22, target: 20 },
  { month: 'May', reservations: 19, target: 22 },
  { month: 'Jun', reservations: 27, target: 22 },
  { month: 'Jul', reservations: 24, target: 24 },
  { month: 'Aug', reservations: 31, target: 24 },
];

const conversionTrend = [
  { month: 'Mar', rate: 14 },
  { month: 'Apr', rate: 16 },
  { month: 'May', rate: 15 },
  { month: 'Jun', rate: 19 },
  { month: 'Jul', rate: 21 },
  { month: 'Aug', rate: 24 },
];

const leadSourceBreakdown = [
  { name: 'Broker Network', value: 34 },
  { name: 'Walk-in / Site Visit', value: 26 },
  { name: 'Digital / Social', value: 22 },
  { name: 'Referral', value: 18 },
];

const PIE_COLORS = ['#6366f1', '#a855f7', '#10b981', '#f59e0b'];

const kpis = [
  {
    label: 'Reservations (MTD)',
    value: '31',
    delta: '+29% vs prior month',
    icon: Target,
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10',
  },
  {
    label: 'Conversion Rate',
    value: '24%',
    delta: '+3 pts vs prior month',
    icon: TrendingUp,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
  },
  {
    label: 'Active Agents',
    value: '42',
    delta: 'Across 3 regions',
    icon: Users,
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
  },
  {
    label: 'Cancellation Rate',
    value: '6.1%',
    delta: '-1.4 pts vs prior month',
    icon: BarChart3,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
  },
];

export const SampleDashboardSection: React.FC<SampleDashboardSectionProps> = ({ darkMode }) => {
  const [activeTab, setActiveTab] = useState<'trend' | 'source'>('trend');

  const gridStroke = darkMode ? '#1e293b' : '#e2e8f0';
  const axisColor = darkMode ? '#94a3b8' : '#64748b';
  const tooltipStyle = {
    backgroundColor: darkMode ? '#0f172a' : '#ffffff',
    border: `1px solid ${darkMode ? '#1e293b' : '#e2e8f0'}`,
    borderRadius: '0.75rem',
    fontSize: '12px',
    color: darkMode ? '#e2e8f0' : '#0f172a',
  };

  return (
    <section id="sample-dashboard" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-indigo-400 font-semibold mb-3 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Live Dashboard Sample</span>
          </div>
          <h2
            className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            Sales Performance Dashboard
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-3">
            A sample of the kind of Excel / Power BI dashboards I build for sales leadership —
            reservations, conversion, lead sources and agent productivity in one view.
          </p>
        </div>

        {/* Illustrative data disclosure */}
        <div
          className={`flex items-start gap-2.5 max-w-2xl mx-auto mb-10 px-4 py-3 rounded-xl border text-xs ${
            darkMode
              ? 'bg-slate-900/60 border-slate-800 text-slate-400'
              : 'bg-slate-50 border-slate-200 text-slate-600'
          }`}
        >
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-indigo-400" />
          <span>
            Data shown here is illustrative sample data built to demonstrate dashboard design and
            analytics — not actual company figures.
          </span>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-8">
          {kpis.map((kpi) => (
            <div
              key={kpi.label}
              className={`p-5 rounded-2xl border ${
                darkMode ? 'bg-slate-900/60 border-slate-800/80' : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              <div className={`p-2 rounded-lg w-fit mb-3 ${kpi.bg}`}>
                <kpi.icon className={`w-4 h-4 ${kpi.color}`} />
              </div>
              <div className={`text-2xl font-extrabold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                {kpi.value}
              </div>
              <div className="text-xs text-slate-400 mt-1">{kpi.label}</div>
              <div className={`text-[11px] font-semibold mt-2 ${kpi.color}`}>{kpi.delta}</div>
            </div>
          ))}
        </div>

        {/* Charts grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
          {/* Bar chart: reservations vs target */}
          <div
            className={`lg:col-span-3 p-5 sm:p-6 rounded-2xl border ${
              darkMode ? 'bg-slate-900/60 border-slate-800/80' : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Monthly Reservations vs Target
              </h3>
              <BarChart3 className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyReservations} barGap={6}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
                  <XAxis dataKey="month" stroke={axisColor} fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke={axisColor} fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={tooltipStyle} cursor={{ fill: darkMode ? '#1e293b55' : '#f1f5f955' }} />
                  <Bar dataKey="target" fill={darkMode ? '#334155' : '#cbd5e1'} radius={[6, 6, 0, 0]} name="Target" />
                  <Bar dataKey="reservations" fill="#6366f1" radius={[6, 6, 0, 0]} name="Reservations" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Donut: lead source breakdown */}
          <div
            className={`lg:col-span-2 p-5 sm:p-6 rounded-2xl border ${
              darkMode ? 'bg-slate-900/60 border-slate-800/80' : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Lead Source Breakdown
              </h3>
              <PieChartIcon className="w-4 h-4 text-purple-400" />
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={leadSourceBreakdown}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                  >
                    {leadSourceBreakdown.map((entry, index) => (
                      <Cell key={entry.name} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend
                    verticalAlign="bottom"
                    height={48}
                    iconSize={8}
                    formatter={(value) => (
                      <span style={{ fontSize: 11, color: axisColor }}>{value}</span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Conversion trend - full width line chart */}
        <div
          className={`mt-5 p-5 sm:p-6 rounded-2xl border ${
            darkMode ? 'bg-slate-900/60 border-slate-800/80' : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Conversion Rate Trend
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5">Reservation-to-sale conversion, last 6 months</p>
            </div>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setActiveTab('trend')}
                className={`px-3 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                  activeTab === 'trend'
                    ? 'bg-indigo-600 text-white'
                    : darkMode
                    ? 'bg-slate-800 text-slate-300'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                Trend
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('source')}
                className={`px-3 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                  activeTab === 'source'
                    ? 'bg-indigo-600 text-white'
                    : darkMode
                    ? 'bg-slate-800 text-slate-300'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                Table
              </button>
            </div>
          </div>

          {activeTab === 'trend' ? (
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={conversionTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
                  <XAxis dataKey="month" stroke={axisColor} fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis
                    stroke={axisColor}
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => `${v}%`}
                  />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [`${v}%`, 'Conversion']} />
                  <Line
                    type="monotone"
                    dataKey="rate"
                    stroke="#10b981"
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: '#10b981' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm">
                <thead>
                  <tr className={`text-left border-b ${darkMode ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'}`}>
                    <th className="py-2 pr-4 font-semibold">Month</th>
                    <th className="py-2 pr-4 font-semibold">Conversion Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {conversionTrend.map((row) => (
                    <tr key={row.month} className={`border-b ${darkMode ? 'border-slate-800/60' : 'border-slate-100'}`}>
                      <td className={`py-2 pr-4 ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>{row.month}</td>
                      <td className="py-2 pr-4 text-emerald-400 font-semibold">{row.rate}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
