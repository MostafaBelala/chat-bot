import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import {
  Car,
  HelpCircle,
  Shield,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";
import Chat from "@/components/AiAssistant/Chat";
import MainComponent from "@/components/MainComponent/MainComponent";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-blue-50 main-container">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#e63946]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-400/5 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      {/* <header className="relative bg-white/80 backdrop-blur-xl border-b border-white/20 sticky top-0 z-[100]">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="inline-block">
            <img
              src="/logo-colored.svg"
              alt="MOTORS Logo"
              className="h-14 w-auto"
            />
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="https://motorssooq.com/en"
              target="_blank"
              className="text-slate-600 hover:text-[#e63946] transition-colors duration-200 font-medium text-sm"
            >
              الرئيسية
            </a>
            <a
              href="https://motorssooq.com/en/all-ads"
              target="_blank"
              className="text-slate-600 hover:text-[#e63946] transition-colors duration-200 font-medium text-sm"
            >
              السيارات
            </a>
            <a
              href="https://motorssooq.com/en/add-ad"
              target="_blank"
              className="text-slate-600 hover:text-[#e63946] transition-colors duration-200 font-medium text-sm"
            >
              بيع سيارتك
            </a>
            <a
              href="https://motorssooq.com/en/auctions"
              target="_blank"
              className="text-slate-600 hover:text-[#e63946] transition-colors duration-200 font-medium text-sm"
            >
              المزادات
            </a>
          </nav>
        </div>
      </header> */}

      <Header />

      {/* Hero Section with Enhanced Design */}
      <MainComponent />

      {/* Footer - Enhanced */}

      <Chat />

      <Footer />
    </div>
  );
}
