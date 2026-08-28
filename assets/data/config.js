/* Madar — site configuration
 * Fill these in with real values before going public.
 * Empty strings are intentionally hidden from the UI (no fake links).
 */
window.MADAR_CONFIG = {
  // Contact form endpoint. Replace with your backend / Formspree / serverless URL.
  // Left empty — the standalone contact form section was removed; the Join form is external.
  CONTACT_ENDPOINT: '',

  // Organization-level public links. Only set the ones you actually have.
  org: {
    email: 'edubridge.tech@gmail.com',
    linkedin: 'https://www.linkedin.com/company/mdr-org',
    github: 'https://github.com/Mdr-Acadmy',
    twitter: '',                                  // X account pending creation
    youtube: '',
    instagram: '',
    tiktok: 'https://www.tiktok.com/@sh3_'
  },

  // External CTAs (provided in brief).
  formsJoin: 'https://forms.gle/mDvixueEe8vL9P8j6',   // "كن جزءاً من مدار" -> Google Form
  telegramJoin: 'https://t.me/mdr_Tech',             // "انظم إلى مدار" -> Telegram channel

  // Known project repositories (provided in brief).
  projectRepos: {
    purpleops: 'https://github.com/ish3-is/R-MPurpleOps-Pro',
    'rm-sentinel': 'https://github.com/ish3-is/RM_Sentinel',
    'enterprise-soc-lab': 'https://github.com/ish3-is/Wazuh-SIEM-SOC-Lab',
    ueba: 'https://github.com/ish3-is/R-M-UEBA-AI-Engine',
    'mr-soc': 'https://github.com/ish3-is/MR-SOC---DualShield'
  },

  // Brand styling for the "Technology Stack" section (color + short badge).
  // Colorless/notable tools get a neutral purple badge; recognizable brands get their hue.
  stackMeta: {
    'Python': { color: '#3776AB', short: 'Py' },
    'Streamlit': { color: '#FF4B4B', short: 'St' },
    'Wazuh': { color: '#0AB6C9', short: 'Wz' },
    'Velociraptor': { color: '#2E7D32', short: 'Vr' },
    'OpenSearch': { color: '#9D5BFF', short: 'OS' },
    'MITRE ATT&CK': { color: '#C8102E', short: 'MA' },
    'TheHive': { color: '#F5A623', short: 'TH' },
    'Grafana': { color: '#F46800', short: 'Gr' },
    'Telegram': { color: '#229ED9', short: 'Tg' },
    'Linux': { color: '#FCC624', short: 'Lx' },
    'Windows': { color: '#0078D4', short: 'Wi' },
    'VirtualBox': { color: '#1C6DB9', short: 'VB' },
    'Random Forest': { color: '#6A23A8', short: 'RF' },
    'SIEM': { color: '#9d4edd', short: 'SI' },
    'SOAR': { color: '#7b2cbf', short: 'SO' },
    'EDR': { color: '#7b2cbf', short: 'ED' },
    'UEBA': { color: '#b39ddb', short: 'UB' }
  }
};
