import { useState, useMemo } from "react";
import {
  MapPin,
  Search,
  Filter,
  Navigation,
  Layers,
  ZoomIn,
  ZoomOut,
  Locate,
  Star,
  Clock,
  Ticket,
  ChevronRight,
  X,
  Compass,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { events, cities, formatCurrency } from "@/lib/mock-data";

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

const statusLabels: Record<string, { label: string; color: string }> = {
  published: { label: "Ativo", color: "bg-emerald-500" },
  sold_out: { label: "Esgotado", color: "bg-red-500" },
  draft: { label: "Rascunho", color: "bg-amber-500" },
  cancelled: { label: "Cancelado", color: "bg-gray-500" },
};

export default function MapPage() {
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);
  const [selectedCity, setSelectedCity] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(5);

  const filteredEvents = useMemo(() => {
    return events.filter((e) => {
      if (selectedCity !== "all" && e.city_id !== selectedCity) return false;
      if (selectedCategory !== "all" && e.category !== selectedCategory)
        return false;
      if (
        searchQuery &&
        !e.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
        return false;
      return true;
    });
  }, [selectedCity, selectedCategory, searchQuery]);

  const activeEvent = events.find((e) => e.id === selectedEvent);
  const categories = [...new Set(events.map((e) => e.category))];

  // Map bounds for Brazil
  const mapBounds = {
    minLat: -33.75,
    maxLat: 5.27,
    minLng: -73.99,
    maxLng: -34.79,
  };

  const latToY = (lat: number) => {
    const range = mapBounds.maxLat - mapBounds.minLat;
    return ((mapBounds.maxLat - lat) / range) * 100;
  };

  const lngToX = (lng: number) => {
    const range = mapBounds.maxLng - mapBounds.minLng;
    return ((lng - mapBounds.minLng) / range) * 100;
  };

  return (
    <div className="h-[calc(100vh-64px)] flex flex-col lg:flex-row relative overflow-hidden">
      {/* Sidebar - Event List */}
      <div
        className={`
        w-full lg:w-[380px] bg-card border-r border-border flex flex-col z-20
        ${selectedEvent && activeEvent ? "hidden lg:flex" : "flex"}
        ${showFilters ? "h-auto" : "h-[40vh] lg:h-full"}
        lg:h-full
      `}
      >
        {/* Search & Filters */}
        <div className="p-4 border-b border-border space-y-3">
          <div className="flex items-center gap-2">
            <div className="flex-1 flex items-center gap-2 bg-muted rounded-xl px-3 py-2.5">
              <Search className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              <input
                type="text"
                placeholder="Buscar eventos no mapa..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-sm outline-none w-full placeholder:text-muted-foreground"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")}>
                  <X className="w-3.5 h-3.5 text-muted-foreground" />
                </button>
              )}
            </div>
            <Button
              variant="outline"
              size="icon"
              className={`rounded-xl flex-shrink-0 ${showFilters ? "bg-primary text-primary-foreground border-primary" : ""}`}
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter className="w-4 h-4" />
            </Button>
          </div>

          {showFilters && (
            <div className="space-y-2 animate-slide-up">
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">
                  Cidade
                </label>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full bg-muted rounded-xl px-3 py-2 text-sm outline-none border-0"
                >
                  <option value="all">Todas as cidades</option>
                  {cities.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}, {c.state}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">
                  Categoria
                </label>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => setSelectedCategory("all")}
                    className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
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
                      className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                        selectedCategory === cat
                          ? "text-white"
                          : "bg-muted text-muted-foreground hover:bg-muted/80"
                      }`}
                      style={
                        selectedCategory === cat
                          ? { backgroundColor: categoryColors[cat] }
                          : {}
                      }
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results count */}
        <div className="px-4 py-2.5 bg-muted/30 border-b border-border">
          <p className="text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">
              {filteredEvents.length}
            </span>{" "}
            eventos encontrados
            {selectedCity !== "all" &&
              ` em ${cities.find((c) => c.id === selectedCity)?.name}`}
          </p>
        </div>

        {/* Event list */}
        <div className="flex-1 overflow-y-auto">
          {filteredEvents.map((event) => {
            const isSelected = selectedEvent === event.id;
            const soldPercent = Math.round(
              (event.tickets_sold / event.tickets_total) * 100
            );
            return (
              <button
                key={event.id}
                onClick={() => setSelectedEvent(event.id)}
                className={`w-full text-left p-4 border-b border-border/50 transition-all duration-200 hover:bg-muted/50 ${
                  isSelected ? "bg-primary/5 border-l-[3px] border-l-primary" : ""
                }`}
              >
                <div className="flex gap-3">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-semibold text-sm truncate">
                        {event.title}
                      </h4>
                      <Badge
                        variant="secondary"
                        className="rounded-full text-[10px] border-0 flex-shrink-0 px-2"
                        style={{
                          backgroundColor: `${categoryColors[event.category]}15`,
                          color: categoryColors[event.category],
                        }}
                      >
                        {event.category}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
                      <MapPin className="w-3 h-3" />
                      <span className="truncate">{event.city_name}</span>
                      <span>•</span>
                      <Clock className="w-3 h-3" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-bold text-sm text-primary">
                        {event.price === 0
                          ? "Gratuito"
                          : formatCurrency(event.price)}
                      </span>
                      <div className="flex items-center gap-1">
                        <div className="w-16 h-1.5 rounded-full bg-muted overflow-hidden">
                          <div
                            className={`h-full rounded-full ${soldPercent >= 90 ? "bg-red-500" : soldPercent >= 60 ? "bg-amber-500" : "bg-emerald-500"}`}
                            style={{ width: `${soldPercent}%` }}
                          />
                        </div>
                        <span className="text-[10px] text-muted-foreground">
                          {soldPercent}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Map Area */}
      <div className="flex-1 relative bg-[#e8ecf4] overflow-hidden">
        {/* Simulated Map with SVG */}
        <div className="absolute inset-0">
          {/* Grid pattern for map feel */}
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="grid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="hsl(220 13% 85%)"
                  strokeWidth="0.5"
                />
              </pattern>
              <pattern
                id="gridLarge"
                width="200"
                height="200"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 200 0 L 0 0 0 200"
                  fill="none"
                  stroke="hsl(220 13% 80%)"
                  strokeWidth="1"
                />
              </pattern>
              <radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="hsl(250 84% 54%)" stopOpacity="0.05" />
                <stop offset="100%" stopColor="transparent" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
            <rect width="100%" height="100%" fill="url(#gridLarge)" />
            <rect width="100%" height="100%" fill="url(#mapGlow)" />

            {/* Brazil outline (simplified) */}
            <path
              d="M 45,15 Q 55,12 65,18 Q 72,22 75,30 Q 78,40 72,52 Q 68,60 60,68 Q 55,72 48,75 Q 42,72 38,65 Q 32,55 30,45 Q 28,35 32,25 Q 36,18 45,15 Z"
              fill="hsl(220 20% 92%)"
              stroke="hsl(220 13% 80%)"
              strokeWidth="1.5"
              transform="scale(1)"
              className="opacity-60"
            />
          </svg>

          {/* City markers */}
          {cities.map((city) => {
            const x = lngToX(city.longitude);
            const y = latToY(city.latitude);
            const hasEvents = filteredEvents.some(
              (e) => e.city_id === city.id
            );
            const cityEvents = filteredEvents.filter(
              (e) => e.city_id === city.id
            );

            return (
              <div
                key={city.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                {/* Pulse ring for cities with events */}
                {hasEvents && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className="w-12 h-12 rounded-full animate-ping opacity-20"
                      style={{ backgroundColor: "#6366f1" }}
                    />
                  </div>
                )}

                {/* City dot */}
                <button
                  onClick={() => setSelectedCity(city.id)}
                  className={`relative z-10 flex items-center justify-center rounded-full transition-all duration-300 ${
                    hasEvents
                      ? "w-10 h-10 bg-primary text-white shadow-lg shadow-primary/30 hover:scale-125"
                      : "w-6 h-6 bg-muted-foreground/30 hover:scale-110"
                  }`}
                >
                  {hasEvents ? (
                    <span className="text-xs font-bold">
                      {cityEvents.length}
                    </span>
                  ) : (
                    <div className="w-2 h-2 rounded-full bg-muted-foreground/50" />
                  )}
                </button>

                {/* City label */}
                <div
                  className={`absolute top-full mt-1 left-1/2 -translate-x-1/2 whitespace-nowrap text-center transition-opacity ${
                    hasEvents
                      ? "opacity-100"
                      : "opacity-0 group-hover:opacity-100"
                  }`}
                >
                  <span
                    className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                      hasEvents
                        ? "bg-card shadow-sm text-foreground"
                        : "bg-card/80 text-muted-foreground"
                    }`}
                  >
                    {city.name}
                  </span>
                </div>
              </div>
            );
          })}

          {/* Event pins */}
          {filteredEvents.map((event) => {
            const x = lngToX(event.longitude);
            const y = latToY(event.latitude);
            const isSelected = selectedEvent === event.id;
            const offset = Math.random() * 2 - 1; // slight offset to avoid overlap

            return (
              <button
                key={event.id}
                onClick={() => setSelectedEvent(event.id)}
                className={`absolute transform -translate-x-1/2 -translate-y-full z-20 transition-all duration-300 ${
                  isSelected ? "z-30 scale-125" : "hover:scale-110 hover:z-25"
                }`}
                style={{
                  left: `${x + offset}%`,
                  top: `${y + offset}%`,
                }}
              >
                <div className="relative">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg ${
                      isSelected ? "ring-3 ring-white" : ""
                    }`}
                    style={{
                      backgroundColor: categoryColors[event.category],
                    }}
                  >
                    <MapPin className="w-4 h-4 text-white" />
                  </div>
                  {/* Pin tail */}
                  <div
                    className="w-2 h-2 rotate-45 absolute -bottom-0.5 left-1/2 -translate-x-1/2"
                    style={{
                      backgroundColor: categoryColors[event.category],
                    }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Map controls */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 z-30">
          <Button
            variant="secondary"
            size="icon"
            className="rounded-xl bg-card shadow-lg border border-border hover:bg-muted w-10 h-10"
            onClick={() => setZoomLevel(Math.min(zoomLevel + 1, 15))}
          >
            <ZoomIn className="w-4 h-4" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="rounded-xl bg-card shadow-lg border border-border hover:bg-muted w-10 h-10"
            onClick={() => setZoomLevel(Math.max(zoomLevel - 1, 1))}
          >
            <ZoomOut className="w-4 h-4" />
          </Button>
          <div className="w-10 h-px bg-border" />
          <Button
            variant="secondary"
            size="icon"
            className="rounded-xl bg-card shadow-lg border border-border hover:bg-muted w-10 h-10"
          >
            <Locate className="w-4 h-4" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="rounded-xl bg-card shadow-lg border border-border hover:bg-muted w-10 h-10"
          >
            <Layers className="w-4 h-4" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="rounded-xl bg-card shadow-lg border border-border hover:bg-muted w-10 h-10"
          >
            <Compass className="w-4 h-4" />
          </Button>
        </div>

        {/* Zoom indicator */}
        <div className="absolute bottom-4 right-4 bg-card/90 backdrop-blur-sm rounded-xl px-3 py-1.5 shadow-lg border border-border z-30">
          <span className="text-xs font-medium text-muted-foreground">
            Zoom: {zoomLevel}x
          </span>
        </div>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-card/95 backdrop-blur-sm rounded-2xl p-3 shadow-lg border border-border z-30 hidden md:block">
          <p className="text-xs font-semibold mb-2">Categorias</p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1">
            {Object.entries(categoryColors).map(([cat, color]) => (
              <div key={cat} className="flex items-center gap-1.5">
                <div
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <span className="text-[10px] text-muted-foreground">
                  {cat}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation bar (Waze-like) */}
        <div className="absolute top-4 left-4 right-16 z-30 lg:left-0 lg:right-auto lg:w-auto">
          <div className="bg-card/95 backdrop-blur-sm rounded-2xl shadow-lg border border-border p-3 flex items-center gap-3">
            <Navigation className="w-5 h-5 text-primary flex-shrink-0" />
            <div>
              <p className="text-xs font-semibold">EventMap Navigator</p>
              <p className="text-[10px] text-muted-foreground">
                {filteredEvents.length} eventos • {cities.length} cidades
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Event Detail Panel */}
      {activeEvent && (
        <div className="absolute bottom-0 left-0 right-0 lg:relative lg:w-[380px] bg-card border-l border-border z-40 animate-slide-up lg:animate-none flex flex-col max-h-[70vh] lg:max-h-full overflow-y-auto">
          <div className="relative">
            <img
              src={activeEvent.image}
              alt={activeEvent.title}
              className="w-full h-48 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <button
              onClick={() => setSelectedEvent(null)}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/60 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="absolute bottom-3 left-4 right-4">
              <Badge
                className="rounded-full text-xs border-0 mb-2"
                style={{
                  backgroundColor: categoryColors[activeEvent.category],
                  color: "white",
                }}
              >
                {activeEvent.category}
              </Badge>
              <h3 className="text-white font-bold text-lg leading-tight">
                {activeEvent.title}
              </h3>
            </div>
          </div>

          <div className="p-4 space-y-4">
            <p className="text-sm text-muted-foreground">
              {activeEvent.description}
            </p>

            <div className="space-y-2.5">
              <div className="flex items-center gap-3 text-sm">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="font-medium">{activeEvent.address}</p>
                  <p className="text-xs text-muted-foreground">
                    {activeEvent.city_name}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-amber-600" />
                </div>
                <div>
                  <p className="font-medium">{activeEvent.date}</p>
                  <p className="text-xs text-muted-foreground">
                    {activeEvent.time}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                  <Star className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <p className="font-medium">{activeEvent.rating} / 5.0</p>
                  <p className="text-xs text-muted-foreground">Avaliação</p>
                </div>
              </div>
            </div>

            {/* Ticket availability */}
            <div className="bg-muted/50 rounded-xl p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-muted-foreground">
                  Disponibilidade
                </span>
                <div className="flex items-center gap-1">
                  <div
                    className={`w-2 h-2 rounded-full ${statusLabels[activeEvent.status].color}`}
                  />
                  <span className="text-xs font-medium">
                    {statusLabels[activeEvent.status].label}
                  </span>
                </div>
              </div>
              <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all"
                  style={{
                    width: `${(activeEvent.tickets_sold / activeEvent.tickets_total) * 100}%`,
                  }}
                />
              </div>
              <div className="flex justify-between mt-1.5 text-xs text-muted-foreground">
                <span>
                  {activeEvent.tickets_sold.toLocaleString()} vendidos
                </span>
                <span>
                  {activeEvent.tickets_total.toLocaleString()} total
                </span>
              </div>
            </div>

            {/* Price & CTA */}
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">A partir de</p>
                <p className="text-2xl font-bold text-primary">
                  {activeEvent.price === 0
                    ? "Grátis"
                    : formatCurrency(activeEvent.price)}
                </p>
              </div>
              <Button className="rounded-xl px-6 py-5 bg-gradient-to-r from-primary to-[hsl(250,84%,44%)] hover:opacity-90 transition-opacity text-white font-semibold shadow-lg shadow-primary/25">
                <Ticket className="w-4 h-4 mr-2" />
                Comprar
              </Button>
            </div>

            {/* Organizer */}
            <div className="flex items-center gap-3 pt-2 border-t border-border">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xs font-bold">
                {activeEvent.organizer_name.charAt(0)}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">
                  {activeEvent.organizer_name}
                </p>
                <p className="text-xs text-muted-foreground">Organizador</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
