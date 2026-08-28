/* Madar — SVG icon set. Returns inline SVG markup by name. */
window.MADAR_ICONS = (function () {
  'use strict';
  var s = function (p) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>'; };
  return {
    shield: s('<path d="M12 3 5 6v5c0 4 3 7 7 9 4-2 7-5 7-9V6l-7-3z"/><path d="m9 12 2 2 4-4"/>'),
    ai: s('<rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 3v2M15 3v2M9 19v2M15 19v2M3 9h2M3 15h2M19 9h2M19 15h2"/><circle cx="12" cy="12" r="2.4"/>'),
    data: s('<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3 3 7 3s7-1.3 7-3"/>'),
    code: s('<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16"/>'),
    web: s('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'),
    mobile: s('<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>'),
    cloud: s('<path d="M7 18a4 4 0 0 1 0-8 5 5 0 0 1 9.6-1.5A3.5 3.5 0 0 1 17 18H7z"/>'),
    devops: s('<path d="M4 7h10M4 12h7M4 17h12"/><circle cx="19" cy="7" r="1.6"/><circle cx="16" cy="12" r="1.6"/><circle cx="20" cy="17" r="1.6"/>'),
    iot: s('<circle cx="12" cy="12" r="2.5"/><path d="M7.5 7.5a6 6 0 0 0 0 9M16.5 7.5a6 6 0 0 1 0 9M4.5 4.5a10 10 0 0 0 0 15M19.5 4.5a10 10 0 0 1 0 15"/>'),
    net: s('<circle cx="12" cy="5" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><path d="M12 7v4M11 12 6.5 16M13 12l4.5 4"/>'),
    uiux: s('<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18M8 21l4-3 4 3"/><circle cx="7" cy="6.5" r=".6" fill="currentColor"/>'),
    content: s('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>'),
    market: s('<path d="M4 20V10M10 20V4M16 20v-7M22 20V13"/>'),
    pm: s('<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9h16M9 4v16"/>'),
    soc: s('<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M3 8h18M7 21h10"/><path d="M7 12l2 2 3-3"/>'),
    flag: s('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
    research: s('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
    bulb: s('<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>'),
    users: s('<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0M16 6.5a3 3 0 0 1 0 5.8M17 19a5.5 5.5 0 0 0-3-4.9"/>'),
    email: s('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
    github: s('<path d="M9 19c-4 1.5-4-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.7 11.7 0 0 0-6 0C6.7 2.3 5.7 2.6 5.7 2.6a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.3 9c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>'),
    linkedin: s('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4M11 10v7"/>'),
    twitter: s('<path d="M4 4l7 9-7 7h2.5L13 14l5 6h3l-7.3-9.7L20.5 4H18l-4.6 5.8L8 4z"/>'),
    youtube: s('<rect x="3" y="6" width="18" height="12" rx="3"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>'),
    instagram: s('<rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.4"/><circle cx="17" cy="7" r=".6" fill="currentColor"/>'),
    tiktok: s('<path d="M14 4c.4 2.3 1.8 3.9 4 4.1v3c-1.5 0-2.9-.5-4-1.3V15a5 5 0 1 1-5-5c.3 0 .7 0 1 .1v3.1a2 2 0 1 0 1 3.8V4h3z"/>'),
    telegram: s('<path d="M21 5 3 12l5 2 2 5 3-3 4 3 4-12zM8.5 13.5 18 7"/>'),
    link: s('<path d="M10 13a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7L12 5"/><path d="M14 11a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7L12 19"/>'),
    arrow: s('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    map: s('<path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>')
  };
})();
