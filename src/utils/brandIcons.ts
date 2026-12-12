// Authentic full-color brand SVG icons (no monochrome placeholders)

export const brandSvgs: Record<string, string> = {
  azure: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="az-a" x1="11.2" y1="2.2" x2="5.4" y2="20.4" gradientUnits="userSpaceOnUse">
        <stop stop-color="#114A8B"/>
        <stop offset="1" stop-color="#0669BC"/>
      </linearGradient>
      <linearGradient id="az-b" x1="14.5" y1="11.8" x2="12.7" y2="12.4" gradientUnits="userSpaceOnUse">
        <stop stop-color="#000000" stop-opacity="0.3"/>
        <stop offset="0.07" stop-color="#000000" stop-opacity="0.2"/>
        <stop offset="0.32" stop-color="#000000" stop-opacity="0.1"/>
        <stop offset="1" stop-color="#000000" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="az-c" x1="12.1" y1="2.2" x2="18.6" y2="20.6" gradientUnits="userSpaceOnUse">
        <stop stop-color="#3CCBF4"/>
        <stop offset="1" stop-color="#2892DF"/>
      </linearGradient>
    </defs>
    <path d="M8.93 2.1h5.86l-6.08 18.01a.93.93 0 0 1-.88.64H2.93a.93.93 0 0 1-.88-1.23L8.05 2.74a.93.93 0 0 1 .88-.64Z" fill="url(#az-a)"/>
    <path d="M17.34 14.37H8.06a.43.43 0 0 0-.3.74l5.96 5.56a.93.93 0 0 0 .63.25h5.25l-2.26-6.55Z" fill="#0078D4"/>
    <path d="M8.93 2.1a.92.92 0 0 0-.89.65L2.06 19.51a.93.93 0 0 0 .88 1.24h5.03a1 1 0 0 0 .77-.66l1.2-3.54 4.28 3.99a.95.95 0 0 0 .6.22h5.22l-2.29-6.39h-6.67l4.12-12.27H8.93Z" fill="url(#az-b)"/>
    <path d="M15.95 2.74a.93.93 0 0 0-.88-.64H9.01a.93.93 0 0 1 .88.64l6 17.78a.93.93 0 0 1-.88 1.23h6.06a.93.93 0 0 0 .88-1.23L15.95 2.74Z" fill="url(#az-c)"/>
  </svg>`,

  azuredevops: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 5.4v12.8l-5 4.1-7.8-2.8v2.8l-5.2-6.8 14.5-1.1V5.7L22 5.4Z" fill="#0078D7"/>
    <path d="M22 5.4 10.6 1.7v3L4.4 6.5 2 9.7v6l3.2 1.4V9.3l12.4-2.8L22 5.4Z" fill="#50E6FF"/>
  </svg>`,

  aws: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7.3 11.4c0 .3.04.6.1.8.07.2.17.4.3.6.04.07.06.13.06.2 0 .08-.05.16-.15.24l-.52.34a.36.36 0 0 1-.2.07c-.08 0-.16-.04-.24-.11a2.6 2.6 0 0 1-.3-.38 4.4 4.4 0 0 1-.24-.47c-.62.74-1.41 1.1-2.36 1.1-.67 0-1.2-.19-1.6-.57-.39-.38-.58-.9-.58-1.54 0-.68.24-1.23.73-1.64.49-.42 1.14-.62 1.97-.62.27 0 .55.02.85.06.3.04.6.1.92.17v-.58c0-.61-.13-1.03-.38-1.28-.26-.25-.69-.37-1.31-.37-.28 0-.57.03-.87.1-.3.07-.59.16-.87.28l-.28.1a.45.45 0 0 1-.12.02c-.12 0-.17-.08-.17-.25v-.39c0-.13.01-.22.05-.28a.6.6 0 0 1 .23-.17c.28-.14.61-.26 1-.36.4-.1.82-.15 1.26-.15.96 0 1.65.22 2.1.65.44.43.66 1.09.66 1.97v2.6Zm-3.26 1.22c.27 0 .54-.05.83-.15.29-.1.54-.27.76-.51.13-.15.22-.32.27-.51.05-.2.08-.43.08-.7v-.34a6.5 6.5 0 0 0-.74-.13 5.8 5.8 0 0 0-.75-.05c-.54 0-.93.1-1.2.32-.26.22-.39.52-.39.92 0 .38.1.66.3.85.19.2.47.29.84.29Zm6.45.86c-.15 0-.25-.03-.31-.08-.07-.05-.12-.16-.17-.31L8.13 6.9c-.05-.16-.07-.27-.07-.32 0-.13.06-.2.19-.2h.78c.15 0 .26.02.31.08.07.05.12.16.16.31l1.35 5.3 1.25-5.3c.04-.16.09-.27.15-.31a.56.56 0 0 1 .32-.08h.64c.15 0 .26.02.32.08.07.05.12.16.15.31l1.27 5.37 1.38-5.37c.05-.16.1-.27.16-.31a.52.52 0 0 1 .31-.08h.75c.13 0 .2.06.2.2 0 .04 0 .08-.02.13l-.05.2-1.93 6.18c-.05.16-.1.26-.17.31a.52.52 0 0 1-.3.08h-.69c-.15 0-.26-.03-.32-.08-.07-.06-.12-.16-.15-.32l-1.24-5.16-1.24 5.16c-.04.16-.09.27-.15.32-.07.05-.18.08-.32.08Zm10.31.22c-.42 0-.84-.05-1.24-.15-.4-.1-.71-.2-.92-.32-.13-.07-.21-.15-.25-.22a.56.56 0 0 1-.05-.23v-.4c0-.17.07-.25.19-.25.05 0 .09 0 .14.02l.2.08c.28.12.57.22.89.28.32.06.63.1.95.1.5 0 .9-.09 1.17-.27a.86.86 0 0 0 .42-.76.78.78 0 0 0-.22-.56c-.14-.15-.42-.29-.81-.42l-1.16-.36c-.59-.18-1.02-.45-1.29-.81a1.9 1.9 0 0 1-.4-1.16c0-.34.07-.64.22-.89.14-.26.34-.48.58-.66.24-.18.51-.32.83-.41.32-.1.66-.14 1.01-.14.18 0 .36.01.54.03.18.03.35.06.52.09.16.04.31.08.46.13l.33.14a.7.7 0 0 1 .24.2c.05.08.08.17.08.27v.37c0 .17-.07.26-.19.26a.83.83 0 0 1-.3-.1 3.7 3.7 0 0 0-1.54-.31c-.46 0-.82.07-1.07.22-.25.15-.37.39-.37.71 0 .23.08.42.24.57.16.15.46.3.88.44l1.14.36c.58.18.99.44 1.24.77.25.33.37.7.37 1.12 0 .34-.07.66-.21.93-.14.27-.34.51-.58.7-.25.2-.55.35-.89.45-.36.11-.74.17-1.15.17Z" fill="#FFFFFF"/>
    <path d="M20.38 17.13c-2.26 1.67-5.54 2.56-8.36 2.56-3.96 0-7.52-1.46-10.22-3.9-.21-.19-.02-.45.23-.3 2.91 1.7 6.51 2.71 10.23 2.71 2.51 0 5.27-.52 7.81-1.6.38-.16.7.25.31.53Z" fill="#FF9900"/>
    <path d="M21.32 16.06c-.29-.37-1.91-.18-2.64-.09-.22.03-.26-.17-.06-.31 1.29-.91 3.41-.65 3.66-.34.25.31-.07 2.43-1.28 3.45-.18.15-.36.07-.28-.14.27-.68.89-2.21.6-2.57Z" fill="#FF9900"/>
  </svg>`,

  gemini: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gem-g" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#1C7EFF"/>
        <stop offset="38%" stop-color="#4285F4"/>
        <stop offset="70%" stop-color="#9B72CB"/>
        <stop offset="100%" stop-color="#D96570"/>
      </linearGradient>
    </defs>
    <path d="M12 1C12 7.075 16.925 12 23 12C16.925 12 12 16.925 12 23C12 16.925 7.075 12 1 12C7.075 12 12 7.075 12 1Z" fill="url(#gem-g)"/>
  </svg>`,

  googlecloud: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15.7 9.15l1.25-1.25.09-.53a7.17 7.17 0 0 0-12.04 3.44l.5-.07 2.5-.41.2-.2a4.68 4.68 0 0 1 7.5-.98Z" fill="#EA4335"/>
    <path d="M20.38 10.81a7.19 7.19 0 0 0-2.16-3.44l-1.76 1.76a4.69 4.69 0 0 1 1.72 3.74v.47a2.34 2.34 0 0 1 0 4.68H13.5l-.47.48v2.81l.47.47h4.68a5.15 5.15 0 0 0 2.2-9.97Z" fill="#4285F4"/>
    <path d="M8.81 20.78h4.69v-2.76H8.81a2.3 2.3 0 0 1-.97-.21l-.66.2-1.88 1.87-.16.65a5.11 5.11 0 0 0 3.67 1.25Z" fill="#34A853"/>
    <path d="M8.81 10.5a5.15 5.15 0 0 0-3.67 8.77l2.03-2.03a2.34 2.34 0 1 1 3.1-3.1l2.03-2.03a5.13 5.13 0 0 0-3.49-1.61Z" fill="#FBBC05"/>
  </svg>`,

  google: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
  </svg>`,

  microsoft: `<svg viewBox="0 0 23 23" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="10.5" height="10.5" fill="#F25022"/>
    <rect x="11.5" y="0" width="10.5" height="10.5" fill="#7FBA00"/>
    <rect x="0" y="11.5" width="10.5" height="10.5" fill="#00A4EF"/>
    <rect x="11.5" y="11.5" width="10.5" height="10.5" fill="#FFB900"/>
  </svg>`,

  sqlserver: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="12" cy="5.5" rx="8" ry="3" fill="#EF5350"/>
    <path d="M4 5.5v5c0 1.66 3.58 3 8 3s8-1.34 8-3v-5c0 1.66-3.58 3-8 3s-8-1.34-8-3Z" fill="#D32F2F"/>
    <path d="M4 10.5v5c0 1.66 3.58 3 8 3s8-1.34 8-3v-5c0 1.66-3.58 3-8 3s-8-1.34-8-3Z" fill="#B71C1C"/>
    <path d="M4 15.5v3.5c0 1.66 3.58 3 8 3s8-1.34 8-3v-3.5c0 1.66-3.58 3-8 3s-8-1.34-8-3Z" fill="#E53935"/>
    <ellipse cx="12" cy="5.5" rx="6" ry="1.8" fill="#FFCDD2" fill-opacity="0.35"/>
  </svg>`,

  vscode: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.5 2.1 22 4.3v15.4l-4.5 2.2-10-9.1L3.3 16l-1.8-1V9l1.8-1 4.2 3.2 10-9.1Z" fill="#0065A9"/>
    <path d="m17.5 2.1-10 9.1L3.3 8 1.5 9l4.3 3-4.3 3 1.8 1 4.2-3.2 10 9.1V2.1Z" fill="#007ACC"/>
    <path d="M17.5 2.1v19.8l4.5-2.2V4.3l-4.5-2.2Z" fill="#1F9CF0"/>
  </svg>`,

  copilot: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="cop-g" x1="2" y1="4" x2="22" y2="20" gradientUnits="userSpaceOnUse">
        <stop stop-color="#38BDF8"/>
        <stop offset="0.5" stop-color="#818CF8"/>
        <stop offset="1" stop-color="#34D399"/>
      </linearGradient>
    </defs>
    <path d="M12 3C7.2 3 3.5 6.4 3 11v4.5C3 16.9 4.1 18 5.5 18H8v-5.5c0-1.4 1.1-2.5 2.5-2.5h3c1.4 0 2.5 1.1 2.5 2.5V18h2.5c1.4 0 2.5-1.1 2.5-2.5V11c-.5-4.6-4.2-8-9-8Z" fill="url(#cop-g)"/>
    <rect x="6.5" y="11" width="4.5" height="5" rx="1.8" fill="#0F172A"/>
    <rect x="13" y="11" width="4.5" height="5" rx="1.8" fill="#0F172A"/>
    <circle cx="8.75" cy="13.5" r="1" fill="#38BDF8"/>
    <circle cx="15.25" cy="13.5" r="1" fill="#34D399"/>
  </svg>`,

  meta: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="meta-g" x1="2" y1="12" x2="22" y2="12" gradientUnits="userSpaceOnUse">
        <stop stop-color="#0081FB"/>
        <stop offset="0.5" stop-color="#0064E0"/>
        <stop offset="1" stop-color="#0099FF"/>
      </linearGradient>
    </defs>
    <path d="M16.037 6c-1.38 0-2.673.714-3.522 1.897-.107.151-.211.311-.311.478l-.204.353-.204-.353c-.1-.167-.204-.327-.311-.478C10.635 6.714 9.342 6 7.963 6 4.966 6 2.5 8.423 2.5 11.4c0 2.859 2.213 5.215 5.068 5.391a5.617 5.617 0 0 0 3.923-1.894l.509-.597.509.597a5.617 5.617 0 0 0 3.923 1.894c2.855-.176 5.068-2.532 5.068-5.391 0-2.977-2.466-5.4-5.463-5.4zm-8.074 9.176c-2.029-.12-3.606-1.785-3.606-3.776 0-2.083 1.724-3.776 3.822-3.776.993 0 1.93.393 2.585 1.082a5.454 5.454 0 0 1 .715 1.055c.162.336.162.748 0 1.084a5.454 5.454 0 0 1-.715 1.055c-.655.689-1.592 1.082-2.585 1.082-.073 0-.147-.007-.216-.026zm8.288-.026c-.069.019-.143.026-.216.026-.993 0-1.93-.393-2.585-1.082a5.454 5.454 0 0 1-.715-1.055c-.162-.336-.162-.748 0-1.084.148-.308.388-.667.715-1.055.655-.689 1.592-1.082 2.585-1.082 2.098 0 3.822 1.693 3.822 3.776 0 1.991-1.577 3.656-3.606 3.776z" fill="url(#meta-g)"/>
  </svg>`,

  angular: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ang-g" x1="3" y1="20" x2="21" y2="4" gradientUnits="userSpaceOnUse">
        <stop stop-color="#F00772"/>
        <stop offset="0.5" stop-color="#DD0031"/>
        <stop offset="1" stop-color="#8514F5"/>
      </linearGradient>
    </defs>
    <path d="M12 2 2.5 5.4 4 17.5 12 22l8-4.5L21.5 5.4 12 2Z" fill="url(#ang-g)"/>
    <path d="M12 4.6 6.4 17h2.1l1.1-2.8h4.8L15.5 17h2.1L12 4.6Zm1.6 7.7h-3.2L12 8.4l1.6 3.9Z" fill="#FFFFFF"/>
  </svg>`,

  dotnet: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1.5" y="4" width="21" height="16" rx="4" fill="#512BD4"/>
    <path d="M5.5 15.5v-1.2h1.2v1.2H5.5Zm2.5 0V8.8h1.3l3.1 4.4V8.8h1.2v6.7h-1.2l-3.2-4.5v4.5H8Zm6.8 0V8.8h4.1v1.1H16v1.6h2.6v1.1H16v1.8h3v1.1h-4.2Z" fill="#FFFFFF"/>
  </svg>`,

  csharp: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z" fill="#68217A"/>
    <path d="M12 2v10l9-5-9-5Z" fill="#9B4F96" fill-opacity="0.7"/>
    <path d="M3 17l9 5V12l-9 5Z" fill="#3A0052" fill-opacity="0.6"/>
    <path d="M11.6 14.3a2.8 2.8 0 1 1 0-4.6l-1 1a1.5 1.5 0 1 0 0 2.6l1 1Zm3.2-3.5h.8v-.8h.8v.8h.8v.7h-.8v.8h.8v.7h-.8v.8h-.8V13h-.8v-.7h.8v-.8h-.8v-.7Z" fill="#FFFFFF"/>
  </svg>`,

  claude: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2v5m0 10v5M2 12h5m10 0h5M4.9 4.9l3.5 3.5m7.2 7.2 3.5 3.5M19.1 4.9l-3.5 3.5m-7.2 7.2-3.5 3.5" stroke="#D97757" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="12" cy="12" r="2.2" fill="#F4A286"/>
  </svg>`,

  cisco: `<svg viewBox="0 0 24 24" fill="#00BCEB" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="9" width="1.6" height="5" rx=".8"/>
    <rect x="5" y="7" width="1.6" height="9" rx=".8"/>
    <rect x="8" y="5" width="1.6" height="12" rx=".8"/>
    <rect x="11.2" y="3" width="1.6" height="14" rx=".8"/>
    <rect x="14.4" y="5" width="1.6" height="12" rx=".8"/>
    <rect x="17.4" y="7" width="1.6" height="9" rx=".8"/>
    <rect x="20.4" y="9" width="1.6" height="5" rx=".8"/>
    <rect x="2" y="18.2" width="20" height="1.6" rx=".8" fill="#1BA0D7"/>
  </svg>`,

  nuget: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="5" y="5" width="16" height="16" rx="4" fill="#004880"/>
    <circle cx="3.5" cy="3.5" r="2" fill="#38BDF8"/>
    <circle cx="10" cy="10" r="2.5" fill="#FFFFFF"/>
    <circle cx="15.5" cy="15.5" r="3" fill="#38BDF8"/>
  </svg>`,

  scrum: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 4a8 8 0 1 1-7.4 11" stroke="#00D4FF" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M12 2v4l3-2-3-2Z" fill="#00D4FF"/>
    <path d="M3 16h16" stroke="#38BDF8" stroke-width="2" stroke-linecap="round"/>
  </svg>`,

  nextjs: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" fill="#111827" stroke="#E5E7EB" stroke-width="1.2"/>
    <path d="M8.5 16V8l9 10.5M15.5 8v5.5" stroke="#FFFFFF" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  vercel: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 3 22 20H2L12 3Z" fill="#FFFFFF"/>
  </svg>`,

  prisma: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12.4 2.3 3.5 16.8a1 1 0 0 0 .35 1.38l5.9 3.4a1.2 1.2 0 0 0 1.75-.66l6.7-16.7a1 1 0 0 0-1.7-.92L12.4 2.3Z" fill="#5A67D8"/>
    <path d="M12.4 2.3 10.5 21.6l9.6-3.6a1 1 0 0 0 .54-1.36L13.8 2.4a.8.8 0 0 0-1.4-.1Z" fill="#90CDF4" fill-opacity="0.85"/>
  </svg>`,

  github: `<svg viewBox="0 0 24 24" fill="#FFFFFF" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
  </svg>`
};

let svgUid = 0;

/** Returns a full-color SVG string with unique gradient IDs to prevent DOM collisions across repeated icons. */
export function getBrandSvg(key: string): string | undefined {
  const raw = brandSvgs[key];
  if (!raw) return undefined;
  const uid = ++svgUid;
  return raw
    .replace(/id="([^"]+)"/g, `id="$1-${uid}"`)
    .replace(/url\(#([^)]+)\)/g, `url(#$1-${uid})`);
}
