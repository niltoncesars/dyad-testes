import { useState } from "react";
import {
  Server,
  Database,
  Globe,
  Shield,
  Zap,
  ArrowRight,
  ArrowDown,
  CheckCircle2,
  Activity,
  Cloud,
  Layers,
  GitBranch,
  Lock,
  Wifi,
  HardDrive,
  Users,
  Calendar,
  Ticket,
  DollarSign,
  Bell,
  BarChart3,
  Network,
  Container,
  MonitorSmartphone,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ServiceNode {
  id: string;
  name: string;
  icon: React.ElementType;
  color: string;
  description: string;
  tech: string[];
  connections: string[];
  layer: "client" | "gateway" | "service" | "data" | "infra";
}

const serviceNodes: ServiceNode[] = [
  { id: "mobile", name: "Mobile App", icon: MonitorSmartphone, color: "#6366f1", description: "React Native + TypeScript", tech: ["React Native", "Mapbox", "Offline Cache"], connections: ["gateway"], layer: "client" },
  { id: "web", name: "Web App", icon: Globe, color: "#6366f1", description: "React + Vite + TypeScript", tech: ["React", "Vite", "TailwindCSS"], connections: ["gateway"], layer: "client" },
  { id: "gateway", name: "API Gateway", icon: Shield, color: "#8b5cf6", description: "Rate limiting, Auth, Routing", tech: ["NGINX", "Kong", "JWT"], connections: ["auth", "user", "event", "ticket", "payment", "notification", "analytics"], layer: "gateway" },
  { id: "auth", name: "Auth Service", icon: Lock, color: "#ef4444", description: "JWT, OAuth2, RBAC", tech: ["Node.js", "Passport", "Redis"], connections: ["postgres", "redis"], layer: "service" },
  { id: "user", name: "User Service", icon: Users, color: "#ec4899", description: "Multi-tenant user management", tech: ["Node.js", "Prisma", "CQRS"], connections: ["postgres", "redis", "kafka"], layer: "service" },
  { id: "event", name: "Event Service", icon: Calendar, color: "#06b6d4", description: "Geo-located event CRUD", tech: ["Node.js", "PostGIS", "Redis"], connections: ["postgres", "redis", "kafka", "s3"], layer: "service" },
  { id: "ticket", name: "Ticket Service", icon: Ticket, color: "#f59e0b", description: "Saga pattern, idempotency", tech: ["Node.js", "BullMQ", "Redis"], connections: ["postgres", "redis", "kafka"], layer: "service" },
  { id: "payment", name: "Payment Service", icon: DollarSign, color: "#22c55e", description: "Stripe, transactional integrity", tech: ["Node.js", "Stripe SDK", "Saga"], connections: ["postgres", "redis", "kafka"], layer: "service" },
  { id: "notification", name: "Notification Svc", icon: Bell, color: "#f97316", description: "Push, Email, SMS", tech: ["Node.js", "FCM", "SES"], connections: ["redis", "kafka"], layer: "service" },
  { id: "analytics", name: "Analytics Service", icon: BarChart3, color: "#14b8a6", description: "Event tracking, data pipeline", tech: ["Node.js", "Kafka", "BigQuery"], connections: ["postgres", "kafka", "s3"], layer: "service" },
  { id: "postgres", name: "PostgreSQL + PostGIS", icon: Database, color: "#336791", description: "Multi-AZ, Read Replicas", tech: ["RDS", "PostGIS", "pgBouncer"], connections: [], layer: "data" },
  { id: "redis", name: "Redis Cluster", icon: HardDrive, color: "#dc382d", description: "Cache, Sessions, Rate Limit", tech: ["ElastiCache", "Cluster Mode"], connections: [], layer: "data" },
  { id: "kafka", name: "Kafka / Event Bus", icon: Zap, color: "#231f20", description: "Event streaming, async comms", tech: ["MSK", "3 Brokers", "12 Partitions"], connections: [], layer: "data" },
  { id: "s3", name: "S3 + CloudFront", icon: Cloud, color: "#ff9900", description: "Object storage + CDN", tech: ["S3", "CloudFront", "Lambda@Edge"], connections: [], layer: "data" },
];

const architecturePatterns = [
  { name: "Microservices", desc: "Serviços independentes e desacoplados", active: true },
  { name: "Event-Driven", desc: "Comunicação assíncrona via Kafka", active: true },
  { name: "CQRS", desc: "Separação de leitura e escrita", active: true },
  { name: "DDD", desc: "Domain-Driven Design por bounded context", active: true },
  { name: "Clean Architecture", desc: "Camadas de domínio, aplicação e infra", active: true },
  { name: "Saga Pattern", desc: "Transações distribuídas com compensação", active: true },
  { name: "API Gateway", desc: "Ponto único de entrada com rate limiting", active: true },
  { name: "Multi-Tenant", desc: "Isolamento lógico por tenant_id", active: true },
];

const dddContexts = [
  { name: "Identity & Access", services: ["Auth Service", "User Service"], color: "#ef4444" },
  { name: "Event Management", services: ["Event Service"], color: "#06b6d4" },
  { name: "Ticketing", services: ["Ticket Service", "Payment Service"], color: "#f59e0b" },
  { name: "Communication", services: ["Notification Service"], color: "#f97316" },
  { name: "Intelligence", services: ["Analytics Service"], color: "#14b8a6" },
];

export default function ArchitecturePage() {
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<"topology" | "patterns" | "ddd" | "flow">("topology");

  const selected = serviceNodes.find((n) => n.id === selectedNode);

  const layerLabels: Record<string, { label: string; color: string }> = {
    client: { label: "Client Layer", color: "border-indigo-500/30 bg-indigo-500/5" },
    gateway: { label: "API Gateway Layer", color: "border-purple-500/30 bg-purple-500/5" },
    service: { label: "Microservices Layer", color: "border-cyan-500/30 bg-cyan-500/5" },
    data: { label: "Data & Infrastructure Layer", color: "border-amber-500/30 bg-amber-500/5" },
  };

  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-fade-in">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">
            <span className="text-gradient">Arquitetura</span> do Sistema
          </h1>
          <p className="text-muted-foreground mt-1">
            Topologia de microservices • Event-driven • Cloud-native
          </p>
        </div>
        <div className="flex gap-1.5 bg-card border border-border rounded-xl p-1">
          {(["topology", "patterns", "ddd", "flow"] as const).map((view) => (
            <button
              key={view}
              onClick={() => setActiveView(view)}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                activeView === view
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted"
              }`}
            >
              {view === "topology" ? "Topologia" : view === "patterns" ? "Padrões" : view === "ddd" ? "DDD" : "Fluxo"}
            </button>
          ))}
        </div>
      </div>

      {activeView === "topology" && (
        <div className="space-y-4">
          {/* Service Topology */}
          {(["client", "gateway", "service", "data"] as const).map((layer) => {
            const layerNodes = serviceNodes.filter((n) => n.layer === layer);
            const config = layerLabels[layer];
            return (
              <div key={layer} className={`rounded-2xl border-2 border-dashed p-4 ${config.color}`}>
                <div className="flex items-center gap-2 mb-3">
                  <Layers className="w-4 h-4 text-muted-foreground" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {config.label}
                  </span>
                </div>
                <div className={`grid gap-3 ${
                  layer === "service" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7" :
                  layer === "data" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" :
                  layer === "client" ? "grid-cols-1 sm:grid-cols-2" :
                  "grid-cols-1"
                }`}>
                  {layerNodes.map((node) => {
                    const isSelected = selectedNode === node.id;
                    return (
                      <button
                        key={node.id}
                        onClick={() => setSelectedNode(isSelected ? null : node.id)}
                        className={`bg-card rounded-xl border p-4 text-left transition-all duration-200 hover:shadow-lg group ${
                          isSelected
                            ? "border-primary shadow-lg shadow-primary/10 ring-2 ring-primary/20"
                            : "border-border hover:border-primary/30"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 mb-2">
                          <div
                            className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                            style={{ backgroundColor: `${node.color}15` }}
                          >
                            <node.icon className="w-4.5 h-4.5" style={{ color: node.color }} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold truncate group-hover:text-primary transition-colors">
                              {node.name}
                            </p>
                          </div>
                        </div>
                        <p className="text-[11px] text-muted-foreground leading-relaxed">
                          {node.description}
                        </p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {node.tech.map((t) => (
                            <span
                              key={t}
                              className="text-[9px] px-1.5 py-0.5 rounded-md bg-muted text-muted-foreground font-medium"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        {node.connections.length > 0 && (
                          <div className="mt-2 pt-2 border-t border-border/50">
                            <p className="text-[10px] text-muted-foreground">
                              → {node.connections.length} conexões
                            </p>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Connection arrows between layers */}
                {layer !== "data" && (
                  <div className="flex justify-center py-2">
                    <div className="flex items-center gap-2 text-muted-foreground/40">
                      <div className="w-px h-4 bg-current" />
                      <ArrowDown className="w-4 h-4" />
                      <div className="w-px h-4 bg-current" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Selected node detail */}
          {selected && (
            <div className="bg-card rounded-2xl border border-primary/20 p-5 animate-slide-up">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${selected.color}15` }}
                >
                  <selected.icon className="w-6 h-6" style={{ color: selected.color }} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">{selected.name}</h3>
                  <p className="text-sm text-muted-foreground">{selected.description}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                    Stack Tecnológico
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selected.tech.map((t) => (
                      <Badge key={t} variant="secondary" className="rounded-full text-xs border-0">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                    Conecta com
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selected.connections.map((c) => {
                      const target = serviceNodes.find((n) => n.id === c);
                      return target ? (
                        <button
                          key={c}
                          onClick={() => setSelectedNode(c)}
                          className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-muted text-xs font-medium hover:bg-primary/10 hover:text-primary transition-colors"
                        >
                          <ArrowRight className="w-3 h-3" />
                          {target.name}
                        </button>
                      ) : null;
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {activeView === "patterns" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {architecturePatterns.map((pattern, i) => (
              <div
                key={pattern.name}
                className="bg-card rounded-2xl border border-border p-5 hover:shadow-lg hover:shadow-primary/5 transition-all animate-slide-up"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                  <Badge variant="secondary" className="rounded-full text-[10px] border-0 bg-emerald-500/10 text-emerald-600">
                    Ativo
                  </Badge>
                </div>
                <h3 className="font-bold text-sm">{pattern.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{pattern.desc}</p>
              </div>
            ))}
          </div>

          {/* Architecture principles */}
          <div className="bg-card rounded-2xl border border-border p-5">
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <GitBranch className="w-5 h-5 text-primary" />
              Princípios Arquiteturais
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { title: "Stateless Services", desc: "Nenhum estado em memória, tudo em Redis/DB" },
                { title: "Horizontal Scaling", desc: "HPA no Kubernetes para auto-scaling" },
                { title: "Event Sourcing Ready", desc: "Preparado para event sourcing futuro" },
                { title: "Schema-per-Tenant", desc: "Isolamento físico futuro por schema" },
                { title: "Idempotent APIs", desc: "Todas as operações são idempotentes" },
                { title: "Circuit Breaker", desc: "Resiliência com fallback automático" },
              ].map((principle) => (
                <div key={principle.title} className="flex items-start gap-3 p-3 rounded-xl bg-muted/30">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium">{principle.title}</p>
                    <p className="text-xs text-muted-foreground">{principle.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeView === "ddd" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {dddContexts.map((ctx, i) => (
              <div
                key={ctx.name}
                className="bg-card rounded-2xl border border-border p-5 animate-slide-up"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${ctx.color}15` }}
                  >
                    <Network className="w-5 h-5" style={{ color: ctx.color }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm">{ctx.name}</h3>
                    <p className="text-xs text-muted-foreground">Bounded Context</p>
                  </div>
                </div>
                <div className="space-y-2">
                  {ctx.services.map((svc) => (
                    <div key={svc} className="flex items-center gap-2 p-2 rounded-lg bg-muted/30">
                      <Container className="w-3.5 h-3.5 text-muted-foreground" />
                      <span className="text-xs font-medium">{svc}</span>
                    </div>
                  ))}
                </div>
                <div
                  className="mt-3 h-1 rounded-full"
                  style={{ backgroundColor: `${ctx.color}30` }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{ backgroundColor: ctx.color, width: "100%" }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Entity Relationships */}
          <div className="bg-card rounded-2xl border border-border p-5">
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Database className="w-5 h-5 text-primary" />
              Modelo de Dados (DDD Entities)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  entity: "Tenant",
                  fields: ["id (uuid)", "corporate_name", "plan_type", "billing_status", "created_at"],
                  color: "#8b5cf6",
                },
                {
                  entity: "User",
                  fields: ["id", "tenant_id (FK)", "role (RBAC)", "email", "password_hash"],
                  color: "#ec4899",
                },
                {
                  entity: "Event",
                  fields: ["id", "tenant_id (FK)", "organizer_id (FK)", "location (PostGIS)", "status"],
                  color: "#06b6d4",
                },
                {
                  entity: "City",
                  fields: ["id", "name", "state", "country", "timezone", "lat/lng (PostGIS)"],
                  color: "#22c55e",
                },
                {
                  entity: "Ticket",
                  fields: ["id", "event_id (FK)", "buyer_id (FK)", "status", "idempotency_key"],
                  color: "#f59e0b",
                },
                {
                  entity: "Payment",
                  fields: ["id", "ticket_id (FK)", "amount", "provider", "saga_state"],
                  color: "#ef4444",
                },
              ].map((entity) => (
                <div key={entity.entity} className="rounded-xl border border-border overflow-hidden">
                  <div
                    className="px-4 py-2.5 text-white text-sm font-bold"
                    style={{ backgroundColor: entity.color }}
                  >
                    {entity.entity}
                  </div>
                  <div className="p-3 space-y-1">
                    {entity.fields.map((field) => (
                      <div key={field} className="flex items-center gap-2 text-xs">
                        <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30" />
                        <code className="font-mono text-muted-foreground">{field}</code>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeView === "flow" && (
        <div className="space-y-4">
          {/* Ticket Purchase Flow */}
          <div className="bg-card rounded-2xl border border-border p-5">
            <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              Fluxo de Compra de Ingresso (Saga Pattern)
            </h3>
            <p className="text-sm text-muted-foreground mb-6">
              Transação distribuída com eventual consistency e compensação automática
            </p>

            <div className="space-y-4">
              {[
                { step: 1, name: "Usuário solicita compra", service: "API Gateway", action: "Valida JWT + Rate Limit", color: "#8b5cf6" },
                { step: 2, name: "Reserva de ingresso", service: "Ticket Service", action: "Lock otimista no estoque (Redis)", color: "#f59e0b" },
                { step: 3, name: "Processamento de pagamento", service: "Payment Service", action: "Stripe API + Idempotency Key", color: "#22c55e" },
                { step: 4, name: "Confirmação do ingresso", service: "Ticket Service", action: "Atualiza status + Gera QR Code", color: "#f59e0b" },
                { step: 5, name: "Notificação ao usuário", service: "Notification Service", action: "Email + Push (async via Kafka)", color: "#f97316" },
                { step: 6, name: "Registro de analytics", service: "Analytics Service", action: "Event tracking + Data pipeline", color: "#14b8a6" },
              ].map((step, i) => (
                <div key={step.step} className="flex items-start gap-4">
                  <div className="relative flex-shrink-0">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold"
                      style={{ backgroundColor: step.color }}
                    >
                      {step.step}
                    </div>
                    {i < 5 && (
                      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-0.5 h-8" style={{ backgroundColor: `${step.color}30` }} />
                    )}
                  </div>
                  <div className="flex-1 bg-muted/30 rounded-xl p-4">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <h4 className="font-semibold text-sm">{step.name}</h4>
                      <Badge variant="secondary" className="rounded-full text-[10px] border-0" style={{ backgroundColor: `${step.color}15`, color: step.color }}>
                        {step.service}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{step.action}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Compensation flow */}
            <div className="mt-6 p-4 rounded-xl bg-red-500/5 border border-red-500/10">
              <h4 className="text-sm font-semibold text-red-600 mb-2 flex items-center gap-2">
                <Activity className="w-4 h-4" />
                Fluxo de Compensação (Rollback)
              </h4>
              <p className="text-xs text-muted-foreground mb-3">
                Em caso de falha em qualquer etapa, o saga orquestra o rollback automático:
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Liberar reserva de estoque",
                  "Estornar pagamento",
                  "Cancelar ingresso",
                  "Notificar falha ao usuário",
                ].map((comp) => (
                  <div key={comp} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-500/10 text-red-600 text-xs font-medium">
                    <ArrowRight className="w-3 h-3" />
                    {comp}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Event-Driven Communication */}
          <div className="bg-card rounded-2xl border border-border p-5">
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Wifi className="w-5 h-5 text-primary" />
              Comunicação Event-Driven
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl bg-muted/30 p-4">
                <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-primary" />
                  Síncrono (HTTP/REST)
                </h4>
                <div className="space-y-2">
                  {["Leitura de eventos", "Busca geolocalizada", "Autenticação", "Consulta de perfil"].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-xl bg-muted/30 p-4">
                <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-accent" />
                  Assíncrono (Kafka Events)
                </h4>
                <div className="space-y-2">
                  {["Compra de ingresso", "Atualização de estoque", "Envio de notificação", "Registro de métricas", "Processamento de pagamento"].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs">
                      <div className="w-2 h-2 rounded-full bg-accent" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
