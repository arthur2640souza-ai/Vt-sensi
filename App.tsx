
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { SensiStyle, SensiConfig } from './types';
import Home from './pages/Home';
import FamousSensi from './pages/FamousSensi';
import RandomSensi from './pages/RandomSensi';
import WeaponSensi from './pages/WeaponSensi';
import Favorites from './pages/Favorites';
import DPIGenerator from './pages/DPIGenerator';
import IphoneCycles from './pages/IphoneCycles';

const NavLink: React.FC<{ to: string, icon: React.ReactNode, label: string }> = ({ to, icon, label }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link to={to} className={`flex flex-col items-center gap-1 transition-all ${isActive ? 'text-red-600 scale-110' : 'text-gray-600 hover:text-red-500'}`}>
      <div className={`${isActive ? 'bg-red-600/10 p-2 rounded-lg' : ''} transition-all`}>
        {icon}
      </div>
      <span className={`text-[8px] font-black uppercase tracking-tighter ${isActive ? 'opacity-100' : 'opacity-40'}`}>{label}</span>
    </Link>
  );
};

const App: React.FC = () => {
  const [favorites, setFavorites] = useState<SensiConfig[]>([]);
  const [history, setHistory] = useState<SensiConfig[]>([]);

  useEffect(() => {
    const savedFavs = localStorage.getItem('vt_sensi_favorites');
    const savedHist = localStorage.getItem('vt_sensi_history');
    if (savedFavs) setFavorites(JSON.parse(savedFavs));
    if (savedHist) setHistory(JSON.parse(savedHist));
  }, []);

  const toggleFavorite = (configId: string) => {
    setHistory(prev => {
      const updated = prev.map(c => c.id === configId ? { ...c, isFavorite: !c.isFavorite } : c);
      localStorage.setItem('vt_sensi_history', JSON.stringify(updated));
      return updated;
    });

    setFavorites(prev => {
      const existing = prev.find(f => f.id === configId);
      let updated;
      if (existing) {
        updated = prev.filter(f => f.id !== configId);
      } else {
        const fullConfig = history.find(h => h.id === configId);
        if (fullConfig) {
          updated = [{ ...fullConfig, isFavorite: true }, ...prev];
        } else {
          updated = prev;
        }
      }
      localStorage.setItem('vt_sensi_favorites', JSON.stringify(updated));
      return updated;
    });
  };

  const addToHistory = (config: SensiConfig) => {
    setHistory(prev => {
      const updated = [config, ...prev].slice(0, 20); // Keep last 20
      localStorage.setItem('vt_sensi_history', JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <Router>
      <div className="min-h-screen max-w-md mx-auto relative pb-24 bg-[#08080a]">
        <Routes>
          <Route path="/" element={<Home history={history} />} />
          <Route path="/famous" element={<FamousSensi addToHistory={addToHistory} toggleFavorite={toggleFavorite} />} />
          <Route path="/random" element={<RandomSensi addToHistory={addToHistory} toggleFavorite={toggleFavorite} />} />
          <Route path="/weapon" element={<WeaponSensi addToHistory={addToHistory} toggleFavorite={toggleFavorite} />} />
          <Route path="/favorites" element={<Favorites favorites={favorites} toggleFavorite={toggleFavorite} />} />
          <Route path="/dpi" element={<DPIGenerator />} />
          <Route path="/cycles" element={<IphoneCycles />} />
        </Routes>
        
        <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-[#0d0d11]/95 backdrop-blur-md border-t border-white/5 px-8 py-4 flex justify-around items-center z-50 rounded-t-2xl shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
          <NavLink to="/" label="Início" icon={<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>} />
          <NavLink to="/random" label="IA" icon={<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m2 11 3 3 3-3"/><path d="m19 16 3-3-3-3"/><path d="M5 14c.31-4.05 3.55-7 7-7 2.14 0 4.02.83 5.37 2.17L22 13"/><path d="M19 10c-.31 4.05-3.55 7-7 7-2.14 0-4.02-.83-5.37-2.17L2 11"/></svg>} />
          <NavLink to="/favorites" label="Favoritos" icon={<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>} />
        </nav>
      </div>
    </Router>
  );
};

export default App;
