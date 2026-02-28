import { useState } from "react";
import {
  Building2,
  Search,
  Plus,
  Users,
  Calendar,
  DollarSign,
  TrendingUp,
  Shield,
  Crown,
  Zap,
  MoreHorizontal,
  Eye,
  Edit,
  Settings,
  ChevronRight,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Clock,
  Globe,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { tenants, planDistribution, formatCurrency, formatNumber } from "@/lib/mock-data";

const planConfig: Record<string, { icon: React.ElementType; color: string; bg: string; gradient: string }> = {
  free: { icon: Globe, color: "text-gray-600", bg: "bg-gray-500/10", gradient: "from-gray-400 to-gray-500" },
  pro: { icon: Zap, color: "text-amber-600", bg: "bg-amber-500/10", gradient: "from-amber-400 to-orange-500" },
  enterprise: { icon: Crown, color: "text-primary", bg: "bg-primary/10", gradient: "from-primary to-[hsl(250,84%,44%)]" },
};

const billingConfig: Record<string, { label: string; icon: React.ElementType; color: string }> = {
  active: { label: "Ativo", icon: CheckCircle2, color: "text-emerald-600" },
  trial: { label: "Trial", icon: Clock, color: "text-amber-600" },
  overdue: { label: "Inadimplente", icon: AlertCircle, color: "text-red-600" },
};

export default function TenantsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPlan, setSelectedPlan] = useState("all");

  const filteredTenants = tenants.filter((t) => {
    if (selectedPlan !== "all" && t.plan_type !== selectedPlan) return false;
    if (searchQuery && !t.corporate_name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const totalRevenue = tenants.reduce((s, t) => s + t.revenue, 0);
  const totalOrganizers = tenants.reduce((s, t) => s + t.organizers_count, 0);
  const totalEvents = tenants.reduce((s, t) => s + t.events_count, 0);

  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-fade-in">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">
            <span className="text-gradient">Multi-Tenant</span> Management
          </h1>
          <p className="text-muted-foreground mt-1">
            Gerencie organizadores corporativos e planos SaaS
          </p>
        </div>
        <Button className="rounded-xl bg-gradient-to-r from-primary to-[hsl(250,84%,44%)] hover:opacity-90 text-white shadow-lg shadow-primary/25 px-5">
          <Plus className="w-4 h-4 mr-2" />
          Novo Tenant
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card rounded-2xl border border-border p-5 animate-slide-up">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Tenants</p>
              <p className="text-2xl font-bold mt-1">{tenants.length}</p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-[hsl(250,84%,44%)] flex items-center justify-center">
              <Building2 className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>
        <div className="bg-card rounded-2xl border border-border p-5 animate-slide-up" style={{ animationDelay: "50ms" }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Organizadores</p>
              <p className="text-2xl font-bold mt-1">{totalOrganizers}</p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>
        <div className="bg-card rounded-2xl border border-border p-5 animate-slide-up" style={{ animationDelay: "100ms" }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Eventos Totais</p>
              <p className="text-2xl font-bold mt-1">{formatNumber(totalEvents)}</p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>
        <div className="bg-card rounded-2xl border border-border p-5 animate-slide-up" style={{ animationDelay: "150ms" }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Receita Total</p>
              <p className="text-2xl font-bold mt-1">{formatCurrency(totalRevenue)}</p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Plan distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {planDistribution.map((plan, i) => {
          const config = planConfig[plan.plan.toLowerCase()];
          const PlanIcon = config.icon;
          return (
            <div
              key={plan.plan}
              className="bg-card rounded-2xl border border-border p-5 animate-slide-up"
              style={{ animationDelay: `${200 + i * 50}ms` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${config.gradient} flex items-center justify-center`}>
                  <PlanIcon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold">{plan.plan}</h3>
                  <p className="text-xs text-muted-foreground">{plan.tenants} tenants</p>
                </div>
                <Badge variant="secondary" className={`ml-auto rounded-full text-xs border-0 ${config.bg} ${config.color}`}>
                  {plan.percentage}%
                </Badge>
              </div>
              <Progress value={plan.percentage} className="h-2 rounded-full" />
              <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                <span>{plan.tenants} ativos</span>
                <span>{plan.percentage}% do total</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 animate-slide-up" style={{ animationDelay: "350ms" }}>
        <div className="flex-1 flex items-center gap-2 bg-card rounded-xl px-3 py-2.5 border border-border">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar tenants..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-sm outline-none w-full placeholder:text-muted-foreground"
          />
        </div>
        <div className="flex gap-1.5">
          {["all", "free", "pro", "enterprise"].map((plan) => (
            <button
              key={plan}
              onClick={() => setSelectedPlan(plan)}
              className={`px-4 py-2.5 rounded-xl text-xs font-medium transition-colors ${
                selectedPlan === plan
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border text-muted-foreground hover:bg-muted"
              }`}
            >
              {plan === "all" ? "Todos" : plan.charAt(0).toUpperCase() + plan.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Tenant cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredTenants.map((tenant, i) => {
          const plan = planConfig[tenant.plan_type];
          const billing = billingConfig[tenant.billing_status];
          const PlanIcon = plan.icon;
          const BillingIcon = billing.icon;

          return (
            <div
              key={tenant.id}
              className="bg-card rounded-2xl border border-border p-5 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group animate-slide-up"
              style={{ animationDelay: `${400 + i * 50}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center text-white text-xl font-bold flex-shrink-0 group-hover:scale-105 transition-transform`}>
                  {tenant.corporate_name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-lg group-hover:text-primary transition-colors">
                        {tenant.corporate_name}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="secondary" className={`rounded-full text-[10px] border-0 ${plan.bg} ${plan.color}`}>
                          <PlanIcon className="w-3 h-3 mr-1" />
                          {tenant.plan_type.toUpperCase()}
                        </Badge>
                        <div className={`flex items-center gap-1 text-xs ${billing.color}`}>
                          <BillingIcon className="w-3 h-3" />
                          <span>{billing.label}</span>
                        </div>
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button className="p-1.5 rounded-lg hover:bg-muted transition-colors">
                          <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="rounded-xl">
                        <DropdownMenuItem><Eye className="w-3.5 h-3.5 mr-2" /> Visualizar</DropdownMenuItem>
                        <DropdownMenuItem><Edit className="w-3.5 h-3.5 mr-2" /> Editar</DropdownMenuItem>
                        <DropdownMenuItem><Settings className="w-3.5 h-3.5 mr-2" /> Configurações</DropdownMenuItem>
                        <DropdownMenuItem><Shield className="w-3.5 h-3.5 mr-2" /> Permissões</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mt-4">
                    <div className="text-center p-2.5 rounded-xl bg-muted/50">
                      <Calendar className="w-4 h-4 mx-auto text-muted-foreground mb-1" />
                      <p className="text-lg font-bold">{tenant.events_count}</p>
                      <p className="text-[10px] text-muted-foreground">Eventos</p>
                    </div>
                    <div className="text-center p-2.5 rounded-xl bg-muted/50">
                      <Users className="w-4 h-4 mx-auto text-muted-foreground mb-1" />
                      <p className="text-lg font-bold">{tenant.organizers_count}</p>
                      <p className="text-[10px] text-muted-foreground">Organizadores</p>
                    </div>
                    <div className="text-center p-2.5 rounded-xl bg-muted/50">
                      <DollarSign className="w-4 h-4 mx-auto text-muted-foreground mb-1" />
                      <p className="text-lg font-bold">{formatNumber(tenant.revenue)}</p>
                      <p className="text-[10px] text-muted-foreground">Receita</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-border/50">
                    <p className="text-xs text-muted-foreground">
                      Criado em {new Date(tenant.created_at).toLocaleDateString("pt-BR")}
                    </p>
                    <button className="flex items-center gap-1 text-xs font-medium text-primary hover:underline">
                      Ver detalhes <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
