import "./professional.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import PerformanceMonitor from "./components/performance/PerformanceMonitor";
import ScrollToTop from "./components/ScrollToTop";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import { MessageCircle } from "lucide-react";
import Index from "./pages/Index";
import BusinessLaunch from "./pages/BusinessLaunch";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import GetAQuote from "./pages/GetAQuote";
import AboutWebWoven from "./pages/AboutWebWoven";
import ReferAndEarn from "./pages/ReferAndEarn";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <HelmetProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <PerformanceMonitor />
        <BrowserRouter>
          <ScrollToTop />
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/business-launch" element={<BusinessLaunch />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/get-a-quote" element={<GetAQuote />} />
                <Route path="/about-web-woven" element={<AboutWebWoven />} />
                <Route path="/refer-and-earn" element={<ReferAndEarn />} />
              </Routes>
            </main>
            <Footer />
            <a href="https://wa.me/447570732244?text=Hi%20Web%20Woven%2C%20I%27d%20like%20to%20discuss%20a%20website%20for%20my%20business." target="_blank" rel="noopener noreferrer" aria-label="Message Web Woven on WhatsApp" className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#128C4A] text-white shadow-lg px-4 py-3 hover:bg-[#0D703B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary" style={{bottom:"calc(1.25rem + env(safe-area-inset-bottom, 0px))"}}><MessageCircle className="h-6 w-6" aria-hidden="true" /><span className="hidden sm:inline text-sm font-semibold">WhatsApp</span></a>
          </div>
        </BrowserRouter>
        <Analytics />
        <SpeedInsights />
      </TooltipProvider>
    </HelmetProvider>
  </QueryClientProvider>
);

export default App;