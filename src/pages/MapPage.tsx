import { useState, useMemo, useEffect } from "react";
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
import { Loader } from "@/components/ui/loader";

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
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [markers, setMarkers] = useState<google.maps.Marker[]>([]);
  const [infoWindows, setInfoWindows] = useState<google.maps.InfoWindow[]>([]);
  const [loading, setLoading] = useState(true);

  const filteredEvents = useMemo(() => {
    return events.filter((e) => {
      if (selectedCity !== "all" && e.city_id !== selectedCity) return false;
      if (selectedCategory !== "all" && e.category !== selectedCategory) return false;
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

  useEffect(() => {
    if (!map) return;

    // Clear existing markers
    markers.forEach((marker) => marker.setMap(null));
    infoWindows.forEach((infoWindow) => infoWindow.close());

    // Create new markers
    const newMarkers = filteredEvents.map((event) => {
      const marker = new google.maps.Marker({
        position: { lat: event.latitude, lng: event.longitude },
        map: map,
        icon: {
          url: "https://maps.google.com/mapfiles/ms/icons/blue-dot.png",
          scaledSize: new google.maps.Size(24, 24),
        },
      });

      const infoWindow = new google.maps.InfoWindow({
        content: `
          <div style="width: 250px; padding: 10px; background: white; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            <div style="display: flex; gap: 10px; align-items: center; margin-bottom: 10px;">
              <img src="${event.image}" alt="${event.title}" style="width: 50px; height: 50px; border-radius: 4px; object-fit: cover;" />
              <div>
                <h4 style="margin: 0; font-size: 14px; font-weight: 600;">${event.title}</h4>
                <span style="font-size: 12px; color: #666;">${event.category}</span>
              </div>
            </div>
            <div style="margin-bottom: 10px;">
              <p style="font-size: 12px; color: #333; margin: 0;">${event.city_name}</p>
              <p style="font-size: 11px; color: #666; margin: 0;">${event.date} - ${event.time}</p>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <span style="font-size: 12px; font-weight: 600; color: #333;">${event.price === 0 ? "GRÁTIS" : formatCurrency(event.price)}</span>
              <button onclick="window.dispatchEvent(new CustomEvent('eventSelected', { detail: { id: '${event.id}' } }))" style="background: #6366f1; color: white; border: none; padding: 4px 8px; border-radius: 4px; font-size: 11px; cursor: pointer;">Ver Detalhes</button>
            </div>
          </div>
        `,
      });

      marker.addListener("click", () => {
        infoWindows.forEach((iw) => iw.close());
        infoWindow.open(map, marker);
      });

      return marker;
    });

    setMarkers(newMarkers);
    setInfoWindows(newMarkers.map(() => new google.maps.InfoWindow()));

    // Fit map to show all markers
    if (newMarkers.length > 0) {
      const bounds = new google.maps.LatLngBounds();
      newMarkers.forEach((marker) => bounds.extend(marker.getPosition()!));
      map.fitBounds(bounds);
    }

    setLoading(false);
  }, [map, filteredEvents]);

  useEffect(() => {
    if (activeEvent && map) {
      const eventMarker = markers.find((m) => m.getPosition()?.lat() === activeEvent.latitude && m.getPosition()?.lng() === activeEvent.longitude);
      if (eventMarker) {
        map.panTo(eventMarker.getPosition()!);
        map.setZoom(12);
      }
    }
  }, [activeEvent, map, markers]);

  useEffect(() => {
    const eventSelectedHandler = (e: CustomEvent) => {
      const eventId = e.detail.id;
      setSelectedEvent(eventId);
    };

    window.addEventListener('eventSelected', eventSelectedHandler as EventListener);

    return () => {
      window.removeEventListener('eventSelected', eventSelectedHandler as EventListener);
    };
  }, []);

  const handleMapReady = (map: google.maps.Map) => {
    setMap(map);
    setLoading(false);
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
                          ? "Grátis"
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
      <div className="flex-1 relative">
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <Loader />
          </div>
        ) : (
          <div id="map" className="h-full w-full" />
        )}

        {/* Map controls */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 z-30">
          <Button
            variant="secondary"
            size="icon"
            className="rounded-xl bg-card shadow-lg border border-border hover:bg-muted w-10 h-10"
            onClick={() => map?.setZoom(map.getZoom()! + 1)}
          >
            <ZoomIn className="w-4 h-4" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="rounded-xl bg-card shadow-lg border border-border hover:bg-muted w-10 h-10"
            onClick={() => map?.setZoom(map.getZoom()! - 1)}
          >
            <ZoomOut className="w-4 h-4" />
          </Button>
          <div className="w-10 h-px bg-border" />
          <Button
            variant="secondary"
            size="icon"
            className="rounded-xl bg-card shadow-lg border border-border hover:bg-muted w-10 h-10"
            onClick={() => {
              if (map) {
                map.setCenter({ lat: -14.2401, lng: -51.9253 }); // Center of Brazil
                map.setZoom(4);
              }
            }}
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
            Zoom: {map?.getZoom() || 4}x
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
                className="rounded-full text-[10px] border-0 mb-2"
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
                  <div className={`w-2 h-2 rounded-full ${statusLabels[activeEvent.status].color}`} />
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

// Load Google Maps script
const loadGoogleMapsScript = (callback: () => void) => {
  if ((window as any).google && (window as any).google.maps) {
    callback();
    return;
  }

  const script = document.createElement("script");
  script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.GOOGLE_MAPS_API_KEY}&callback=initMap`;
  script.async = true;
  script.defer = true;
  script.onload = () => {
    callback();
  };
  document.head.appendChild(script);
};

// Initialize map when script loads
window.initMap = () => {
  const mapElement = document.getElementById("map");
  if (mapElement) {
    const map = new google.maps.Map(mapElement, {
      center: { lat: -14.2401, lng: -51.9253 }, // Center of Brazil
      zoom: 4,
      mapTypeId: "roadmap",
      disableDoubleClickZoom: true,
      gestureHandling: "auto",
      styles: [
        {
          featureType: "administrative",
          elementType: "geometry",
          stylers: [{ visibility: "off" }],
        },
        {
          featureType: "administrative.country",
          elementType: "geometry",
          stylers: [{ visibility: "on" }],
        },
        {
          featureType: "administrative.province",
          elementType: "geometry",
          stylers: [{ visibility: "on" }],
        },
        {
          featureType: "landscape",
          elementType: "geometry",
          stylers: [{ visibility: "on" }],
        },
        {
          featureType: "landscape",
          elementType: "labels",
          stylers: [{ visibility: "off" }],
        },
        {
          featureType: "poi",
          elementType: "labels",
          stylers: [{ visibility: "off" }],
        },
        {
          featureType: "road",
          elementType: "labels",
          stylers: [{ visibility: "off" }],
        },
        {
          featureType: "transit",
          elementType: "labels",
          stylers: [{ visibility: "off" }],
        },
      ],
    });

    // Handle map ready
    const mapComponent = document.getElementById("map")?.parentElement;
    if (mapComponent) {
      const event = new CustomEvent("mapReady", { detail: { map } });
      mapComponent.dispatchEvent(event);
    }
  }
};

// Load the script when the component mounts
loadGoogleMapsScript(() => {
  console.log("Google Maps script loaded");
});