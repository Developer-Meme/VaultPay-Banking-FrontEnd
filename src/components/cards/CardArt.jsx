// Enhanced cyberpunk SVG art for each card

export function CardArt1() {
  // Neon city skyline / circuit board - purple/cyan theme
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="cg1bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0a001f" />
          <stop offset="50%" stopColor="#0d0830" />
          <stop offset="100%" stopColor="#001030" />
        </linearGradient>
        <linearGradient id="cg1city" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1a0050" />
          <stop offset="100%" stopColor="#050015" />
        </linearGradient>
        <linearGradient id="cg1glow" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7c3aed" stopOpacity="0" />
          <stop offset="40%" stopColor="#06b6d4" stopOpacity="1" />
          <stop offset="70%" stopColor="#a855f7" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
        </linearGradient>
        <filter id="cg1blur">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <radialGradient id="cg1orb" cx="75%" cy="40%" r="40%">
          <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cg1orb2" cx="20%" cy="60%" r="30%">
          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Base */}
      <rect width="400" height="250" fill="url(#cg1bg)" />
      <rect width="400" height="250" fill="url(#cg1orb)" />
      <rect width="400" height="250" fill="url(#cg1orb2)" />

      {/* City silhouette */}
      <path d="M0 180 L0 155 L15 155 L15 135 L25 135 L25 120 L35 120 L35 155 L50 155 L50 130 L60 130 L60 110 L65 110 L65 90 L75 90 L75 110 L80 110 L80 130 L90 130 L90 145 L105 145 L105 125 L115 125 L115 105 L130 105 L130 90 L140 90 L140 75 L150 75 L150 90 L160 90 L160 105 L170 105 L170 125 L180 125 L180 140 L200 140 L200 115 L210 115 L210 95 L220 95 L220 115 L230 115 L230 100 L245 100 L245 80 L255 80 L255 65 L265 65 L265 80 L275 80 L275 100 L285 100 L285 120 L300 120 L300 140 L315 140 L315 125 L330 125 L330 110 L345 110 L345 125 L360 125 L360 145 L375 145 L375 160 L400 160 L400 180 Z"
        fill="url(#cg1city)" />

      {/* Neon window lights on buildings */}
      {[[67,95],[68,105],[72,95],[72,105],[142,80],[144,85],[152,80],[154,85],[257,70],[259,78],[267,70],[269,78],[235,105],[237,112]].map(([x,y],i) => (
        <rect key={i} x={x} y={y} width="4" height="3" fill="#06b6d4" fillOpacity="0.9" rx="0.5"/>
      ))}
      {[[32,125],[28,138],[112,108],[116,115],[202,118],[206,125],[248,85],[252,90]].map(([x,y],i) => (
        <rect key={i} x={x} y={y} width="4" height="3" fill="#a855f7" fillOpacity="0.9" rx="0.5"/>
      ))}

      {/* Main horizon glow line */}
      <rect x="0" y="179" width="400" height="2" fill="url(#cg1glow)" />
      <rect x="0" y="178" width="400" height="8" fill="url(#cg1glow)" fillOpacity="0.3" />

      {/* Circuit traces */}
      <path d="M0 220 L60 220 L60 210 L130 210 L130 220 L200 220" stroke="#7c3aed" strokeOpacity="0.4" strokeWidth="1" fill="none"/>
      <path d="M200 220 L270 220 L270 210 L340 210 L340 220 L400 220" stroke="#06b6d4" strokeOpacity="0.4" strokeWidth="1" fill="none"/>
      <circle cx="60" cy="220" r="2.5" fill="#7c3aed" fillOpacity="0.8" />
      <circle cx="130" cy="210" r="2.5" fill="#06b6d4" fillOpacity="0.8" />
      <circle cx="200" cy="220" r="2.5" fill="#a855f7" fillOpacity="0.8" />
      <circle cx="270" cy="220" r="2.5" fill="#7c3aed" fillOpacity="0.8" />
      <circle cx="340" cy="210" r="2.5" fill="#06b6d4" fillOpacity="0.8" />

      {/* Vertical data lines */}
      {[20,60,100,140,180,220,260,300,340,380].map((x,i) => (
        <rect key={i} x={x} y={0} width="1" height="180" fill="#7c3aed" fillOpacity={i%3===0 ? 0.12 : 0.06} />
      ))}
      {[20,40,60,80,100,120,140,160].map((y,i) => (
        <rect key={i} x={0} y={y} width="400" height="1" fill="#06b6d4" fillOpacity="0.06" />
      ))}

      {/* Floating particles */}
      {[[45,40],[90,20],[160,55],[250,30],[310,45],[370,25],[130,70],[280,65]].map(([x,y],i) => (
        <circle key={i} cx={x} cy={y} r="1.5" fill={i%2===0 ? "#06b6d4" : "#a855f7"} fillOpacity="0.7" />
      ))}

      {/* Big orb glow behind */}
      <circle cx="320" cy="80" r="70" fill="#7c3aed" fillOpacity="0.06" />
      <circle cx="320" cy="80" r="40" fill="#a855f7" fillOpacity="0.08" />
    </svg>
  );
}

export function CardArt2() {
  // Retrowave sunset - orange/pink/magenta theme
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="cg2sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0a0018" />
          <stop offset="45%" stopColor="#1a0035" />
          <stop offset="100%" stopColor="#2d0015" />
        </linearGradient>
        <linearGradient id="cg2sun" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ff9500" />
          <stop offset="40%" stopColor="#ff2d6b" />
          <stop offset="100%" stopColor="#8b005d" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="cg2ground" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1a002a" />
          <stop offset="100%" stopColor="#050008" />
        </linearGradient>
        <linearGradient id="cg2horizon" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ff005c" stopOpacity="0" />
          <stop offset="30%" stopColor="#ff005c" stopOpacity="0.9" />
          <stop offset="70%" stopColor="#ff9500" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ff9500" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="cg2glow" cx="50%" cy="100%" r="60%">
          <stop offset="0%" stopColor="#ff005c" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#ff005c" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="400" height="250" fill="url(#cg2sky)" />

      {/* Stars */}
      {[[30,15],[70,8],[120,22],[180,5],[240,18],[290,10],[350,20],[410,7],[55,35],[145,28],[215,40],[305,32],[375,42],[85,50],[175,48],[255,55],[325,45]].map(([x,y],i) => (
        <circle key={i} cx={x} cy={y} r={i%3===0 ? 1.5 : 1} fill="white" fillOpacity={0.4+Math.random()*0.4} />
      ))}

      {/* Sun */}
      <circle cx="200" cy="145" r="55" fill="url(#cg2sun)" />
      {/* Sun stripe overlays (horizon lines clipping sun) */}
      {[137,143,149,155,161,167,173].map((y,i) => (
        <rect key={i} x="145" y={y} width="110" height="3.5" fill="#0a0018" fillOpacity="0.75" />
      ))}

      {/* Horizon glow */}
      <rect x="0" y="143" width="400" height="3" fill="url(#cg2horizon)" />
      <rect x="0" y="140" width="400" height="12" fill="url(#cg2horizon)" fillOpacity="0.2" />

      {/* Ground */}
      <rect x="0" y="146" width="400" height="104" fill="url(#cg2ground)" />
      <rect width="400" height="250" fill="url(#cg2glow)" />

      {/* Perspective grid - horizontal */}
      {[155,163,173,185,200,218,242,275,320].map((y,i) => (
        <line key={i} x1="0" y1={y} x2="400" y2={y} stroke="#ff005c" strokeOpacity={0.08 + i * 0.022} strokeWidth="1" />
      ))}

      {/* Perspective grid - vanishing lines */}
      {[-200,-140,-80,-20,40,100,160,220,280,340,400,460,520,580,640].map((x,i) => (
        <line key={i} x1={x} y1="145" x2={200+(x-200)*4} y2="270" stroke="#ff005c" strokeOpacity="0.2" strokeWidth="0.8" />
      ))}

      {/* Mountain silhouette */}
      <path d="M0 145 L30 108 L65 132 L100 90 L135 118 L165 96 L200 145 Z" fill="#050010" fillOpacity="0.95" />
      <path d="M200 145 L235 104 L270 128 L305 85 L335 112 L370 95 L400 110 L400 145 Z" fill="#050010" fillOpacity="0.95" />

      {/* Neon mountain edge glow */}
      <path d="M0 145 L30 108 L65 132 L100 90 L135 118 L165 96 L200 145" stroke="#ff005c" strokeOpacity="0.5" strokeWidth="1" fill="none" />
      <path d="M200 145 L235 104 L270 128 L305 85 L335 112 L370 95 L400 110 L400 145" stroke="#ff9500" strokeOpacity="0.5" strokeWidth="1" fill="none" />

      {/* Side neon streaks */}
      <line x1="5" y1="50" x2="5" y2="140" stroke="#ff005c" strokeOpacity="0.3" strokeWidth="2" />
      <line x1="395" y1="50" x2="395" y2="140" stroke="#ff9500" strokeOpacity="0.3" strokeWidth="2" />
    </svg>
  );
}

export function CardArt3() {
  // Matrix rain / emerald terminal theme - enhanced
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="cg3bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#000d02" />
          <stop offset="100%" stopColor="#001506" />
        </linearGradient>
        <radialGradient id="cg3glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00ff41" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#00ff41" stopOpacity="0" />
        </radialGradient>
        <filter id="cg3blur">
          <feGaussianBlur stdDeviation="2" />
        </filter>
      </defs>

      <rect width="400" height="250" fill="url(#cg3bg)" />
      <rect width="400" height="250" fill="url(#cg3glow)" />

      {/* Matrix rain columns */}
      {[
        {x:15,  chars:['0','1','1','0','V','A','U','L','T']},
        {x:50,  chars:['P','A','Y','0','1','1','0','1','0']},
        {x:85,  chars:['1','0','K','S','H','0','1','0','1']},
        {x:120, chars:['0','1','0','1','1','S','E','C','0']},
        {x:155, chars:['1','1','0','0','1','0','R','E','1']},
        {x:190, chars:['0','1','1','E','N','C','0','1','0']},
        {x:225, chars:['1','0','1','0','0','1','V','P','1']},
        {x:260, chars:['0','1','S','A','F','E','0','1','0']},
        {x:295, chars:['1','0','0','1','0','1','1','0','F']},
        {x:330, chars:['U','N','D','0','1','0','0','1','0']},
        {x:365, chars:['1','0','1','1','0','0','1','0','1']},
      ].map(({x, chars}) =>
        chars.map((ch, i) => (
          <text key={`${x}-${i}`} x={x} y={22 + i * 26} fontSize="11" fontFamily="monospace"
            fill="#00ff41" fillOpacity={i === chars.length-1 ? 1 : 0.06 + i * 0.1}
            textAnchor="middle" fontWeight={i===chars.length-1?"bold":"normal"}>{ch}</text>
        ))
      )}

      {/* Central hexagon frame */}
      <polygon points="200,62 236,82 236,122 200,142 164,122 164,82"
        fill="none" stroke="#00ff41" strokeOpacity="0.5" strokeWidth="1.5"/>
      <polygon points="200,72 228,88 228,118 200,134 172,118 172,88"
        fill="#00ff41" fillOpacity="0.04" stroke="#00ff41" strokeOpacity="0.2" strokeWidth="1"/>
      <polygon points="200,82 220,94 220,114 200,126 180,114 180,94"
        fill="none" stroke="#00ff41" strokeOpacity="0.1" strokeWidth="1"/>
      {/* VP text in hex */}
      <text x="200" y="107" fontSize="18" fontFamily="monospace" fill="#00ff41"
        fillOpacity="0.95" textAnchor="middle" fontWeight="bold">VP</text>
      <text x="200" y="122" fontSize="7" fontFamily="monospace" fill="#00ff41"
        fillOpacity="0.5" textAnchor="middle" letterSpacing="3">VAULT</text>

      {/* Corner brackets */}
      <path d="M8 8 L8 26 M8 8 L26 8" stroke="#00ff41" strokeOpacity="0.6" strokeWidth="1.5" fill="none"/>
      <path d="M392 8 L392 26 M392 8 L374 8" stroke="#00ff41" strokeOpacity="0.6" strokeWidth="1.5" fill="none"/>
      <path d="M8 242 L8 224 M8 242 L26 242" stroke="#00ff41" strokeOpacity="0.6" strokeWidth="1.5" fill="none"/>
      <path d="M392 242 L392 224 M392 242 L374 242" stroke="#00ff41" strokeOpacity="0.6" strokeWidth="1.5" fill="none"/>

      {/* Scan line */}
      <rect x="0" y="158" width="400" height="1" fill="#00ff41" fillOpacity="0.15" />

      {/* Bottom data bar */}
      <rect x="0" y="228" width="400" height="1" fill="#00ff41" fillOpacity="0.2" />
      <text x="10" y="242" fontSize="7" fontFamily="monospace" fill="#00ff41" fillOpacity="0.4" letterSpacing="1">SYS:ONLINE</text>
      <text x="200" y="242" fontSize="7" fontFamily="monospace" fill="#00ff41" fillOpacity="0.4" textAnchor="middle" letterSpacing="1">SEC:LEVEL-5</text>
      <text x="390" y="242" fontSize="7" fontFamily="monospace" fill="#00ff41" fillOpacity="0.4" textAnchor="end" letterSpacing="1">ENC:AES256</text>

      {/* Subtle scan overlay */}
      <rect width="400" height="250" fill="#001a08" fillOpacity="0.15" />
    </svg>
  );
}
