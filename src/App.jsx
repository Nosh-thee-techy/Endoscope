import { Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import HomePage from './pages/HomePage';
import TrackerPage from './pages/TrackerPage';
import InsightsPage from './pages/InsightsPage';
import ReportPage from './pages/ReportPage';
import HelpPage from './pages/HelpPage';
import BottomNav from './components/BottomNav';
import LanguageToggle from './components/LanguageToggle';
import { LanguageProvider } from './i18n/LanguageContext';
import './app-shell.css';

function App() {
  const [isDark] = useState(false);

  return (
    <LanguageProvider>
      <div
        className={`min-h-screen flex flex-col ${
          isDark ? 'bg-slate-950 text-slate-50' : 'bg-gradient-to-b from-endo-light/10 via-white to-endo-dark/5'
        }`}
      >
        <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-endo-light/20">
          <div className="max-w-md mx-auto flex items-center justify-between px-4 py-3">
            <div>
              <h1 className="text-lg font-semibold text-endo-dark tracking-tight">
                EndoAware Kenya
              </h1>
              <p className="text-xs text-slate-500">
                Gentle support for your endo journey.
              </p>
            </div>
            <LanguageToggle />
          </div>
        </header>

        <main className="flex-1 max-w-md mx-auto w-full px-4 pb-20 pt-4">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/track" element={<TrackerPage />} />
            <Route path="/insights" element={<InsightsPage />} />
            <Route path="/report" element={<ReportPage />} />
            <Route path="/help" element={<HelpPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <BottomNav />

        <footer className="w-full border-t border-endo-light/20 bg-white/80 backdrop-blur">
          <div className="max-w-md mx-auto px-4 py-2">
            <p className="text-[11px] leading-snug text-slate-500 text-center">
              Your data stays on your device. No sharing without your clear consent.
            </p>
          </div>
        </footer>
      </div>
    </LanguageProvider>
  );
}

export default App;

