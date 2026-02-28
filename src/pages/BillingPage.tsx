import { useState } from "react";
import {
  Crown,
  Zap,
  Globe,
  Check,
  X,
  DollarSign,
  TrendingUp,
  Users,
  Calendar,
  CreditCard,
  Receipt,
  ArrowUpRight,
  Star,
  Shield,
  Infinity,
  Building2,
  BarChart3,
  Headphones,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { tenants, formatCurrency, formatNumber, planDistribution } from "@/lib/mock-data";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const COLORS = ["#94a3b8", "#f59e0b", "#6366f1"];

interface PlanFeature {
  name: string;
  free: string | boolean;
  pro: string | boolean;
  enterprise: string | boolean;
}

const planFeatures: PlanFeature[] = [
  { name: "Eventos por mês", free: "5", pro: "50", enterprise: "Ilimitado" },
  { name: "Organizadores", free: "1", pro: "10", enterprise: "Ilimitado" },
  { name: "Taxa por ingresso", free: "10%", pro: "5%", enterprise: "2%" },
  { name: "Suporte", free: "Email", pro: "Prioritário", enterprise: "24/7 Dedicado" },
  { name: "Analytics básico", free: true, pro: true, enterprise: true },
  { name: "Analytics avançado", free: false, pro: true, enterprise: true },
  { name: "API Access", free: false, pro: true, enterprise: true },
  { name: "White-label", free: false, pro: false, enterprise: true },
  { name: "Multi-cidade", free: false, pro: true, enterprise: true },
  { name: "Relatórios customizados", free: false, pro: false, enterprise: true },
  { name: "SLA garantido", free: false, pro: "99.9%", enterprise: "99.99%" },
  { name: "Integração webhook", free: false, pro: true, enterprise: true },
  { name: "Exportação de dados", free: false, pro: "CSV", enterprise: "CSV + API + BigQuery" },
  { name: "Domínio customizado", free: false, pro: false, enterprise: true },
];

const billingHistory = [
  { id: "inv-001", tenant: "Cultura Viva", plan: "Enterprise", amount: 4999, date: "2024-03-01", status: "paid" },
  { id: "inv-002", tenant: "EventPro Brasil", plan: "Enterprise", amount: 4999, date: "2024-03-01", status: "paid" },
  { id: "inv-003", tenant: "FestivalHub", plan: "Enterprise", amount: 4999, date: "2024-03-01", status: "paid" },
  { id: "inv-004", tenant: "ShowTime Corp", plan: "Pro", amount: 999, date: "2024-03-01", status: "paid" },
  { id: "inv-005", tenant: "MusicLive SA", plan: "Pro", amount: 999, date: "2024-03-01", status: "pending" },
  { id: "inv-006", tenant: "TechEvents Inc", plan: "Free", amount: 0, date: "2024-03-01", status: "free" },
];

const mrrData = [
  { month: "Jan", mrr: 42000 },
  { month: "Fev", mrr: 48000 },
  { month: "Mar", mrr: 55000 },
  { month: "Abr", mrr: 62000 },
  { month: "Mai", mrr: 71000 },
  { month: "Jun", mrr: 78000 },
  { month: "Jul", mrr: 85000 },
  { month: "Ago", mrr: 92000 },
  { month: "Set", mrr: 98000 },
  { month: "Out", mrr: 108000 },
  { month: "Nov", mrr: 118000 },
  { month: "Dez", mrr: 132000 },
];

export default function BillingPage() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");

  const plans = [
    {
      name: "Free",
      icon: Globe,
      price: { monthly: 0, annual: 0 },
      color: "#94a3b8",
      gradient: "from-gray-400 to-gray-500",
      description: "Para começar a explorar a plataforma",
      popular: false,
      cta: "Começar Grátis",
    },
    {
      name: "Pro",
      icon: Zap,
      price: { monthly: 999, annual: 9990 },
      color: "#f59e0b",
      gradient: "from-amber-400 to-orange-500",
      description: "Para organizadores profissionais",
      popular: true,
      cta: "Assinar Pro",
    },
    {
      name: "Enterprise",
      icon: Crown,
      price: { monthly: 4999, annual: 49990 },
      color: "#6366f1",
      gradient: "from-primary to-[hsl(250,84%,44%)]",
      description: "Para grandes corporações e eventos",
      popular: false,
      cta: "Falar com Vendas",
    },
  ];

  const totalMRR = mrrData[mrrData.length - 1].mrr;
  const totalARR = totalMRR * 12;

  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="animate-fade-in">
        <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">
          <span className="text-gradient">Monetização</span> SaaS
        </h1>
        <p className="text-muted-foreground mt-1">
          Planos, billing e métricas de receita recorrente
        </p>
      </div>

      {/* Revenue KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "MRR", value: formatCurrency(totalMRR), change: "+12.3%", icon: DollarSign, gradient: "from-emerald-500 to-emerald-600" },
          { label: "ARR", value: formatCurrency(totalARR), change: "+28.5%", icon: TrendingUp, gradient: "from-primary to-[hsl(250,84%,44%)]" },
          { label: "Total Tenants", value: formatNumber(planDistribution.reduce((s, p) => s + p.tenants, 0)), change: "+156 este mês", icon: Building2, gradient: "from-amber-500 to-orange-500" },
          { label: "Churn Rate", value: "2.1%", change: "-0.3% vs anterior", icon: Users, gradient: "from-pink-500 to-rose-500" },
        ].map((kpi, i) => (
          <div
            key={kpi.label}
            className="bg-card rounded-2xl border border-border p-5 animate-slide-up"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${kpi.gradient} flex items-center justify-center`}>
                <kpi.icon className="w-5 h-5 text-white" />
              </div>
              <div className="flex items-center gap-0.5 text-xs font-medium text-emerald-600">
                <ArrowUpRight className="w-3 h-3" />
                {kpi.change}
              </div>
            </div>
            <p className="text-2xl font-bold">{kpi.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{kpi.label}</p>
          </div>
        ))}
      </div>

      {/* MRR Chart + Plan Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-card rounded-2xl border border-border p-5 animate-slide-up" style={{ animationDelay: "200ms" }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-lg">Evolução do MRR</h3>
              <p className="text-sm text-muted-foreground">Receita mensal recorrente</p>
            </div>
            <Badge variant="secondary" className="rounded-full bg-emerald-500/10 text-emerald-600 border-0 px-3">
              <TrendingUp className="w-3 h-3 mr-1" /> +214%
            </Badge>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={mrrData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 13% 90%)" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(220 10% 46%)" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(220 10% 46%)" tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: "1px solid hsl(220 13% 90%)", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
                formatter={(value: number) => [formatCurrency(value), "MRR"]}
              />
              <Bar dataKey="mrr" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card rounded-2xl border border-border p-5 animate-slide-up" style={{ animationDelay: "250ms" }}>
          <h3 className="font-semibold text-lg mb-1">Distribuição de Planos</h3>
          <p className="text-sm text-muted-foreground mb-4">
            {planDistribution.reduce((s, p) => s + p.tenants, 0)} tenants ativos
          </p>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={planDistribution}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={75}
                paddingAngle={3}
                dataKey="tenants"
              >
                {planDistribution.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ borderRadius: 12, border: "1px solid hsl(220 13% 90%)" }}
                formatter={(value: number, _: string, entry: { payload: { plan: string } }) => [value, entry.payload.plan]}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {planDistribution.map((plan, i) => (
              <div key={plan.plan} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-sm font-medium">{plan.plan}</span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold">{plan.tenants}</span>
                  <span className="text-xs text-muted-foreground ml-1">({plan.percentage}%)</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing Plans */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Planos & Preços</h2>
          <div className="flex items-center gap-2 bg-muted rounded-xl p-1">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
                billingCycle === "monthly" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground"
              }`}
            >
              Mensal
            </button>
            <button
              onClick={() => setBillingCycle("annual")}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
                billingCycle === "annual" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground"
              }`}
            >
              Anual
              <Badge variant="secondary" className="ml-1.5 rounded-full text-[9px] border-0 bg-emerald-500/10 text-emerald-600 px-1.5">
                -17%
              </Badge>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`bg-card rounded-2xl border-2 p-6 relative transition-all hover:shadow-xl animate-slide-up ${
                plan.popular ? "border-primary shadow-lg shadow-primary/10" : "border-border"
              }`}
              style={{ animationDelay: `${300 + i * 80}ms` }}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="rounded-full bg-primary text-white border-0 px-4 py-1 text-xs shadow-lg shadow-primary/25">
                    <Star className="w-3 h-3 mr-1 fill-white" /> Mais Popular
                  </Badge>
                </div>
              )}

              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center`}>
                  <plan.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">{plan.name}</h3>
                  <p className="text-xs text-muted-foreground">{plan.description}</p>
                </div>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold">
                    {plan.price[billingCycle] === 0 ? "Grátis" : formatCurrency(plan.price[billingCycle])}
                  </span>
                  {plan.price[billingCycle] > 0 && (
                    <span className="text-sm text-muted-foreground">
                      /{billingCycle === "monthly" ? "mês" : "ano"}
                    </span>
                  )}
                </div>
              </div>

              <Button
                className={`w-full rounded-xl py-5 font-semibold ${
                  plan.popular
                    ? "bg-gradient-to-r from-primary to-[hsl(250,84%,44%)] text-white shadow-lg shadow-primary/25 hover:opacity-90"
                    : "bg-muted text-foreground hover:bg-muted/80"
                }`}
              >
                {plan.cta}
              </Button>

              <div className="mt-6 space-y-3">
                {planFeatures.slice(0, 7).map((feature) => {
                  const value = feature[plan.name.toLowerCase() as "free" | "pro" | "enterprise"];
                  const isAvailable = value !== false;
                  return (
                    <div key={feature.name} className="flex items-center gap-2.5">
                      {isAvailable ? (
                        <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      ) : (
                        <X className="w-4 h-4 text-muted-foreground/30 flex-shrink-0" />
                      )}
                      <span className={`text-xs ${isAvailable ? "text-foreground" : "text-muted-foreground/50"}`}>
                        {feature.name}
                        {typeof value === "string" && (
                          <span className="font-semibold ml-1">({value})</span>
                        )}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Feature Comparison Table */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden animate-slide-up" style={{ animationDelay: "500ms" }}>
        <div className="p-5 border-b border-border">
          <h3 className="font-semibold text-lg">Comparação Completa de Planos</h3>
          <p className="text-sm text-muted-foreground">Todas as funcionalidades por plano</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="text-left py-3 px-5 font-medium text-muted-foreground">Funcionalidade</th>
                <th className="text-center py-3 px-5 font-medium text-muted-foreground">Free</th>
                <th className="text-center py-3 px-5 font-medium text-muted-foreground">
                  <span className="text-amber-600">Pro</span>
                </th>
                <th className="text-center py-3 px-5 font-medium text-muted-foreground">
                  <span className="text-primary">Enterprise</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {planFeatures.map((feature, i) => (
                <tr key={feature.name} className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                  <td className="py-3 px-5 font-medium text-sm">{feature.name}</td>
                  {(["free", "pro", "enterprise"] as const).map((plan) => {
                    const value = feature[plan];
                    return (
                      <td key={plan} className="py-3 px-5 text-center">
                        {value === true ? (
                          <Check className="w-4 h-4 text-emerald-500 mx-auto" />
                        ) : value === false ? (
                          <X className="w-4 h-4 text-muted-foreground/30 mx-auto" />
                        ) : (
                          <span className="text-xs font-semibold">{value}</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Billing History */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden animate-slide-up" style={{ animationDelay: "550ms" }}>
        <div className="p-5 border-b border-border flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <Receipt className="w-5 h-5 text-primary" />
              Histórico de Faturamento
            </h3>
            <p className="text-sm text-muted-foreground">Últimas faturas por tenant</p>
          </div>
          <Button variant="outline" className="rounded-xl text-xs">
            <CreditCard className="w-3.5 h-3.5 mr-1.5" />
            Exportar
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="text-left py-3 px-5 font-medium text-muted-foreground">Fatura</th>
                <th className="text-left py-3 px-5 font-medium text-muted-foreground">Tenant</th>
                <th className="text-left py-3 px-5 font-medium text-muted-foreground hidden sm:table-cell">Plano</th>
                <th className="text-left py-3 px-5 font-medium text-muted-foreground">Status</th>
                <th className="text-right py-3 px-5 font-medium text-muted-foreground">Valor</th>
              </tr>
            </thead>
            <tbody>
              {billingHistory.map((inv) => (
                <tr key={inv.id} className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                  <td className="py-3 px-5">
                    <code className="text-xs bg-muted px-2 py-0.5 rounded-md font-mono">{inv.id}</code>
                  </td>
                  <td className="py-3 px-5 font-medium">{inv.tenant}</td>
                  <td className="py-3 px-5 hidden sm:table-cell">
                    <Badge
                      variant="secondary"
                      className={`rounded-full text-[10px] border-0 ${
                        inv.plan === "Enterprise" ? "bg-primary/10 text-primary" :
                        inv.plan === "Pro" ? "bg-amber-500/10 text-amber-600" :
                        "bg-muted text-muted-foreground"
                      }`}
                    >
                      {inv.plan}
                    </Badge>
                  </td>
                  <td className="py-3 px-5">
                    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                      inv.status === "paid" ? "bg-emerald-500/10 text-emerald-600" :
                      inv.status === "pending" ? "bg-amber-500/10 text-amber-600" :
                      "bg-muted text-muted-foreground"
                    }`}>
                      {inv.status === "paid" ? "Pago" : inv.status === "pending" ? "Pendente" : "Gratuito"}
                    </div>
                  </td>
                  <td className="py-3 px-5 text-right font-semibold">
                    {inv.amount === 0 ? "—" : formatCurrency(inv.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
