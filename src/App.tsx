import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppLayout from "@/components/AppLayout";
import Index from "./pages/Index";
import MapPage from "./pages/MapPage";
import EventsPage from "./pages/EventsPage";
import TenantsPage from "./pages/TenantsPage";
import TicketsPage from "./pages/TicketsPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import InfrastructurePage from "./pages/InfrastructurePage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <AppLayout>
                <Index />
              </AppLayout>
            }
          />
          <Route
            path="/map"
            element={
              <AppLayout>
                <MapPage />
              </AppLayout>
            }
          />
          <Route
            path="/events"
            element={
              <AppLayout>
                <EventsPage />
              </AppLayout>
            }
          />
          <Route
            path="/tenants"
            element={
              <AppLayout>
                <TenantsPage />
              </AppLayout>
            }
          />
          <Route
            path="/tickets"
            element={
              <AppLayout>
                <TicketsPage />
              </AppLayout>
            }
          />
          <Route
            path="/analytics"
            element={
              <AppLayout>
                <AnalyticsPage />
              </AppLayout>
            }
          />
          <Route
            path="/infrastructure"
            element={
              <AppLayout>
                <InfrastructurePage />
              </AppLayout>
            }
          />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
