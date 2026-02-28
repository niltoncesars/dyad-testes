// ============================================================
// EventMap Enterprise - Mock Data Layer
// Simulates microservices data for the frontend
// ============================================================

export interface Tenant {
  id: string;
  corporate_name: string;
  plan_type: "free" | "pro" | "enterprise";
  billing_status: "active" | "overdue" | "trial";
  created_at: string;
  logo?: string;
  events_count: number;
  organizers_count: number;
  revenue: number;
}

export interface User {
  id: string;
  tenant_id: string;
  role: "SUPER_ADMIN" | "TENANT_ADMIN" | "ORGANIZER" | "PUBLIC";
  email: string;
  name: string;
  avatar?: string;
}

export interface City {
  id: string;
  name: string;
  state: string;
  country: string;
  timezone: string;
  latitude: number;
  longitude: number;
  events_count: number;
}

export interface EventItem {
  id: string;
  tenant_id: string;
  organizer_id: string;
  title: string;
  description: string;
  category: string;
  city_id: string;
  city_name: string;
  latitude: number;
  longitude: number;
  address: string;
  date: string;
  time: string;
  price: number;
  currency: string;
  tickets_total: number;
  tickets_sold: number;
  status: "published" | "draft" | "sold_out" | "cancelled";
  image: string;
  rating: number;
  organizer_name: string;
}

export interface Ticket {
  id: string;
  event_id: string;
  event_title: string;
  buyer_name: string;
  buyer_email: string;
  quantity: number;
  total_price: number;
  status: "confirmed" | "pending" | "refunded" | "cancelled";
  purchased_at: string;
}

export interface ServiceHealth {
  name: string;
  status: "healthy" | "degraded" | "down";
  latency: number;
  uptime: number;
  requests_per_sec: number;
}

// ---- TENANTS ----
export const tenants: Tenant[] = [
  { id: "t1", corporate_name: "EventPro Brasil", plan_type: "enterprise", billing_status: "active", created_at: "2023-01-15", events_count: 342, organizers_count: 28, revenue: 1250000 },
  { id: "t2", corporate_name: "ShowTime Corp", plan_type: "pro", billing_status: "active", created_at: "2023-03-22", events_count: 156, organizers_count: 12, revenue: 480000 },
  { id: "t3", corporate_name: "FestivalHub", plan_type: "enterprise", billing_status: "active", created_at: "2023-02-10", events_count: 89, organizers_count: 8, revenue: 920000 },
  { id: "t4", corporate_name: "MusicLive SA", plan_type: "pro", billing_status: "trial", created_at: "2024-01-05", events_count: 45, organizers_count: 5, revenue: 120000 },
  { id: "t5", corporate_name: "TechEvents Inc", plan_type: "free", billing_status: "active", created_at: "2024-02-20", events_count: 12, organizers_count: 2, revenue: 15000 },
  { id: "t6", corporate_name: "Cultura Viva", plan_type: "enterprise", billing_status: "active", created_at: "2022-11-01", events_count: 567, organizers_count: 45, revenue: 2100000 },
];

// ---- CITIES ----
export const cities: City[] = [
  { id: "c1", name: "São Paulo", state: "SP", country: "Brasil", timezone: "America/Sao_Paulo", latitude: -23.5505, longitude: -46.6333, events_count: 1245 },
  { id: "c2", name: "Rio de Janeiro", state: "RJ", country: "Brasil", timezone: "America/Sao_Paulo", latitude: -22.9068, longitude: -43.1729, events_count: 892 },
  { id: "c3", name: "Belo Horizonte", state: "MG", country: "Brasil", timezone: "America/Sao_Paulo", latitude: -19.9167, longitude: -43.9345, events_count: 456 },
  { id: "c4", name: "Curitiba", state: "PR", country: "Brasil", timezone: "America/Sao_Paulo", latitude: -25.4284, longitude: -49.2733, events_count: 321 },
  { id: "c5", name: "Porto Alegre", state: "RS", country: "Brasil", timezone: "America/Sao_Paulo", latitude: -30.0346, longitude: -51.2177, events_count: 278 },
  { id: "c6", name: "Salvador", state: "BA", country: "Brasil", timezone: "America/Bahia", latitude: -12.9714, longitude: -38.5124, events_count: 534 },
  { id: "c7", name: "Recife", state: "PE", country: "Brasil", timezone: "America/Recife", latitude: -8.0476, longitude: -34.877, events_count: 198 },
  { id: "c8", name: "Brasília", state: "DF", country: "Brasil", timezone: "America/Sao_Paulo", latitude: -15.7975, longitude: -47.8919, events_count: 167 },
  { id: "c9", name: "Fortaleza", state: "CE", country: "Brasil", timezone: "America/Fortaleza", latitude: -3.7172, longitude: -38.5433, events_count: 245 },
  { id: "c10", name: "Manaus", state: "AM", country: "Brasil", timezone: "America/Manaus", latitude: -3.119, longitude: -60.0217, events_count: 89 },
];

// ---- EVENTS ----
const eventImages = [
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600&h=400&fit=crop",
];

const categories = ["Música", "Tecnologia", "Gastronomia", "Esportes", "Arte & Cultura", "Negócios", "Educação", "Festival"];

export const events: EventItem[] = [
  { id: "e1", tenant_id: "t1", organizer_id: "u1", title: "Rock in SP Festival", description: "O maior festival de rock da América Latina", category: "Música", city_id: "c1", city_name: "São Paulo", latitude: -23.5475, longitude: -46.6361, address: "Av. Paulista, 1578", date: "2024-03-15", time: "18:00", price: 250, currency: "BRL", tickets_total: 50000, tickets_sold: 47500, status: "published", image: eventImages[0], rating: 4.8, organizer_name: "EventPro Brasil" },
  { id: "e2", tenant_id: "t1", organizer_id: "u1", title: "Tech Summit 2024", description: "Conferência de tecnologia e inovação", category: "Tecnologia", city_id: "c1", city_name: "São Paulo", latitude: -23.5631, longitude: -46.6544, address: "Rua Augusta, 2025", date: "2024-04-20", time: "09:00", price: 450, currency: "BRL", tickets_total: 5000, tickets_sold: 3200, status: "published", image: eventImages[1], rating: 4.6, organizer_name: "EventPro Brasil" },
  { id: "e3", tenant_id: "t2", organizer_id: "u2", title: "Carnaval Experience", description: "Experiência imersiva de carnaval", category: "Festival", city_id: "c2", city_name: "Rio de Janeiro", latitude: -22.9083, longitude: -43.1964, address: "Sambódromo, Centro", date: "2024-02-10", time: "20:00", price: 180, currency: "BRL", tickets_total: 80000, tickets_sold: 80000, status: "sold_out", image: eventImages[2], rating: 4.9, organizer_name: "ShowTime Corp" },
  { id: "e4", tenant_id: "t3", organizer_id: "u3", title: "Festival Gastronômico BH", description: "Os melhores sabores de Minas", category: "Gastronomia", city_id: "c3", city_name: "Belo Horizonte", latitude: -19.9191, longitude: -43.9386, address: "Praça da Liberdade", date: "2024-05-01", time: "11:00", price: 75, currency: "BRL", tickets_total: 15000, tickets_sold: 8900, status: "published", image: eventImages[3], rating: 4.7, organizer_name: "FestivalHub" },
  { id: "e5", tenant_id: "t4", organizer_id: "u4", title: "Sunset Sessions", description: "DJ sets ao pôr do sol na praia", category: "Música", city_id: "c2", city_name: "Rio de Janeiro", latitude: -22.9842, longitude: -43.1985, address: "Praia de Copacabana", date: "2024-03-22", time: "16:00", price: 120, currency: "BRL", tickets_total: 3000, tickets_sold: 2100, status: "published", image: eventImages[4], rating: 4.5, organizer_name: "MusicLive SA" },
  { id: "e6", tenant_id: "t6", organizer_id: "u6", title: "Hackathon Nacional", description: "48h de inovação e código", category: "Tecnologia", city_id: "c4", city_name: "Curitiba", latitude: -25.4294, longitude: -49.2719, address: "Centro de Convenções", date: "2024-06-15", time: "08:00", price: 0, currency: "BRL", tickets_total: 500, tickets_sold: 420, status: "published", image: eventImages[5], rating: 4.4, organizer_name: "Cultura Viva" },
  { id: "e7", tenant_id: "t1", organizer_id: "u1", title: "Maratona São Paulo", description: "Corrida internacional de 42km", category: "Esportes", city_id: "c1", city_name: "São Paulo", latitude: -23.5617, longitude: -46.6560, address: "Parque Ibirapuera", date: "2024-04-07", time: "06:00", price: 200, currency: "BRL", tickets_total: 30000, tickets_sold: 28500, status: "published", image: eventImages[6], rating: 4.7, organizer_name: "EventPro Brasil" },
  { id: "e8", tenant_id: "t2", organizer_id: "u2", title: "Expo Arte Contemporânea", description: "Exposição de arte moderna e contemporânea", category: "Arte & Cultura", city_id: "c6", city_name: "Salvador", latitude: -12.9714, longitude: -38.5124, address: "MAM Salvador", date: "2024-05-20", time: "10:00", price: 40, currency: "BRL", tickets_total: 2000, tickets_sold: 1200, status: "published", image: eventImages[7], rating: 4.3, organizer_name: "ShowTime Corp" },
  { id: "e9", tenant_id: "t3", organizer_id: "u3", title: "Workshop de Startups", description: "Aprenda a criar sua startup do zero", category: "Negócios", city_id: "c8", city_name: "Brasília", latitude: -15.7975, longitude: -47.8919, address: "Esplanada dos Ministérios", date: "2024-07-10", time: "14:00", price: 350, currency: "BRL", tickets_total: 200, tickets_sold: 150, status: "published", image: eventImages[0], rating: 4.6, organizer_name: "FestivalHub" },
  { id: "e10", tenant_id: "t6", organizer_id: "u6", title: "Festival de Jazz", description: "Jazz ao vivo com artistas internacionais", category: "Música", city_id: "c5", city_name: "Porto Alegre", latitude: -30.0346, longitude: -51.2177, address: "Usina do Gasômetro", date: "2024-08-05", time: "19:00", price: 160, currency: "BRL", tickets_total: 8000, tickets_sold: 5600, status: "published", image: eventImages[3], rating: 4.8, organizer_name: "Cultura Viva" },
  { id: "e11", tenant_id: "t4", organizer_id: "u4", title: "Feira de Tecnologia", description: "Novidades em IA, IoT e Cloud", category: "Tecnologia", city_id: "c9", city_name: "Fortaleza", latitude: -3.7172, longitude: -38.5433, address: "Centro de Eventos", date: "2024-09-12", time: "09:00", price: 280, currency: "BRL", tickets_total: 3000, tickets_sold: 1800, status: "published", image: eventImages[1], rating: 4.2, organizer_name: "MusicLive SA" },
  { id: "e12", tenant_id: "t5", organizer_id: "u5", title: "Meetup React Native", description: "Comunidade de desenvolvedores mobile", category: "Tecnologia", city_id: "c1", city_name: "São Paulo", latitude: -23.5505, longitude: -46.6333, address: "Google Campus", date: "2024-03-28", time: "19:00", price: 0, currency: "BRL", tickets_total: 150, tickets_sold: 140, status: "published", image: eventImages[5], rating: 4.5, organizer_name: "TechEvents Inc" },
];

// ---- TICKETS ----
export const tickets: Ticket[] = [
  { id: "tk1", event_id: "e1", event_title: "Rock in SP Festival", buyer_name: "João Silva", buyer_email: "joao@email.com", quantity: 2, total_price: 500, status: "confirmed", purchased_at: "2024-02-15T14:30:00" },
  { id: "tk2", event_id: "e1", event_title: "Rock in SP Festival", buyer_name: "Maria Santos", buyer_email: "maria@email.com", quantity: 4, total_price: 1000, status: "confirmed", purchased_at: "2024-02-16T09:15:00" },
  { id: "tk3", event_id: "e2", event_title: "Tech Summit 2024", buyer_name: "Pedro Costa", buyer_email: "pedro@email.com", quantity: 1, total_price: 450, status: "pending", purchased_at: "2024-03-01T11:00:00" },
  { id: "tk4", event_id: "e3", event_title: "Carnaval Experience", buyer_name: "Ana Oliveira", buyer_email: "ana@email.com", quantity: 6, total_price: 1080, status: "confirmed", purchased_at: "2024-01-20T16:45:00" },
  { id: "tk5", event_id: "e4", event_title: "Festival Gastronômico BH", buyer_name: "Carlos Lima", buyer_email: "carlos@email.com", quantity: 2, total_price: 150, status: "refunded", purchased_at: "2024-04-10T08:30:00" },
  { id: "tk6", event_id: "e5", event_title: "Sunset Sessions", buyer_name: "Lucia Ferreira", buyer_email: "lucia@email.com", quantity: 3, total_price: 360, status: "confirmed", purchased_at: "2024-03-05T20:00:00" },
  { id: "tk7", event_id: "e7", event_title: "Maratona São Paulo", buyer_name: "Roberto Alves", buyer_email: "roberto@email.com", quantity: 1, total_price: 200, status: "confirmed", purchased_at: "2024-03-20T12:00:00" },
  { id: "tk8", event_id: "e2", event_title: "Tech Summit 2024", buyer_name: "Fernanda Dias", buyer_email: "fernanda@email.com", quantity: 2, total_price: 900, status: "cancelled", purchased_at: "2024-03-02T15:30:00" },
];

// ---- SERVICES HEALTH ----
export const services: ServiceHealth[] = [
  { name: "API Gateway", status: "healthy", latency: 12, uptime: 99.99, requests_per_sec: 15420 },
  { name: "Auth Service", status: "healthy", latency: 8, uptime: 99.98, requests_per_sec: 8200 },
  { name: "Event Service", status: "healthy", latency: 15, uptime: 99.97, requests_per_sec: 12300 },
  { name: "Ticket Service", status: "healthy", latency: 22, uptime: 99.95, requests_per_sec: 9800 },
  { name: "Payment Service", status: "healthy", latency: 45, uptime: 99.99, requests_per_sec: 3400 },
  { name: "Notification Service", status: "degraded", latency: 120, uptime: 99.85, requests_per_sec: 5600 },
  { name: "Analytics Service", status: "healthy", latency: 35, uptime: 99.92, requests_per_sec: 2100 },
  { name: "User Service", status: "healthy", latency: 10, uptime: 99.98, requests_per_sec: 7500 },
];

// ---- ANALYTICS DATA ----
export const revenueByMonth = [
  { month: "Jan", revenue: 420000, tickets: 12400 },
  { month: "Fev", revenue: 680000, tickets: 18900 },
  { month: "Mar", revenue: 520000, tickets: 15200 },
  { month: "Abr", revenue: 750000, tickets: 21000 },
  { month: "Mai", revenue: 890000, tickets: 24500 },
  { month: "Jun", revenue: 1020000, tickets: 28100 },
  { month: "Jul", revenue: 960000, tickets: 26800 },
  { month: "Ago", revenue: 1150000, tickets: 31200 },
  { month: "Set", revenue: 870000, tickets: 23900 },
  { month: "Out", revenue: 1280000, tickets: 35400 },
  { month: "Nov", revenue: 1450000, tickets: 39800 },
  { month: "Dez", revenue: 1680000, tickets: 45200 },
];

export const eventsByCategory = [
  { category: "Música", count: 342, revenue: 2800000 },
  { category: "Tecnologia", count: 189, revenue: 1500000 },
  { category: "Gastronomia", count: 156, revenue: 890000 },
  { category: "Esportes", count: 134, revenue: 1200000 },
  { category: "Arte & Cultura", count: 98, revenue: 450000 },
  { category: "Negócios", count: 87, revenue: 980000 },
  { category: "Educação", count: 65, revenue: 320000 },
  { category: "Festival", count: 45, revenue: 3200000 },
];

export const usersByCity = [
  { city: "São Paulo", users: 450000, active: 380000 },
  { city: "Rio de Janeiro", users: 320000, active: 270000 },
  { city: "Belo Horizonte", users: 180000, active: 145000 },
  { city: "Salvador", users: 150000, active: 120000 },
  { city: "Curitiba", users: 120000, active: 98000 },
  { city: "Porto Alegre", users: 95000, active: 78000 },
  { city: "Fortaleza", users: 88000, active: 72000 },
  { city: "Brasília", users: 75000, active: 62000 },
  { city: "Recife", users: 68000, active: 55000 },
  { city: "Manaus", users: 42000, active: 34000 },
];

export const planDistribution = [
  { plan: "Free", tenants: 1245, percentage: 62 },
  { plan: "Pro", tenants: 534, percentage: 27 },
  { plan: "Enterprise", tenants: 221, percentage: 11 },
];

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
}

export function formatNumber(value: number): string {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `${(value / 1000).toFixed(1)}K`;
  return value.toString();
}
