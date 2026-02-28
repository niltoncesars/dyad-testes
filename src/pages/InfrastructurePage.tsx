import { useState } from "react";
import {
  Server,
  Activity,
  Cpu,
  HardDrive,
  Wifi,
  Shield,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Clock,
  Zap,
  Globe,
  Database,
  Cloud,
  Container,
  GitBranch,
  Eye,
  RefreshCw,
  ArrowUpRight,
  Lock,
  FileText,
  Terminal,
  Layers,
  Network,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { services } from "@/lib/mock-data";

const k8sPods = [
  { name: "api-gateway", replicas: 4, cpu: 45, memory: 62, status: "Running" },
  { name: "auth-service", replicas: 3, cpu: 32, memory: 48, status: "Running" },
  { name: "event-service", replicas: 5, cpu: 58, memory: 71, status: "Running" },
  { name: "ticket-service", replicas: 4, cpu: 67, memory: 55, status: "Running" },
  { name: "payment-service", replicas: 3, cpu: 28, memory: 42, status: "Running" },
  { name: "notification-svc", replicas: 2, cpu: 82, memory: 78, status: "Warning" },
  { name: "analytics-service", replicas: 2, cpu: 41, memory: 53, status: "Running" },
  { name: "user-service", replicas: 3, cpu: 35, memory: 45, status: "Running" },
];

const infraComponents = [
  { name: "PostgreSQL (RDS)", type: "Database", status: "healthy", details: "Multi-AZ, Read Replicas: 3" },
  { name: "Redis (ElastiCache)", type: "Cache", status: "healthy", details: "Cluster mode, 6 nodes" },
  { name: "Kafka", type: "Event Streaming", status: "healthy", details: "3 brokers, 12 partitions" },
  { name: "S3 Storage", type: "Object Storage", status: "healthy", details: "CDN via CloudFront" },
  { name: "NGINX Ingress", type: "Load Balancer", status: "healthy", details: "SSL termination, rate limiting" },
  { name: "EKS Cluster", type: "Kubernetes", status: "healthy", details: "3 node groups, HPA enabled" },
];

const cicdPipeline = [
  { stage: "Source", status: "success" as const, duration: "2s", tool: "GitHub" },
  { stage: "Build", status: "success" as const, duration: "3m 12s", tool: "Docker" },
  { stage: "Test", status: "success" as const, duration: "5m 45s", tool: "Jest + Cypress" },
  { stage: "Security Scan", status: "success" as const, duration: "2m 30s", tool: "Snyk + OWASP" },
  { stage: "Deploy Staging", status: "success" as const, duration: "4m 10s", tool: "Helm + K8s" },
  { stage: "Deploy Production", status: "success" as const, duration: "6m 22s", tool: "Blue/Green" },
];

const securityChecks = [
  { name: "JWT Rotation", status: true, desc: "Rotação de chaves a cada 24h" },
  { name: "HTTPS Enforced", status: true, desc: "TLS 1.3 em todos os endpoints" },
  { name: "SQL Injection Protection", status: true, desc: "Parameterized queries + ORM" },
  { name: "XSS Protection", status: true, desc: "CSP headers + sanitização" },
  { name: "CSRF Protection", status: true, desc: "Token-based CSRF prevention" },
  { name: "Rate Limiting", status: true, desc: "Redis-based distributed limiter" },
  { name: "RBAC Enforced", status: true, desc: "Role-based access control ativo" },
  { name: "Audit Logging", status: true, desc: "Logs estruturados centralizados" },
  { name: "Encryption at Rest", status: true, desc: "AES-256 para dados sensíveis" },
  { name: "OAuth2 Compatible", status: true, desc: "OpenID Connect ready" },
];

const observabilityStack = [
  { name: "ELK Stack", role: "Logs Centralizados", status: "active", icon: FileText },
  { name: "Prometheus", role: "Métricas", status: "active", icon: Activity },
  { name: "Grafana", role: "Dashboards", status: "active", icon: Eye },
  { name: "Jaeger", role: "Distributed Tracing", status: "active", icon: Network },
];

export default function InfrastructurePage() {
  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="animate-fade-in">
        <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">
          <span className="text-gradient">Infraestrutura</span> Cloud-Native
        </h1>
        <p className="text-muted-foreground mt-1">
          Kubernetes • Docker • AWS • Observabilidade completa
        </p>
      </div>

      {/* Overall health */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Uptime", value: "99.97%", sub: "Últimos 30 dias", color: "from-emerald-500 to-emerald-600", icon: Activity },
          { label: "Pods Ativos", value: "26/26", sub: "Todos saudáveis", color: "from-primary to-[hsl(250,84%,44%)]", icon: Container },
          { label: "Req/s", value: "64.3K", sub: "Pico: 128K/s", color: "from-amber-500 to-orange-500", icon: Zap },
          { label: "Latência P99", value: "45ms", sub: "Target: <100ms", color: "from-pink-500 to-rose-500", icon: Clock },
        ].map((stat, i) => (
          <div
            key={stat.label}
            className="bg-card rounded-2xl border border-border p-4 lg:p-5 animate-slide-up"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
            </div>
            <p className="text-xl lg:text-2xl font-bold">{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
            <p className="text-[10px] text-muted-foreground">{stat.sub}</p>
          </div>
        ))}
      </div>

      <Tabs defaultValue="services" className="space-y-4">
        <TabsList className="bg-card border border-border rounded-xl p-1 h-auto flex-wrap">
          <TabsTrigger value="services" className="rounded-lg text-xs data-[state=active]:bg-primary data-[state=active]:text-white px-4 py-2">
            Microservices
          </TabsTrigger>
          <TabsTrigger value="k8s" className="rounded-lg text-xs data-[state=active]:bg-primary data-[state=active]:text-white px-4 py-2">
            Kubernetes
          </TabsTrigger>
          <TabsTrigger value="infra" className="rounded-lg text-xs data-[state=active]:bg-primary data-[state=active]:text-white px-4 py-2">
            Infraestrutura
          </TabsTrigger>
          <TabsTrigger value="security" className="rounded-lg text-xs data-[state=active]:bg-primary data-[state=active]:text-white px-4 py-2">
            Segurança
          </TabsTrigger>
          <TabsTrigger value="cicd" className="rounded-lg text-xs data-[state=active]:bg-primary data-[state=active]:text-white px-4 py-2">
            CI/CD
          </TabsTrigger>
          <TabsTrigger value="observability" className="rounded-lg text-xs data-[state=active]:bg-primary data-[state=active]:text-white px-4 py-2">
            Observabilidade
          </TabsTrigger>
        </TabsList>

        {/* Microservices Tab */}
        <TabsContent value="services" className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((service, i) => {
              const isHealthy = service.status === "healthy";
              const isDegraded = service.status === "degraded";
              return (
                <div
                  key={service.name}
                  className={`bg-card rounded-2xl border p-4 transition-all hover:shadow-lg animate-slide-up ${
                    isHealthy ? "border-border hover:shadow-emerald-500/5" :
                    isDegraded ? "border-amber-500/30 hover:shadow-amber-500/5" :
                    "border-red-500/30 hover:shadow-red-500/5"
                  }`}
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                      isHealthy ? "bg-emerald-500/10" : isDegraded ? "bg-amber-500/10" : "bg-red-500/10"
                    }`}>
                      <Server className={`w-4 h-4 ${
                        isHealthy ? "text-emerald-600" : isDegraded ? "text-amber-600" : "text-red-600"
                      }`} />
                    </div>
                    <div className={`flex items-center gap-1 text-xs font-medium ${
                      isHealthy ? "text-emerald-600" : isDegraded ? "text-amber-600" : "text-red-600"
                    }`}>
                      {isHealthy ? <CheckCircle2 className="w-3 h-3" /> : isDegraded ? <AlertTriangle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                      {service.status}
                    </div>
                  </div>
                  <h4 className="font-semibold text-sm">{service.name}</h4>
                  <div className="grid grid-cols-3 gap-2 mt-3">
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Latência</p>
                      <p className="text-sm font-bold">{service.latency}ms</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Uptime</p>
                      <p className="text-sm font-bold">{service.uptime}%</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Req/s</p>
                      <p className="text-sm font-bold">{(service.requests_per_sec / 1000).toFixed(1)}K</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>

        {/* Kubernetes Tab */}
        <TabsContent value="k8s" className="space-y-4">
          <div className="bg-card rounded-2xl border border-border overflow-hidden">
            <div className="p-4 border-b border-border flex items-center gap-3">
              <Container className="w-5 h-5 text-primary" />
              <h3 className="font-semibold">Kubernetes Pods — EKS Cluster</h3>
              <Badge variant="secondary" className="ml-auto rounded-full text-xs border-0 bg-emerald-500/10 text-emerald-600">
                HPA Enabled
              </Badge>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Pod</th>
                    <th className="text-center py-3 px-4 font-medium text-muted-foreground">Replicas</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">CPU</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground hidden sm:table-cell">Memória</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {k8sPods.map((pod) => (
                    <tr key={pod.name} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-emerald-500" />
                          <code className="text-xs font-mono bg-muted px-2 py-0.5 rounded">{pod.name}</code>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <Badge variant="secondary" className="rounded-full text-xs border-0">{pod.replicas}</Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-20 h-2 rounded-full bg-muted overflow-hidden">
                            <div
                              className={`h-full rounded-full ${pod.cpu > 70 ? "bg-amber-500" : "bg-primary"}`}
                              style={{ width: `${pod.cpu}%` }}
                            />
                          </div>
                          <span className="text-xs text-muted-foreground w-8">{pod.cpu}%</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 hidden sm:table-cell">
                        <div className="flex items-center gap-2">
                          <div className="w-20 h-2 rounded-full bg-muted overflow-hidden">
                            <div
                              className={`h-full rounded-full ${pod.memory > 70 ? "bg-amber-500" : "bg-accent"}`}
                              style={{ width: `${pod.memory}%` }}
                            />
                          </div>
                          <span className="text-xs text-muted-foreground w-8">{pod.memory}%</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className={`inline-flex items-center gap-1 text-xs font-medium ${
                          pod.status === "Running" ? "text-emerald-600" : "text-amber-600"
                        }`}>
                          {pod.status === "Running" ? <CheckCircle2 className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                          {pod.status}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        {/* Infrastructure Tab */}
        <TabsContent value="infra" className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {infraComponents.map((comp, i) => (
              <div
                key={comp.name}
                className="bg-card rounded-2xl border border-border p-5 hover:shadow-lg transition-all animate-slide-up"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className="flex items-center justify-between mb-3">
                  <Badge variant="secondary" className="rounded-full text-[10px] border-0 bg-primary/10 text-primary">
                    {comp.type}
                  </Badge>
                  <div className="flex items-center gap-1 text-xs text-emerald-600 font-medium">
                    <CheckCircle2 className="w-3 h-3" />
                    Healthy
                  </div>
                </div>
                <h4 className="font-semibold">{comp.name}</h4>
                <p className="text-xs text-muted-foreground mt-1">{comp.details}</p>
              </div>
            ))}
          </div>

          <div className="bg-card rounded-2xl border border-border p-5">
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Cloud className="w-5 h-5 text-primary" />
              Arquitetura Cloud (AWS)
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {[
                { name: "EKS", desc: "Kubernetes" },
                { name: "RDS", desc: "PostgreSQL" },
                { name: "ElastiCache", desc: "Redis" },
                { name: "S3", desc: "Storage" },
                { name: "CloudFront", desc: "CDN" },
                { name: "Route 53", desc: "DNS" },
              ].map((svc) => (
                <div key={svc.name} className="bg-muted/50 rounded-xl p-3 text-center">
                  <p className="text-sm font-bold text-primary">{svc.name}</p>
                  <p className="text-[10px] text-muted-foreground">{svc.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="space-y-4">
          <div className="bg-card rounded-2xl border border-border p-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Segurança Enterprise</h3>
                <p className="text-sm text-muted-foreground">OWASP Top 10 • JWT • RBAC • Criptografia</p>
              </div>
              <Badge variant="secondary" className="ml-auto rounded-full text-xs border-0 bg-emerald-500/10 text-emerald-600">
                10/10 checks
              </Badge>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {securityChecks.map((check) => (
                <div
                  key={check.name}
                  className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{check.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{check.desc}</p>
                  </div>
                  <Lock className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* CI/CD Tab */}
        <TabsContent value="cicd" className="space-y-4">
          <div className="bg-card rounded-2xl border border-border p-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <GitBranch className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">CI/CD Pipeline</h3>
                <p className="text-sm text-muted-foreground">Build #1247 — main branch — 21m 59s total</p>
              </div>
              <Badge variant="secondary" className="ml-auto rounded-full text-xs border-0 bg-emerald-500/10 text-emerald-600">
                <CheckCircle2 className="w-3 h-3 mr-1" /> Success
              </Badge>
            </div>

            <div className="space-y-3">
              {cicdPipeline.map((stage, i) => (
                <div key={stage.stage} className="flex items-center gap-4">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    </div>
                    {i < cicdPipeline.length - 1 && (
                      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-0.5 h-4 bg-emerald-500/30" />
                    )}
                  </div>
                  <div className="flex-1 bg-muted/30 rounded-xl p-3 flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm">{stage.stage}</p>
                      <p className="text-xs text-muted-foreground">{stage.tool}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{stage.duration}</p>
                      <p className="text-xs text-emerald-600">Sucesso</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* Observability Tab */}
        <TabsContent value="observability" className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {observabilityStack.map((tool, i) => (
              <div
                key={tool.name}
                className="bg-card rounded-2xl border border-border p-5 hover:shadow-lg transition-all animate-slide-up"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <tool.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex items-center gap-1 text-xs text-emerald-600 font-medium ml-auto">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Active
                  </div>
                </div>
                <h4 className="font-semibold">{tool.name}</h4>
                <p className="text-xs text-muted-foreground mt-0.5">{tool.role}</p>
              </div>
            ))}
          </div>

          <div className="bg-card rounded-2xl border border-border p-5">
            <h3 className="font-semibold text-lg mb-4">Health Checks & Probes</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {services.map((svc) => (
                <div key={svc.name} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30">
                  <div className={`w-2.5 h-2.5 rounded-full ${svc.status === "healthy" ? "bg-emerald-500" : "bg-amber-500"}`} />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{svc.name}</p>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="secondary" className="rounded-full text-[10px] border-0 bg-emerald-500/10 text-emerald-600">
                      Liveness ✓
                    </Badge>
                    <Badge variant="secondary" className="rounded-full text-[10px] border-0 bg-primary/10 text-primary">
                      Readiness ✓
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
