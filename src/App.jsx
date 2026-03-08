import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Amplify } from 'aws-amplify'
import { fetchAuthSession } from 'aws-amplify/auth'
import awsExports from './aws-exports'
import { useTranslation } from 'react-i18next'
import i18n from './i18n/i18n'
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import {
  Globe, User, LogOut, Info, Home, History,
  Camera, Mic, MicOff, Send, X, Plus, Search,
  MessageCircle, Facebook, Instagram, Download,
  CheckCircle, Edit, Trash2, Share2, ArrowLeft,
  ChevronRight, Sparkles, Smartphone, ZoomIn
} from 'lucide-react';

import PosterRenderer from './components/posters/PosterRenderer';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
const COLORS = ['#7B1FA2', '#E53935', '#1565C0', '#2E7D32', '#E65100', '#AD1457'];

const LANG_LABELS = {
  en: 'English', hi: 'हिंदी', ta: 'தமிழ்', te: 'తెలుగు', kn: 'ಕನ್ನಡ', ml: 'മലയാളം'
};

const AD_LANGS = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिंदी' },
  { code: 'ta', label: 'தமிழ்' },
  { code: 'te', label: 'తెలుగు' },
  { code: 'kn', label: 'ಕನ್ನಡ' },
  { code: 'ml', label: 'മലയാളം' },
];

const LANGUAGE_CODES = {
  'en': 'en',
  'hi': 'hi',
  'ta': 'ta',
  'te': 'te',
  'kn': 'kn',
  'ml': 'ml',
  'english': 'en',
  'hindi': 'hi',
  'tamil': 'ta',
  'telugu': 'te',
  'kannada': 'kn',
  'malayalam': 'ml',
  'English': 'en',
  'Hindi': 'hi',
  'Tamil': 'ta',
  'Telugu': 'te',
  'Kannada': 'kn',
  'Malayalam': 'ml',
}

const MOCK_TAGLINES = {
  en: "Best quality at the best price!",
  hi: "सबसे अच्छी गुणवत्ता, सबसे अच्छी कीमत!",
  ta: "சிறந்த தரம், சிறந்த விலை!",
  te: "అత్యుత్తమ నాణ్యత, అత్యుత్తమ ధర!",
  kn: "ಅತ್ಯುತ್ತಮ ಗುಣಮಟ್ಟ, ಅತ್ಯುತ್ತಮ ಬೆಲೆ!",
  ml: "മികച്ച ഗുണനിലവാരം, മികച്ച വില!"
};


const MOCK_CAPTIONS = {
  en: (name) => `Buy ${name} today!`,
  hi: (name) => `आज ही ${name} खरीदें!`,
  ta: (name) => `இன்றே ${name} வாங்குங்கள்!`,
  te: (name) => `ఈరోజే ${name} కొనండి!`,
  kn: (name) => `ಇಂದೇ ${name} ಕೊಳ್ಳಿ!`,
  ml: (name) => `ഇന്നു തന്നെ ${name} വാങ്ങൂ!`
};


/* â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”
   🌍 MULTILINGUAL LABELS (T object)
   â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â” */

const T = {
  en: {
    home: 'Home', history: 'History', profile: 'Profile',
    about: 'About', logout: 'Logout',
    selectLang: 'Language',
    greeting: (name) => `Namaste, ${name}!`,
    greetingSub: 'What are we selling today?',
    uploadPhoto: 'Upload Product Photo',
    productName: 'Product Name',
    price: 'Selling Price',
    description: 'Product Description (Voice or Type)',
    descPlaceholder: 'e.g. Pure organic honey from Himalayan forests...',
    adLang: 'Poster Language',
    generate: '✨ Generate Poster',
    regenerate: '🔄 Regenerate',
    howToUse: 'How to Use',
    benefits: ['5 Indian languages supported', 'Zero design skills needed', 'Professional quality posters'],
    historyTitle: 'Your Creation History',
    historyEmpty: 'No posters yet. Start creating!',
    editPoster: 'Edit Details',
    posterReady: '🎉 Your Poster is Ready!',
    shareWhatsapp: 'Share to WhatsApp',
    shareFacebook: 'Share to Facebook',
    shareInstagram: 'Share to Instagram',
    download: 'Download Poster',
    done: 'Looks Perfect!',
    edit: 'Edit Info',
    generating: 'Generating your poster...',
    chatTitle: 'MarketMitra AI Help',
    chatPlaceholder: 'Ask me anything...',
    send: 'Send',
    contactLabel: 'Contact Details',
    contactPlaceholder: 'Phone number or shop name e.g. ',
    contactHint: 'This will appear on your poster',
  },
  hi: {
    home: 'होम', history: 'इतिहास', profile: 'प्रोफ़ाइल',
    about: 'हमारे बारे में', logout: 'लॉगआउट',
    selectLang: 'भाषा',
    greeting: (name) => `नमस्कार, ${name}! 🙏`,
    greetingSub: 'अपने व्यापार के लिए सेकंडों में शानदार पोस्टर बनाएं।',
    uploadPhoto: 'उत्पाद फ़ोटो अपलोड करें',
    productName: 'उत्पाद का नाम',
    price: 'कीमत', unit: 'इकाई',
    description: 'उत्पाद विवरण',
    descPlaceholder: 'अपने उत्पाद का विवरण दें... या 🎙️ दबाएं',
    adLang: 'पोस्टर किस भाषा में बनाएं',
    generate: '✨ पोस्टर बनाएं',
    regenerate: '🔄 दोबारा बनाएं',
    howToUse: 'उपयोग कैसे करें',
    benefits: 'MarketMitra क्यों?',
    historyTitle: 'मेरे पोस्टर',
    historyEmpty: 'अभी कोई पोस्टर नहीं। पहला पोस्टर बनाएं!',
    editPoster: 'पोस्टर संपादित करें',
    posterReady: '🎉 आपका पोस्टर तैयार है!',
    shareWhatsapp: 'WhatsApp', shareFacebook: 'Facebook',
    shareInstagram: 'Instagram', download: 'डाउनलोड',
    done: '✓ बिल्कुल सही!', edit: '✏️ संपादित करें',
    generating: 'पोस्टर बन रहा है...',
    chatTitle: 'MarketMitra सहायक',
    chatPlaceholder: 'कुछ भी पूछें...',
    send: 'भेजें',
    contactLabel: 'संपर्क विवरण',
    contactPlaceholder: 'फोन नंबर या दुकान का नाम जैसे ',
    contactHint: 'यह आपके पोस्टर पर दिखेगा',
  },
  ta: {
    home: 'முகப்பு', history: 'வரலாறு', profile: 'சுயவிவரம்',
    about: 'எங்களை பற்றி', logout: 'வெளியேறு',
    selectLang: 'மொழி',
    greeting: (name) => `வணக்கம், ${name}! 🙏`,
    greetingSub: 'உங்கள் வியாபாரத்திற்கு நொடிகளில் அழகான போஸ்டர்கள் உருவாக்குங்கள்.',
    uploadPhoto: 'படம் பதிவேற்றுக',
    productName: 'பொருளின் பெயர்',
    price: 'விலை', unit: 'அலகு',
    description: 'பொருள் விவரம்',
    descPlaceholder: 'பொருளை விவரிக்கவும்... அல்லது 🎙️ அழுத்துங்கள்',
    adLang: 'போஸ்டர் மொழி தேர்வு',
    generate: '✨ போஸ்டர் உருவாக்கு',
    regenerate: '🔄 மீண்டும் உருவாக்கு',
    howToUse: 'எப்படி பயன்படுத்துவது',
    benefits: 'MarketMitra ஏன்?',
    historyTitle: 'என் போஸ்டர்கள்',
    historyEmpty: 'போஸ்டர்கள் இல்லை. முதல் போஸ்டர் உருவாக்குங்கள்!',
    editPoster: 'போஸ்டர் திருத்து',
    posterReady: '🎉 உங்கள் போஸ்டர் தயார்!',
    shareWhatsapp: 'WhatsApp', shareFacebook: 'Facebook',
    shareInstagram: 'Instagram', download: 'பதிவிறக்கு',
    done: '✓ சரியாக உள்ளது!', edit: '✏️ திருத்து',
    generating: 'போஸ்டர் உருவாகிறது...',
    chatTitle: 'MarketMitra உதவியாளர்',
    chatPlaceholder: 'எதையும் கேளுங்கள்...',
    send: 'அனுப்பு',
    contactLabel: 'தொடர்பு விவரங்கள்',
    contactPlaceholder: 'தொலைபேசி எண் அல்லது கடை பெயர் எ.கா. ',
    contactHint: 'இது உங்கள் போஸ்டரில் தோன்றும்',
  },
  te: {
    home: 'హోమ్', history: 'చరిత్ర', profile: 'ప్రొఫైల్',
    about: 'మా గురించి', logout: 'లాగ్‍అవుట్',
    selectLang: 'భాష',
    greeting: (name) => `నమస్కారం, ${name}! 🙏`,
    greetingSub: 'మీ వ్యాపారానికి క్షణాల్లో అద్భుతమైన పోస్టర్లు సృష్టించండి.',
    uploadPhoto: 'ఉత్పత్తి ఫోటో అప్లోడ్ చేయి',
    productName: 'ఉత్పత్తి పేరు',
    price: 'ధర', unit: 'యూనిట్',
    description: 'ఉత్పత్తి వివరణ',
    descPlaceholder: 'ఉత్పత్తిని వివరించండి... లేదా 🎙️ నొక్కండి',
    adLang: 'పోస్టర్ భాష ఎంచుకో',
    generate: '✨ పోస్టర్ తయారు చేయి',
    regenerate: '🔄 మళ్ళీ తయారు చేయి',
    howToUse: 'ఎలా వాడాలి',
    benefits: 'MarketMitra ఎందుకు?',
    historyTitle: 'నా పోస్టర్లు',
    historyEmpty: 'పోస్టర్లు లేవు. మొదటి పోస్టర్ తయారు చేయండి!',
    editPoster: 'పోస్టర్ సవరించు',
    posterReady: '🎉 మీ పోస్టర్ సిద్ధంగా ఉంది!',
    shareWhatsapp: 'WhatsApp', shareFacebook: 'Facebook',
    shareInstagram: 'Instagram', download: 'డౌన్‌లోడ్',
    done: '✓ చాలా బాగుంది!', edit: '✏️ సవరించు',
    generating: 'పోస్టర్ తయారవుతోంది...',
    chatTitle: 'MarketMitra సహాయకుడు',
    chatPlaceholder: 'ఏదైనా అడగండి...',
    send: 'పంపు',
    contactLabel: 'సంప్రదింపు వివరాలు',
    contactPlaceholder: 'ఫోన్ నంబర్ లేదా దుకాణం పేరు ఉదా. ',
    contactHint: 'ఇది మీ పోస్టర్‌లో కనిపిస్తుంది',
  },
  kn: {
    home: 'ಮುಖಪುಟ', history: 'ಇತಿಹಾಸ', profile: 'ಪ್ರೊಫೈಲ್',
    about: 'ನಮ್ಮ ಬಗ್ಗೆ', logout: 'ಲಾಗ್‍ಔಟ್',
    selectLang: 'ಭಾಷೆ',
    greeting: (name) => `ನಮಸ್ಕಾರ, ${name}! 🙏`,
    greetingSub: 'ನಿಮ್ಮ ವ್ಯವಹಾರಕ್ಕಾಗಿ ಕ್ಷಣಗಳಲ್ಲಿ ಸುಂದರ ಪೋಸ್ಟರ್ಗಳನ್ನು ರಚಿಸಿ.',
    uploadPhoto: 'ಉತ್ಪನ್ನ ಫೋಟೋ ಅಪ್ಲೋಡ್ ಮಾಡಿ',
    productName: 'ಉತ್ಪನ್ನದ ಹೆಸರು',
    price: 'ಬೆಲೆ', unit: 'ಘಟಕ',
    description: 'ಉತ್ಪನ್ನ ವಿವರಣೆ',
    descPlaceholder: 'ಉತ್ಪನ್ನವನ್ನು ವಿವರಿಸಿ... ಅಥವಾ 🎙️ ಒತ್ತಿರಿ',
    adLang: 'ಪೋಸ್ಟರ್ ಭಾಷೆ ಆಯ್ಕೆ',
    generate: '✨ ಪೋಸ್ಟರ್ ತಯಾರಿಸಿ',
    regenerate: '🔄 ಮತ್ತೆ ತಯಾರಿಸಿ',
    howToUse: 'ಹೇಗೆ ಬಳಸಬೇಕು',
    benefits: 'MarketMitra ಏಕೆ?',
    historyTitle: 'ನನ್ನ ಪೋಸ್ಟರ್ಗಳು',
    historyEmpty: 'ಪೋಸ್ಟರ್ಗಳಿಲ್ಲ. ಮೊದಲ ಪೋಸ್ಟರ್ ತಯಾರಿಸಿ!',
    editPoster: 'ಪೋಸ್ಟರ್ ತಿದ್ದು',
    posterReady: '🎉 ನಿಮ್ಮ ಪೋಸ್ಟರ್ ಸಿದ್ಧ!',
    shareWhatsapp: 'WhatsApp', shareFacebook: 'Facebook',
    shareInstagram: 'Instagram', download: 'ಡೌನ್‌ಲೋಡ್',
    done: '✓ ಸರಿಯಾಗಿದೆ!', edit: '✏️ ತಿದ್ದು',
    generating: 'ಪೋಸ್ಟರ್ ತಯಾರಾಗುತ್ತಿದೆ...',
    chatTitle: 'MarketMitra ಸಹಾಯಕ',
    chatPlaceholder: 'ಏನಾದರೂ ಕೇಳಿ...',
    send: 'ಕಳುಹಿಸಿ',
    contactLabel: 'ಸಂಪರ್ಕ ವಿವರಗಳು',
    contactPlaceholder: 'ಫೋನ್ ನಂಬರ್ ಅಥವಾ ಅಂಗಡಿ ಹೆಸರು ಉದಾ. ',
    contactHint: 'ಇದು ನಿಮ್ಮ ಪೋಸ್ಟರ್‌ನಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ',
  },
  ml: {
    home: 'ഹോം', history: 'ചരിത്രം', profile: 'പ്രൊഫൈൽ',
    about: 'ഞങ്ങളെ കുറിച്ച്', logout: 'ലോഗ്‍ഔട്ട്',
    selectLang: 'ഭാഷ',
    greeting: (name) => `നമസ്കാരം, ${name}! 🙏`,
    greetingSub: 'നിങ്ങളുടെ ബിസിനസ്സിനായി നിമിഷങ്ങളിൽ മനോഹരമായ പോസ്റ്ററുകൾ സൃഷ്ടിക്കൂ.',
    uploadPhoto: 'ഉൽപ്പന്ന ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുക',
    productName: 'ഉൽപ്പന്നത്തിന്റെ പേര്',
    price: 'വില', unit: 'യൂണിറ്റ്',
    description: 'ഉൽപ്പന്ന വിവരണം',
    descPlaceholder: 'ഉൽപ്പന്നം വിവരിക്കുക... അല്ലെങ്കിൽ 🎙️ അമർത്തുക',
    adLang: 'പോസ്റ്റർ ഭാഷ തിരഞ്ഞെടുക്കുക',
    generate: '✨ പോസ്റ്റർ നിർമ്മിക്കുക',
    regenerate: '🔄 വീണ്ടും നിർമ്മിക്കുക',
    howToUse: 'എങ്ങനെ ഉപയോഗിക്കാം',
    benefits: 'MarketMitra എന്തുകൊണ്ട്?',
    historyTitle: 'എന്റെ പോസ്റ്ററുകൾ',
    historyEmpty: 'പോസ്റ്ററുകളൊന്നുമില്ല. ആദ്യത്തേത് ഉണ്ടാക്കൂ!',
    editPoster: 'പോസ്റ്റർ എഡിറ്റ് ചെയ്യുക',
    posterReady: '🎉 നിങ്ങളുടെ പോസ്റ്റർ തയ്യാർ!',
    shareWhatsapp: 'WhatsApp', shareFacebook: 'Facebook',
    shareInstagram: 'Instagram', download: 'ഡൗൺലോഡ്',
    done: '✓ കൃത്യമായിരിക്കുന്നു!', edit: '✏️ എഡിറ്റ്',
    generating: 'പോസ്റ്റർ നിർമ്മിക്കുന്നു...',
    chatTitle: 'MarketMitra സഹായി',
    chatPlaceholder: 'എന്തെങ്കിലും ചോദിക്കൂ...',
    send: 'അയക്കുക',
    contactLabel: 'ബന്ധപ്പെടാനുള്ള വിവരങ്ങൾ',
    contactPlaceholder: 'ഫോൺ നമ്പർ അല്ലെങ്കിൽ കടയുടെ പേര് ഉദാ. ',
    contactHint: 'ഇത് നിങ്ങളുടെ പോസ്റ്ററിൽ കാണിക്കും',
  },
};

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   🎨 HELPER FUNCTIONS
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

function nameFromEmail(email) {
  const local = email.split('@')[0];
  return local
    .replace(/[._]/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase());
}

function getLangLabel(code) {
  return LANG_LABELS[code] || 'English';
}

function getPosterTheme(name, desc) {
  return {
    category: 'general',
    gradient: getRandomColor()
  };
}

function getTagline(name, lang, category) {
  return getMockTagline(lang);
}

function getCaption(name, price, lang, category) {
  return getMockCaption(name, lang);
}

function getMockTagline(code) {
  return MOCK_TAGLINES[code] || MOCK_TAGLINES.en;
}

function getMockCaption(name, code) {
  const translateFn = MOCK_CAPTIONS[code] || MOCK_CAPTIONS.en;
  return translateFn(name);
}

let colorIndex = 0;
function getRandomColor() {
  const color = COLORS[colorIndex];
  colorIndex = (colorIndex + 1) % COLORS.length;
  return color;
}

const Footer = () => {
  const { t: i18t } = useTranslation();
  return (
    <footer className="site-footer">
      <div className="footer-top-border" />
      <div className="footer-orb footer-orb-1" />
      <div className="footer-orb footer-orb-2" />
      <div className="footer-orb footer-orb-3" />
      <div className="footer-inner">
        <div className="footer-brand-col">
          <div className="footer-logo-row">
            <div className="footer-logo-mark">
              <span>MM</span>
            </div>
            <div>
              <div className="footer-brand-name">MarketMitra</div>
              <div className="footer-brand-tagline">AI-Powered Marketing</div>
            </div>
          </div>
          <p className="footer-brand-desc">
            {i18t('footerDescription')}
          </p>
          <div className="footer-lang-badges">
            <span className="footer-lang-badge">English</span>
            <span className="footer-lang-badge">हिंदी</span>
            <span className="footer-lang-badge">தமிழ்</span>
            <span className="footer-lang-badge">తెలుగు</span>
            <span className="footer-lang-badge">ಕನ್ನಡ</span>
            <span className="footer-lang-badge">മലയാളം</span>
          </div>
        </div>
        <div className="footer-links-col">
          <div className="footer-col-title">{i18t('features')}</div>
          <ul className="footer-links-list">
            <li>{i18t('footerF1')}</li>
            <li>{i18t('footerF2')}</li>
            <li>{i18t('footerF3')}</li>
            <li>{i18t('footerF4')}</li>
            <li>{i18t('footerF5')}</li>
            <li>{i18t('footerF6')}</li>
          </ul>
        </div>
        <div className="footer-stats-col">
          <div className="footer-col-title">{i18t('whyMarketMitra')}</div>
          <div className="footer-stats-grid">
            <div className="footer-stat">
              <div className="footer-stat-num">30s</div>
              <div className="footer-stat-label">{i18t('posterSeconds')}</div>
            </div>
            <div className="footer-stat">
              <div className="footer-stat-num">5</div>
              <div className="footer-stat-label">{i18t('indianLanguages')}</div>
            </div>
            <div className="footer-stat">
              <div className="footer-stat-num">100%</div>
              <div className="footer-stat-label">{i18t('freeToUse')}</div>
            </div>
            <div className="footer-stat">
              <div className="footer-stat-num">AI</div>
              <div className="footer-stat-label">{i18t('awsPowered')}</div>
            </div>
          </div>
          <div className="footer-powered-badge">
            <span>⚡</span>
            <span>{i18t('poweredBy')}</span>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <div className="footer-copyright">
            {i18t('copyright')}
          </div>
          <div className="footer-bottom-links">
            <span>{i18t('privacyPolicy')}</span>
            <span className="footer-dot">·</span>
            <span>{i18t('termsOfUse')}</span>
            <span className="footer-dot">·</span>
            <span>{i18t('contactUs')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

/* â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”
   🎨 POSTER TEMPLATES
   â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â” */

const AdPoster = ({ poster }) => {
  const { t: i18t } = useTranslation();
  return (
    <div className="poster-card">
      <div className="poster-top" style={{ background: poster.color }}>
        <h3 className="poster-product-name">{poster.headline || poster.productName?.toUpperCase() || ''}</h3>
        {poster.productName &&
          poster.productName.toUpperCase() !==
          poster.headline && (
            <p className="pt-product-name">
              {poster.productName}
            </p>
          )}
        <div className="poster-lang-pill">{poster.langLabel}</div>
      </div>
      <div className="poster-img-area">
        {poster.image ? (
          <img src={poster.image} alt="Product" />
        ) : (
          <div className="poster-img-placeholder">{(poster.headline || poster.productName || ' ')[0]}</div>
        )}
      </div>
      <div className="poster-content">
        {poster.price && (
          <div className="poster-price">
            {poster.price.toString().includes('₹')
              ? poster.price
              : `₹${poster.price}`}
          </div>
        )}
        {poster.tagline && (
          <p className="poster-tagline">"{poster.tagline}"</p>
        )}
        {poster.urgencyText && (
          <div
            className="ad-urgency"
            style={{ background: poster.urgencyColor || '#C62828' }}
          >
            {poster.urgencyText}
          </div>
        )}
        {poster.description && (
          <p className="poster-desc">{poster.description}</p>
        )}
        <hr style={{ margin: '16px 0', border: 'none', height: '1px', background: 'var(--border)' }} />
      </div>
      <div className="poster-footer">
        {poster.badge || i18t('callToOrder') || 'QUALITY PRODUCT'}
      </div>
      {poster.cta && (
        <div className="ad-cta">
          {poster.cta}
        </div>
      )}
      {poster.contact && (
        <div className="ad-contact">
          {poster.contact}
        </div>
      )}
    </div>
  );
};

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   🏠 MAIN APP COMPONENT
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
function MainApp({ signOut }) {
  const { t: i18t } = useTranslation()
  const [view, setView] = useState('dashboard');
  const [uiLanguage, setUiLanguage] = useState(localStorage.getItem('lang') || 'en');
  const [user] = useState({ email: 'priya.sharma@gmail.com' });

  const [formData, setFormData] = useState({
    image: null,
    productName: '',
    price: '',
    description: '',
    adLanguage: 'en',
    contact: '',       // ← ADD THIS ONLY
  });

  const [posters, setPosters] = useState([]);
  const [generatedPoster, setGeneratedPoster] = useState(null);
  const [editingPosterId, setEditingPosterId] = useState(null);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] =
    useState([
      {
        role: 'assistant',
        text: 'Hi! I am your MarketMitra AI Assistant. Ask me anything about creating posters, pricing, or marketing your products! 🚀',
        time: new Date().toLocaleTimeString(
          [], { hour: '2-digit', minute: '2-digit' }
        )
      }
    ])

  const [chatInput, setChatInput] = useState('')

  const [isChatLoading, setIsChatLoading] =
    useState(false)
  const [searchTerm, setSearchTerm] = useState('');
  const [posterZoomed, setPosterZoomed] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isDetecting, setIsDetecting] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [isTranscribing, setIsTranscribing] = useState(false);

  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [deleteConfirmName, setDeleteConfirmName] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [historyError, setHistoryError] = useState(null);

  const t = T[uiLanguage];
  const userName = nameFromEmail(user.email);
  const fileRef = useRef(null);
  const chatEndRef = useRef(null);
  const posterRef = useRef(null);

  // Profile dropdown outside click handler
  useEffect(() => {
    const handler = (e) => {
      if (!e.target.closest('.profile-wrap')) {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    if (view === 'history') {
      fetchPosterHistory();
    }
  }, [view]);

  // Chat auto-scroll
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({
        behavior: 'smooth'
      })
    }
  }, [chatMessages])

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result });
      };
      reader.readAsDataURL(file);
      detectProduct(file);
    }
  };

  const detectProduct = async (file) => {
    if (!file) return;

    setIsDetecting(true);

    try {
      // Convert image file to base64
      const reader = new FileReader();

      reader.onloadend = async () => {
        try {
          const base64 = reader.result.split(',')[1];

          // Get auth token same way as handleGenerate
          let idToken = '';
          try {
            const session = await fetchAuthSession();
            idToken = session.tokens?.idToken?.toString() ?? '';
          } catch (authErr) {
            console.warn('Auth error in detect:', authErr);
          }

          console.log('🔍 Detecting product from image...');

          const response = await fetch(
            'https://ycdkmodhbc.execute-api.ap-south-1.amazonaws.com/detect-product',
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                ...(idToken && {
                  'Authorization': `Bearer ${idToken}`,
                }),
              },
              body: JSON.stringify({
                image: base64,
              }),
            }
          );

          if (!response.ok) {
            throw new Error(`Detection failed: ${response.status}`);
          }

          const data = await response.json();
          console.log('📦 Detection response:', data);

          // Parse response — handle all possible shapes
          let detectedLabels = [];
          try {
            if (data.detectedLabels) {
              detectedLabels = Array.isArray(data.detectedLabels)
                ? data.detectedLabels
                : [data.detectedLabels];

            } else if (data.body) {
              const inner = typeof data.body === 'string'
                ? JSON.parse(data.body)
                : data.body;
              detectedLabels = inner.detectedLabels || [];

            } else if (data.labels) {
              detectedLabels = data.labels;

            } else if (data.productName) {
              detectedLabels = [data.productName];
            }
          } catch (parseErr) {
            console.warn('Detection parse error:', parseErr);
          }

          console.log('✅ Detected labels:', detectedLabels);

          // Auto-fill productName ONLY if it is 
          // currently empty — do not overwrite 
          // what the user has already typed
          if (detectedLabels.length > 0 && !formData.productName.trim()) {
            setFormData(prev => ({
              ...prev,
              productName: detectedLabels[0],
            }));

            showToast(`🔍 Detected: ${detectedLabels[0]}`, 'success');
          } else if (detectedLabels.length > 0) {
            // Product name already filled by user
            // Just log — do not overwrite
            console.log('Product name already filled, skipping auto-fill');
          }

        } catch (innerErr) {
          console.error('Detection inner error:', innerErr);
          // Silently fail — do not show error toast
          // Image upload itself already succeeded
        } finally {
          setIsDetecting(false);
        }
      };

      reader.onerror = () => {
        console.error('FileReader error');
        setIsDetecting(false);
      };

      reader.readAsDataURL(file);

    } catch (error) {
      console.error('❌ detectProduct error:', error);
      setIsDetecting(false);
    }
  };

  const handleVoiceInput = async () => {
    // If already recording — stop it
    if (isRecording && mediaRecorder) {
      mediaRecorder.stop();
      setIsRecording(false);
      return;
    }

    // Check browser support
    if (!navigator.mediaDevices?.getUserMedia) {
      showToast('Microphone not supported in this browser.', 'error');
      return;
    }

    try {
      // Request mic permission
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      const recorder = new MediaRecorder(stream);
      let audioChunks = [];

      // Collect audio data as it comes in
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunks.push(event.data);
        }
      };

      // When recording stops — process the audio
      recorder.onstop = async () => {
        setIsRecording(false);
        setIsTranscribing(true);

        // Stop all mic tracks to release microphone
        stream.getTracks().forEach(track => track.stop());

        showToast('🎙️ Processing your voice...', 'info');

        try {
          const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });

          // Convert audio to base64
          const reader = new FileReader();

          reader.onloadend = async () => {
            try {
              const base64 = reader.result.split(',')[1];

              // Get auth token
              let idToken = '';
              try {
                const session = await fetchAuthSession();
                idToken = session.tokens?.idToken?.toString() ?? '';
              } catch (authErr) {
                console.warn('Auth error in voice:', authErr);
              }

              console.log('🎙️ Sending audio to API...');

              // STEP A — Send audio to voice-to-text
              const response = await fetch(
                'https://ycdkmodhbc.execute-api.ap-south-1.amazonaws.com/voice-to-text',
                {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json',
                    ...(idToken && {
                      'Authorization': `Bearer ${idToken}`,
                    }),
                  },
                  body: JSON.stringify({ audio: base64 }),
                }
              );

              if (!response.ok) {
                throw new Error(`Voice API error: ${response.status}`);
              }

              const data = await response.json();
              console.log('📤 Voice API response:', data);

              // Parse jobName from response
              let jobName = null;
              try {
                if (data.jobName) {
                  jobName = data.jobName;
                } else if (data.body) {
                  const inner = typeof data.body === 'string' ? JSON.parse(data.body) : data.body;
                  jobName = inner.jobName;
                }
              } catch (parseErr) {
                console.warn('jobName parse error:', parseErr);
              }

              if (!jobName) {
                throw new Error('No jobName returned from API');
              }

              console.log('⏳ Job name:', jobName);
              showToast('⏳ Transcribing... please wait.', 'info');

              // STEP B — Poll for transcription result
              // Wait 6 seconds then fetch transcript
              setTimeout(async () => {
                try {
                  console.log('📝 Fetching transcription...');

                  const transcriptResponse = await fetch(
                    'https://ycdkmodhbc.execute-api.ap-south-1.amazonaws.com/get-transcription',
                    {
                      method: 'POST',
                      headers: {
                        'Content-Type': 'application/json',
                        ...(idToken && {
                          'Authorization': `Bearer ${idToken}`,
                        }),
                      },
                      body: JSON.stringify({ jobName }),
                    }
                  );

                  if (!transcriptResponse.ok) {
                    throw new Error(`Transcript API error: ${transcriptResponse.status}`);
                  }

                  const transcriptData = await transcriptResponse.json();
                  console.log('📄 Transcript response:', transcriptData);

                  // Parse transcript from all possible response shapes
                  let transcript = '';
                  try {
                    if (transcriptData.transcript) {
                      transcript = transcriptData.transcript;
                    } else if (transcriptData.body) {
                      const inner = typeof transcriptData.body === 'string'
                        ? JSON.parse(transcriptData.body)
                        : transcriptData.body;
                      transcript = inner.transcript || '';
                    } else if (transcriptData.text) {
                      transcript = transcriptData.text;
                    } else if (transcriptData.result) {
                      transcript = transcriptData.result;
                    }
                  } catch (parseErr) {
                    console.warn('Transcript parse error:', parseErr);
                  }

                  transcript = transcript.trim();
                  console.log('✅ Final transcript:', transcript);

                  if (transcript) {
                    // Auto-fill description field
                    setFormData(prev => ({
                      ...prev,
                      description: (prev.description ? prev.description + " " : "") + transcript,
                    }));

                    showToast('✅ Voice transcribed successfully!', 'success');
                  } else {
                    showToast('Could not transcribe. Please try again.', 'error');
                  }

                } catch (transcriptErr) {
                  console.error('❌ Transcription error:', transcriptErr);
                  showToast('Transcription failed. Please try again.', 'error');
                } finally {
                  setIsTranscribing(false);
                }

              }, 6000); // wait 6s for AWS Transcribe job

            } catch (apiErr) {
              console.error('❌ Voice API error:', apiErr);
              showToast('Voice processing failed. Try again.', 'error');
              setIsTranscribing(false);
            }
          };

          reader.onerror = () => {
            console.error('FileReader error');
            showToast('Could not read audio file.', 'error');
            setIsTranscribing(false);
          };

          reader.readAsDataURL(audioBlob);

        } catch (blobErr) {
          console.error('Audio blob error:', blobErr);
          showToast('Audio processing failed.', 'error');
          setIsTranscribing(false);
        }
      };

      // Start recording
      recorder.start();
      setMediaRecorder(recorder);
      setIsRecording(true);

      showToast('🎤 Recording... tap mic again to stop', 'info');

      // Auto-stop after 5 seconds
      setTimeout(() => {
        if (recorder.state === 'recording') {
          recorder.stop();
        }
      }, 5000);

    } catch (err) {
      console.error('Microphone error:', err);

      if (err.name === 'NotAllowedError') {
        showToast('Microphone permission denied. Please allow access.', 'error');
      } else if (err.name === 'NotFoundError') {
        showToast('No microphone found on this device.', 'error');
      } else {
        showToast('Could not access microphone. Try again.', 'error');
      }

      setIsRecording(false);
    }
  };

  const handleGenerate = async () => {
    // Validate fields first (keep existing validation)
    if (!formData.productName || !formData.price) {
      showToast(
        uiLanguage === 'hi' ? 'कृपया उत्पाद का नाम और कीमत भरें' :
          uiLanguage === 'ta' ? 'பொருளின் பெயர் மற்றும் விலை உள்ளிடவும்' :
            uiLanguage === 'te' ? 'దయచేసి ఉత్పత్తి పేరు మరియు ధర నమోదు చేయండి' :
              uiLanguage === 'kn' ? 'ದಯವಿಟ್ಟು ಉತ್ಪನ್ನದ ಹೆಸರು ಮತ್ತು ಬೆಲೆ ನಮೂದಿಸಿ' :
                uiLanguage === 'ml' ? 'ഉൽപ്പന്നത്തിന്റെ പേരും വിലയും നൽകൂ' :
                  'Please fill product name and price',
        'error'
      )
      return
    }

    // Switch to generating screen immediately
    setView('generating')

    // Get the current session token
    let idToken = ''
    try {
      const session = await fetchAuthSession()
      idToken = session.tokens?.idToken?.toString() ?? ''
      console.log('Auth token fetched:', idToken ? 'YES ✓' : 'NO (guest mode)')
    } catch (authErr) {
      console.warn('Could not fetch auth session:', authErr)
      // Continue without token if auth fails
    }

    // Log what is being sent to API
    const safeLangCode = LANGUAGE_CODES[formData.adLanguage] || formData.adLanguage || 'en';
    console.log('🌍 Language code being sent:', safeLangCode)

    console.log('📤 Sending to API:', {
      productName: formData.productName,
      price: formData.price,
      description: formData.description,
      contact: formData.contact,
      language: safeLangCode,
    })

    try {
      // Call the real API
      const response = await fetch(
        'https://ycdkmodhbc.execute-api.ap-south-1.amazonaws.com/generate-poster',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(idToken && {
              'Authorization': `Bearer ${idToken}`
            }),
          },
          body: JSON.stringify({
            product: formData.productName,
            price: formData.price,
            phone: formData.contact,
            language: safeLangCode,
          })
        }
      )

      const raw = await response.json()
      console.log('📦 Raw API response:', raw)

      let posterData = null

      if (raw?.poster && typeof raw.poster === 'object') {
        posterData = raw.poster

      } else if (raw?.body) {
        try {
          const parsed = typeof raw.body === 'string'
            ? JSON.parse(raw.body)
            : raw.body
          posterData = parsed?.poster || parsed

        } catch {
          posterData = raw
        }

      } else if (raw?.data?.poster) {
        posterData = raw.data.poster

      } else if (raw?.headline) {
        posterData = raw

      } else {
        posterData = raw
      }

      console.log('🎨 Parsed posterData:', posterData)

      if (!posterData || !posterData.headline) {
        showToast(
          'Could not read poster data. Try again.',
          'error'
        )
        setView('dashboard')
        return
      }

      console.log('🎨 API poster fields received:', {
        headline: posterData.headline,
        tagline: posterData.tagline,
        urgencyText: posterData.urgencyText,
        cta: posterData.cta,
        indianMotifs: posterData.indianMotifs,
        accentColor: posterData.accentColor,
        template: posterData.template,
      })

      // Parse all API response fields with fallbacks
      const theme = getPosterTheme(
        formData.productName,
        formData.description
      )

      const newPoster = {

        // — IDENTITY —
        id: editingPosterId || Date.now(),
        date: 'Just now',
        apiResponse: posterData,

        // — FORM DATA (always from user input) —
        productName: formData.productName,
        price: formData.price,
        description: formData.description,
        adLanguage: formData.adLanguage,
        image: formData.image,
        langLabel: getLangLabel(formData.adLanguage),

        // — AI GENERATED CONTENT (from API) —
        headline: posterData.headline
          || formData.productName.toUpperCase()
          || '',

        tagline: posterData.tagline || '',

        caption: posterData.description
          || posterData.caption
          || '',

        badge: posterData.badge
          || theme.badge
          || 'QUALITY PRODUCT',

        cta: posterData.cta
          || 'ORDER NOW',

        // — URGENCY MARKETING (from API) —
        urgencyText: posterData.urgencyText
          || 'Limited Stock — Order Now',

        urgencyStyle: posterData.urgencyStyle
          || 'stamp',

        urgencyColor: posterData.urgencyColor
          || '#C62828',

        // — INDIAN DESIGN IDENTITY (from API) —
        indianMotifs: posterData.indianMotifs
          || ['paisley_border', 'mandala_frame'],

        indianPalette: posterData.indianPalette
          || 'earth_and_craft',

        borderStyle: posterData.borderStyle
          || 'ethnic_geometric',

        regionalAccent: posterData.regionalAccent
          || formData.adLanguage
          || 'en',

        // — VISUAL STYLE (from API) —
        style: posterData.style
          || 'traditional_indian',

        accentColor: posterData.accentColor
          || theme.accent
          || '#D4AF37',

        bgMood: posterData.bgMood
          || 'warm_earthy',
        // Contact — safe single emoji format
        contact: posterData.contact
          ? `📞 ${posterData.contact
            .replace(/📞\s*/g, '').trim()}`
          : formData.contact
            ? `📞 ${formData.contact
              .replace(/📞\s*/g, '').trim()}`
            : '',
        template: posterData.template
          || 'artisan_handmade',

        // — COLOR (API accent or theme fallback) —
        color: posterData.accentColor
          ? `linear-gradient(135deg,
              ${posterData.accentColor},
              ${posterData.accentColor}dd)`
          : theme.gradient,
      }
      console.log('✅ Final poster object:', newPoster)

      // If editing, update existing poster in array
      if (editingPosterId) {
        setPosters(prev =>
          prev.map(p =>
            p.id === editingPosterId ? newPoster : p
          )
        )
      }

      // Set the generated poster and go to preview
      setGeneratedPoster(newPoster)
      setView('preview')

    } catch (error) {
      // If API fails, log error and fall back to mock
      console.error('❌ Generation failed:', error)

      // Show specific error messages based on error type
      if (!navigator.onLine) {
        showToast('No internet connection. Using offline mode.', 'error')
      } else if (error.name === 'TypeError') {
        showToast('Cannot reach server. Check your connection.', 'error')
      } else if (!error.message.startsWith('HTTP')) {
        showToast('Something went wrong. Using offline mode.', 'error')
      }

      // FALLBACK — build poster locally without API
      const theme = getPosterTheme(
        formData.productName,
        formData.description
      )
      const fallbackPoster = {
        id: editingPosterId || Date.now(),
        productName: formData.productName,
        price: `₹${formData.price}`,
        description: formData.description,
        contact: formData.contact,
        adLanguage: formData.adLanguage,
        image: formData.image,
        tagline: getTagline(
          formData.productName,
          formData.adLanguage,
          theme.category
        ),
        caption: getCaption(
          formData.productName,
          formData.price,
          formData.adLanguage,
          theme.category
        ),
        badge: null,
        langLabel: getLangLabel(formData.adLanguage),
        color: theme.gradient,
        date: 'Just now',
      }

      if (editingPosterId) {
        setPosters(prev =>
          prev.map(p =>
            p.id === editingPosterId ? fallbackPoster : p
          )
        )
      }

      setGeneratedPoster(fallbackPoster)
      setView('preview')
    }
  };

  const handleDone = () => {
    if (editingPosterId) {
      setPosters(posters.map(p => p.id === editingPosterId ? generatedPoster : p));
    } else {
      setPosters([generatedPoster, ...posters]);
    }
    setShareModalOpen(true);
    fetchPosterHistory();
  };

  const handleChatSend = async () => {

    const userMessage = chatInput.trim()
    if (!userMessage) return
    if (isChatLoading) return

    // Add user message to chat immediately
    const userMsg = {
      role: 'user',
      text: userMessage,
      time: new Date().toLocaleTimeString(
        [], { hour: '2-digit', minute: '2-digit' }
      )
    }

    setChatMessages(prev => [...prev, userMsg])
    setChatInput('')
    setIsChatLoading(true)

    try {
      // Get auth token
      let idToken = ''
      try {
        const session = await fetchAuthSession()
        idToken =
          session.tokens?.idToken?.toString() ?? ''
      } catch (authErr) {
        console.warn('Chat auth error:', authErr)
      }

      console.log('💬 Sending to chat API:', userMessage)

      const response = await fetch(
        'https://ycdkmodhbc.execute-api.ap-south-1.amazonaws.com/chat',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(idToken && {
              'Authorization': `Bearer ${idToken}`,
            }),
          },
          body: JSON.stringify({
            message: userMessage,
            language: LANGUAGE_CODES[uiLanguage] || uiLanguage || 'en',
          }),
        }
      )

      if (!response.ok) {
        throw new Error(
          `Chat API error: ${response.status}`
        )
      }

      const data = await response.json()
      console.log('📄 Chat response:', data)

      // Parse reply from all possible response shapes
      let replyText = ''
      try {
        if (data.reply) {
          replyText = data.reply

        } else if (data.message) {
          replyText = data.message

        } else if (data.response) {
          replyText = data.response

        } else if (data.body) {
          const inner =
            typeof data.body === 'string'
              ? JSON.parse(data.body)
              : data.body
          replyText =
            inner.reply
            || inner.message
            || inner.response
            || ''

        } else if (data.text) {
          replyText = data.text

        } else if (typeof data === 'string') {
          replyText = data
        }
      } catch (parseErr) {
        console.warn('Chat parse error:', parseErr)
      }

      replyText = replyText.trim()

      if (!replyText) {
        replyText =
          'Sorry, I could not understand that. Please try again.'
      }

      console.log('✅ AI Reply:', replyText)

      // Add assistant reply to chat
      const assistantMsg = {
        role: 'assistant',
        text: replyText,
        time: new Date().toLocaleTimeString(
          [], { hour: '2-digit', minute: '2-digit' }
        )
      }

      setChatMessages(prev => [...prev, assistantMsg])

    } catch (error) {
      console.error('❌ Chat API failed:', error)

      // Add friendly error message to chat
      const errorMsg = {
        role: 'assistant',
        text: '⚠️ Sorry, I am having trouble connecting right now. Please try again in a moment.',
        time: new Date().toLocaleTimeString(
          [], { hour: '2-digit', minute: '2-digit' }
        )
      }

      setChatMessages(prev => [...prev, errorMsg])

    } finally {
      setIsChatLoading(false)
    }
  }

  const handleDeleteClick = (posterId, productName) => {
    setDeleteConfirmId(posterId);
    setDeleteConfirmName(productName);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteConfirmId) return
    if (isDeleting) return

    setIsDeleting(true)

    try {
      // Find the full poster object
      const poster = posters.find(
        p => p.id === deleteConfirmId
      )

      if (!poster) {
        throw new Error('Poster not found in state')
      }

      // Extract real backend fields from apiResponse
      // with multiple fallbacks for each field

      const posterId =
        poster.apiResponse?.posterId
        || poster.apiResponse?.poster_id
        || poster.apiResponse?.id
        || poster.id
        || deleteConfirmId

      const userId =
        poster.apiResponse?.userId
        || poster.apiResponse?.user_id
        || poster.apiResponse?.sub
        || (() => {
          // Fallback: get from Cognito token
          return 'unknown'
        })()

      console.log('🗑️ Delete request payload:', {
        posterId,
      })

      // Get auth token
      let idToken = ''
      try {
        const session = await fetchAuthSession()
        idToken =
          session.tokens?.idToken?.toString() ?? ''

        // If userId still unknown try to get from token
        if (userId === 'unknown') {
          const payload =
            session.tokens?.idToken?.payload
          const tokenUserId =
            payload?.sub
            || payload?.email
            || payload?.['cognito:username']
            || 'unknown'

          console.log(
            '🔍 userId from token:', tokenUserId
          )
        }
      } catch (authErr) {
        console.warn('Auth error in delete:', authErr)
      }

      // MAKE THE API CALL
      const res = await fetch(
        'https://ycdkmodhbc.execute-api.ap-south-1.amazonaws.com/delete-poster',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(idToken && {
              'Authorization': `Bearer ${idToken}`,
            }),
          },
          body: JSON.stringify({
            posterId: posterId,
          }),
        }
      )

      console.log(
        '📄 Delete response status:', res.status
      )

      // Parse response body
      let data = {}
      try {
        data = await res.json()
        console.log('📄 Delete response body:', data)
      } catch {
        // 204 No Content has no body — that is fine
        console.log('No JSON body in delete response')
      }

      // ONLY update UI if backend confirms success
      // Accept 200 or 204 as success
      if (res.status === 200 || res.status === 204) {

        console.log('✅ Backend delete confirmed')

        // Remove from UI ONLY after backend success
        setPosters(prev =>
          prev.filter(p => p.id !== deleteConfirmId)
        )

        showToast(
          `🗑️ "${deleteConfirmName}" deleted successfully`,
          'success'
        )

      } else {

        // Backend returned error — do NOT remove from UI
        const errMsg =
          data.error
          || data.message
          || data.body?.error
          || `Delete failed (${res.status})`

        console.error('❌ Delete failed:', errMsg)

        showToast(
          `Delete failed: ${errMsg}`,
          'error'
        )

        // Do NOT call setPosters here
        // Poster stays in UI since backend did not delete
      }

    } catch (err) {
      console.error('❌ Delete error:', err)

      showToast(
        'Delete failed. Backend not reachable. Please try again.',
        'error'
      )

      // Do NOT remove from UI on network error
      // Backend state is unknown so keep poster visible

    } finally {
      setIsDeleting(false)
      setDeleteConfirmId(null)
      setDeleteConfirmName('')
    }
  }

  const handleDeleteCancel = () => {
    setDeleteConfirmId(null);
    setDeleteConfirmName('');
  };

  const fetchPosterHistory = async () => {
    setIsLoadingHistory(true)
    setHistoryError(null)

    try {
      console.log('📜 Fetching poster history...')

      // Get auth token
      let idToken = ''
      try {
        const session = await fetchAuthSession()
        idToken = session.tokens?.idToken?.toString() ?? ''
        console.log(
          '🔍 History token:',
          idToken ? 'YES ✓' : 'NO'
        )
      } catch (authErr) {
        console.warn('Auth error:', authErr)
      }

      const response = await fetch(
        'https://ycdkmodhbc.execute-api.ap-south-1.amazonaws.com/poster-history',
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(idToken && {
              'Authorization': `Bearer ${idToken}`,
            }),
          },
        }
      )

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`)
      }

      const data = await response.json()
      console.log('📄 Raw history response:', data)

      // Handle ALL possible API response shapes
      let rawList = []

      if (Array.isArray(data)) {
        // Shape 1: direct array
        rawList = data

      } else if (typeof data.body === 'string') {
        // Shape 2: API Gateway stringified body
        try {
          const parsed = JSON.parse(data.body)
          rawList = Array.isArray(parsed)
            ? parsed
            : parsed.items
            || parsed.posters
            || parsed.history
            || []
        } catch {
          rawList = []
        }

      } else if (typeof data.body === 'object') {
        // Shape 3: API Gateway object body
        rawList = Array.isArray(data.body)
          ? data.body
          : data.body?.items
          || data.body?.posters
          || data.body?.history
          || []

      } else {
        rawList = []
      }

      console.log(
        `✅ Parsed ${rawList.length} posters from API`
      )

      // Map to the exact shape the existing
      // history card UI already expects
      const mapped = rawList.map((item, index) => {
        const productName =
          item.productName
          || item.product_name
          || item.headline
          || 'Product'

        const description = item.description || ''

        const theme = getPosterTheme(
          productName, description
        )

        return {
          id: item.posterId
            || item.id
            || item.poster_id
            || `api-${index}-${Date.now()}`,

          productName,
          price: item.price || '',
          description,
          tagline: item.tagline || '',
          caption: item.caption || '',
          contact: item.contact || '',
          badge: item.badge || theme.badge,

          adLanguage: item.language
            || item.adLanguage
            || 'en',

          langLabel: getLangLabel(
            item.language || item.adLanguage || 'en'
          ),

          color: item.color || theme.gradient,

          image: item.image
            || item.imageUrl
            || item.image_url
            || null,

          date: item.createdAt
            || item.created_at
            || item.timestamp
            || item.date
            || 'Recently',
        }
      })

      console.log('🖼️ Final mapped posters:', mapped)

      // Set the real data into posters state
      setPosters(mapped)

    } catch (error) {
      console.error('❌ History failed:', error)
      setHistoryError(
        error.message || 'Failed to load history'
      )
      setPosters([])

    } finally {
      setIsLoadingHistory(false)
    }
  }

  // — DOWNLOAD AS PNG —
  const downloadPosterPDF = async () => {
    setIsDownloading(true);
    try {
      showToast('Preparing your poster...', 'info');
      const element = document.getElementById('poster-container');

      if (!element) {
        showToast('Poster not found. Please try again.', 'error');
        return;
      }

      const canvas = await html2canvas(element, {
        scale: 3,
        useCORS: true,
        allowTaint: true,
        backgroundColor: null,
        logging: false,
        imageTimeout: 15000,
        removeContainer: true,
        onclone: (clonedDoc) => {
          const imgs = clonedDoc.querySelectorAll(
            '.pt-product-img, .ad-product-image'
          )
          imgs.forEach(img => {
            img.style.objectFit = 'contain'
            img.style.objectPosition = 'center'
            img.style.width = '100%'
            img.style.height = '210px'
            img.style.display = 'block'
          })
        }
      })

      // Save as PNG not PDF
      const link = document.createElement('a')
      link.download =
        `${generatedPoster?.productName
        || 'Poster'}_MarketMitraAI.png`
      link.href = canvas.toDataURL('image/png')
      link.click()

      showToast(`✅ Poster downloaded successfully!`, 'success');
    } catch (err) {
      console.error('Download error:', err);
      showToast('Download failed. Please try again.', 'error');
    } finally {
      setIsDownloading(false);
    }
  };

  // — SHARE TO WHATSAPP —
  const shareWhatsApp = () => {
    const productName = generatedPoster?.productName || 'my product';
    const price = generatedPoster?.price || '';
    const contact = generatedPoster?.contact || '';
    const tagline = generatedPoster?.tagline || '';
    const message =
      `🛍️ *${productName}*\n` +
      `💰 Price: ${price}\n` +
      `✨ ${tagline}\n` +
      (contact ? `📞 Contact: ${contact.replace(/📞\s*/g, '').trim()}\n` : '') +
      `\n🎨 Poster created with *MarketMitra AI* 🚀\n` +
      `Generate your own at MarketMitra!`;
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
    showToast('Opening WhatsApp...', 'success');
  };

  // — SHARE TO FACEBOOK —
  const shareFacebook = () => {
    const shareURL = window.location.href;
    const productName = generatedPoster?.productName || 'my product';
    const quote = `Check out my ${productName} poster created with MarketMitra AI! 🚀`;
    const facebookURL =
      `https://www.facebook.com/sharer/sharer.php` +
      `?u=${encodeURIComponent(shareURL)}` +
      `&quote=${encodeURIComponent(quote)}`;
    window.open(facebookURL, '_blank');
    showToast('Opening Facebook...', 'success');
  };

  // — SHARE TO INSTAGRAM —
  const shareInstagram = async () => {
    try {
      showToast('📸 Downloading poster to share on Instagram...', 'info');
      const element = posterRef.current;
      if (!element) {
        showToast('Poster not found.', 'error');
        return;
      }
      const canvas = await html2canvas(element, {
        scale: 3,
        useCORS: true,
        allowTaint: true,
        backgroundColor: null,
        logging: false,
        imageTimeout: 15000,
        removeContainer: true,
        foreignObjectRendering: false,
        onclone: (clonedDoc) => {
          const images = clonedDoc.querySelectorAll(
            '.poster-img-area img'
          )
          images.forEach(img => {
            img.style.objectFit = 'contain'
            img.style.objectPosition = 'center'
            img.style.width = '100%'
            img.style.height = '220px'
            img.style.display = 'block'
          })
        }
      });
      const link = document.createElement('a');
      link.download = `${(generatedPoster?.productName || 'Poster')
        .replace(/[^a-zA-Z0-9\s]/g, '')
        .replace(/\s+/g, '_')
        }_MarketMitraAI.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      setTimeout(() => {
        window.open('https://www.instagram.com/', '_blank');
        showToast('✅ Poster saved! Now upload it to Instagram 📸', 'success');
      }, 1500);
    } catch (err) {
      console.error('Instagram share error:', err);
      window.open('https://www.instagram.com/', '_blank');
      showToast('Open Instagram and upload your poster manually.', 'info');
    }
  };

  const resetForm = () => {
    setFormData({
      image: null,
      productName: '',
      price: '',
      description: '',
      adLanguage: 'en',
      contact: '',     // ← include in every reset
    });
    setEditingPosterId(null);
  };

  const filteredPosters = posters.filter(p =>
    p.productName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  /* — VIEW RENDERS — */

  return (
    <div className="app-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');

        /* ——— CSS VARIABLES —————— */
        :root {
          --p0: #1A0040; --p1: #2D0A5E; --p2: #4A1080; --p3: #6B21A8; --p4: #9333EA; --p5: #D8B4FE; --p6: #F3E8FF; --p7: #FAF5FF;
          --g1: #92620A; --g2: #B8860B; --g3: #D4AF37; --g4: #F0CC55; --g5: #FFF8DC;
          --white: #FFFFFF; --dark: #1A0A2E; --mid: #4A3567; --soft: #8B6FA8; --muted: #C4B0D8; --border: #E2D4F0; --bg: #FAF5FF;
          --green: #15803D; --red: #DC2626;

          --grad-royal: linear-gradient(135deg, var(--p1) 0%, var(--p3) 55%, var(--g3) 100%);
          --grad-purple: linear-gradient(135deg, var(--p1) 0%, var(--p3) 100%);
          --grad-gold: linear-gradient(135deg, var(--g3) 0%, var(--g4) 50%, var(--g3) 100%);
          --grad-bg: linear-gradient(160deg, #FAF5FF 0%, #F3E8FF 50%, #FFF8DC 100%);

          --sh-sm: 0 2px 12px rgba(45,10,94,.08);
          --sh-md: 0 4px 24px rgba(45,10,94,.12);
          --sh-lg: 0 8px 40px rgba(45,10,94,.18);
          --sh-xl: 0 16px 60px rgba(45,10,94,.24);
          --sh-p: 0 4px 20px rgba(107,33,168,.28);
          --radius-sm: 10px; --radius-md: 16px; --radius-lg: 24px; --radius-xl: 32px;
        }

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body, #root, .app-root { font-family:
      'Noto Sans',
      'Noto Sans Devanagari',
      'Noto Sans Tamil',
      'Noto Sans Telugu',
      'Noto Sans Kannada',
      'Noto Sans Malayalam',
      'Plus Jakarta Sans',
      sans-serif; background: #1A0040 !important; min-height: 100vh; color: var(--dark); }

        @keyframes fadeUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }
        @keyframes slideLeft { from{opacity:0;transform:translateX(-28px)} to{opacity:1;transform:translateX(0)} }
        @keyframes slideRight { from{opacity:0;transform:translateX(28px)} to{opacity:1;transform:translateX(0)} }
        @keyframes spin { to{transform:rotate(360deg)} }
        @keyframes pulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.1)} }
        @keyframes toastIn { from{opacity:0;transform:translateX(-50%) translateY(20px)} to{opacity:1;transform:translateX(-50%) translateY(0)} }
        @keyframes micPulse { 0%,100%{box-shadow:0 0 0 0 rgba(107,33,168,.4)} 50%{box-shadow:0 0 0 12px rgba(107,33,168,0)} }
        @keyframes modalPop {
          0% { transform: scale(0.8); opacity: 0; }
          60% { transform: scale(1.05); opacity: 1; }
          100% { transform: scale(1); }
        }

        .app-root { padding-top: 68px; min-height: 100vh; }

        /* NAVBAR */
        .topbar {
          position: fixed; top: 0; left: 0; right: 0; z-index: 200;
          height: 68px;
          background: #2D0A5E;
          border-bottom: 1px solid rgba(212,175,55,0.20);
          box-shadow: 0 2px 24px rgba(0,0,0,0.25);
          display: flex; align-items: center;
          justify-content: space-between;
          padding: 0 36px;
        }

        .logo-row { display: flex; align-items: center; gap: 12px; cursor: pointer; }
        .logo-mark {
          width: 42px; height: 42px; border-radius: 12px;
          background: linear-gradient(135deg, #D4AF37 0%, #F0CC55 50%, #D4AF37 100%);
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 4px 15px rgba(212,175,55,0.4);
        }
        .logo-mark span { font-family: 'Playfair Display', serif; font-size: 18px; font-weight: 800; color: #1A0040; }
        .logo-name { font-family: 'Playfair Display', serif; font-size: 22px; font-weight: 800; color: white; letter-spacing: -0.5px; }
        .logo-ai-badge {
          background: linear-gradient(135deg, #D4AF37, #F0CC55);
          color: #1A0040;
          font-size: 10px; font-weight: 800;
          padding: 3px 8px; border-radius: 6px;
          margin-left: 6px;
        }

        .nav-links { display: flex; gap: 8px; }
        .nav-btn {
          padding: 9px 20px; border-radius: 10px;
          border: none; background: transparent;
          font-family:
      'Noto Sans',
      'Noto Sans Devanagari',
      'Noto Sans Tamil',
      'Noto Sans Telugu',
      'Noto Sans Kannada',
      'Noto Sans Malayalam',
      'Plus Jakarta Sans',
      sans-serif;
          font-size: 14px; font-weight: 600;
          color: rgba(255,255,255,0.65);
          cursor: pointer; transition: all .2s;
          position: relative;
        }
        .nav-btn:hover {
          color: white;
          background: rgba(255,255,255,0.10);
        }
        .nav-btn.active {
          color: #D4AF37;
          background: rgba(212,175,55,0.12);
        }
        .nav-btn.active::after {
          content: ''; position: absolute;
          bottom: 4px; left: 50%; transform: translateX(-50%);
          width: 20px; height: 3px; border-radius: 2px;
          background: linear-gradient(90deg, #D4AF37, #F0CC55);
        }

        .topbar-right { display: flex; align-items: center; gap: 14px; }
        .lang-select-wrap {
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.18);
          border-radius: 12px;
          padding: 6px 12px 6px 10px;
        }
        .lang-globe {
          font-size: 16px;
          color: rgba(255,255,255,0.75);
          flex-shrink: 0;
        }
        .lang-select {
          padding: 0;
          border: none;
          background: transparent;
          color: white;
          font-family:
      'Noto Sans',
      'Noto Sans Devanagari',
      'Noto Sans Tamil',
      'Noto Sans Telugu',
      'Noto Sans Kannada',
      'Noto Sans Malayalam',
      'Plus Jakarta Sans',
      sans-serif;
          font-size: 13px; font-weight: 600;
          cursor: pointer; outline: none; appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='rgba(255,255,255,0.7)' stroke-width='2.5'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 0px center;
          padding-right: 18px;
        }
        .lang-select option {
          background: #2D0A5E;
          color: white;
        }

        .profile-avatar {
          width: 40px; height: 40px; border-radius: 12px;
          background: linear-gradient(135deg, #D4AF37, #F0CC55);
          display: flex; align-items: center; justify-content: center;
          font-family: 'Playfair Display', serif;
          font-size: 15px; font-weight: 800;
          color: #1A0040;
          cursor: pointer;
          box-shadow: 0 4px 14px rgba(212,175,55,0.30);
          transition: transform .2s;
        }
        .profile-avatar:hover { transform: scale(1.07); }
        
        .profile-dropdown-simple {
          position: absolute;
          top: 52px; right: 0;
          background: white;
          border-radius: 18px;
          box-shadow: 0 8px 40px rgba(45,10,94,0.18),
                      0 0 0 1px rgba(226,212,240,0.8);
          min-width: 220px;
          overflow: hidden;
          z-index: 300;
          animation: fadeUp .22s cubic-bezier(.22,1,.36,1) both;
        }

        .profile-dropdown-user {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 18px 18px 14px;
          background: linear-gradient(135deg, #FAF5FF, #F3E8FF);
        }

        .profile-dropdown-avatar-sm {
          width: 38px; height: 38px;
          border-radius: 10px;
          background: linear-gradient(135deg, #D4AF37, #F0CC55);
          display: flex; align-items: center; justify-content: center;
          font-family: 'Playfair Display', serif;
          font-size: 14px; font-weight: 800;
          color: #1A0040;
          flex-shrink: 0;
        }

        .profile-dropdown-uname {
          font-family: 'Playfair Display', serif;
          font-size: 14px; font-weight: 700;
          color: #1A0A2E;
        }

        .profile-dropdown-uemail {
          font-size: 11px;
          color: #8B6FA8;
          margin-top: 2px;
          font-weight: 500;
        }

        .profile-dropdown-divider {
          height: 1px;
          background: #E2D4F0;
          margin: 0;
        }

        .profile-signout-btn {
          width: 100%;
          display: flex; align-items: center; gap: 10px;
          padding: 14px 18px;
          background: transparent; border: none;
          font-family:
      'Noto Sans',
      'Noto Sans Devanagari',
      'Noto Sans Tamil',
      'Noto Sans Telugu',
      'Noto Sans Kannada',
      'Noto Sans Malayalam',
      'Plus Jakarta Sans',
      sans-serif;
          font-size: 14px; font-weight: 700;
          color: #DC2626;
          cursor: pointer;
          transition: background .15s;
          text-align: left;
        }
        .profile-signout-btn:hover {
          background: #FEE2E2;
        }

        .profile-signout-icon {
          font-size: 18px;
        }

        .profile-dropdown { display: none; } /* Defer to new simple dropdown */

        /* PAGE & HERO */
        .page { padding: 36px; max-width: 1280px; margin: 0 auto; animation: fadeUp .4s; }
        .greeting-hero { border-radius: var(--radius-lg); padding: 40px; background: var(--grad-purple); color: white; margin-bottom: 32px; box-shadow: var(--sh-xl); overflow: hidden; position: relative; }
        .greeting-hero h1 { font-family: 'Playfair Display', serif; font-size: 34px; margin-bottom: 8px; }
        .greeting-sub { opacity: 0.8; font-size: 16px; }

        /* FORM */
        .form-card { background: white; border-radius: var(--radius-lg); padding: 40px; box-shadow: var(--sh-md); border-top: 4px solid var(--p3); margin-bottom: 36px; }
        .form-group { margin-bottom: 24px; }
        .form-label { display: block; font-size: 13px; font-weight: 700; color: var(--mid); margin-bottom: 8px; }
        .form-input, .form-textarea, .styled-select { width: 100%; padding: 14px 18px; border: 2px solid var(--border); border-radius: var(--radius-md); font-size: 15px; outline: none; }
        .upload-zone { border: 2.5px dashed var(--p4); border-radius: var(--radius-md); background: var(--p7); padding: 44px; text-align: center; cursor: pointer; }
        .upload-preview { position: relative; }
        .upload-preview img { width: 100%; max-height: 250px; object-fit: cover; border-radius: var(--radius-md); }
        .upload-remove { position: absolute; top: 8px; right: 8px; width: 28px; height: 28px; background: rgba(0,0,0,0.6); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: none; cursor: pointer; }
        .mic-btn { width: 44px; height: 44px; border-radius: 12px; background: var(--grad-royal); color: white; border: none; display: flex; align-items: center; justify-content: center; cursor: pointer; }
        .mic-btn.recording { background: var(--red); animation: micPulse 1.5s infinite; }
        .lang-pills { display: flex; gap: 8px; flex-wrap: wrap; }
        .lang-pill { padding: 9px 18px; border-radius: 24px; border: 2px solid var(--border); background: white; font-weight: 700; cursor: pointer; font-size: 13px; }
        .lang-pill.sel { background: var(--grad-royal); color: white; border-color: transparent; }
        .generate-btn { width: 100%; padding: 20px; background: var(--grad-royal); color: white; border: none; border-radius: var(--radius-md); font-family: 'Playfair Display', serif; font-size: 18px; font-weight: 700; cursor: pointer; box-shadow: var(--sh-p); transition: transform .2s; }
        .generate-btn:hover { transform: translateY(-3px); }

        /* GENERATING */
        .generating-screen { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; background: var(--grad-bg); animation: fadeIn .3s; }
        .gen-logo-wrap { width: 100px; height: 100px; position: relative; display: flex; align-items: center; justify-content: center; margin-bottom: 32px; }
        .gen-ring { position: absolute; inset: 0; border: 3.5px solid transparent; border-top-color: var(--p4); border-radius: 50%; animation: spin 1s linear infinite; }
        .gen-inner { width: 76px; height: 76px; background: var(--grad-royal); border-radius: 20px; display: flex; align-items: center; justify-content: center; color: white; font-family: 'Playfair Display', serif; font-size: 26px; font-weight: 800; }
        .gen-step { background: white; border-radius: var(--radius-md); padding: 16px 20px; margin-bottom: 12px; width: 400px; display: flex; align-items: center; gap: 14px; box-shadow: var(--sh-sm); border: 1px solid var(--border); animation: slideLeft .5s both; }
        .gen-progress-bg { height: 8px; width: 400px; background: var(--border); border-radius: 4px; overflow: hidden; margin-top: 24px; }
        .gen-progress-fill { height: 100%; background: var(--grad-royal); transition: width 0.3s; }

        /* PREVIEW */
        .preview-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; }
        .poster-card { 
          border-radius: 22px; overflow: hidden; box-shadow: var(--sh-xl); background: white; 
        }

        .poster-card, [class*="poster-card"] {
          width: 380px !important;
          min-height: 560px !important;
          max-width: 380px !important;
          overflow: hidden !important;
          position: relative !important;
          box-sizing: border-box !important;
        }

        #poster-container {
          width: 380px !important;
          min-height: 560px !important;
          max-width: 380px !important;
          overflow: hidden !important;
          position: relative !important;
          box-sizing: border-box !important;
          flex-shrink: 0 !important;
          margin: 0 !important;
          padding: 0 !important;
        }

        #poster-container .pt-product-img,
        #poster-container .ad-product-image {
          width: 100% !important;
          height: 210px !important;
          object-fit: contain !important;
          object-position: center !important;
          display: block !important;
        }

        #poster-container .pt-image-wrap,
        #poster-container .ad-image-wrap {
          width: 100% !important;
          height: 210px !important;
          overflow: hidden !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
        }

        .poster-top { height: 80px; padding: 20px; display: flex; flex-direction: column; justify-content: center; color: white; position: relative; }
        .poster-product-name { font-family: 'Playfair Display', serif; font-size: 22px; font-weight: 800; margin-bottom: 4px; }
        .poster-lang-pill { font-size: 11px; background: rgba(255,255,255,0.2); padding: 3px 10px; border-radius: 20px; width: fit-content; }
        
        .poster-img-area { 
          width: 100%;
          height: 220px;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,0.08);
          position: relative;
        }
        .poster-img-area img { 
          width: 100%;
          height: 220px;
          object-fit: contain;
          object-position: center;
          display: block;
          background: transparent;
        }
        .poster-img-placeholder { display: flex; align-items: center; justify-content: center; height: 100%; font-size: 64px; font-family: 'Playfair Display', serif; color: var(--soft); opacity: 0.3; }
        .poster-content { padding: 24px; }
        .poster-price { background: var(--grad-gold); padding: 6px 16px; border-radius: 12px; font-family: 'Playfair Display', serif; font-size: 18px; font-weight: 800; display: inline-block; margin-bottom: 12px; }
        .poster-tagline { font-family: 'Playfair Display', serif; font-size: 16px; font-weight: 700; font-style: italic; margin-bottom: 8px; }
        .poster-desc { font-size: 14px; color: var(--soft); line-height: 1.6; }
        .poster-footer { background: var(--p1); color: white; padding: 12px; text-align: center; font-family: 'Playfair Display', serif; font-size: 14px; }
        .actions-panel { background: white; border-radius: var(--radius-lg); padding: 32px; box-shadow: var(--sh-md); border: 1px solid var(--border); }
        .edit-box { background: var(--p7); border-radius: var(--radius-sm); border: 1.5px solid var(--border); padding: 16px; min-height: 80px; position: relative; margin-bottom: 24px; }

        /* MODAL */
        .modal-overlay { position: fixed; inset: 0; background: rgba(26,0,64,0.6); display: flex; align-items: center; justify-content: center; z-index: 500; }
        .share-modal { background: white; border-radius: 28px; padding: 40px; width: 440px; position: relative; animation: slideUp .3s; }
        .share-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 24px; }
        .share-btn { padding: 14px; border-radius: var(--radius-sm); border: none; font-weight: 700; color: white; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 10px; }

        /* HISTORY */
        .history-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-top: 24px; }
        .history-card { background: white; border-radius: var(--radius-lg); overflow: hidden; box-shadow: var(--sh-sm); border: 1px solid var(--border); transition: transform .2s; }
        .hc-banner { height: 72px; padding: 16px; display: flex; align-items: flex-end; justify-content: space-between; color: white; }
        .hc-name { font-family: 'Playfair Display', serif; font-weight: 800; font-size: 16px; }
        .hc-body { padding: 16px; }

        /* CHAT */
        .chat-fab { position: fixed; bottom: 28px; right: 28px; width: 60px; height: 60px; border-radius: 50%; background: var(--grad-royal); color: white; border: none; display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: var(--sh-xl); z-index: 400; font-size: 24px; }
        .chat-window { position: fixed; bottom: 100px; right: 28px; width: 340px; height: 460px; background: white; border-radius: 20px; box-shadow: var(--sh-xl); display: flex; flex-direction: column; overflow: hidden; z-index: 400; animation: fadeUp .3s; }
        .chat-header { background: var(--grad-purple); color: white; padding: 16px; display: flex; align-items: center; justify-content: space-between; }
        .chat-messages { flex: 1; overflow-y: auto; padding: 16px; display: flex; flex-direction: column; gap: 12px; }
        .chat-bubble { padding: 10px 14px; border-radius: 14px; font-size: 13px; max-width: 80%; }
        .chat-bubble.bot { background: var(--p6); align-self: flex-start; }
        .chat-bubble.user { background: var(--grad-royal); color: white; align-self: flex-end; }

        /* TOAST */
        .toast { position: fixed; bottom: 28px; left: 50%; transform: translateX(-50%); background: white; padding: 14px 24px; border-radius: var(--radius-md); box-shadow: var(--sh-lg); display: flex; align-items: center; gap: 12px; animation: toastIn .3s; z-index: 1000; }
        .toast-bar { width: 4px; height: 24px; border-radius: 2px; }
        .toast-bar.success { background: var(--green); }
        .toast-bar.error { background: var(--red); }

        /* ——— DASHBOARD SPLIT ——— */
        .dashboard-split {
          display: grid;
          grid-template-columns: 42% 58%;
          min-height: calc(100vh - 68px);
        }

        .dashboard-left-panel {
          background: linear-gradient(160deg, #D4AF37 0%, #F0CC55 40%, #D4AF37 75%, #B8860B 100%);
          padding: 56px 48px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 28px;
          position: relative;
          overflow: hidden;
        }

        .dashboard-left-panel::before {
          content: '';
          position: absolute;
          width: 400px; height: 400px;
          border-radius: 50%;
          background: rgba(26,0,64,0.06);
          top: -140px; right: -120px;
          pointer-events: none;
        }
        .dashboard-left-panel::after {
          content: '';
          position: absolute;
          width: 260px; height: 260px;
          border-radius: 50%;
          background: rgba(26,0,64,0.04);
          bottom: -80px; left: -60px;
          pointer-events: none;
        }

        .dashboard-left-grid {
          position: absolute; inset: 0; pointer-events: none;
          background-image:
            repeating-linear-gradient(0deg, transparent, transparent 44px,
              rgba(26,0,64,0.04) 44px, rgba(26,0,64,0.04) 45px),
            repeating-linear-gradient(90deg, transparent, transparent 44px,
              rgba(26,0,64,0.04) 44px, rgba(26,0,64,0.04) 45px);
        }

        .left-logo-mark {
          width: 64px; height: 64px; border-radius: 18px;
          background: linear-gradient(135deg, #1A0040, #4A1080);
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 8px 28px rgba(26,0,64,0.25);
        }
        .left-logo-mark span {
          font-family: 'Playfair Display', serif;
          font-size: 22px; font-weight: 800; color: #D4AF37;
        }

        .left-welcome-block {
          display: flex;
          flex-direction: column;
          gap: 16px;
          flex: 1;
        }

        .left-tagline {
          font-family: 'Playfair Display', serif;
          font-size: 28px; font-weight: 800;
          color: #1A0040; line-height: 1.25;
          margin-top: -8px;
        }
        .left-tagline-highlight {
          background: linear-gradient(135deg, #1A0040, #4A1080);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-style: italic;
        }

        .left-greeting {
          font-family: 'Playfair Display', serif;
          font-size: 22px; font-weight: 700;
          color: rgba(26,0,64,0.80);
          letter-spacing: 0.2px;
        }

        .left-desc {
          font-size: 14px;
          color: rgba(26,0,64,0.65);
          line-height: 1.78;
          max-width: 320px;
        }

        .left-gold-divider {
          width: 56px; height: 4px; border-radius: 2px;
          background: linear-gradient(90deg, #1A0040, #4A1080);
        }

        .left-trust-row {
          display: flex;
          align-items: center;
          gap: 0;
          background: rgba(26,0,64,0.08);
          border: 1px solid rgba(26,0,64,0.12);
          border-radius: 16px;
          padding: 16px 24px;
          width: fit-content;
        }
        .left-trust-item {
          display: flex; flex-direction: column;
          align-items: center; gap: 3px;
          padding: 0 20px;
        }
        .left-trust-num {
          font-family: 'Playfair Display', serif;
          font-size: 22px; font-weight: 800;
          color: #1A0040;
        }
        .left-trust-label {
          font-size: 11px; font-weight: 700;
          color: rgba(26,0,64,0.55);
          letter-spacing: 0.3px;
        }
        .left-trust-divider {
          width: 1px; height: 36px;
          background: rgba(26,0,64,0.15);
          flex-shrink: 0;
        }

        .left-lang-section { margin-top: 4px; }
        .left-lang-label {
          font-size: 10px; font-weight: 800; letter-spacing: 1.8px;
          text-transform: uppercase; color: rgba(26,0,64,0.55);
          margin-bottom: 10px;
        }
        .left-lang-badges {
          display: flex; flex-wrap: wrap; gap: 7px;
        }
        .left-lang-badge {
          background: rgba(26,0,64,0.10);
          border: 1px solid rgba(26,0,64,0.18);
          border-radius: 16px; padding: 5px 13px;
          font-size: 12px; font-weight: 700; color: #1A0040;
        }

        .dashboard-right-panel {
          background: white;
          padding: 48px 44px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .dashboard-right-panel .greeting-hero { display: none; }
        .dashboard-right-panel .form-card {
          border-radius: 20px;
          box-shadow: none;
          border: 1.5px solid #E2D4F0;
          padding: 0;
          background: transparent;
        }
        .dashboard-right-panel .form-card::before { display: none; }
        .dashboard-right-panel .form-card-title {
          font-size: 20px; margin-bottom: 24px;
        }

        /* ——— PREMIUM HOW TO USE ——— */
        .howto-section {
          position: relative;
          background: linear-gradient(160deg, #0D0020 0%, #1A0040 50%, #2D0A5E 100%);
          overflow: hidden;
          padding: 80px 0 0;
        }

        .howto-bg-orb {
          position: absolute; border-radius: 50%; pointer-events: none;
        }
        .howto-orb-1 {
          width: 500px; height: 500px;
          background: radial-gradient(circle, rgba(212,175,55,0.07) 0%, transparent 70%);
          top: -150px; left: -100px;
          animation: floatOrb1 9s ease-in-out infinite;
        }
        .howto-orb-2 {
          width: 360px; height: 360px;
          background: radial-gradient(circle, rgba(147,51,234,0.10) 0%, transparent 70%);
          bottom: 100px; right: -80px;
          animation: floatOrb2 11s ease-in-out infinite;
        }

        .howto-inner {
          position: relative; z-index: 1;
          max-width: 1300px; margin: 0 auto;
          padding: 0 60px 80px;
        }

        .howto-header { text-align: center; margin-bottom: 64px; }
        .howto-header-badge {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(212,175,55,0.12);
          border: 1px solid rgba(212,175,55,0.30);
          border-radius: 24px; padding: 8px 20px;
          font-size: 12px; font-weight: 800; letter-spacing: 0.5px;
          color: #D4AF37; margin-bottom: 20px;
          text-transform: uppercase;
        }
        .howto-title {
          font-family: 'Playfair Display', serif;
          font-size: 40px; font-weight: 800; color: white;
          margin-bottom: 14px; line-height: 1.2;
        }
        .howto-subtitle {
          font-size: 16px; color: rgba(255,255,255,0.58);
          max-width: 480px; margin: 0 auto; line-height: 1.7;
        }

        .howto-steps {
          display: flex; align-items: flex-start;
          justify-content: center; gap: 0;
          margin-bottom: 60px;
        }

        .howto-arrow {
          font-size: 28px; color: rgba(212,175,55,0.40);
          margin-top: 60px; padding: 0 8px;
          flex-shrink: 0;
          animation: arrowPulse 2s ease-in-out infinite;
        }
        @keyframes arrowPulse {
          0%,100% { opacity: 0.4; transform: translateX(0); }
          50%      { opacity: 0.9; transform: translateX(6px); }
        }

        .howto-step {
          flex: 1; max-width: 320px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 24px; padding: 32px 28px;
          position: relative; overflow: hidden;
          transition: transform 0.25s, box-shadow 0.25s, border-color 0.25s;
          cursor: default;
        }
        .howto-step:hover {
          transform: translateY(-8px);
          border-color: rgba(212,175,55,0.30);
          box-shadow: 0 20px 60px rgba(0,0,0,0.30);
        }

        .howto-step-top {
          display: flex; align-items: center;
          justify-content: space-between; margin-bottom: 24px;
        }

        .howto-step-num-wrap { position: relative; }
        .howto-step-num {
          font-family: 'Playfair Display', serif;
          font-size: 42px; font-weight: 800;
          color: rgba(255,255,255,0.08);
          line-height: 1;
        }
        .howto-step-ring {
          position: absolute; inset: -4px;
          border-radius: 50%;
          border: 2px dashed rgba(212,175,55,0.20);
          animation: spin 12s linear infinite;
        }

        .howto-step-icon-wrap {
          width: 60px; height: 60px; border-radius: 18px;
          display: flex; align-items: center; justify-content: center;
          font-size: 28px; flex-shrink: 0;
          box-shadow: 0 8px 24px rgba(0,0,0,0.20);
        }
        .howto-icon-purple { background: linear-gradient(135deg, #4A1080, #6B21A8); }
        .howto-icon-gold { background: linear-gradient(135deg, #B8860B, #D4AF37); }
        .howto-icon-green { background: linear-gradient(135deg, #065F46, #059669); }

        .howto-step-tag {
          font-size: 10px; font-weight: 800; letter-spacing: 2px;
          text-transform: uppercase; color: #D4AF37;
          margin-bottom: 8px;
        }
        .howto-step-title {
          font-family: 'Playfair Display', serif;
          font-size: 20px; font-weight: 700; color: white;
          margin-bottom: 12px; line-height: 1.3;
        }
        .howto-step-desc {
          font-size: 14px; color: rgba(255,255,255,0.58);
          line-height: 1.7;
        }

        .howto-step-glow {
          position: absolute; width: 180px; height: 180px;
          border-radius: 50%; pointer-events: none;
          bottom: -60px; right: -40px; z-index: 0;
        }
        .howto-glow-purple { background: radial-gradient(circle, rgba(107,33,168,0.20) 0%, transparent 70%); }
        .howto-glow-gold { background: radial-gradient(circle, rgba(212,175,55,0.15) 0%, transparent 70%); }
        .howto-glow-green { background: radial-gradient(circle, rgba(5,150,105,0.15) 0%, transparent 70%); }

        .howto-cta-strip {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(212,175,55,0.18);
          border-radius: 24px; padding: 32px 40px;
          display: flex; align-items: center;
          justify-content: space-between; gap: 32px;
          backdrop-filter: blur(10px);
        }
        .howto-cta-left { display: flex; align-items: center; gap: 20px; }
        .howto-cta-icon { font-size: 40px; flex-shrink: 0; }
        .howto-cta-title {
          font-family: 'Playfair Display', serif;
          font-size: 20px; font-weight: 700; color: white;
          margin-bottom: 4px;
        }
        .howto-cta-sub { font-size: 14px; color: rgba(255,255,255,0.55); }
        .howto-cta-badges { display: flex; gap: 16px; flex-shrink: 0; }
        .howto-badge {
          text-align: center;
          background: rgba(212,175,55,0.10);
          border: 1px solid rgba(212,175,55,0.22);
          border-radius: 16px; padding: 16px 22px;
          min-width: 80px;
        }
        .howto-badge-num {
          display: block;
          font-family: 'Playfair Display', serif;
          font-size: 24px; font-weight: 800;
          background: linear-gradient(135deg, #D4AF37, #F0CC55);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .howto-badge-label {
          display: block; font-size: 11px; font-weight: 600;
          color: rgba(255,255,255,0.50); margin-top: 4px;
        }

        @media (max-width: 1024px) {
          .howto-section { padding: 60px 24px; }
          .howto-steps { flex-direction: column; align-items: center; gap: 40px; }
          .howto-arrow { transform: rotate(90deg); margin: 0; }
          .howto-step  { max-width: 100%; width: 100% !important; }
          .howto-cta-strip { flex-direction: column; text-align: center; }
          .howto-cta-left  { flex-direction: column; }
          .howto-inner { padding: 0 24px 60px; }
        }

        /* PREVIEW ENHANCEMENTS */
        .preview-back-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 11px 22px;
          background: rgba(255,255,255,0.08);
          border: 1.5px solid rgba(212,175,55,0.35);
          border-radius: 50px;
          color: #D4AF37;
          font-family:
      'Noto Sans',
      'Noto Sans Devanagari',
      'Noto Sans Tamil',
      'Noto Sans Telugu',
      'Noto Sans Kannada',
      'Noto Sans Malayalam',
      'Plus Jakarta Sans',
      sans-serif;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          letter-spacing: 0.3px;
          transition: all 0.22s ease;
          backdrop-filter: blur(8px);
          margin-bottom: 28px;
        }
        .preview-back-btn:hover {
          background: rgba(212,175,55,0.15);
          border-color: rgba(212,175,55,0.65);
          color: #F0CC55;
          transform: translateX(-4px);
          box-shadow: 0 4px 20px rgba(212,175,55,0.15);
        }
        .preview-back-arrow {
          font-size: 18px;
          line-height: 1;
          transition: transform 0.22s;
        }
        .preview-back-btn:hover .preview-back-arrow {
          transform: translateX(-3px);
        }

        .poster-card-clickable {
          cursor: zoom-in;
          transition: transform 0.22s, box-shadow 0.22s;
        }
        .poster-card-clickable:hover {
          transform: scale(1.02);
          box-shadow: 0 20px 60px rgba(45,10,94,0.30);
        }

        .poster-zoom-hint {
          text-align: center;
          font-size: 12px;
          color: rgba(255,255,255,0.40);
          font-weight: 500;
          margin-top: 10px;
          letter-spacing: 0.2px;
        }

        .poster-zoom-overlay {
          position: fixed; inset: 0; z-index: 600;
          background: rgba(10,0,30,0.85);
          backdrop-filter: blur(12px);
          display: flex; align-items: center; justify-content: center;
          padding: 24px;
          animation: fadeIn 0.25s ease;
        }
        .poster-zoom-modal {
          position: relative;
          width: 100%;
          max-width: 420px;
          animation: modalPop 0.35s cubic-bezier(.34,1.56,.64,1) both;
        }
        .poster-card-zoomed {
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 32px 80px rgba(0,0,0,0.50),
                      0 0 0 1px rgba(212,175,55,0.20);
        }
        .poster-card-zoomed .poster-top { padding: 28px 24px; }
        .poster-card-zoomed .poster-product-name { font-size: 26px; }
        .poster-card-zoomed .poster-img-area { height: 220px; }
        .poster-card-zoomed .poster-content { padding: 22px 24px; }
        .poster-card-zoomed .poster-price { font-size: 17px; }
        .poster-card-zoomed .poster-tagline { font-size: 16px; }
        .poster-card-zoomed .poster-desc { font-size: 14px; }

        .poster-zoom-close {
          position: absolute;
          top: -14px; right: -14px;
          width: 36px; height: 36px;
          border-radius: 50%; border: none;
          background: white;
          color: #1A0040;
          font-size: 16px; font-weight: 800;
          cursor: pointer; z-index: 10;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 4px 16px rgba(0,0,0,0.25);
          transition: transform 0.2s, background 0.2s;
        }
        .poster-zoom-close:hover {
          transform: scale(1.1);
          background: #FEE2E2;
          color: #DC2626;
        }

        .regen-btn {
          width: 100%; padding: 14px;
          background: white;
          color: #2D0A5E;
          border: 2px solid #6B21A8;
          border-radius: var(--radius-md);
          font-family:
      'Noto Sans',
      'Noto Sans Devanagari',
      'Noto Sans Tamil',
      'Noto Sans Telugu',
      'Noto Sans Kannada',
      'Noto Sans Malayalam',
      'Plus Jakarta Sans',
      sans-serif;
          font-size: 15px; font-weight: 700;
          cursor: pointer; transition: all .2s;
          display: flex; align-items: center;
          justify-content: center; gap: 8px;
        }
        .regen-btn:hover {
          background: #F3E8FF;
          border-color: #4A1080;
          color: #1A0040;
        }

        @media (max-width: 900px) {
          .dashboard-split { grid-template-columns: 1fr; }
          .dashboard-left-panel { padding: 40px 28px; min-height: auto; }
          .dashboard-right-panel { padding: 32px 24px; }
        }

        /* ————— SITE FOOTER ————— */

        .site-footer {
          background: linear-gradient(160deg, #1A0040 0%, #2D0A5E 45%, #1A0040 100%);
          position: relative;
          overflow: hidden;
          margin-top: 80px;
        }

        /* Gold shimmer top border */
        .footer-top-border {
          height: 3px;
          background: linear-gradient(90deg,
            transparent 0%,
            #B8860B 15%,
            #D4AF37 35%,
            #F0CC55 50%,
            #D4AF37 65%,
            #B8860B 85%,
            transparent 100%
          );
          background-size: 200% 100%;
          animation: shimmerBorder 3s linear infinite;
        }
        @keyframes shimmerBorder {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }

        /* Floating decorative orbs */
        .footer-orb {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
        }
        .footer-orb-1 {
          width: 360px; height: 360px;
          background: radial-gradient(circle,
            rgba(212,175,55,0.09) 0%, transparent 70%);
          top: -100px; left: -80px;
          animation: floatOrb1 8s ease-in-out infinite;
        }
        .footer-orb-2 {
          width: 280px; height: 280px;
          background: radial-gradient(circle,
            rgba(147,51,234,0.12) 0%, transparent 70%);
          bottom: -60px; right: 10%;
          animation: floatOrb2 10s ease-in-out infinite;
        }
        .footer-orb-3 {
          width: 180px; height: 180px;
          background: radial-gradient(circle,
            rgba(212,175,55,0.07) 0%, transparent 70%);
          top: 40%; left: 45%;
          animation: floatOrb1 7s ease-in-out infinite reverse;
        }
        @keyframes floatOrb1 {
          0%,100% { transform: translateY(0) scale(1); }
          50%     { transform: translateY(-20px) scale(1.06); }
        }
        @keyframes floatOrb2 {
          0%,100% { transform: translateY(0) scale(1); }
          50%     { transform: translateY(16px) scale(0.96); }
        }

        /* Inner content */
        .footer-inner {
          position: relative; z-index: 1;
          display: grid;
          grid-template-columns: 1.4fr 1fr 1.2fr;
          gap: 60px;
          padding: 64px 60px 48px;
          max-width: 1300px;
          margin: 0 auto;
        }

        /* ——— LEFT: BRAND ——— */
        .footer-logo-row {
          display: flex; align-items: center; gap: 14px;
          margin-bottom: 20px;
        }
        .footer-logo-mark {
          width: 52px; height: 52px; border-radius: 14px;
          background: linear-gradient(135deg, #D4AF37 0%, #F0CC55 50%, #D4AF37 100%);
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 4px 20px rgba(212,175,55,0.35);
          flex-shrink: 0;
        }
        .footer-logo-mark span {
          font-family: 'Playfair Display', serif;
          font-size: 20px; font-weight: 800; color: #1A0040;
        }
        .footer-brand-name {
          font-family: 'Playfair Display', serif;
          font-size: 22px; font-weight: 800; color: white;
          line-height: 1.2;
        }
        .footer-brand-tagline {
          font-size: 11px; font-weight: 700; letter-spacing: 1.4px;
          text-transform: uppercase;
          background: linear-gradient(90deg, #D4AF37, #F0CC55);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-top: 2px;
        }
        .footer-brand-desc {
          font-size: 14px; color: rgba(255,255,255,0.62);
          line-height: 1.75; margin-bottom: 24px; max-width: 300px;
        }
        .footer-lang-badges {
          display: flex; flex-wrap: wrap; gap: 8px;
        }
        .footer-lang-badge {
          background: rgba(212,175,55,0.12);
          border: 1px solid rgba(212,175,55,0.28);
          color: rgba(255,255,255,0.82);
          border-radius: 20px; padding: 5px 14px;
          font-size: 12px; font-weight: 600;
          backdrop-filter: blur(4px);
          transition: all 0.2s;
        }
        .footer-lang-badge:hover {
          background: rgba(212,175,55,0.22);
          border-color: rgba(212,175,55,0.55);
          color: white;
        }

        /* ——— CENTER: FEATURES ——— */
        .footer-col-title {
          font-family: 'Playfair Display', serif;
          font-size: 16px; font-weight: 700; color: white;
          margin-bottom: 22px; position: relative; padding-bottom: 12px;
        }
        .footer-col-title::after {
          content: '';
          position: absolute; bottom: 0; left: 0;
          width: 36px; height: 2px; border-radius: 1px;
          background: linear-gradient(90deg, #D4AF37, #F0CC55);
        }
        .footer-links-list {
          list-style: none; display: flex; flex-direction: column; gap: 12px;
        }
        .footer-links-list li {
          font-size: 14px; color: rgba(255,255,255,0.65);
          font-weight: 500; display: flex; align-items: center; gap: 8px;
          cursor: default; transition: color 0.2s;
        }
        .footer-links-list li:hover { color: rgba(255,255,255,0.92); }

        /* ——— RIGHT: STATS ——— */
        .footer-stats-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 16px; margin-bottom: 24px;
        }
        .footer-stat {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(212,175,55,0.15);
          border-radius: 14px; padding: 16px 14px; text-align: center;
          transition: background 0.2s, border-color 0.2s;
        }
        .footer-stat:hover {
          background: rgba(212,175,55,0.08);
          border-color: rgba(212,175,55,0.35);
        }
        .footer-stat-num {
          font-family: 'Playfair Display', serif;
          font-size: 24px; font-weight: 800;
          background: linear-gradient(135deg, #D4AF37, #F0CC55);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text; line-height: 1.2;
        }
        .footer-stat-label {
          font-size: 11px; color: rgba(255,255,255,0.55);
          font-weight: 600; margin-top: 4px; line-height: 1.3;
        }
        .footer-powered-badge {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(212,175,55,0.10);
          border: 1px solid rgba(212,175,55,0.25);
          border-radius: 24px; padding: 10px 18px;
          font-size: 12px; font-weight: 700; color: rgba(255,255,255,0.80);
          backdrop-filter: blur(6px);
        }

        /* ——— BOTTOM BAR ——— */
        .footer-bottom {
          position: relative; z-index: 1;
          border-top: 1px solid rgba(212,175,55,0.12);
          background: rgba(0,0,0,0.20);
          backdrop-filter: blur(8px);
        }
        .footer-bottom-inner {
          max-width: 1300px; margin: 0 auto;
          padding: 18px 60px;
          display: flex; justify-content: space-between; align-items: center;
        }
        .footer-copyright {
          font-size: 13px; color: rgba(255,255,255,0.50);
          display: flex; align-items: center; gap: 6px; font-weight: 500;
        }
        .footer-heart { font-size: 15px; animation: pulse 1.8s ease-in-out infinite; }
        @keyframes pulse {
          0%,100% { transform: scale(1); }
          50%      { transform: scale(1.25); }
        }
        .footer-bottom-links {
          display: flex; align-items: center; gap: 10px;
          font-size: 13px; color: rgba(255,255,255,0.45); font-weight: 500;
        }
        .footer-bottom-links span:not(.footer-dot) {
          cursor: pointer; transition: color 0.2s;
        }
        .footer-bottom-links span:not(.footer-dot):hover {
          color: #D4AF37;
        }
        .footer-dot { color: rgba(212,175,55,0.35); }

        /* ——— FOOTER RESPONSIVE ——— */
        @media (max-width: 1024px) {
          .footer-inner { grid-template-columns: 1fr 1fr; gap: 40px; padding: 48px 36px 40px; }
          .footer-stats-col { grid-column: 1 / -1; }
          .footer-stats-grid { grid-template-columns: repeat(4, 1fr); }
        }
        @media (max-width: 768px) {
          .footer-inner { grid-template-columns: 1fr; gap: 36px; padding: 40px 24px 32px; }
          .footer-stats-grid { grid-template-columns: repeat(2, 1fr); }
          .footer-bottom-inner { flex-direction: column; gap: 10px; padding: 16px 24px; text-align: center; }
        }

        /* ————— CONTACT DETAILS FIELD ————— */

        .contact-field-group {
          position: relative;
          margin-bottom: 24px;
        }

        /* Label row */
        .contact-label {
          display: flex;
          align-items: center;
          gap: 4px;
          margin-bottom: 10px;
        }
        .contact-label-text {
          font-size: 13px;
          font-weight: 700;
          color: var(--mid);
          letter-spacing: 0.2px;
          font-family:
      'Noto Sans',
      'Noto Sans Devanagari',
      'Noto Sans Tamil',
      'Noto Sans Telugu',
      'Noto Sans Kannada',
      'Noto Sans Malayalam',
      'Plus Jakarta Sans',
      sans-serif;
        }
        .contact-required-star {
          color: #E53935;
          font-size: 14px;
          font-weight: 800;
          line-height: 1;
          margin-top: -2px;
        }

        /* Input wrapper with icon */
        .contact-input-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }

        /* Phone icon on left */
        .contact-input-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 17px;
          pointer-events: none;
          z-index: 1;
          line-height: 1;
          filter: drop-shadow(0 1px 2px rgba(0,0,0,0.10));
        }

        /* Input itself */
        .contact-input {
          width: 100%;
          padding: 15px 70px 15px 48px !important;
          border: 2px solid var(--border) !important;
          border-radius: 14px !important;
          font-size: 15px !important;
          font-family: 'Plus Jakarta Sans', sans-serif !important;
          color: var(--dark) !important;
          background: white !important;
          outline: none !important;
          transition:
            border-color 0.22s ease,
            box-shadow 0.22s ease,
            background 0.22s ease !important;
          letter-spacing: 0.2px;
        }
        .contact-input:focus {
          border-color: #6B21A8 !important;
          box-shadow:
            0 0 0 4px rgba(107,33,168,0.09),
            0 2px 12px rgba(107,33,168,0.08) !important;
          background: #FAF5FF !important;
        }
        .contact-input::placeholder {
          color: var(--muted) !important;
          font-size: 13px !important;
        }

        /* Character count badge */
        .contact-char-count {
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 11px;
          font-weight: 700;
          color: var(--muted);
          font-family:
      'Noto Sans',
      'Noto Sans Devanagari',
      'Noto Sans Tamil',
      'Noto Sans Telugu',
      'Noto Sans Kannada',
      'Noto Sans Malayalam',
      'Plus Jakarta Sans',
      sans-serif;
          background: var(--p7);
          padding: 3px 8px;
          border-radius: 8px;
          pointer-events: none;
          border: 1px solid var(--border);
          transition: color 0.2s;
        }

        /* Hint row below input */
        .contact-hint-row {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-top: 8px;
          padding: 0 4px;
        }
        .contact-hint-icon {
          font-size: 12px;
          line-height: 1;
          flex-shrink: 0;
        }
        .contact-hint-text {
          font-size: 12px;
          color: var(--soft);
          font-weight: 500;
          font-family:
      'Noto Sans',
      'Noto Sans Devanagari',
      'Noto Sans Tamil',
      'Noto Sans Telugu',
      'Noto Sans Kannada',
      'Noto Sans Malayalam',
      'Plus Jakarta Sans',
      sans-serif;
          line-height: 1.5;
          font-style: italic;
        }

        /* Focus state — animate the whole group */
        .contact-field-group:focus-within .contact-label-text {
          color: #6B21A8;
          transition: color 0.2s;
        }
        .contact-field-group:focus-within .contact-hint-text {
          color: #9333EA;
          transition: color 0.2s;
        }
        .contact-field-group:focus-within .contact-char-count {
          color: #6B21A8;
          border-color: rgba(107,33,168,0.25);
          background: var(--p6);
        }

        /* Filled state — subtle gold accent border */
        .contact-field-group:has(.contact-input:not(:placeholder-shown))
          .contact-input:not(:focus) {
          border-color: rgba(212,175,55,0.45) !important;
          background: #FFFDF5 !important;
        }
        .contact-field-group:has(.contact-input:not(:placeholder-shown))
          .contact-label-text {
          color: #B8860B;
        }

        /* — RESPONSIVE — */
        @media (max-width: 640px) {
          .contact-input {
            font-size: 14px !important;
            padding: 13px 64px 13px 44px !important;
          }
          .contact-input-icon { font-size: 15px; left: 13px; }
          .contact-char-count { font-size: 10px; right: 10px; }
        }

        /* ————— HISTORY LOADING ————— */
        .history-loading-wrap {
          grid-column: 1 / -1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 90px 20px;
          gap: 20px;
        }
        .hist-spinner {
          width: 56px; height: 56px;
          border-radius: 50%;
          border: 4px solid rgba(212,175,55,0.18);
          border-top-color: #D4AF37;
          border-right-color: #6B21A8;
          animation: spin 1s linear infinite;
        }
        .hist-loading-txt {
          font-family: 'Playfair Display', serif;
          font-size: 18px; font-weight: 600;
          color: rgba(255,255,255,0.55);
          text-align: center;
        }

        /* ————— HISTORY ERROR ————— */
        .history-error-wrap {
          grid-column: 1 / -1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 90px 20px;
          text-align: center;
          gap: 10px;
        }
        .hist-error-icon { font-size: 54px; }
        .hist-error-title {
          font-family: 'Playfair Display', serif;
          font-size: 21px; font-weight: 700;
          color: rgba(255,255,255,0.80);
          margin-top: 8px;
        }
        .hist-error-sub {
          font-size: 13px;
          color: rgba(255,255,255,0.42);
          max-width: 300px; line-height: 1.65;
        }
        .hist-retry-btn {
          margin-top: 12px;
          padding: 13px 32px;
          background: linear-gradient(135deg, #D4AF37, #F0CC55);
          color: #1A0040; border: none;
          border-radius: 50px;
          font-family:
      'Noto Sans',
      'Noto Sans Devanagari',
      'Noto Sans Tamil',
      'Noto Sans Telugu',
      'Noto Sans Kannada',
      'Noto Sans Malayalam',
      'Plus Jakarta Sans',
      sans-serif;
          font-size: 14px; font-weight: 800;
          cursor: pointer;
          box-shadow: 0 4px 18px rgba(212,175,55,0.28);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .hist-retry-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(212,175,55,0.38);
        }

        /* ————— HISTORY CARD — DELETE BUTTON ————— */

        /* Make card header position relative 
           so delete btn can be absolute */
        .hc-top {
          position: relative !important;
        }

        /* The delete button itself */
        .hc-delete-btn {
          position: absolute;
          top: 10px;
          right: 10px;
          width: 30px;
          height: 30px;
          border-radius: 8px;
          border: none;
          background: rgba(239, 68, 68, 0.18);
          color: rgba(255, 255, 255, 0.90);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition:
            background 0.20s ease,
            transform 0.20s ease,
            box-shadow 0.20s ease;
          z-index: 5;
          flex-shrink: 0;
        }
        .hc-delete-btn:hover {
          background: rgba(239, 68, 68, 0.85);
          transform: scale(1.12);
          box-shadow: 0 4px 14px rgba(239, 68, 68, 0.40);
          color: white;
        }
        .hc-delete-btn:active {
          transform: scale(0.96);
        }
        .hc-delete-btn svg {
          pointer-events: none;
          flex-shrink: 0;
        }

        /* ————— DELETE CONFIRMATION MODAL ————— */

        .delete-overlay {
          position: fixed;
          inset: 0;
          z-index: 700;
          background: rgba(10, 0, 30, 0.75);
          backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          animation: fadeIn 0.20s ease;
        }

        .delete-modal {
          background: white;
          border-radius: 24px;
          padding: 36px 32px 28px;
          width: 100%;
          max-width: 380px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
          box-shadow:
            0 32px 80px rgba(0, 0, 0, 0.35),
            0 0 0 1px rgba(239, 68, 68, 0.12);
          animation: modalPop 0.30s cubic-bezier(.34,1.56,.64,1) both;
        }

        .delete-modal-icon {
          width: 68px;
          height: 68px;
          border-radius: 20px;
          background: #FEF2F2;
          border: 2px solid #FECACA;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 4px;
        }

        .delete-modal-title {
          font-family: 'Playfair Display', serif;
          font-size: 22px;
          font-weight: 800;
          color: #1A0040;
          text-align: center;
          margin: 0;
        }

        .delete-modal-body {
          font-family:
      'Noto Sans',
      'Noto Sans Devanagari',
      'Noto Sans Tamil',
      'Noto Sans Telugu',
      'Noto Sans Kannada',
      'Noto Sans Malayalam',
      'Plus Jakarta Sans',
      sans-serif;
          font-size: 14px;
          color: #4B5563;
          text-align: center;
          line-height: 1.7;
          margin: 0;
          max-width: 280px;
        }
        .delete-modal-body strong {
          color: #1A0040;
          font-weight: 700;
        }
        .delete-modal-warn {
          font-size: 12px;
          color: #EF4444;
          font-weight: 600;
          margin-top: 4px;
          display: block;
        }

        .delete-modal-actions {
          display: flex;
          gap: 12px;
          width: 100%;
          margin-top: 8px;
        }

        .delete-cancel-btn {
          flex: 1;
          padding: 13px 20px;
          border-radius: 14px;
          border: 2px solid #E5E7EB;
          background: white;
          color: #374151;
          font-family:
      'Noto Sans',
      'Noto Sans Devanagari',
      'Noto Sans Tamil',
      'Noto Sans Telugu',
      'Noto Sans Kannada',
      'Noto Sans Malayalam',
      'Plus Jakarta Sans',
      sans-serif;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.20s ease;
        }
        .delete-cancel-btn:hover {
          background: #F9FAFB;
          border-color: #D1D5DB;
          color: #1A0040;
        }

        .delete-confirm-btn {
          flex: 1;
          padding: 13px 20px;
          border-radius: 14px;
          border: none;
          background: linear-gradient(135deg, #EF4444, #DC2626);
          color: white;
          font-family:
      'Noto Sans',
      'Noto Sans Devanagari',
      'Noto Sans Tamil',
      'Noto Sans Telugu',
      'Noto Sans Kannada',
      'Noto Sans Malayalam',
      'Plus Jakarta Sans',
      sans-serif;
          font-size: 14px;
          font-weight: 800;
          cursor: pointer;
          transition: all 0.20s ease;
          box-shadow: 0 4px 14px rgba(239, 68, 68, 0.35);
        }
        .delete-confirm-btn:hover {
          background: linear-gradient(135deg, #DC2626, #B91C1C);
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(239, 68, 68, 0.45);
        }
        .delete-confirm-btn:active {
          transform: translateY(0);
        }

        /* — DELETE BUTTON LOADING SPINNER — */
        .delete-confirm-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .delete-spinner {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          border: 2.5px solid rgba(255,255,255,0.30);
          border-top-color: white;
          animation: spin 0.8s linear infinite;
          flex-shrink: 0;
        }
        .delete-confirm-btn:disabled {
          opacity: 0.75;
          cursor: not-allowed;
          transform: none !important;
          box-shadow: none !important;
        }
        .delete-cancel-btn:disabled {
          opacity: 0.50;
          cursor: not-allowed;
        }

        /* ————— HISTORY CARD — FIX EDIT BUTTON TEXT COLOR ————— */

        .hc-edit-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          padding: 11px 16px;
          border-radius: 12px;
          border: 2px solid #6B21A8;
          background: white;
          color: #1A0040 !important;
          font-family:
      'Noto Sans',
      'Noto Sans Devanagari',
      'Noto Sans Tamil',
      'Noto Sans Telugu',
      'Noto Sans Kannada',
      'Noto Sans Malayalam',
      'Plus Jakarta Sans',
      sans-serif;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.20s ease;
          letter-spacing: 0.2px;
        }
        .hc-edit-btn svg {
          color: #6B21A8;
          flex-shrink: 0;
          transition: transform 0.20s ease;
        }
        .hc-edit-btn:hover {
          background: #F3E8FF;
          border-color: #4A1080;
          color: #4A1080 !important;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(107,33,168,0.15);
        }
        .hc-edit-btn:hover svg {
          color: #4A1080;
          transform: rotate(-8deg) scale(1.1);
        }
        .hc-edit-btn:active {
          transform: translateY(0);
          box-shadow: none;
        }

        /* — MIC TRANSCRIBING INDICATOR — */
        .mic-transcribing-dot {
          display: inline-block;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #D4AF37;
          animation: micPulse 0.8s ease-in-out infinite;
        }
        @keyframes micPulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50%       { transform: scale(1.5); opacity: 0.5; }
        }

        /* ————— PRODUCT DETECTION INDICATOR ————— */

        .detect-input-wrap {
          position: relative;
          width: 100%;
        }

        /* Spinner shown inside the input on the right */
        .detect-spinner-wrap {
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          align-items: center;
          pointer-events: none;
        }
        .detect-spinner {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          border: 2.5px solid rgba(107,33,168,0.18);
          border-top-color: #6B21A8;
          border-right-color: #D4AF37;
          animation: spin 0.85s linear infinite;
        }

        /* Input disabled state while detecting */
        .detect-input-wrap input:disabled {
          background: #FAF5FF !important;
          border-color: rgba(107,33,168,0.35) !important;
          color: #6B21A8 !important;
          cursor: wait !important;
          padding-right: 44px !important;
        }
        .detect-input-wrap input:disabled::placeholder {
          color: #9333EA !important;
          font-style: italic;
        }

        /* — CHAT MESSAGES — */
        .chat-msg {
          display: flex;
          flex-direction: column;
          margin-bottom: 12px;
          animation: fadeIn 0.25s ease;
        }
        .chat-msg-user {
          align-items: flex-end;
        }
        .chat-msg-assistant {
          align-items: flex-start;
        }
        .chat-bubble {
          max-width: 80%;
          padding: 10px 14px;
          border-radius: 16px;
          font-size: 13.5px;
          line-height: 1.55;
          font-family:
      'Noto Sans',
      'Noto Sans Devanagari',
      'Noto Sans Tamil',
      'Noto Sans Telugu',
      'Noto Sans Kannada',
      'Noto Sans Malayalam',
      'Plus Jakarta Sans',
      sans-serif;
          word-wrap: break-word;
        }
        .chat-msg-user .chat-bubble {
          background: linear-gradient(
            135deg, #6B21A8, #4A1080
          );
          color: white;
          border-bottom-right-radius: 4px;
        }
        .chat-msg-assistant .chat-bubble {
          background: #F3F4F6;
          color: #1A0040;
          border-bottom-left-radius: 4px;
        }
        .chat-time {
          font-size: 10px;
          color: rgba(255,255,255,0.40);
          margin-top: 3px;
          padding: 0 4px;
        }

        /* — TYPING INDICATOR — */
        .chat-typing {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 12px 16px;
          min-width: 56px;
        }
        .chat-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #6B21A8;
          display: inline-block;
          animation: chatBounce 1.2s ease-in-out infinite;
        }
        .chat-dot:nth-child(2) {
          animation-delay: 0.2s;
        }
        .chat-dot:nth-child(3) {
          animation-delay: 0.4s;
        }
        @keyframes chatBounce {
          0%, 80%, 100% {
            transform: translateY(0);
            opacity: 0.5;
          }
          40% {
            transform: translateY(-6px);
            opacity: 1;
          }
        }

        /* — SEND BUTTON DISABLED STATE — */
        .chat-send-btn:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }

        /* — RESPONSIVE — */
        @media (max-width: 480px) {
          .delete-modal {
            padding: 28px 20px 22px;
            border-radius: 20px;
          }
          .delete-modal-actions {
            flex-direction: column;
          }
          .hc-delete-btn {
            width: 28px;
            height: 28px;
            top: 8px;
            right: 8px;
          }
        }

        /* — URGENCY TEXT BAND — */
        .ad-urgency {
          display: inline-block;
          padding: 5px 14px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 800;
          color: white;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin: 6px auto;
          text-align: center;
          max-width: 90%;
          box-shadow: 0 2px 8px rgba(0,0,0,0.25);
          font-family:
      'Noto Sans',
      'Noto Sans Devanagari',
      'Noto Sans Tamil',
      'Noto Sans Telugu',
      'Noto Sans Kannada',
      'Noto Sans Malayalam',
      'Plus Jakarta Sans',
      sans-serif;
        }

        /* — CTA BUTTON ON POSTER — */
        .ad-cta {
          background: linear-gradient(
            135deg, #D4AF37, #B8860B
          );
          color: #1A0040;
          font-size: 11px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          padding: 7px 18px;
          border-radius: 20px;
          text-align: center;
          margin: 6px auto;
          max-width: 85%;
          box-shadow: 0 3px 10px rgba(212,175,55,0.40);
          font-family:
      'Noto Sans',
      'Noto Sans Devanagari',
      'Noto Sans Tamil',
      'Noto Sans Telugu',
      'Noto Sans Kannada',
      'Noto Sans Malayalam',
      'Plus Jakarta Sans',
      sans-serif;
        }

        /* — INDIAN SEAL STAMP — */
        .ad-indian-seal {
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.65);
          text-align: center;
          padding: 4px 10px;
          border: 1px dashed rgba(212,175,55,0.45);
          border-radius: 4px;
          margin: 4px auto;
          max-width: 80%;
          font-family:
      'Noto Sans',
      'Noto Sans Devanagari',
      'Noto Sans Tamil',
      'Noto Sans Telugu',
      'Noto Sans Kannada',
      'Noto Sans Malayalam',
      'Plus Jakarta Sans',
      sans-serif;
        }

        /* — CONTACT ON POSTER — */
        .ad-contact {
          font-size: 12px;
          font-weight: 800;
          color: white;
          text-align: center;
          padding: 6px 0 2px;
          letter-spacing: 0.3px;
          font-family:
      'Noto Sans',
      'Noto Sans Devanagari',
      'Noto Sans Tamil',
      'Noto Sans Telugu',
      'Noto Sans Kannada',
      'Noto Sans Malayalam',
      'Plus Jakarta Sans',
      sans-serif;
        }

/* ————— SHARED POSTER TEMPLATE BASE STYLES ————— */

.pt-wrap {
  width: 380px;
  min-height: 560px;
  max-width: 380px;
  border-radius: 16px;
  overflow: hidden;
  position: relative;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  font-family:
      'Noto Sans',
      'Noto Sans Devanagari',
      'Noto Sans Tamil',
      'Noto Sans Telugu',
      'Noto Sans Kannada',
      'Noto Sans Malayalam',
      'Plus Jakarta Sans',
      sans-serif;
}

/* Border frames */
.pt-border {
  position: absolute;
  inset: 6px;
  border-radius: 12px;
  pointer-events: none;
  z-index: 10;
}
.pt-border-blockprint {
  border: 3px solid rgba(212,175,55,0.50);
  background: repeating-linear-gradient(
    90deg,
    transparent,
    transparent 8px,
    rgba(212,175,55,0.08) 8px,
    rgba(212,175,55,0.08) 9px
  );
}
.pt-border-mughal {
  border: 3px solid rgba(212,175,55,0.60);
}
.pt-border-temple {
  border: 2px solid #D4AF37;
  box-shadow: inset 0 0 0 4px rgba(212,175,55,0.15);
}
.pt-border-cinema {
  border: 4px double rgba(255,255,255,0.60);
}
.pt-border-rangoli {
  border: 3px solid rgba(144,238,144,0.40);
}

/* Header bands */
.pt-header {
  padding: 14px 16px 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px;
  position: relative;
  z-index: 5;
}
.pt-header-artisan {
  background: rgba(0,0,0,0.30);
  border-bottom: 2px solid rgba(212,175,55,0.40);
}
.pt-header-fashion {
  background: rgba(0,0,0,0.35);
  border-bottom: 2px solid rgba(212,175,55,0.50);
}
.pt-header-luxury {
  background: rgba(0,0,0,0.50);
  border-bottom: 1px solid #D4AF37;
}
.pt-header-festival {
  background: rgba(0,0,0,0.25);
  border-bottom: 3px solid rgba(255,255,255,0.30);
}
.pt-header-food {
  background: rgba(0,0,0,0.30);
  border-bottom: 2px solid rgba(144,238,144,0.40);
}

/* Language chip */
.pt-lang-chip {
  font-size: 10px;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 20px;
  background: rgba(255,255,255,0.15);
  color: rgba(255,255,255,0.85);
  backdrop-filter: blur(4px);
  letter-spacing: 0.3px;
}

/* Badge styles */
.pt-badge-artisan,
.pt-brand-fashion,
.pt-badge-luxury,
.pt-badge-festival,
.pt-badge-food {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.8px;
  text-transform: uppercase;
}
.pt-badge-artisan { color: #D4AF37; }
.pt-brand-fashion { color: #D4AF37; }
.pt-badge-luxury  { color: #D4AF37; }
.pt-badge-festival{ color: white; }
.pt-badge-food    { color: #90EE90; }

/* Decorative strips */
.pt-paisley-strip,
.pt-buti-strip,
.pt-rangoli-strip,
.pt-kolam-strip,
.pt-hamsa-strip,
.pt-peacock-strip {
  width: 100%;
  height: 3px;
  background: repeating-linear-gradient(
    90deg,
    #D4AF37 0px, #D4AF37 4px,
    transparent 4px, transparent 8px
  );
  margin-bottom: 4px;
}
.pt-rangoli-strip {
  background: repeating-linear-gradient(
    90deg,
    white 0px, white 4px,
    transparent 4px, transparent 8px
  );
}
.pt-kolam-strip {
  background: repeating-linear-gradient(
    90deg,
    #90EE90 0px, #90EE90 4px,
    transparent 4px, transparent 8px
  );
}

/* Image area */
  .pt-image-wrap {
    width: 100% !important;
    height: 210px !important;
    overflow: hidden !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    background: rgba(0,0,0,0.10) !important;
  }

  .pt-product-img {
    width: 100% !important;
    height: 210px !important;
    object-fit: contain !important;
    object-position: center !important;
    display: block !important;
    background: transparent !important;
  }
.pt-image-placeholder {
  font-size: 64px;
  opacity: 0.40;
}

/* Arch frame for fashion */
.pt-arch-frame {
  position: relative;
  padding: 0 12px;
}
.pt-arch-frame::before {
  content: '';
  position: absolute;
  top: 0; left: 12px; right: 12px;
  height: 30px;
  border-top: 3px solid rgba(212,175,55,0.50);
  border-left: 3px solid rgba(212,175,55,0.50);
  border-right: 3px solid rgba(212,175,55,0.50);
  border-radius: 80px 80px 0 0;
}

/* Oval frame for luxury */
.pt-oval-frame {
  padding: 8px 20px;
  position: relative;
}
.pt-oval-frame::before {
  content: '';
  position: absolute;
  inset: 0;
  border: 2px solid rgba(212,175,55,0.45);
  border-radius: 50%;
  margin: 4px;
}

/* Starburst for festival */
.pt-starburst-wrap {
  position: relative;
}
.pt-price-burst {
  position: absolute;
  top: 10px;
  right: 14px;
  width: 54px;
  height: 54px;
  background: #FFD700;
  color: #1A0040;
  font-size: 12px;
  font-weight: 900;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  border-radius: 50%;
  z-index: 5;
  box-shadow: 0 0 0 3px white,
              0 0 0 6px #FFD700;
  line-height: 1.2;
}

/* Leaf frame for food */
.pt-leaf-frame {
  padding: 4px 16px;
}

/* Content zones */
.pt-content {
  flex: 1;
  padding: 12px 16px 8px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
}

/* Headlines */
.pt-headline {
  font-family: 'Playfair Display', serif;
  font-size: 20px;
  font-weight: 900;
  line-height: 1.2;
  margin: 0;
  text-transform: uppercase;
}
.pt-headline-artisan { color: #D4AF37; }
.pt-headline-fashion { color: #F5E6C8; }
.pt-headline-luxury  { color: #D4AF37; }
.pt-headline-festival{ color: white; text-shadow: 2px 2px 4px rgba(0,0,0,0.50); }
.pt-headline-food    { color: #90EE90; }

/* Dividers */
.pt-lotus-divider,
.pt-gold-divider,
.pt-diamond-divider,
.pt-lotus-divider-green {
  font-size: 11px;
  letter-spacing: 3px;
  margin: 2px 0;
  opacity: 0.70;
}
.pt-lotus-divider    { color: #D4AF37; }
.pt-gold-divider     { color: #D4AF37; }
.pt-diamond-divider  { color: #D4AF37; }
.pt-lotus-divider-green { color: #90EE90; }

/* Taglines */
.pt-tagline {
  font-size: 12px;
  font-style: italic;
  margin: 0;
  line-height: 1.5;
}
.pt-tagline-artisan  { color: rgba(255,220,150,0.90); }
.pt-tagline-fashion  { color: rgba(245,230,200,0.85); }
.pt-tagline-luxury   { color: rgba(212,175,55,0.80); }
.pt-tagline-festival { color: rgba(255,255,255,0.92); }
.pt-tagline-food     { color: rgba(200,255,200,0.88); }

/* Price badges */
.pt-price-wrap { margin: 4px 0; }
.pt-price-artisan,
.pt-price-fashion,
.pt-price-luxury,
.pt-price-food {
  font-size: 22px;
  font-weight: 900;
  font-family: 'Playfair Display', serif;
  padding: 4px 14px;
  border-radius: 8px;
  display: inline-block;
}
.pt-price-artisan {
  background: rgba(212,175,55,0.20);
  color: #D4AF37;
  border: 1px solid rgba(212,175,55,0.40);
}
.pt-price-fashion {
  background: rgba(212,175,55,0.18);
  color: #D4AF37;
  border: 1px solid rgba(212,175,55,0.35);
}
.pt-price-luxury {
  background: transparent;
  color: #D4AF37;
  border: 1px solid #D4AF37;
  letter-spacing: 1px;
}
.pt-price-food {
  background: rgba(144,238,144,0.18);
  color: #90EE90;
  border: 1px solid rgba(144,238,144,0.35);
}

/* Descriptions */
.pt-desc {
  font-size: 11px;
  line-height: 1.55;
  margin: 0;
  opacity: 0.82;
}
.pt-desc-artisan  { color: rgba(255,220,150,0.85); }
.pt-desc-fashion  { color: rgba(245,230,200,0.80); }
.pt-desc-luxury   { color: rgba(212,175,55,0.70); }
.pt-desc-festival { color: rgba(255,255,255,0.88); }
.pt-desc-food     { color: rgba(200,255,200,0.82); }

/* Urgency elements */
.pt-urgency-stamp {
  position: absolute;
  bottom: 10px;
  left: 10px;
  font-size: 9px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: white;
  padding: 4px 10px;
  border-radius: 4px;
  border: 1px dashed rgba(255,255,255,0.50);
  max-width: 70%;
  line-height: 1.3;
}
.pt-urgency-ribbon {
  position: absolute;
  top: 16px;
  right: -8px;
  font-size: 9px;
  font-weight: 800;
  color: #1A0040;
  padding: 4px 14px 4px 10px;
  clip-path: polygon(0 0,100% 0,100% 100%,0 100%,8px 50%);
  text-transform: uppercase;
  letter-spacing: 0.3px;
  max-width: 160px;
  z-index: 6;
}
.pt-urgency-pill {
  display: block;
  margin: 6px auto;
  font-size: 10px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: 5px 16px;
  border-radius: 20px;
  text-align: center;
  max-width: 80%;
  box-shadow: 0 2px 8px rgba(212,175,55,0.35);
}
.pt-urgency-strip-festival {
  background: rgba(255,255,255,0.18);
  color: white;
  font-size: 10px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  text-align: center;
  padding: 6px 12px;
  border-top: 1px solid rgba(255,255,255,0.25);
  border-bottom: 1px solid rgba(255,255,255,0.25);
}
.pt-urgency-handstamp {
  display: block;
  margin: 6px auto;
  font-size: 10px;
  font-weight: 800;
  color: #FF8C00;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: 4px 14px;
  border: 2px dashed;
  border-radius: 4px;
  text-align: center;
  max-width: 75%;
  font-style: italic;
}

/* Footer bars */
.pt-footer {
  padding: 10px 16px 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}
.pt-footer-artisan  { background: rgba(0,0,0,0.40); }
.pt-footer-fashion  { background: rgba(0,0,0,0.45); }
.pt-footer-luxury   { background: rgba(0,0,0,0.60); border-top: 1px solid #D4AF37; }
.pt-footer-festival { background: rgba(0,0,0,0.30); }
.pt-footer-food     { background: rgba(0,0,0,0.35); }

/* Gold line for luxury */
.pt-gold-line {
  width: 60%;
  height: 1px;
  background: linear-gradient(
    90deg, transparent, #D4AF37, transparent
  );
  margin-bottom: 4px;
}

/* Diya strip for festival */
.pt-diya-strip {
  font-size: 14px;
  letter-spacing: 8px;
  opacity: 0.75;
}

/* Leaf strip for food */
.pt-leaf-strip {
  font-size: 12px;
  letter-spacing: 6px;
  opacity: 0.70;
  margin-bottom: 2px;
}

/* CTA buttons */
.pt-cta {
  font-size: 11px;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  padding: 7px 20px;
  border-radius: 20px;
  text-align: center;
  max-width: 85%;
  cursor: default;
}
.pt-cta-artisan  {
  background: linear-gradient(135deg,#D4AF37,#B8860B);
  color: #1A0040;
}
.pt-cta-fashion  {
  background: linear-gradient(135deg,#D4AF37,#B8860B);
  color: #4A0010;
}
.pt-cta-luxury   {
  background: transparent;
  color: #D4AF37;
  border: 1px solid #D4AF37;
}
.pt-cta-festival {
  background: white;
  color: #B71C1C;
}
.pt-cta-food     {
  background: linear-gradient(135deg,#FF8C00,#E65100);
  color: white;
}

/* Contact numbers */
.pt-contact {
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.3px;
  text-align: center;
}
.pt-contact-artisan  { color: rgba(255,220,150,0.95); }
.pt-contact-fashion  { color: #D4AF37; }
.pt-contact-luxury   { color: #D4AF37; letter-spacing: 1px; }
.pt-contact-festival { color: white; }
.pt-contact-food     { color: #90EE90; }

/* Indian seals */
.pt-seal {
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  text-align: center;
  padding: 3px 10px;
  border-radius: 3px;
  max-width: 80%;
}
.pt-seal-artisan  {
  color: rgba(212,175,55,0.60);
  border: 1px dashed rgba(212,175,55,0.35);
}
.pt-seal-fashion  {
  color: rgba(212,175,55,0.55);
  border: 1px dashed rgba(212,175,55,0.30);
}
.pt-seal-luxury   {
  color: rgba(212,175,55,0.50);
  border: 1px solid rgba(212,175,55,0.25);
}
.pt-seal-festival {
  color: rgba(255,255,255,0.55);
  border: 1px dashed rgba(255,255,255,0.30);
}
  /* — INDIAN LANGUAGE FONT SUPPORT — */

        /* Force Noto fonts for Indian script elements */
        .pt-headline,
        .pt-tagline,
        .pt-desc,
        .pt-contact,
        .pt-cta,
        .pt-badge-artisan,
        .pt-badge-luxury,
        .pt-badge-festival,
        .pt-badge-food,
        .pt-seal,
        .pt-urgency-stamp,
        .pt-urgency-ribbon,
        .pt-urgency-pill,
        .pt-urgency-strip-festival,
        .pt-urgency-handstamp,
        .pt-lang-chip,
        .ad-tagline,
        .ad-contact,
        .ad-urgency,
        .ad-cta,
        .lang-chip,
        .edit-input,
        .hist-card-tag,
        select,
        option {
          font-family:
        'Noto Sans',
        'Noto Sans Devanagari',
        'Noto Sans Tamil',
        'Noto Sans Telugu',
        'Noto Sans Kannada',
        'Noto Sans Malayalam',
        'Plus Jakarta Sans',
        sans-serif !important;
  }

        /* Language selector specifically */
        select[name="adLanguage"],
        select[name="language"],
        .language-select,
        .lang-dropdown {
          font-family:
        'Noto Sans',
        'Noto Sans Devanagari',
        'Noto Sans Tamil',
        'Noto Sans Telugu',
        'Noto Sans Kannada',
        'Noto Sans Malayalam',
        sans-serif !important;
  }

        /* Lang chip on poster */
        .pt-lang-chip,
        .lang-label-chip {
          font-family:
        'Noto Sans',
        'Noto Sans Devanagari',
        'Noto Sans Tamil',
        'Noto Sans Telugu',
        'Noto Sans Kannada',
        'Noto Sans Malayalam',
        sans-serif !important;
  }

        .pt-product-name {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.60);
          margin: 2px 0 4px;
          font-family:
            'Noto Sans', 'Noto Sans Devanagari',
            sans-serif;
        }
      `}</style>


      {/* 🔍 TOPBAR */}
      <nav className="topbar">
        <div className="logo-row" onClick={() => setView('dashboard')}>
          <div className="logo-mark"><span>MM</span></div>
          <div className="logo-name">MarketMitra <span className="logo-ai-badge">AI</span></div>
        </div>

        <div className="nav-links">
          <button className={`nav-btn ${view === 'dashboard' ? 'active' : ''}`} onClick={() => setView('dashboard')}>{i18t('dashboard')}</button>
          <button className={`nav-btn ${view === 'history' ? 'active' : ''}`} onClick={() => setView('history')}>{i18t('history')}</button>
        </div>

        <div className="topbar-right">
          <div className="lang-select-wrap">
            <Globe className="lang-globe" size={16} />
            <select
              className="lang-select"
              value={uiLanguage}
              onChange={(e) => {
                const lang = e.target.value;
                setUiLanguage(lang);
                i18n.changeLanguage(lang);
                localStorage.setItem('lang', lang);
              }}
            >
              <option value="en">English</option>
              <option value="hi">हिंदी</option>
              <option value="ta">தமிழ்</option>
              <option value="te">తెలుగు</option>
              <option value="kn">ಕನ್ನಡ</option>
              <option value="ml">മലയാളം</option>
            </select>
          </div>


          <div className="profile-wrap" style={{ position: 'relative' }}>
            <div className="profile-avatar" onClick={() => setProfileMenuOpen(!profileMenuOpen)}>
              {userName.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
            </div>
            {profileMenuOpen && (
              <div className="profile-dropdown-simple">
                <div className="profile-dropdown-user">
                  <div className="profile-dropdown-avatar-sm">
                    {userName.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="profile-dropdown-uname">{userName}</div>
                    <div className="profile-dropdown-uemail">{user.email}</div>
                  </div>
                </div>

                <div className="profile-dropdown-divider" />

                <button
                  className="profile-signout-btn"
                  onClick={() => {
                    setProfileMenuOpen(false);
                    signOut();
                  }}
                >
                  <span className="profile-signout-icon">🚪</span>
                  {i18t('signOut')}
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* 🏠 DASHBOARD VIEW */}
      {view === 'dashboard' && (
        <div className="dashboard-content">
          <div className="dashboard-split">
            {/* LEFT — GOLD WELCOME PANEL */}
            <div className="dashboard-left-panel">
              <div className="dashboard-left-grid"></div>

              <div className="left-logo-mark">
                <span>MM</span>
              </div>

              <div className="left-welcome-block">
                <div className="left-greeting">{t.greeting(userName)}</div>

                <div className="left-tagline">
                  {i18t('aiPartner')}<br />
                  <span className="left-tagline-highlight">
                    {i18t('marketingPartner')}
                  </span>
                </div>

                <div className="left-gold-divider" />

                <p className="left-desc">
                  {i18t('leftDesc')}
                </p>

                <div className="left-trust-row">
                  <div className="left-trust-item">
                    <span className="left-trust-num">{i18t('trustSeconds')}</span>
                    <span className="left-trust-label">{i18t('trustSecondsLabel')}</span>
                  </div>
                  <div className="left-trust-divider" />
                  <div className="left-trust-item">
                    <span className="left-trust-num">{i18t('trustLangs')}</span>
                    <span className="left-trust-label">{i18t('trustLangsLabel')}</span>
                  </div>
                  <div className="left-trust-divider" />
                  <div className="left-trust-item">
                    <span className="left-trust-num">{i18t('trustFree')}</span>
                    <span className="left-trust-label">{i18t('trustFreeLabel')}</span>
                  </div>
                </div>
              </div>

              <div className="left-lang-section">
                <div className="left-lang-label">{i18t('supportedLang')}</div>
                <div className="left-lang-badges">
                  <span className="left-lang-badge">English</span>
                  <span className="left-lang-badge">हिंदी</span>
                  <span className="left-lang-badge">தமிழ்</span>
                  <span className="left-lang-badge">తెలుగు</span>
                  <span className="left-lang-badge">ಕನ್ನಡ</span>
                  <span className="left-lang-badge">മലയാളം</span>
                </div>
              </div>
            </div>

            {/* RIGHT — FORM PANEL */}
            <div className="dashboard-right-panel">
              <div className="form-card">
                <h2 className="form-card-title">✨ {i18t('createPoster')}</h2>

                <div className="form-group">
                  <label className="form-label">{t.uploadPhoto}</label>
                  <div className="upload-zone" onClick={() => fileRef.current.click()}>
                    <input type="file" hidden ref={fileRef} onChange={handleImageUpload} accept="image/*" />
                    {formData.image ? (
                      <div className="upload-preview" onClick={(e) => e.stopPropagation()}>
                        <img src={formData.image} alt="Preview" />
                        <button className="upload-remove" onClick={() => setFormData({ ...formData, image: null })}><X size={16} /></button>
                      </div>
                    ) : (
                      <div>
                        <Camera className="upload-icon text-purple-mid" size={48} />
                        <p className="upload-title">{t.uploadPhoto}</p>
                        <p className="upload-sub">Click to pick a photo from gallery</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">{t.productName}</label>
                  <div className="detect-input-wrap">
                    <input
                      type="text"
                      className="form-input"
                      placeholder={
                        isDetecting
                          ? i18t('detecting')
                          : i18t('productPlaceholder')
                      }
                      value={formData.productName}
                      onChange={e => setFormData({
                        ...formData,
                        productName: e.target.value
                      })}
                      disabled={isDetecting}
                    />

                    {isDetecting && (
                      <div className="detect-spinner-wrap">
                        <div className="detect-spinner" />
                      </div>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">{t.price}</label>
                  <div style={{ position: 'relative' }}>
                    <span style={{ position: 'absolute', left: '14px', top: '14px', fontWeight: 800, color: 'var(--p3)' }}>₹</span>
                    <input type="number" className="form-input" style={{ paddingLeft: '32px' }} value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">{t.description}</label>
                  <div style={{ position: 'relative' }}>
                    <textarea
                      className="form-textarea"
                      placeholder={
                        isRecording
                          ? i18t('recording')
                          : isTranscribing
                            ? i18t('transcribing')
                            : t.descPlaceholder
                      }
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={3}
                    />
                    <button
                      className={`mic-btn ${isRecording ? 'recording' : ''}`}
                      style={{ position: 'absolute', right: '12px', bottom: '12px' }}
                      onClick={handleVoiceInput}
                      disabled={isTranscribing}
                      title={
                        isRecording
                          ? 'Tap to stop recording'
                          : isTranscribing
                            ? 'Transcribing...'
                            : 'Tap to speak'
                      }
                    >
                      {isRecording
                        ? <MicOff size={18} />
                        : isTranscribing
                          ? <span className="mic-transcribing-dot" />
                          : <Mic size={18} />
                      }
                    </button>
                  </div>
                  {isRecording && <p style={{ fontSize: '12px', color: 'var(--red)', fontWeight: 700, marginTop: '4px' }}>{i18t('recording')}</p>}
                </div>

                <div className="form-group contact-field-group">

                  <label className="form-label contact-label">
                    <span className="contact-label-text">
                      {t.contactLabel}
                    </span>
                    <span className="contact-required-star">*</span>
                  </label>

                  <div className="contact-input-wrap">

                    {/* Phone icon on left */}
                    <div className="contact-input-icon">
                      📞
                    </div>

                    <input
                      type="tel"
                      className="form-input contact-input"
                      placeholder={t.contactPlaceholder}
                      value={formData.contact}
                      onChange={e => setFormData({
                        ...formData,
                        contact: e.target.value
                      })}
                      maxLength={60}
                    />

                    {/* Character count on right */}
                    {formData.contact.length > 0 && (
                      <div className="contact-char-count">
                        {formData.contact.length}/60
                      </div>
                    )}

                  </div>

                  {/* Hint text below */}
                  <div className="contact-hint-row">
                    <span className="contact-hint-icon">ℹ️</span>
                    <span className="contact-hint-text">
                      {t.contactHint}
                    </span>
                  </div>

                </div>

                <div className="form-group">
                  <label className="form-label">{t.adLang}</label>
                  <div className="lang-pills">
                    {AD_LANGS.map(lang => (
                      <button key={lang.code} className={`lang-pill ${formData.adLanguage === lang.code ? 'sel' : ''}`} onClick={() => setFormData({ ...formData, adLanguage: lang.code })}>
                        {lang.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button className="generate-btn" onClick={handleGenerate}>
                  {editingPosterId ? t.regenerate : t.generate}
                </button>
              </div>
            </div>
          </div>

          <section className="howto-section">
            <div className="howto-bg-orb howto-orb-1" />
            <div className="howto-bg-orb howto-orb-2" />
            <div className="howto-inner">
              <div className="howto-header">
                <div className="howto-header-badge">
                  {i18t('howToBadge')}
                </div>
                <h2 className="howto-title">{i18t('howToTitle')}</h2>
                <p className="howto-subtitle">
                  {i18t('noDesignSkills')}
                </p>
              </div>
              <div className="howto-steps">
                <div className="howto-step">
                  <div className="howto-step-top">
                    <div className="howto-step-num-wrap">
                      <div className="howto-step-num">01</div>
                      <div className="howto-step-ring" />
                    </div>
                    <div className="howto-step-icon-wrap howto-icon-purple">📸</div>
                  </div>
                  <div className="howto-step-body">
                    <div className="howto-step-tag">{i18t('step1Tag')}</div>
                    <div className="howto-step-title">{i18t('uploadTitle')}</div>
                    <div className="howto-step-desc">
                      {i18t('uploadDesc')}
                    </div>
                  </div>
                  <div className="howto-step-glow howto-glow-purple" />
                </div>
                <div className="howto-arrow">←</div>
                <div className="howto-step">
                  <div className="howto-step-top">
                    <div className="howto-step-num-wrap">
                      <div className="howto-step-num">02</div>
                      <div className="howto-step-ring" />
                    </div>
                    <div className="howto-step-icon-wrap howto-icon-gold">🌍</div>
                  </div>
                  <div className="howto-step-body">
                    <div className="howto-step-tag">{i18t('step2Tag')}</div>
                    <div className="howto-step-title">{i18t('generateTitle')}</div>
                    <div className="howto-step-desc">
                      {i18t('generateDesc')}
                    </div>
                  </div>
                  <div className="howto-step-glow howto-glow-gold" />
                </div>
                <div className="howto-arrow">←</div>
                <div className="howto-step">
                  <div className="howto-step-top">
                    <div className="howto-step-num-wrap">
                      <div className="howto-step-num">03</div>
                      <div className="howto-step-ring" />
                    </div>
                    <div className="howto-step-icon-wrap howto-icon-green">✅</div>
                  </div>
                  <div className="howto-step-body">
                    <div className="howto-step-tag">{i18t('step3Tag')}</div>
                    <div className="howto-step-title">{i18t('shareTitle')}</div>
                    <div className="howto-step-desc">
                      {i18t('shareDesc')}
                    </div>
                  </div>
                  <div className="howto-step-glow howto-glow-green" />
                </div>
              </div>
            </div>
          </section>

          <Footer />
        </div>
      )}

      {/* ⚙️ GENERATING VIEW */}
      {view === 'generating' && (
        <div className="generating-screen">
          <div className="gen-logo-wrap">
            <div className="gen-ring"></div>
            <div className="gen-inner">MM</div>
          </div>
          <h2 className="gen-title">{t.generating}</h2>
          <p style={{ color: 'var(--soft)', marginBottom: '40px' }}>AI Magic in Progress...</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div className="gen-step" style={{ animationDelay: '0s' }}>
              <Search className="text-purple-mid" size={20} />
              <span className="gen-step-text">🔍 Analyzing product details...</span>
              <CheckCircle className="text-green" size={16} />
            </div>
            <div className="gen-step" style={{ animationDelay: '0.6s' }}>
              <Edit className="text-purple-mid" size={20} />
              <span className="gen-step-text">✍️ Writing marketing content...</span>
              <CheckCircle className="text-green" size={16} />
            </div>
            <div className="gen-step" style={{ animationDelay: '1.2s' }}>
              <Globe className="text-purple-mid" size={20} />
              <span className="gen-step-text">🌍 Translating to {getLangLabel(formData.adLanguage)}...</span>
              <CheckCircle className="text-green" size={16} />
            </div>
            <div className="gen-step" style={{ animationDelay: '1.8s' }}>
              <Sparkles className="text-purple-mid" size={20} />
              <span className="gen-step-text">🎨 Designing royal layout...</span>
            </div>
          </div>

          <div className="gen-progress-bg">
            <div className="gen-progress-fill" style={{ width: '85%', animation: 'shimmer 2s infinite linear' }}></div>
          </div>
        </div>
      )}

      {/* 🖼️ PREVIEW VIEW */}
      {view === 'preview' && (
        <div className="page">
          <button className="preview-back-btn" onClick={() => setView('dashboard')}>
            <span className="preview-back-arrow">←</span>
            <span>{i18t('backToHome')}</span>
          </button>

          <div className="preview-layout">
            <div ref={posterRef}>
              <div
                id="poster-container"
                className="poster-card-clickable"
                onClick={() => setPosterZoomed(true)}
                title="Click to enlarge"
              >
                <PosterRenderer poster={generatedPoster} />
              </div>
            </div>
            <div className="poster-zoom-hint"><ZoomIn size={14} /> Click to Enlarge</div>

            <div className="actions-panel">
              <h3 style={{ fontFamily: 'Playfair Display', marginBottom: '20px' }}>{t.editPoster}</h3>

              <div className="form-group">
                <label className="form-label">Headline</label>
                <div className="edit-box" style={{ padding: '8px 16px', minHeight: 'auto' }}>
                  <input
                    type="text"
                    className="form-input edit-input"
                    style={{ border: 'none', background: 'transparent', padding: 0 }}
                    value={generatedPoster?.headline || ''}
                    onChange={e => setGeneratedPoster(prev =>
                      ({ ...prev, headline: e.target.value })
                    )}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">{i18t('marketingTagline')}</label>
                <div className="edit-box">
                  <textarea className="form-textarea" style={{ border: 'none', background: 'transparent' }} value={generatedPoster?.tagline || ''} onChange={(e) => setGeneratedPoster({ ...generatedPoster, tagline: e.target.value })} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">{i18t('socialCaption')}</label>
                <div className="edit-box">
                  <textarea className="form-textarea" style={{ border: 'none', background: 'transparent' }} value={generatedPoster?.caption || ''} onChange={(e) => setGeneratedPoster({ ...generatedPoster, caption: e.target.value })} rows={4} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Urgency Text</label>
                <div className="edit-box" style={{ padding: '8px 16px', minHeight: 'auto' }}>
                  <input
                    type="text"
                    className="form-input edit-input"
                    style={{ border: 'none', background: 'transparent', padding: 0 }}
                    value={generatedPoster?.urgencyText || ''}
                    onChange={e => setGeneratedPoster(prev =>
                      ({ ...prev, urgencyText: e.target.value })
                    )}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">CTA / Button text</label>
                <div className="edit-box" style={{ padding: '8px 16px', minHeight: 'auto' }}>
                  <input
                    type="text"
                    className="form-input edit-input edit-input-readonly"
                    style={{ border: 'none', background: 'transparent', padding: 0 }}
                    value={generatedPoster?.cta || ''}
                    readOnly
                  />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '32px' }}>
                <button className="generate-btn" style={{ background: 'var(--green)' }} onClick={handleDone}>
                  {t.done}
                </button>
                <button className="regen-btn" onClick={() => setView('dashboard')}>
                  {i18t('regenerate')}
                </button>
              </div>
            </div>
          </div>

          {posterZoomed && (
            <div className="poster-zoom-overlay" onClick={() => setPosterZoomed(false)}>
              <div className="poster-zoom-modal" onClick={e => e.stopPropagation()}>
                <button className="poster-zoom-close" onClick={() => setPosterZoomed(false)}><X size={18} /></button>
                <div className="poster-card-zoomed">
                  <PosterRenderer poster={generatedPoster} />
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 🕒 HISTORY VIEW */}
      {view === 'history' && (
        <div className="page" style={{ maxWidth: '1200px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
            <div>
              <h1 style={{ fontFamily: 'Playfair Display', fontSize: '32px' }}>{t.historyTitle}</h1>
              <p style={{ color: 'var(--soft)' }}>{posters.length} {i18t('postersCreated')}</p>
            </div>
            <button className="generate-btn" style={{ width: 'auto', padding: '12px 24px' }} onClick={() => { resetForm(); setView('dashboard'); }}>
              <Plus size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} /> {i18t('createFirst')}
            </button>
          </div>

          <div style={{ position: 'relative', marginBottom: '32px' }}>
            <Search style={{ position: 'absolute', left: '16px', top: '14px', color: 'var(--muted)' }} size={20} />
            <input type="text" className="form-input" style={{ paddingLeft: '48px' }} placeholder={i18t('searchPosters')} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          </div>

          {isLoadingHistory ? (
            <div className="history-loading-wrap">
              <div className="hist-spinner" />
              <p className="hist-loading-txt">
                Loading your posters...
              </p>
            </div>
          ) : historyError ? (
            <div className="history-error-wrap">
              <span className="hist-error-icon">⚠️ </span>
              <p className="hist-error-title">
                Could not load history
              </p>
              <p className="hist-error-sub">
                {historyError}
              </p>
              <button
                className="hist-retry-btn"
                onClick={fetchPosterHistory}
              >
                🔄 Try Again
              </button>
            </div>
          ) : filteredPosters.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px' }}>
              <div style={{ fontSize: '64px', marginBottom: '16px' }}>📋</div>
              <h3>{t.historyEmpty}</h3>
            </div>
          ) : (
            <div className="history-grid">
              {filteredPosters.map(p => (
                <div key={p.id} className="history-card">
                  <div className="hc-banner hc-top" style={{ background: p.color }}>
                    <span className="hc-name">{p.productName}</span>
                    <button
                      className="hc-delete-btn"
                      onClick={() => handleDeleteClick(p.id, p.productName)}
                      title="Delete poster"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                        <path d="M10 11v6" />
                        <path d="M14 11v6" />
                        <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
                      </svg>
                    </button>
                    <span style={{ fontSize: '10px', background: 'rgba(255,255,255,0.2)', padding: '2px 8px', borderRadius: '10px' }}>{p.langLabel}</span>
                  </div>
                  <div className="hc-body">
                    <p style={{ fontWeight: 800, color: 'var(--p3)', fontSize: '18px', marginBottom: '8px' }}>{p.price}</p>
                    <p style={{ fontSize: '12px', color: 'var(--soft)', marginBottom: '16px' }}>{p.description}</p>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        className="hc-edit-btn"
                        onClick={() => {
                          setFormData({
                            image: p.image,
                            productName: p.productName,
                            price: p.price.replace('₹', ''),
                            description: p.description,
                            adLanguage: p.adLanguage,
                            contact: p.contact || '',  // ← ADD THIS
                          });
                          setEditingPosterId(p.id);
                          setView('dashboard');
                          window.scrollTo(0, 0);
                        }}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M11 4H4a2 2 0 00-2 2v14
                            a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                          <path d="M18.5 2.5a2.121 2.121 0 013 3
                            L12 15l-4 1 1-4 9.5-9.5z"/>
                        </svg>
                        {i18t('edit')}
                      </button>
                      <button className="nav-btn" style={{ flex: 1, background: 'var(--grad-royal)', color: 'white', fontSize: '12px' }} onClick={() => {
                        setGeneratedPoster(p);
                        setShareModalOpen(true);
                      }}>
                        {i18t('share')}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 🗑️ DELETE CONFIRMATION MODAL */}
      {deleteConfirmId && (
        <div className="delete-overlay" onClick={handleDeleteCancel}>
          <div className="delete-modal" onClick={e => e.stopPropagation()}>
            <div className="delete-modal-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#EF4444"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                <path d="M10 11v6" />
                <path d="M14 11v6" />
                <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
              </svg>
            </div>
            <h3 className="delete-modal-title">{i18t('deletePoster')}</h3>
            <p className="delete-modal-body">
              {i18t('deleteConfirmMsg')}
              <strong> "{deleteConfirmName}"</strong>?
              <br />
              <span className="delete-modal-warn">{i18t('deleteWarning')}</span>
            </p>
            <div className="delete-modal-actions">
              <button className="delete-cancel-btn" onClick={handleDeleteCancel} disabled={isDeleting}>
                {i18t('cancel')}
              </button>
              <button className="delete-confirm-btn" onClick={handleDeleteConfirm} disabled={isDeleting}>
                {isDeleting ? (
                  <>
                    <span className="delete-spinner" />
                    Deleting...
                  </>
                ) : (
                  <>🗑️ {i18t('confirmDelete')}</>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 📤 SHARE MODAL */}
      {shareModalOpen && (
        <div className="modal-overlay">
          <div className="share-modal">
            <button className="upload-remove" style={{ background: 'var(--p6)', color: 'var(--p3)' }} onClick={() => setShareModalOpen(false)}>
              <X size={18} />
            </button>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '48px', marginBottom: '12px' }}>🎉</div>
              <h2 className="modal-title">{t.posterReady}</h2>
            </div>

            <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border)', marginBottom: '24px', transform: 'scale(0.8)' }}>
              {/* Mini Mock Poster */}
              <div style={{ background: generatedPoster.color, padding: '12px', color: 'white' }}>
                <p style={{ fontWeight: 800 }}>{generatedPoster.productName}</p>
              </div>
              <div style={{ padding: '12px' }}>
                <p style={{ fontWeight: 800, color: 'var(--p3)' }}>{generatedPoster.price}</p>
                <p style={{ fontSize: '12px' }}>{generatedPoster.tagline}</p>
              </div>
            </div>

            <div className="share-grid">
              <button className="share-btn" style={{ background: '#25D366' }} onClick={shareWhatsApp}>
                <MessageCircle size={20} /> {t.shareWhatsapp}
              </button>
              <button className="share-btn" style={{ background: '#1877F2' }} onClick={shareFacebook}>
                <Facebook size={20} /> {t.shareFacebook}
              </button>
              <button className="share-btn" style={{ background: 'linear-gradient(45deg,#f09433,#dc2743,#bc1888)' }} onClick={shareInstagram}>
                <Instagram size={20} /> {t.shareInstagram}
              </button>
              <button className="share-btn" style={{ background: 'white', color: 'var(--dark)', border: '2px solid var(--border)' }} onClick={downloadPosterPDF} disabled={isDownloading}>
                <Download size={20} /> {isDownloading ? 'Preparing...' : t.download}
              </button>
            </div>

            <button className="generate-btn" style={{ marginTop: '24px', background: 'var(--p1)' }} onClick={() => {
              setShareModalOpen(false);
              setView('dashboard');
              resetForm();
            }}>
              {t.done}
            </button>
          </div>
        </div>
      )}

      {/* 💬 CHATBOT */}
      <button className="chat-fab" onClick={() => setChatOpen(!chatOpen)}>
        {chatOpen ? <X size={28} /> : <MessageCircle size={28} />}
      </button>

      {chatOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Smartphone size={20} />
              <span className="chat-title">{t.chatTitle}</span>
            </div>
            <button style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }} onClick={() => setChatOpen(false)}>
              <X size={18} />
            </button>
          </div>
          <div className="chat-messages">
            {chatMessages.map((msg, index) => (
              <div
                key={index}
                className={
                  msg.role === 'user'
                    ? 'chat-msg chat-msg-user'
                    : 'chat-msg chat-msg-assistant'
                }
              >
                <div className="chat-bubble">
                  {msg.text}
                </div>
                <span className="chat-time">
                  {msg.time}
                </span>
              </div>
            ))}

            {/* Loading indicator */}
            {isChatLoading && (
              <div className="chat-msg chat-msg-assistant">
                <div className="chat-bubble chat-typing">
                  <span className="chat-dot" />
                  <span className="chat-dot" />
                  <span className="chat-dot" />
                </div>
              </div>
            )}

            {/* Auto scroll anchor */}
            <div ref={chatEndRef} />
          </div>
          <div style={{ padding: '12px', borderTop: '1px solid var(--border)', display: 'flex', gap: '8px' }}>
            <input
              type="text"
              className="form-input"
              style={{ padding: '8px 12px' }}
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  handleChatSend()
                }
              }}
              disabled={isChatLoading}
              placeholder={
                isChatLoading
                  ? 'AI is thinking...'
                  : 'Ask me anything...'
              }
            />
            <button
              className="mic-btn chat-send-btn"
              style={{ width: '40px', height: '40px' }}
              onClick={handleChatSend}
              disabled={isChatLoading || !chatInput.trim()}
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      )}

      {/* 🔔 TOAST */}
      {toast && (
        <div className="toast">
          <div className={`toast-bar ${toast.type === 'error' ? 'error' : 'success'}`}></div>
          <span style={{ fontSize: '14px', fontWeight: 600 }}>{toast.message}</span>
          {toast.type === 'success' ? <CheckCircle size={18} style={{ color: 'var(--green)' }} /> : <Info size={18} style={{ color: 'var(--p4)' }} />}
        </div>
      )}
    </div>
  );
}

export default function App() {

  const [isLoggedIn, setIsLoggedIn] =
    useState(false)
  const [loginEmail, setLoginEmail] =
    useState('')
  const [loginPassword, setLoginPassword] =
    useState('')
  const [loginError, setLoginError] =
    useState('')
  const [isLoading, setIsLoading] =
    useState(false)

  const handleLogin = () => {
    setLoginError('')
    setIsLoading(true)
    setTimeout(() => {
      if (
        loginEmail === 'demo@marketmitra.com'
        && loginPassword === 'Demo@123'
      ) {
        setIsLoggedIn(true)
        setIsLoading(false)
      } else {
        setLoginError(
          'Invalid email or password.'
        )
        setIsLoading(false)
      }
    }, 800)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setLoginEmail('')
    setLoginPassword('')
    setLoginError('')
  }

  if (isLoggedIn) {
    return (
      <MainApp signOut={handleLogout} />
    )
  }

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family:
            'Noto Sans', 'Plus Jakarta Sans',
            system-ui, sans-serif;
        }

        .auth-page-wrap {
          display: flex;
          flex-direction: row;
          min-height: 100vh;
          height: 100vh;
          overflow: hidden;
        }

        /* ── LEFT PANEL ── */
        .auth-left-panel {
          width: 52%;
          min-height: 100vh;
          background: linear-gradient(
            145deg,
            #1A0040 0%,
            #2D0070 35%,
            #4C1D95 65%,
            #6B21A8 100%
          );
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 60px 56px;
          position: relative;
          overflow: hidden;
        }

        .auth-logo-mark {
          width: 72px;
          height: 72px;
          background: linear-gradient(
            135deg, #D4AF37, #B8860B
          );
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 32px;
          box-shadow: 0 8px 32px rgba(212,175,55,0.40);
          transform: rotate(-4deg);
        }

        .auth-logo-icon {
          font-size: 36px;
          font-weight: 900;
          color: #1A0040;
          font-family: 'Noto Sans Devanagari', sans-serif;
          transform: rotate(4deg);
          display: block;
        }

        .auth-brand-name {
          font-size: 52px;
          font-weight: 900;
          color: white;
          letter-spacing: -1px;
          line-height: 1.1;
          margin: 0 0 12px;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .auth-brand-accent {
          color: #D4AF37;
        }

        .auth-brand-tagline {
          font-size: 18px;
          color: rgba(255,255,255,0.75);
          line-height: 1.6;
          margin: 0 0 48px;
          font-weight: 400;
        }

        .auth-left-seal {
          display: inline-block;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
          color: #D4AF37;
          border: 1px solid rgba(212,175,55,0.40);
          padding: 6px 14px;
          border-radius: 4px;
          width: fit-content;
          margin-bottom: 10px;
        }

        .auth-left-footer {
          font-size: 13px;
          color: rgba(255,255,255,0.45);
          margin: 0;
        }

        .auth-deco-circle-1 {
          position: absolute;
          top: -80px;
          right: -80px;
          width: 320px;
          height: 320px;
          border-radius: 50%;
          background: rgba(212,175,55,0.06);
          pointer-events: none;
        }

        .auth-deco-circle-2 {
          position: absolute;
          bottom: -120px;
          left: -60px;
          width: 400px;
          height: 400px;
          border-radius: 50%;
          background: rgba(255,255,255,0.03);
          pointer-events: none;
        }

        .auth-deco-paisley {
          position: absolute;
          bottom: 80px;
          right: 40px;
          font-size: 120px;
          color: rgba(212,175,55,0.06);
          pointer-events: none;
          line-height: 1;
          transform: rotate(15deg);
        }

        /* ── RIGHT PANEL ── */
        .auth-right-panel {
          width: 48%;
          height: 100vh;
          background: #FAFAFA;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 0 40px;
          position: relative;
          overflow-y: auto;
        }

        .auth-box {
          width: 100%;
          max-width: 420px;
          margin: 0 auto;
        }

        .auth-box-header {
          text-align: center;
          margin-bottom: 32px;
        }

        .auth-box-title {
          font-size: 32px;
          font-weight: 800;
          color: #1A0040;
          margin: 0 0 8px;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .auth-box-subtitle {
          font-size: 14px;
          color: #6B7280;
          margin: 0;
        }

        .auth-login-card {
          background: white;
          border-radius: 16px;
          border: 1px solid rgba(107,33,168,0.12);
          box-shadow:
            0 4px 24px rgba(107,33,168,0.08),
            0 1px 4px rgba(0,0,0,0.04);
          padding: 32px;
          width: 100%;
        }

        .auth-field {
          margin-bottom: 20px;
        }

        .auth-field label {
          display: block;
          font-size: 13px;
          font-weight: 600;
          color: #374151;
          margin-bottom: 6px;
        }

        .auth-field input {
          width: 100%;
          padding: 12px 16px;
          border: 1.5px solid #E5E7EB;
          border-radius: 10px;
          font-size: 15px;
          color: #111827;
          outline: none;
          transition: border-color 0.2s;
          font-family: 'Noto Sans', sans-serif;
          background: #FAFAFA;
        }

        .auth-field input:focus {
          border-color: #6B21A8;
          background: white;
          box-shadow: 0 0 0 3px rgba(107,33,168,0.08);
        }

        .auth-demo-hint {
          font-size: 11px;
          color: #9CA3AF;
          margin-top: 4px;
          font-style: italic;
        }

        .auth-error {
          background: #FEF2F2;
          border: 1px solid #FECACA;
          color: #DC2626;
          padding: 10px 14px;
          border-radius: 8px;
          font-size: 13px;
          margin-bottom: 16px;
          text-align: center;
        }

        .auth-signin-btn {
          width: 100%;
          padding: 14px;
          background: linear-gradient(
            135deg, #6B21A8, #4C1D95
          );
          color: white;
          border: none;
          border-radius: 10px;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
          font-family: 'Plus Jakarta Sans', sans-serif;
          margin-top: 8px;
          letter-spacing: 0.3px;
        }

        .auth-signin-btn:hover {
          background: linear-gradient(
            135deg, #7C3AED, #5B21B6
          );
          transform: translateY(-1px);
          box-shadow: 0 8px 24px rgba(107,33,168,0.35);
        }

        .auth-signin-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none;
        }

        .auth-card-footer {
          text-align: center;
          margin-top: 20px;
          font-size: 12px;
          color: #9CA3AF;
        }

        .auth-card-footer span {
          color: #D4AF37;
          font-weight: 700;
        }

        .auth-trust-badges {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 24px;
          padding: 10px 20px;
          background: white;
          border-radius: 30px;
          border: 1px solid rgba(107,33,168,0.10);
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
        }

        .auth-trust-item {
          font-size: 12px;
          font-weight: 600;
          color: #6B7280;
          white-space: nowrap;
        }

        .auth-trust-divider {
          color: #D1D5DB;
        }

        @media (max-width: 768px) {
          .auth-page-wrap {
            flex-direction: column;
          }
          .auth-left-panel {
            display: none;
          }
          .auth-right-panel {
            width: 100%;
            padding: 40px 20px;
          }
        }
      `}</style>
      <div className="auth-page-wrap">

        {/* LEFT PANEL */}
        <div className="auth-left-panel">
          <div className="auth-logo-mark">
            <span className="auth-logo-icon">म</span>
          </div>
          <div>
            <h1 className="auth-brand-name">
              Market<span className="auth-brand-accent">
                Mitra
              </span>
            </h1>
            <p className="auth-brand-tagline">
              AI-Powered Marketing for<br />
              Indian Small Businesses
            </p>
          </div>
          <div>
            <span className="auth-left-seal">
              🇮🇳 VOCAL FOR LOCAL
            </span>
            <p className="auth-left-footer">
              Trusted by small business owners across India
            </p>
          </div>
          <div className="auth-deco-circle-1" />
          <div className="auth-deco-circle-2" />
          <div className="auth-deco-paisley">❃</div>
        </div>

        {/* RIGHT PANEL */}
        <div className="auth-right-panel">
          <div className="auth-box">

            <div className="auth-box-header">
              <h2 className="auth-box-title">
                Welcome Back
              </h2>
              <p className="auth-box-subtitle">
                Sign in to create your AI marketing posters
              </p>
            </div>

            <div className="auth-login-card">

              {loginError && (
                <div className="auth-error">
                  {loginError}
                </div>
              )}

              <div className="auth-field">
                <label>Email</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={loginEmail}
                  onChange={e =>
                    setLoginEmail(e.target.value)
                  }
                />
                <p className="auth-demo-hint">
                  Demo: demo@marketmitra.com
                </p>
              </div>

              <div className="auth-field">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={loginPassword}
                  onChange={e =>
                    setLoginPassword(e.target.value)
                  }
                />
                <p className="auth-demo-hint">
                  Demo: Demo@123
                </p>
              </div>

              <button
                className="auth-signin-btn"
                onClick={handleLogin}
                disabled={isLoading}
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
              </button>

              <div className="auth-card-footer">
                Powered by{' '}
                <span>MarketMitra AI</span> 🇮🇳
              </div>

            </div>

            <div className="auth-trust-badges">
              <span className="auth-trust-item">
                🔒 Secure Login
              </span>
              <span className="auth-trust-divider">•</span>
              <span className="auth-trust-item">
                ☁️ AWS Powered
              </span>
              <span className="auth-trust-divider">•</span>
              <span className="auth-trust-item">
                🇮🇳 Made in India
              </span>
            </div>

          </div>
        </div>

      </div>
    </>
  )
}
