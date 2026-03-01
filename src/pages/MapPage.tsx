import { useState, useEffect, useRef } from "react";
import { MapPin, Search, Filter, Layers, Navigation, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { events, cities, formatCurrency, formatNumber } from "@/lib/mock-data";

// Load Google Maps script
const loadGoogleMapsScript = (callback: () => void) => {
  if ((window as any).google && (window as any).google.maps) {
    callback();
    return;
  }

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "YOUR_GOOGLE_MAPS_API_KEY_HERE";
  
  const script = document.createElement("script");
  script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&callback=initMap`;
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

export default function MapPage() {
  const [selectedCity, setSelectedCity] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [mapReady, setMapReady] = useState(false);
  const [map, setMap] = useState<any>(null);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMapReady = (event: CustomEvent) => {
      setMap(event.detail.map);
      setMapReady(true);
    };

    const mapElement = document.getElementById("map")?.parentElement;
    if (mapElement) {
      mapElement.addEventListener("mapReady", handleMapReady as any);
    }

    return () => {
      if (mapElement) {
        mapElement.removeEventListener("mapReady", handleMapReady as any);
      }
    };
  }, []);

  const filteredEvents = events.filter((event) => {
    if (selectedCity !== "all" && event.city_id !== selectedCity) return false;
    if (selectedCategory !== "all" && event.category !== selectedCategory) return false;
    if (searchQuery && !event.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const categories = [...new Set(events.map((e) => e.category))];

  const totalEvents = filteredEvents.length;
  const totalRevenue = filteredEvents.reduce((sum, event) => sum + (event.price * event.tickets_sold), 0);

  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="animate-fade-in">
        <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">
          <span className="text-gradient">Mapa Interativo</span>
        </h1>
        <p className="text-muted-foreground mt-1">
          {totalEvents} eventos • {formatCurrency(totalRevenue)} em receita
        </p>
      </div>

      {/* Filters */}
      <div className="bg-card rounded-2xl border border-border p-4 space-y-3 animate-slide-up">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 flex items-center gap-2 bg-muted rounded-xl px-3 py-2.5">
            <Search className="w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Buscar eventos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-sm outline-none w-full placeholder:text-muted-foreground"
            />
          </div>
          <Select value={selectedCity} onValueChange={setSelectedCity}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Todas as cidades" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas as cidades</SelectItem>
              {cities.map((city) => (
                <SelectItem key={city.id} value={city.id}>
                  {city.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Todas as categorias" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas as categorias</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Map and Event List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Map */}
        <div className="lg:col-span-2 bg-card rounded-2xl border border-border overflow-hidden animate-slide-up">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              <h3 className="font-semibold">Mapa de Eventos</h3>
            </div>
            <div className="flex gap-1">
              <Button variant="ghost" size="icon" className="rounded-lg">
                <ZoomIn className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-lg">
                <ZoomOut className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-lg">
                <RotateCcw className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <div 
            ref={mapRef}
            id="map" 
            className="w-full h-[500px] bg-muted/20 flex items-center justify-center"
          >
            {!mapReady && (
              <div className="text-center">
                <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Carregando mapa...</p>
              </div>
            )}
          </div>
        </div>

        {/* Event List */}
        <div className="bg-card rounded-2xl border border-border overflow-hidden animate-slide-up">
          <div className="p-4 border-b border-border">
            <h3 className="font-semibold flex items-center gap-2">
              <Layers className="w-4 h-4 text-primary" />
              Eventos ({filteredEvents.length})
            </h3>
          </div>
          <div className="h-[500px] overflow-y-auto">
            {filteredEvents.map((event) => (
              <div
                key={event.id}
                className={`p-4 border-b border-border/50 hover:bg-muted/30 transition-colors cursor-pointer ${
                  selectedEvent?.id === event.id ? "bg-primary/5" : ""
                }`}
                onClick={() => setSelectedEvent(event)}
              >
                <div className="flex gap-3">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm truncate">{event.title}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="secondary" className="rounded-full text-xs">
                        {event.category}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {event.city_name}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-muted-foreground">
                        {event.date} • {event.time}
                      </span>
                      <span className="text-sm font-semibold text-primary">
                        {event.price === 0 ? "Gratuito" : formatCurrency(event.price)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Selected Event Details */}
      {selectedEvent && (
        <div className="bg-card rounded-2xl border border-border p-5 animate-slide-up">
          <div className="flex items-start gap-4">
            <img
              src={selectedEvent.image}
              alt={selectedEvent.title}
              className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
            />
            <div className="flex-1">
              <h3 className="font-bold text-lg">{selectedEvent.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{selectedEvent.description}</p>
              <div className="flex items-center gap-4 mt-3">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">{selectedEvent.city_name}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-sm text-muted-foreground">{selectedEvent.date}</span>
                  <span className="text-muted-foreground">•</span>
                  <span className="text-sm">{selectedEvent.time}</span>
                </div>
              </div>
              <div className="flex items-center justify-between mt-4">
                <div>
                  <span className="text-sm text-muted-foreground">Ingressos vendidos</span>
                  <p className="text-lg font-bold">
                    {formatNumber(selectedEvent.tickets_sold)} / {formatNumber(selectedEvent.tickets_total)}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-sm text-muted-foreground">Preço</span>
                  <p className="text-xl font-bold text-primary">
                    {selectedEvent.price === 0 ? "Gratuito" : formatCurrency(selectedEvent.price)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}