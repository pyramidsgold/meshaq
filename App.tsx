
import React, { useState, createContext, useContext } from 'react';
import { HashRouter, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';
import { Home, Info, FileText, BarChart3, Users, MessageCircle, Scale, Menu, X, Sparkles, PieChart, Map as MapIcon, Film, ThumbsUp, BookOpen, Rocket } from 'lucide-react';
import HomePage from './pages/HomePage';
import WhyChangePage from './pages/WhyChangePage';
import LegalActionPage from './pages/LegalActionPage';
import DashboardPage from './pages/DashboardPage';
import StoriesPage from './pages/StoriesPage';
import SupportPage from './pages/SupportPage';
import CinemaPage from './pages/CinemaPage';
import PollsPage from './pages/PollsPage';
import MithaqCharterPage from './pages/MithaqCharterPage';
import SWOTAnalysisPage from './pages/SWOTAnalysisPage';
import ReformMapPage from './pages/ReformMapPage';
import ResearchPage from './pages/ResearchPage';
import CampaignsPage from './pages/CampaignsPage';
import PetitionPage from './pages/PetitionPage';
import AnisBot from './components/AnisBot';
import { defaultTranslations } from './translations';

const ContentContext = createContext<any>(undefined);
export const useContent = () => useContext(ContentContext);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useContent();
  const location = useLocation();
  const LogoIcon = (LucideIcons as any)[t?.global?.logoType] || Scale;

  const navItems = [
    { label: t.nav.home, path: '/', icon: Home },
    { label: t.nav.mithaq, path: '/mithaq', icon: Sparkles },
    { label: t.nav.reformMap, path: '/reform-map', icon: MapIcon },
    { label: t.nav.research, path: '/research', icon: BookOpen },
    { label: t.nav.dashboard, path: '/dashboard', icon: BarChart3 },
    { label: t.nav.campaigns || "الجهد الميداني", path: '/campaigns', icon: Rocket },
    { label: t.nav.legalAction, path: '/legal-action', icon: FileText },
    { label: t.nav.stories, path: '/stories', icon: Users },
    { label: t.nav.cinema, path: '/cinema', icon: Film },
    { label: t.nav.polls, path: '/polls', icon: ThumbsUp },
    { label: t.nav.support, path: '/support', icon: MessageCircle },
    { label: t.nav.swot, path: '/swot', icon: PieChart },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] p-6 pointer-events-none">
      <div className="max-w-[95%] mx-auto flex items-center justify-between glass-effect rounded-[2.5rem] px-8 py-4 pointer-events-auto border border-yellow-500/10 shadow-3xl">
        <Link to="/" className="flex items-center gap-4 group">
          <div className="w-12 h-12 bg-emerald-800 rounded-2xl flex items-center justify-center text-yellow-500 shadow-2xl group-hover:rotate-12 transition-all duration-500">
            <LogoIcon size={24} />
          </div>
          <div className="flex flex-col text-right">
            <span className="font-black text-xl text-white leading-none tracking-tighter">{t.global.siteName}</span>
            <span className="text-[8px] font-black text-yellow-500 uppercase tracking-widest mt-1">Unified Legislative Reform</span>
          </div>
        </Link>
        <div className="hidden lg:flex items-center gap-1 overflow-x-auto max-w-4xl no-scrollbar">
          {navItems.map((item) => (
            <Link 
              key={item.path} 
              to={item.path} 
              className={`px-4 py-2.5 rounded-xl text-[10px] whitespace-nowrap font-black transition-all ${location.pathname === item.path ? 'bg-yellow-500 text-black shadow-xl' : 'text-zinc-400 hover:text-white hover:bg-white/5'}`}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-3 bg-white/5 text-white rounded-xl">
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {isOpen && (
        <div className="lg:hidden mt-4 glass-effect rounded-[2.5rem] p-8 space-y-4 pointer-events-auto animate-in slide-in-from-top-4 overflow-y-auto max-h-[80vh]">
          {navItems.map((item) => (
            <Link key={item.path} to={item.path} onClick={() => setIsOpen(false)} className={`flex items-center gap-4 p-4 rounded-2xl font-black ${location.pathname === item.path ? 'bg-yellow-500 text-black' : 'text-zinc-400'}`}>
              <item.icon size={20} /> {item.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

const App: React.FC = () => {
  const content = defaultTranslations.ar;
  return (
    <ContentContext.Provider value={{ t: content }}>
      <HashRouter>
        <div className="min-h-screen bg-[#050505] text-zinc-100 font-cairo">
          <Navbar />
          <AnisBot />
          <main className="pt-32 pb-20">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/mithaq" element={<MithaqCharterPage />} />
              <Route path="/reform-map" element={<ReformMapPage />} />
              <Route path="/research" element={<ResearchPage />} />
              <Route path="/why" element={<WhyChangePage />} />
              <Route path="/campaigns" element={<CampaignsPage />} />
              <Route path="/legal-action" element={<LegalActionPage />} />
              <Route path="/petition" element={<PetitionPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/stories" element={<StoriesPage />} />
              <Route path="/cinema" element={<CinemaPage />} />
              <Route path="/polls" element={<PollsPage />} />
              <Route path="/support" element={<SupportPage />} />
              <Route path="/swot" element={<SWOTAnalysisPage />} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
          <footer className="bg-zinc-950 border-t border-yellow-500/10 py-20 px-8 text-right">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
              <div className="space-y-4">
                <h4 className="text-2xl font-black text-white">{content.global.siteName}</h4>
                <p className="text-zinc-500 max-w-md font-medium leading-relaxed">{content.global.footerDesc}</p>
              </div>
              <p className="text-zinc-600 text-xs font-black">{content.global.copyright}</p>
            </div>
          </footer>
        </div>
      </HashRouter>
    </ContentContext.Provider>
  );
};

export default App;
