import { useLanguage } from '../i18n/LanguageContext';
import { Link } from 'react-router-dom';

function HomePage() {
  const { t, lang } = useLanguage();

  return (
    <div className="space-y-4 endo-gradient-bg">
      <section className="endo-card mt-2">
        <p className="text-xs uppercase tracking-wide text-endo-peach mb-1 font-semibold">
          {lang === 'sw' ? 'Karibu' : 'Welcome'}
        </p>
        <h2 className="text-xl font-semibold text-endo-dark mb-1">
          {t('home_welcome')}
        </h2>
        <p className="text-sm text-slate-600 mb-3">{t('home_subtitle')}</p>
        <p className="text-xs text-slate-500 mb-4">
          {lang === 'sw'
            ? 'EndoAware Kenya hukusaidia kufuatilia dalili, kuona mifumo, na kujiandaa kuzungumza na daktari.'
            : 'EndoAware Kenya helps you track symptoms, notice patterns, and feel ready to speak to a doctor.'}
        </p>
        <Link
          to="/track"
          className="inline-flex items-center justify-center w-full rounded-xl bg-gradient-to-r from-endo-light to-endo-dark text-white text-sm font-semibold py-2.5 shadow-soft hover:opacity-95 active:scale-[0.99] transition"
        >
          {t('start_tracking')}
        </Link>
      </section>

      <section className="endo-card border border-endo-light/10">
        <h3 className="text-sm font-semibold text-endo-dark mb-1.5">
          {t('myth_buster_title')}
        </h3>
        <p className="text-sm text-slate-600 mb-2">{t('myth_buster_body')}</p>
        <p className="text-xs text-slate-500">
          {lang === 'sw'
            ? 'Kama maumivu yako yanakusumbua katika shule, kazi, au nyumbani, ni sawa kutafuta msaada. Hauko peke yako.'
            : "If your pain is stopping you from school, work, or home life, it's okay to seek help. You are not alone."}
        </p>
      </section>

      <section className="grid grid-cols-2 gap-3">
        <Link
          to="/help"
          className="endo-card flex flex-col items-start justify-between h-full bg-gradient-to-br from-endo-light/10 to-endo-peach/10"
        >
          <div>
            <p className="text-[11px] font-semibold text-endo-dark uppercase tracking-wide mb-1">
              {t('local_help')}
            </p>
            <p className="text-xs text-slate-600">
              {lang === 'sw'
                ? 'Orodha ya mashirika na rasilimali za hapa nyumbani.'
                : 'List of Kenyan organisations and support resources.'}
            </p>
          </div>
          <span className="mt-2 text-[11px] text-endo-dark/80">
            {lang === 'sw' ? 'Gundua rasilimali' : 'Explore resources'} →
          </span>
        </Link>

        <Link
          to="/report"
          className="endo-card flex flex-col items-start justify-between h-full bg-gradient-to-br from-endo-gold/10 to-endo-light/5"
        >
          <div>
            <p className="text-[11px] font-semibold text-endo-dark uppercase tracking-wide mb-1">
              {lang === 'sw' ? 'Ripoti kwa daktari' : 'Doctor report'}
            </p>
            <p className="text-xs text-slate-600">
              {lang === 'sw'
                ? 'Unda muhtasari wa dalili zako wa kuchukua kwa daktari.'
                : 'Create a simple summary to bring to your doctor.'}
            </p>
          </div>
          <span className="mt-2 text-[11px] text-endo-dark/80">
            {lang === 'sw' ? 'Tengeneza ripoti' : 'Create report'} →
          </span>
        </Link>
      </section>
    </div>
  );
}

export default HomePage;

