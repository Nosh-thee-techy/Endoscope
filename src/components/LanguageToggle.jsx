import { useLanguage } from '../i18n/LanguageContext';

function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className="inline-flex items-center rounded-full bg-slate-100 p-0.5 text-xs shadow-inner"
      aria-label="Toggle language between English and Swahili"
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        className={`px-2 py-1 rounded-full transition text-[11px] ${
          lang === 'en'
            ? 'bg-white shadow-sm text-endo-dark font-semibold'
            : 'text-slate-500'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('sw')}
        className={`px-2 py-1 rounded-full transition text-[11px] ${
          lang === 'sw'
            ? 'bg-white shadow-sm text-endo-dark font-semibold'
            : 'text-slate-500'
        }`}
      >
        SW
      </button>
    </div>
  );
}

export default LanguageToggle;

