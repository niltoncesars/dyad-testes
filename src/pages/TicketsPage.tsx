import { useState, useMemo } from "react";
import {
  Ticket,
  Search,
  Filter,
  Download,
  RefreshCw,
  CheckCircle2,
  Clock,
  XCircle,
  RotateCcw,
  DollarSign,
  TrendingUp,
  ShieldCheck,
  Zap,
  Lock,
  AlertTriangle,
  MoreHorizontal,
  Eye,
  Mail,
  Ban,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { tickets, formatCurrency } from "@/lib/mock-data";

const statusConfig: Record<string, { label: string; icon: React.ElementType; color: string; bg: string }> = {
  confirmed: { label: "Confirmado", icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-500/10" },
  pending: { label: "Pendente", icon: Clock, color: "text-amber-600", bg: "bg-amber-500/10" },
  refunded: { label: "Reembolsado", icon: RotateCcw, color: "text-blue-600", bg: "bg-blue-500/10" },
  cancelled: { label: "Cancelado", icon: XCircle, color: "text-red-600", bg: "bg-red-500/10" },
};

// Simulated saga/transaction states
const transactionSteps = [
  { name: "Reserva", status: "completed" as const },
  { name: "Pagamento", status: "completed" as const },
  { name: "Confirmação", status: "completed" as const },
  { name: "Notificação", status: "completed" as const },
];

export default function TicketsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [showSagaPanel, setShowSagaPanel] = useState(false);

  const filteredTickets = useMemo(() => {
    return tickets.filter((t) => {
      if (selectedStatus !== "all" && t.status !== selectedStatus) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          t.buyer_name.toLowerCase().includes(q) ||
          t.event_title.toLowerCase().includes(q) ||
          t.buyer_email.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [searchQuery, selectedStatus]);

  const totalRevenue = tickets.filter((t) => t.status === "confirmed").reduce((s, t) => s + t.total_price, 0);
  const totalTickets = tickets.reduce((s, t) => s + t.quantity, 0);
  const confirmedCount = tickets.filter((t) => t.status === "confirmed").length;
  const pendingCount = tickets.filter((t) => t.status === "pending").length;

  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-fade-in">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">
            Sistema de <span className="text-gradient">Ingressos</span>
          </h1>
          <p className="text-muted-foreground mt-1">
            Gestão transacional com consistência garantida • Saga Pattern
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="rounded-xl" onClick={() => setShowSagaPanel(!showSagaPanel)}>
            <Zap className="w-4 h-4 mr-2" />
            Saga Monitor
          </Button>
          <Button variant="outline" className="rounded-xl">
            <Download className="w-4 h-4 mr-2" />
            Exportar
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card rounded-2xl border border-border p-5 animate-slide-up">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Receita Confirmada</p>
              <p className="text-2xl font-bold mt-1">{formatCurrency(totalRevenue)}</p>
              <p className="text-xs text-emerald-500 font-medium mt-1">+18.3% vs semana anterior</p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>
        <div className="bg-card rounded-2xl border border-border p-5 animate-slide-up" style={{ animationDelay: "50ms" }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Ingressos</p>
              <p className="text-2xl font-bold mt-1">{totalTickets}</p>
              <p className="text-xs text-muted-foreground mt-1">{tickets.length} transações</p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-[hsl(250,84%,44%)] flex items-center justify-center">
              <Ticket className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>
        <div className="bg-card rounded-2xl border border-border p-5 animate-slide-up" style={{ animationDelay: "100ms" }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Confirmados</p>
              <p className="text-2xl font-bold mt-1">{confirmedCount}</p>
              <p className="text-xs text-emerald-500 font-medium mt-1">
                {Math.round((confirmedCount / tickets.length) * 100)}% taxa de sucesso
              </p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>
        <div className="bg-card rounded-2xl border border-border p-5 animate-slide-up" style={{ animationDelay: "150ms" }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Pendentes</p>
              <p className="text-2xl font-bold mt-1">{pendingCount}</p>
              <p className="text-xs text-amber-500 font-medium mt-1">Aguardando processamento</p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Saga Pattern Monitor */}
      {showSagaPanel && (
        <div className="bg-card rounded-2xl border border-border p-5 animate-slide-up">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Saga Pattern Monitor</h3>
              <p className="text-sm text-muted-foreground">Fluxo transacional distribuído com eventual consistency</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Transaction flow */}
            <div className="bg-muted/30 rounded-xl p-4">
              <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                <Lock className="w-4 h-4 text-primary" />
                Fluxo de Compra (Saga)
              </h4>
              <div className="space-y-3">
                {transactionSteps.map((step, i) => (
                  <div key={step.name} className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      </div>
                      {i < transactionSteps.length - 1 && (
                        <div className="absolute top-8 left-1/2 -translate-x-1/2 w-0.5 h-4 bg-emerald-500/30" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{step.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {i === 0 && "Lock otimista no estoque"}
                        {i === 1 && "Gateway de pagamento processado"}
                        {i === 2 && "Ingresso gerado com idempotência"}
                        {i === 3 && "Email + Push enviados"}
                      </p>
                    </div>
                    <Badge variant="secondary" className="rounded-full text-[10px] border-0 bg-emerald-500/10 text-emerald-600">
                      OK
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            {/* Consistency guarantees */}
            <div className="bg-muted/30 rounded-xl p-4">
              <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-primary" />
                Garantias de Consistência
              </h4>
              <div className="space-y-2.5">
                {[
                  { label: "Idempotência", desc: "Requisições duplicadas são ignoradas", active: true },
                  { label: "Lock Otimista", desc: "Controle de concorrência no estoque", active: true },
                  { label: "Anti-Overselling", desc: "Validação atômica de disponibilidade", active: true },
                  { label: "Compensação", desc: "Rollback automático em falhas", active: true },
                  { label: "Fila de Picos", desc: "BullMQ para alta demanda", active: true },
                  { label: "Eventual Consistency", desc: "Sincronização assíncrona entre serviços", active: true },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className={`w-2 h-2 rounded-full ${item.active ? "bg-emerald-500" : "bg-red-500"}`} />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{item.label}</p>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 flex items-center gap-2 bg-card rounded-xl px-3 py-2.5 border border-border">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar por comprador, evento ou email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-sm outline-none w-full placeholder:text-muted-foreground"
          />
        </div>
        <div className="flex gap-1.5">
          {["all", "confirmed", "pending", "refunded", "cancelled"].map((status) => {
            const config = status !== "all" ? statusConfig[status] : null;
            return (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={`px-3 py-2.5 rounded-xl text-xs font-medium transition-colors whitespace-nowrap ${
                  selectedStatus === status
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border border-border text-muted-foreground hover:bg-muted"
                }`}
              >
                {status === "all" ? "Todos" : config?.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tickets table */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden animate-slide-up" style={{ animationDelay: "200ms" }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">ID</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Comprador</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground hidden md:table-cell">Evento</th>
                <th className="text-center py-3 px-4 font-medium text-muted-foreground hidden sm:table-cell">Qtd</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                <th className="text-right py-3 px-4 font-medium text-muted-foreground">Valor</th>
                <th className="text-right py-3 px-4 font-medium text-muted-foreground hidden lg:table-cell">Data</th>
                <th className="text-right py-3 px-4 font-medium text-muted-foreground w-10"></th>
              </tr>
            </thead>
            <tbody>
              {filteredTickets.map((ticket, i) => {
                const status = statusConfig[ticket.status];
                const StatusIcon = status.icon;
                return (
                  <tr
                    key={ticket.id}
                    className="border-b border-border/50 hover:bg-muted/30 transition-colors"
                  >
                    <td className="py-3 px-4">
                      <code className="text-xs bg-muted px-2 py-0.5 rounded-md font-mono">
                        {ticket.id}
                      </code>
                    </td>
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-medium">{ticket.buyer_name}</p>
                        <p className="text-xs text-muted-foreground">{ticket.buyer_email}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4 hidden md:table-cell">
                      <p className="text-sm truncate max-w-[200px]">{ticket.event_title}</p>
                    </td>
                    <td className="py-3 px-4 text-center hidden sm:table-cell">
                      <Badge variant="secondary" className="rounded-full text-xs border-0">
                        {ticket.quantity}x
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
                        <StatusIcon className="w-3 h-3" />
                        {status.label}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right font-semibold">
                      {formatCurrency(ticket.total_price)}
                    </td>
                    <td className="py-3 px-4 text-right text-xs text-muted-foreground hidden lg:table-cell">
                      {new Date(ticket.purchased_at).toLocaleDateString("pt-BR")}
                      <br />
                      <span className="text-[10px]">
                        {new Date(ticket.purchased_at).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button className="p-1 rounded-lg hover:bg-muted transition-colors">
                            <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="rounded-xl">
                          <DropdownMenuItem><Eye className="w-3.5 h-3.5 mr-2" /> Detalhes</DropdownMenuItem>
                          <DropdownMenuItem><Mail className="w-3.5 h-3.5 mr-2" /> Reenviar email</DropdownMenuItem>
                          <DropdownMenuItem><RotateCcw className="w-3.5 h-3.5 mr-2" /> Reembolsar</DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600"><Ban className="w-3.5 h-3.5 mr-2" /> Cancelar</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
