import { useState } from "react";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Globe,
  MapPin,
  Users,
  DollarSign,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Database,
  Zap,
  Activity,
  Target,
  Layers,
  PieChart as PieChartIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
} from "recharts";
import {
  revenueByMonth,
  eventsByCategory,
  usersByCity,
  cities,
  tenants,
  formatCurrency,
  formatNumber,
} from "@/lib/mock-data";

const COLORS = ["#6366f1", "#22d3a8", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4", "#ec4899", "#84cc16"];

const conversionData = [
  { city: "São Paulo", views: 120000, clicks: 45000, purchases: 12000, rate: 10 },
  { city: "Rio de Janeiro", views: 95000, clicks: 38000, purchases: 9500, rate: 10 },
  { city: "Belo Horizonte", views: 45000, clicks: 18000, purchases: 4500, rate: 10 },
  { city: "Salvador", views: 38000, clicks: 15000, purchases: 3800, rate: 10 },
  { city: "Curitiba", views: 32000, clicks: 12800, purchases: 3200, rate: 10 },
  { city: "Porto Alegre", views: 28000, clicks: 11200, purchases: 2800, rate: 10 },
];

const realtimeMetrics = [
  { time: "00:00", users: 12400, events: 45, transactions: 890 },
  { time: "04:00", users: 5200, events: 12, transactions: 320 },
  { time: "08:00", users: 28000, events: 89, transactions: 1450 },
  { time: "12:00", users: 45000, events: 156, transactions: 2800 },
  { time: "16:00", users: 62000, events: 234, transactions: 4200 },
  { time: "20:00", users: 78000, events: 312, transactions: 5600 },
  { time: "23:59", users: 34000, events: 98, transactions: 1800 },
];

const radarData = [
  { metric: "Engajamento", value: 85 },
  { metric: "Conversão", value: 72 },
  { metric: "Retenção", value: 68 },
  { metric: "Satisfação", value: 91 },
  { metric: "Crescimento", value: 78 },
  { metric: "Receita", value: 82 },
];

const pipelineSteps = [
  { name: "Event Tracking", status: "active" as const, throughput: "15.4K/s", latency: "12ms" },
  { name: "Stream Processing", status: "active" as const, throughput: "12.8K/s", latency: "45ms" },
  { name: "Data Lake (S3)", status: "active" as const, throughput: "8.2K/s", latency: "120ms" },
  { name: "ETL Pipeline", status: "active" as const, throughput: "5.6K/s", latency: "2.3s" },
  { name: "Data Warehouse", status: "active" as const, throughput: "3.1K/s", latency: "850ms" },
  { name: "BI Dashboard", status: "active" as const, throughput: "1.2K/s", latency: "1.5s" },
];

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("30d");

  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-fade-in">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">
            <span className="text-gradient">Analytics</span> & Big Data
          </h1>
          <p className="text-muted-foreground mt-1">
            Data pipeline em tempo real • Preparado para BigQuery / Redshift
          </p>
        </div>
        <div className="flex gap-2">
          {["7d", "30d", "90d", "1y"].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                timeRange === range
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border text-muted-foreground hover:bg-muted"
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Receita Total", value: "R$ 11.67M", change: "+23.5%", positive: true, icon: DollarSign, gradient: "from-emerald-500 to-emerald-600" },
          { label: "Conversão Média", value: "10.2%", change: "+1.8%", positive: true, icon: Target, gradient: "from-primary to-[hsl(250,84%,44%)]" },
          { label: "Usuários Ativos", value: "1.59M", change: "+45K", positive: true, icon: Users, gradient: "from-pink-500 to-rose-500" },
          { label: "Eventos/Mês", value: "1.116", change: "+12%", positive: true, icon: Calendar, gradient: "from-amber-500 to-orange-500" },
        ].map((kpi, i) => (
          <div
            key={kpi.label}
            className="bg-card rounded-2xl border border-border p-4 lg:p-5 animate-slide-up"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${kpi.gradient} flex items-center justify-center`}>
                <kpi.icon className="w-5 h-5 text-white" />
              </div>
              <div className={`flex items-center gap-0.5 text-xs font-medium ${kpi.positive ? "text-emerald-600" : "text-red-600"}`}>
                {kpi.positive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {kpi.change}
              </div>
            </div>
            <p className="text-xl lg:text-2xl font-bold">{kpi.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{kpi.label}</p>
          </div>
        ))}
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="bg-card border border-border rounded-xl p-1 h-auto">
          <TabsTrigger value="overview" className="rounded-lg text-xs data-[state=active]:bg-primary data-[state=active]:text-white px-4 py-2">
            Visão Geral
          </TabsTrigger>
          <TabsTrigger value="conversion" className="rounded-lg text-xs data-[state=active]:bg-primary data-[state=active]:text-white px-4 py-2">
            Conversão
          </TabsTrigger>
          <TabsTrigger value="realtime" className="rounded-lg text-xs data-[state=active]:bg-primary data-[state=active]:text-white px-4 py-2">
            Tempo Real
          </TabsTrigger>
          <TabsTrigger value="pipeline" className="rounded-lg text-xs data-[state=active]:bg-primary data-[state=active]:text-white px-4 py-2">
            Data Pipeline
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Revenue chart */}
            <div className="lg:col-span-2 bg-card rounded-2xl border border-border p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-lg">Receita por Mês</h3>
                  <p className="text-sm text-muted-foreground">Evolução anual de receita</p>
                </div>
                <Badge variant="secondary" className="rounded-full bg-emerald-500/10 text-emerald-600 border-0 px-3">
                  <TrendingUp className="w-3 h-3 mr-1" /> +23.5%
                </Badge>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={revenueByMonth}>
                  <defs>
                    <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 13% 90%)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(220 10% 46%)" />
                  <YAxis tick={{ fontSize: 12 }} stroke="hsl(220 10% 46%)" tickFormatter={(v) => `${(v / 1000000).toFixed(1)}M`} />
                  <Tooltip
                    contentStyle={{ borderRadius: 12, border: "1px solid hsl(220 13% 90%)", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
                    formatter={(value: number) => [formatCurrency(value), "Receita"]}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2.5} fill="url(#revGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Radar chart */}
            <div className="bg-card rounded-2xl border border-border p-5">
              <h3 className="font-semibold text-lg mb-1">Performance Score</h3>
              <p className="text-sm text-muted-foreground mb-4">Métricas de saúde da plataforma</p>
              <ResponsiveContainer width="100%" height={250}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="hsl(220 13% 90%)" />
                  <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11 }} stroke="hsl(220 10% 46%)" />
                  <Radar name="Score" dataKey="value" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Category & City breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-card rounded-2xl border border-border p-5">
              <h3 className="font-semibold text-lg mb-1">Receita por Categoria</h3>
              <p className="text-sm text-muted-foreground mb-4">Distribuição de receita por tipo de evento</p>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={eventsByCategory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 13% 90%)" />
                  <XAxis dataKey="category" tick={{ fontSize: 10 }} stroke="hsl(220 10% 46%)" />
                  <YAxis tick={{ fontSize: 11 }} stroke="hsl(220 10% 46%)" tickFormatter={(v) => `${(v / 1000000).toFixed(1)}M`} />
                  <Tooltip
                    contentStyle={{ borderRadius: 12, border: "1px solid hsl(220 13% 90%)" }}
                    formatter={(value: number) => [formatCurrency(value), "Receita"]}
                  />
                  <Bar dataKey="revenue" radius={[6, 6, 0, 0]}>
                    {eventsByCategory.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-card rounded-2xl border border-border p-5">
              <h3 className="font-semibold text-lg mb-1">Venda por Organizador</h3>
              <p className="text-sm text-muted-foreground mb-4">Top tenants por receita gerada</p>
              <div className="space-y-3">
                {tenants
                  .sort((a, b) => b.revenue - a.revenue)
                  .map((tenant, i) => {
                    const maxRevenue = tenants[0].revenue;
                    const percent = Math.round((tenant.revenue / maxRevenue) * 100);
                    return (
                      <div key={tenant.id} className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div
                              className="w-6 h-6 rounded-lg flex items-center justify-center text-white text-[10px] font-bold"
                              style={{ backgroundColor: COLORS[i % COLORS.length] }}
                            >
                              {i + 1}
                            </div>
                            <span className="text-sm font-medium">{tenant.corporate_name}</span>
                          </div>
                          <span className="text-sm font-bold">{formatCurrency(tenant.revenue)}</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{ width: `${percent}%`, backgroundColor: COLORS[i % COLORS.length] }}
                          />
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Conversion Tab */}
        <TabsContent value="conversion" className="space-y-4">
          <div className="bg-card rounded-2xl border border-border p-5">
            <h3 className="font-semibold text-lg mb-1">Funil de Conversão por Cidade</h3>
            <p className="text-sm text-muted-foreground mb-4">Views → Clicks → Compras</p>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={conversionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 13% 90%)" />
                <XAxis dataKey="city" tick={{ fontSize: 11 }} stroke="hsl(220 10% 46%)" />
                <YAxis tick={{ fontSize: 11 }} stroke="hsl(220 10% 46%)" tickFormatter={(v) => formatNumber(v)} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "1px solid hsl(220 13% 90%)" }}
                  formatter={(value: number, name: string) => [formatNumber(value), name === "views" ? "Visualizações" : name === "clicks" ? "Cliques" : "Compras"]}
                />
                <Bar dataKey="views" fill="#6366f1" radius={[4, 4, 0, 0]} name="views" />
                <Bar dataKey="clicks" fill="#22d3a8" radius={[4, 4, 0, 0]} name="clicks" />
                <Bar dataKey="purchases" fill="#f59e0b" radius={[4, 4, 0, 0]} name="purchases" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {conversionData.slice(0, 3).map((city, i) => (
              <div key={city.city} className="bg-card rounded-2xl border border-border p-5">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="w-4 h-4 text-primary" />
                  <h4 className="font-semibold">{city.city}</h4>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-muted-foreground">Views → Clicks</span>
                      <span className="font-medium">{Math.round((city.clicks / city.views) * 100)}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
                      <div className="h-full rounded-full bg-primary" style={{ width: `${(city.clicks / city.views) * 100}%` }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-muted-foreground">Clicks → Compras</span>
                      <span className="font-medium">{Math.round((city.purchases / city.clicks) * 100)}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
                      <div className="h-full rounded-full bg-accent" style={{ width: `${(city.purchases / city.clicks) * 100}%` }} />
                    </div>
                  </div>
                  <div className="pt-2 border-t border-border">
                    <p className="text-xs text-muted-foreground">Taxa de conversão total</p>
                    <p className="text-2xl font-bold text-primary">{city.rate}%</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* Realtime Tab */}
        <TabsContent value="realtime" className="space-y-4">
          <div className="bg-card rounded-2xl border border-border p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
              <h3 className="font-semibold text-lg">Métricas em Tempo Real</h3>
              <Badge variant="secondary" className="rounded-full text-xs border-0 bg-emerald-500/10 text-emerald-600">
                LIVE
              </Badge>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={realtimeMetrics}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 13% 90%)" />
                <XAxis dataKey="time" tick={{ fontSize: 11 }} stroke="hsl(220 10% 46%)" />
                <YAxis tick={{ fontSize: 11 }} stroke="hsl(220 10% 46%)" tickFormatter={(v) => formatNumber(v)} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "1px solid hsl(220 13% 90%)" }}
                  formatter={(value: number, name: string) => [
                    formatNumber(value),
                    name === "users" ? "Usuários" : name === "events" ? "Eventos" : "Transações",
                  ]}
                />
                <Line type="monotone" dataKey="users" stroke="#6366f1" strokeWidth={2.5} dot={{ r: 4 }} name="users" />
                <Line type="monotone" dataKey="transactions" stroke="#22d3a8" strokeWidth={2.5} dot={{ r: 4 }} name="transactions" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </TabsContent>

        {/* Pipeline Tab */}
        <TabsContent value="pipeline" className="space-y-4">
          <div className="bg-card rounded-2xl border border-border p-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Database className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Data Pipeline</h3>
                <p className="text-sm text-muted-foreground">Event Tracking → Data Warehouse → BI</p>
              </div>
              <Badge variant="secondary" className="ml-auto rounded-full text-xs border-0 bg-emerald-500/10 text-emerald-600">
                <Activity className="w-3 h-3 mr-1" /> Operacional
              </Badge>
            </div>

            <div className="space-y-4">
              {pipelineSteps.map((step, i) => (
                <div key={step.name} className="flex items-center gap-4">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-emerald-500" />
                    </div>
                    {i < pipelineSteps.length - 1 && (
                      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-0.5 h-6 bg-primary/20" />
                    )}
                  </div>
                  <div className="flex-1 bg-muted/30 rounded-xl p-3 flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm">{step.name}</p>
                      <p className="text-xs text-muted-foreground">Latência: {step.latency}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-primary">{step.throughput}</p>
                      <p className="text-xs text-emerald-600">Ativo</p>
                    </div>
                  </div>
                  {i < pipelineSteps.length - 1 && (
                    <div className="hidden sm:block text-muted-foreground">→</div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-xl bg-primary/5 border border-primary/10">
              <div className="flex items-center gap-2 mb-2">
                <Layers className="w-4 h-4 text-primary" />
                <h4 className="text-sm font-semibold">Integrações Prontas</h4>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {["BigQuery", "Redshift", "Snowflake", "Databricks"].map((tool) => (
                  <div key={tool} className="bg-card rounded-lg p-2.5 text-center border border-border">
                    <p className="text-xs font-medium">{tool}</p>
                    <p className="text-[10px] text-muted-foreground">Pronto para integrar</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
