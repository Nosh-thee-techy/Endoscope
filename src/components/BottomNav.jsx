import { NavLink } from 'react-router-dom';
import { Home, Activity, Sparkles, FileText, HeartHandshake } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const navItems = [
  { to: '/', icon: Home, key: 'home', labelEn: 'Home', labelSw: 'Nyumbani' },
  {
    to: '/track',
    icon: Activity,
    key: 'track',
    labelEn: 'Track',
    labelSw: 'Fuata'
  },
  {
    to: '/insights',
    icon: Sparkles,
    key: 'insights',
    labelEn: 'Insights',
    labelSw: 'Ufahamu'
  },
  {
    to: '/report',
    icon: FileText,
    key: 'report',
    labelEn: 'Report',
    labelSw: 'Ripoti'
  },
  {
    to: '/help',
    icon: HeartHandshake,
    key: 'help',
    labelEn: 'Help',
    labelSw: 'Msaada'
  }
];

function BottomNav() {
  const { lang } = useLanguage();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-30 border-t border-endo-light/20 bg-white/95 backdrop-blur app-shell-safe-bottom"
      aria-label="Main navigation"
    >
      <div className="max-w-md mx-auto flex items-center justify-between px-3 py-2 gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const label = lang === 'sw' ? item.labelSw : item.labelEn;

          return (
            <NavLink
              key={item.key}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center flex-1 gap-0.5 px-1 py-1.5 rounded-2xl transition ${
                  isActive
                    ? 'bg-endo-light/10 text-endo-dark'
                    : 'text-slate-500 hover:bg-slate-100'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={20}
                    className={isActive ? 'stroke-endo-dark' : 'stroke-slate-500'}
                  />
                  <span className="text-[11px] font-medium">{label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}

export default BottomNav;

