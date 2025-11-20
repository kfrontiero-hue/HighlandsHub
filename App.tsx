import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Calendar from './pages/Calendar';
import Franks from './pages/Franks';
import Roster from './pages/Roster';
import Integrations from './pages/Integrations';
import Resources from './pages/Resources';
import Social from './pages/Social';
import { Menu } from 'lucide-react';

const App: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Simple SVG Logo for Mobile Header
  const MobileLogo = () => (
    <svg viewBox="0 0 100 100" className="w-8 h-8 rounded shadow-sm mr-2">
      <rect width="100" height="100" fill="#A93333" rx="2" />
      <path d="M15,75 Q35,65 55,45 Q75,25 90,15 L85,35 Q65,50 55,60 Q45,70 15,75 Z" fill="white" />
    </svg>
  );

  return (
    <Router>
      <div className="flex min-h-screen bg-wood-50 text-highlands-900 font-sans selection:bg-wood-300">
        <Sidebar mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />

        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Mobile Header */}
          <header className="bg-highlands-900 text-white shadow-md lg:hidden flex items-center justify-between px-4 py-3 border-b-4 border-wood-700">
             <div className="flex items-center gap-1">
                <button onClick={() => setMobileMenuOpen(true)} className="text-wood-200 hover:bg-highlands-800 p-1 rounded mr-2 transition-colors">
                  <Menu size={24} />
                </button>
                <MobileLogo />
                <span className="font-serif font-bold tracking-wide text-wood-100 text-lg">HIGHLANDS</span>
             </div>
             <div className="w-9 h-9 bg-wood-600 rounded-full flex items-center justify-center text-sm font-serif font-bold border-2 border-wood-400 text-wood-100 shadow-inner">
               KF
             </div>
          </header>

          {/* Main Content Area */}
          <main className="flex-1 overflow-auto p-4 md:p-8 bg-wood-50 bg-[url('https://www.transparenttextures.com/patterns/paper.png')]">
            <div className="max-w-7xl mx-auto">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/calendar" element={<Calendar />} />
                <Route path="/franks" element={<Franks />} />
                <Route path="/roster" element={<Roster />} />
                <Route path="/integrations" element={<Integrations />} />
                <Route path="/resources" element={<Resources />} />
                <Route path="/social" element={<Social />} />
              </Routes>
            </div>
          </main>
        </div>
      </div>
    </Router>
  );
};

export default App;