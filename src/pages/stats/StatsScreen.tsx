import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { 
  TrendingUp, 
  TrendingDown,
  Calendar
} from "lucide-react";
import { cn } from "@/lib/utils";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";

const periods = ["Jour", "Semaine", "Mois"];

const weeklyData = [
  { day: "Lun", revenue: 42000 },
  { day: "Mar", revenue: 38000 },
  { day: "Mer", revenue: 55000 },
  { day: "Jeu", revenue: 48000 },
  { day: "Ven", revenue: 62000 },
  { day: "Sam", revenue: 58000 },
  { day: "Dim", revenue: 35000 },
];

const monthlyTrend = [
  { month: "Sep", revenue: 980000 },
  { month: "Oct", revenue: 1100000 },
  { month: "Nov", revenue: 1250000 },
  { month: "Déc", revenue: 1150000 },
  { month: "Jan", revenue: 890000 },
];

const distributionData = [
  { name: "Bénéfice chauffeur", value: 65, color: "hsl(145, 72%, 45%)" },
  { name: "Versement boss", value: 25, color: "hsl(35, 92%, 55%)" },
  { name: "Carburant", value: 10, color: "hsl(220, 15%, 40%)" },
];

const stats = {
  totalRevenue: 1250000,
  totalPaidToBoss: 450000,
  netProfit: 680000,
  regularityRate: 92,
  bestMonth: "Novembre",
  avgDaily: 45000,
};

export default function StatsScreen() {
  const [selectedPeriod, setSelectedPeriod] = useState("Semaine");

  return (
    <AppLayout>
      <div className="px-4 py-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Statistiques</h1>
          <p className="text-muted-foreground">Analysez vos performances</p>
        </div>

        {/* Period Selector */}
        <div className="flex gap-2 p-1 bg-card rounded-xl border border-border">
          {periods.map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={cn(
                "flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all duration-200",
                selectedPeriod === period 
                  ? "gradient-primary text-primary-foreground" 
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {period}
            </button>
          ))}
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-card rounded-xl p-4 border border-border">
            <p className="text-sm text-muted-foreground mb-1">Revenus totaux</p>
            <p className="text-xl font-bold text-foreground">{(stats.totalRevenue / 1000).toFixed(0)}K</p>
            <div className="flex items-center gap-1 mt-1 text-success text-xs">
              <TrendingUp className="h-3 w-3" />
              +12% vs mois dernier
            </div>
          </div>
          <div className="bg-card rounded-xl p-4 border border-border">
            <p className="text-sm text-muted-foreground mb-1">Bénéfice net</p>
            <p className="text-xl font-bold text-success">{(stats.netProfit / 1000).toFixed(0)}K</p>
            <div className="flex items-center gap-1 mt-1 text-success text-xs">
              <TrendingUp className="h-3 w-3" />
              +8% vs mois dernier
            </div>
          </div>
          <div className="bg-card rounded-xl p-4 border border-border">
            <p className="text-sm text-muted-foreground mb-1">Versé au boss</p>
            <p className="text-xl font-bold text-warning">{(stats.totalPaidToBoss / 1000).toFixed(0)}K</p>
            <p className="text-xs text-muted-foreground mt-1">Ce mois</p>
          </div>
          <div className="bg-card rounded-xl p-4 border border-border">
            <p className="text-sm text-muted-foreground mb-1">Taux régularité</p>
            <p className="text-xl font-bold text-primary">{stats.regularityRate}%</p>
            <p className="text-xs text-muted-foreground mt-1">Versements à temps</p>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="bg-card rounded-xl p-4 border border-border">
          <h3 className="font-semibold text-foreground mb-4">Revenus hebdomadaires</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false}
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false}
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                  tickFormatter={(value) => `${value / 1000}K`}
                />
                <Bar 
                  dataKey="revenue" 
                  fill="hsl(var(--primary))" 
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Line Chart */}
        <div className="bg-card rounded-xl p-4 border border-border">
          <h3 className="font-semibold text-foreground mb-4">Évolution mensuelle</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyTrend}>
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false}
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false}
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                  tickFormatter={(value) => `${value / 1000000}M`}
                />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={3}
                  dot={{ fill: 'hsl(var(--primary))', strokeWidth: 0, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="bg-card rounded-xl p-4 border border-border">
          <h3 className="font-semibold text-foreground mb-4">Répartition des revenus</h3>
          <div className="flex items-center gap-4">
            <div className="h-32 w-32">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={distributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={35}
                    outerRadius={55}
                    dataKey="value"
                  >
                    {distributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 space-y-2">
              {distributionData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm text-muted-foreground">{item.name}</span>
                  </div>
                  <span className="text-sm font-medium text-foreground">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Best Performance */}
        <div className="gradient-primary rounded-xl p-4">
          <div className="flex items-center gap-3">
            <Calendar className="h-6 w-6 text-primary-foreground" />
            <div>
              <p className="text-primary-foreground/70 text-sm">Mois le plus rentable</p>
              <p className="text-xl font-bold text-primary-foreground">{stats.bestMonth}</p>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
