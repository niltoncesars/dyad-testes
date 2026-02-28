import { useState, useMemo } from "react";
import {
  Calendar,
  MapPin,
  Search,
  Filter,
  Grid3X3,
  List,
  Plus,
  Star,
  Clock,
  Ticket,
  TrendingUp,
  Eye,
  Edit,
  MoreHorizontal,
  ChevronDown,
  Users,
  ArrowUpRight,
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
import { events, cities, formatCurrency, formatNumber } from "@/lib/mock-data";

const categoryColors: Record<string, string> = {
  Música: "#6366f1",
  Tecnologia: "#06b6d4",
  Gastronomia: "#f59e0b",
  Esportes: "#22c55e",
  "Arte & Cultura": "#ec4899",
  Negócios: "#8b5cf6",
  Educação: "#14b8a6",
  Festival: "#f97316",
};

const statusConfig: Record<string, { label: string; color: string; bg: string }> = {
  published: { label: "Publicado", color: "text-emerald-600", bg: "bg-emerald-500/10" },
  sold_out: { label: "Esgotado", color: "text-red-600", bg: "bg-red-500/10" },
  draft: { label: "Rascunho", color: "text-amber-600", bg: "bg-amber-500/10" },
  cancelled: { label: "Cancelado", color: "text-gray-600", bg: "bg-gray-500/10" },
};

export default function EventsPage() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [sortBy, setSortBy] = useState("date");

  const categories = [...new Set(events.map((e) => e.category))];

  const filteredEvents = useMemo(() => {
    let result = events.filter((e) => {
      if (selectedCity !== "all" && e.city_id !== selectedCity) return false;
      if (selectedCategory !== "all" && e.category !== selectedCategory) return false;
      if (selectedStatus !== "all" && e.status !== selectedStatus) return false;
      if (searchQuery && !e.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    });

    result.sort((a, b) => {
      if (sortBy === "date") return a.date.localeCompare(b.date);
      if (sortBy === "price") return b.price - a.price;
      if (sortBy === "popularity") return b.tickets_sold - a.tickets_sold;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

    return result;
  }, [searchQuery, selectedCity, selectedCategory, selectedStatus, sortBy]);

  const totalRevenue = filteredEvents.reduce((s, e) => s + e.price * e.tickets_sold, 0);
  const totalTicketsSold = filteredEvents.reduce((s, e) => s + e.tickets_sold, 0);

  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-fade-in">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">
            Gestão de <span className="text-gradient">Eventos</span>
          </h1>
          <p className="text-muted-foreground mt-1">
            {filteredEvents.length} eventos • {formatNumber(totalTicketsSold)} ingressos vendidos • {formatCurrency(totalRevenue)} em receita
          </p>
        </div>
        <Button className="rounded-xl bg-gradient-to-r from-primary to-[hsl(250,84%,44%)] hover:opacity-90 text-white shadow-lg shadow-primary/25 px-5">
          <Plus className="w-4 h-4 mr-2" />
          Novo Evento
        </Button>
      </div>

      {/* Filters bar */}
      <div className="bg-card rounded-2xl border border-border p-4 space-y-3 animate-slide-up">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 flex items-center gap-2 bg-muted rounded-xl px-3 py-2.5">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar eventos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-sm outline-none w-full placeholder:text-muted-foreground"
            />
          </div>
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="bg-muted rounded-xl px-3 py-2.5 text-sm outline-none border-0 min-w-[160px]"
          >
            <option value="all">Todas as cidades</option>
            {cities.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="bg-muted rounded-xl px-3 py-2.5 text-sm outline-none border-0 min-w-[140px]"
          >
            <option value="all">Todos os status</option>
            <option value="published">Publicado</option>
            <option value="sold_out">Esgotado</option>
            <option value="draft">Rascunho</option>
            <option value="cancelled">Cancelado</option>
          </select>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                selectedCategory === "all"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              Todos
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  selectedCategory === cat
                    ? "text-white"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
                style={selectedCategory === cat ? { backgroundColor: categoryColors[cat] } : {}}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="rounded-xl text-xs">
                  Ordenar <ChevronDown className="w-3 h-3 ml-1" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="rounded-xl">
                <DropdownMenuItem onClick={() => setSortBy("date")}>Data</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy("price")}>Preço</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy("popularity")}>Popularidade</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy("rating")}>Avaliação</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <div className="flex bg-muted rounded-xl p-0.5">
              <button
                onClick={() => setView("grid")}
                className={`p-1.5 rounded-lg transition-colors ${view === "grid" ? "bg-card shadow-sm" : ""}`}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setView("list")}
                className={`p-1.5 rounded-lg transition-colors ${view === "list" ? "bg-card shadow-sm" : ""}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Events Grid */}
      {view === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredEvents.map((event, i) => {
            const soldPercent = Math.round((event.tickets_sold / event.tickets_total) * 100);
            const status = statusConfig[event.status];
            return (
              <div
                key={event.id}
                className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group animate-slide-up"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Badge
                    className="absolute top-3 left-3 rounded-full text-[10px] border-0"
                    style={{ backgroundColor: categoryColors[event.category], color: "white" }}
                  >
                    {event.category}
                  </Badge>
                  <Badge
                    variant="secondary"
                    className={`absolute top-3 right-3 rounded-full text-[10px] border-0 ${status.bg} ${status.color}`}
                  >
                    {status.label}
                  </Badge>
                  <div className="absolute bottom-3 right-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="w-8 h-8 rounded-lg bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors">
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    <button className="w-8 h-8 rounded-lg bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors">
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="p-4 space-y-3">
                  <div>
                    <h3 className="font-semibold text-sm truncate group-hover:text-primary transition-colors">
                      {event.title}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
                      <MapPin className="w-3 h-3" />
                      <span>{event.city_name}</span>
                      <span>•</span>
                      <Clock className="w-3 h-3" />
                      <span>{event.date}</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-muted-foreground">
                        {event.tickets_sold.toLocaleString()} / {event.tickets_total.toLocaleString()}
                      </span>
                      <span className="font-medium">{soldPercent}%</span>
                    </div>
                    <Progress value={soldPercent} className="h-1.5 rounded-full" />
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      <span className="text-xs font-medium">{event.rating}</span>
                    </div>
                    <span className="font-bold text-primary">
                      {event.price === 0 ? "Gratuito" : formatCurrency(event.price)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Evento</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground hidden md:table-cell">Cidade</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground hidden lg:table-cell">Data</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                  <th className="text-right py-3 px-4 font-medium text-muted-foreground hidden sm:table-cell">Ingressos</th>
                  <th className="text-right py-3 px-4 font-medium text-muted-foreground">Preço</th>
                  <th className="text-right py-3 px-4 font-medium text-muted-foreground w-10"></th>
                </tr>
              </thead>
              <tbody>
                {filteredEvents.map((event, i) => {
                  const soldPercent = Math.round((event.tickets_sold / event.tickets_total) * 100);
                  const status = statusConfig[event.status];
                  return (
                    <tr
                      key={event.id}
                      className="border-b border-border/50 hover:bg-muted/30 transition-colors animate-slide-up"
                      style={{ animationDelay: `${i * 30}ms` }}
                    >
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img src={event.image} alt={event.title} className="w-10 h-10 rounded-lg object-cover" />
                          <div>
                            <p className="font-medium truncate max-w-[200px]">{event.title}</p>
                            <p className="text-xs text-muted-foreground">{event.category}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 hidden md:table-cell">
                        <div className="flex items-center gap-1.5 text-xs">
                          <MapPin className="w-3 h-3 text-muted-foreground" />
                          {event.city_name}
                        </div>
                      </td>
                      <td className="py-3 px-4 hidden lg:table-cell text-xs">{event.date} • {event.time}</td>
                      <td className="py-3 px-4">
                        <Badge variant="secondary" className={`rounded-full text-[10px] border-0 ${status.bg} ${status.color}`}>
                          {status.label}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-right hidden sm:table-cell">
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-12 h-1.5 rounded-full bg-muted overflow-hidden">
                            <div
                              className="h-full rounded-full bg-primary"
                              style={{ width: `${soldPercent}%` }}
                            />
                          </div>
                          <span className="text-xs text-muted-foreground w-8 text-right">{soldPercent}%</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right font-semibold">
                        {event.price === 0 ? "Grátis" : formatCurrency(event.price)}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button className="p-1 rounded-lg hover:bg-muted transition-colors">
                              <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="rounded-xl">
                            <DropdownMenuItem><Eye className="w-3.5 h-3.5 mr-2" /> Visualizar</DropdownMenuItem>
                            <DropdownMenuItem><Edit className="w-3.5 h-3.5 mr-2" /> Editar</DropdownMenuItem>
                            <DropdownMenuItem><TrendingUp className="w-3.5 h-3.5 mr-2" /> Analytics</DropdownMenuItem>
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
      )}
    </div>
  );
}
