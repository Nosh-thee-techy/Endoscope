import { createContext, useContext, useEffect, useState } from 'react';

const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
  t: (key) => key
});

const translations = {
  en: {
    home_welcome: 'You deserve to be heard.',
    home_subtitle: "Endometriosis isn't just 'normal period pain'.",
    start_tracking: 'Start tracking',
    track_symptoms: 'Track symptoms',
    get_insights: 'Get insights',
    local_help: 'Local help in Kenya',
    report: 'Doctor report',
    disclaimer:
      'This is not medical advice. Please share this information with a qualified health provider.',
    myth_buster_title: 'Endometriosis affects Kenyan women too.',
    myth_buster_body:
      "Severe period pain, pelvic pain, or pain during sex is not something you just have to 'tough out'. You deserve care."
  },
  sw: {
    home_welcome: 'Unastahili kusikilizwa.',
    home_subtitle: "Endometriosis sio tu 'maumivu ya kawaida ya hedhi'.",
    start_tracking: 'Anza kufuatilia',
    track_symptoms: 'Fuata dalili',
    get_insights: 'Pata ufahamu',
    local_help: 'Msaada hapa Kenya',
    report: 'Ripoti kwa daktari',
    disclaimer:
      'Hii si ushauri wa kitabibu. Tafadhali shiriki taarifa hii na mtoa huduma wa afya aliyehitimu.',
    myth_buster_title: 'Endometriosis inawaathiri wanawake wa Kenya pia.',
    myth_buster_body:
      "Maumivu makali ya hedhi, maumivu ya nyonga, au maumivu wakati wa tendo la ndoa si kitu cha kuvumilia tu. Unastahili huduma."
  }
};

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState('en');

  useEffect(() => {
    const saved = window.localStorage.getItem('endoaware-lang');
    if (saved === 'en' || saved === 'sw') {
      setLangState(saved);
    }
  }, []);

  const setLang = (value) => {
    setLangState(value);
    window.localStorage.setItem('endoaware-lang', value);
  };

  const t = (key) => {
    const set = translations[lang] || translations.en;
    return set[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

