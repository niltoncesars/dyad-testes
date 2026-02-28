import { useMemo } from "react";
import {
  Calendar,
  Users,
  Ticket,
  DollarSign,
  TrendingUp,
  MapPin,
  Building2,
  Globe,
  ArrowUpRight,
  Star,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import StatCard from "@/components/StatCard";
import {
  events,
  tenants,
  cities,
  tickets,
  revenueByMonth,
  eventsByCategory,
  usersByCity,
  formatCurrency,
  formatNumber,
} from "@/lib/mock-data";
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
} from "recharts";

const COLORS = ["#6366f1", "#22d3a8", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4", "#ec4899", "#84cc16"];

export default function Dashboard() {
  const totalRevenue = useMemo(() => revenueByMonth.reduce((s, m) => s + m.revenue, 0), []);
  const totalTickets = useMemo(() => revenueByMonth.reduce((s, m) => s + m.tickets, 0), []);
  const totalUsers = useMemo(() => usersByCity.reduce((s, c) => s + c.users, 0), []);

  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-[1600px] mx-auto">
      {/* Page header */}
      <div className="animate-fade-in">
        <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">
          Dashboard <span className="text-gradient">Enterprise</span>
        </h1>
        <p className="text-muted-foreground mt-1">
          Visão geral da plataforma EventMap — {cities.length} cidades, {tenants.length} tenants ativos
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Receita Total"
          value={formatCurrency(totalRevenue)}
          change="+23.5% vs mês anterior"
          changeType="positive"
          icon={DollarSign}
          iconColor="bg-gradient-to-br from-emerald-500 to-emerald-600"
          delay={0}
        />
        <StatCard
          title="Eventos Ativos"
          value={formatNumber(events.length * 95)}
          change="+12 novos hoje"
          changeType="positive"
          icon={Calendar}
          iconColor="bg-gradient-to-br from-[hsl(250,84%,54%)] to-[hsl(250,84%,44%)]"
          delay={50}
        />
        <StatCard
          title="Ingressos Vendidos"
          value={formatNumber(totalTickets)}
          change="+8.2% esta semana"
          changeType="positive"
          icon={Ticket}
          iconColor="bg-gradient-to-br from-amber-500 to-orange-500"
          delay={100}
        />
        <StatCard
          title="Usuários Ativos"
          value={formatNumber(totalUsers)}
          change="+45K novos este mês"
          changeType="positive"
          icon={Users}
          iconColor="bg-gradient-to-br from-pink-500 to-rose-500"
          delay={150}
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue chart */}
        <div className="lg:col-span-2 bg-card rounded-2xl border border-border p-5 animate-slide-up" style={{ animationDelay: "200ms" }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-lg">Receita Mensal</h3>
              <p className="text-sm text-muted-foreground">Evolução de receita e ingressos vendidos</p>
            </div>
            <Badge variant="secondary" className="rounded-full bg-emerald-500/10 text-emerald-600 border-0 px-3">
              <TrendingUp className="w-3 h-3 mr-1" /> +23.5%
            </Badge>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={revenueByMonth}>
              <defs>
                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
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
              <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2.5} fill="url(#revenueGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Category pie */}
        <div className="bg-card rounded-2xl border border-border p-5 animate-slide-up" style={{ animationDelay: "250ms" }}>
          <h3 className="font-semibold text-lg mb-1">Eventos por Categoria</h3>
          <p className="text-sm text-muted-foreground mb-4">Distribuição de {events.length * 95} eventos</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={eventsByCategory}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={3}
                dataKey="count"
              >
                {eventsByCategory.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ borderRadius: 12, border: "1px solid hsl(220 13% 90%)" }}
                formatter={(value: number, _: string, entry: { payload: { category: string } }) => [value, entry.payload.category]}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-1.5 mt-2">
            {eventsByCategory.slice(0, 6).map((cat, i) => (
              <div key={cat.category} className="flex items-center gap-1.5 text-xs">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                <span className="text-muted-foreground truncate">{cat.category}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Second row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Users by city */}
        <div className="bg-card rounded-2xl border border-border p-5 animate-slide-up" style={{ animationDelay: "300ms" }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-lg">Usuários por Cidade</h3>
              <p className="text-sm text-muted-foreground">Top 10 cidades com mais usuários</p>
            </div>
            <MapPin className="w-5 h-5 text-muted-foreground" />
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={usersByCity} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 13% 90%)" />
              <XAxis type="number" tick={{ fontSize: 11 }} stroke="hsl(220 10% 46%)" tickFormatter={(v) => formatNumber(v)} />
              <YAxis type="category" dataKey="city" tick={{ fontSize: 11 }} stroke="hsl(220 10% 46%)" width={90} />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: "1px solid hsl(220 13% 90%)" }}
                formatter={(value: number) => [formatNumber(value), "Usuários"]}
              />
              <Bar dataKey="users" fill="#6366f1" radius={[0, 6, 6, 0]} />
              <Bar dataKey="active" fill="#22d3a8" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent events */}
        <div className="bg-card rounded-2xl border border-border p-5 animate-slide-up" style={{ animationDelay: "350ms" }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-lg">Eventos em Destaque</h3>
              <p className="text-sm text-muted-foreground">Eventos com maior demanda</p>
            </div>
            <Star className="w-5 h-5 text-amber-500" />
          </div>
          <div className="space-y-3">
            {events.slice(0, 5).map((event, i) => (
              <div
                key={event.id}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50 transition-colors group cursor-pointer"
              >
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-12 h-12 rounded-xl object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate group-hover:text-[hsl(250,84%,54%)] transition-colors">
                    {event.title}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                    <MapPin className="w-3 h-3" />
                    <span>{event.city_name}</span>
                    <span>•</span>
                    <span>{event.date}</span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm font-semibold">{formatCurrency(event.price)}</p>
                  <p className="text-xs text-muted-foreground">
                    {Math.round((event.tickets_sold / event.tickets_total) * 100)}% vendido
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tenants overview */}
      <div className="bg-card rounded-2xl border border-border p-5 animate-slide-up" style={{ animationDelay: "400ms" }}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-lg">Tenants Corporativos</h3>
            <p className="text-sm text-muted-foreground">Organizadores multi-tenant ativos na plataforma</p>
          </div>
          <Building2 className="w-5 h-5 text-muted-foreground" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-2 font-medium text-muted-foreground">Empresa</th>
                <th className="text-left py-3 px-2 font-medium text-muted-foreground">Plano</th>
                <th className="text-left py-3 px-2 font-medium text-muted-foreground">Status</th>
                <th className="text-right py-3 px-2 font-medium text-muted-foreground">Eventos</th>
                <th className="text-right py-3 px-2 font-medium text-muted-foreground hidden sm:table-cell">Organizadores</th>
                <th className="text-right py-3 px-2 font-medium text-muted-foreground hidden md:table-cell">Receita</th>
              </tr>
            </thead>
            <tbody>
              {tenants.map((tenant) => (
                <tr key={tenant.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[hsl(250,84%,54%)] to-[hsl(172,66%,50%)] flex items-center justify-center text-white text-xs font-bold">
                        {tenant.corporate_name.charAt(0)}
                      </div>
                      <span className="font-medium">{tenant.corporate_name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-2">
                    <Badge
                      variant="secondary"
                      className={`rounded-full text-xs border-0 ${
                        tenant.plan_type === "enterprise"
                          ? "bg-[hsl(250,84%,54%)]/10 text-[hsl(250,84%,54%)]"
                          : tenant.plan_type === "pro"
                          ? "bg-amber-500/10 text-amber-600"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {tenant.plan_type.toUpperCase()}
                    </Badge>
                  </td>
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-1.5">
                      <div className={`w-2 h-2 rounded-full ${
                        tenant.billing_status === "active" ? "bg-emerald-500" :
                        tenant.billing_status === "trial" ? "bg-amber-500" : "bg-red-500"
                      }`} />
                      <span className="text-xs capitalize">{tenant.billing_status}</span>
                    </div>
                  </td>
                  <td className="py-3 px-2 text-right font-medium">{tenant.events_count}</td>
                  <td className="py-3 px-2 text-right hidden sm:table-cell">{tenant.organizers_count}</td>
                  <td className="py-3 px-2 text-right font-medium hidden md:table-cell">{formatCurrency(tenant.revenue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
