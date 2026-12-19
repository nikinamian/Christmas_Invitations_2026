export function ChristmasHouse() {
  return (
    <svg
      className="christmas-house"
      viewBox="0 0 1200 760"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a1630" />
          <stop offset="55%" stopColor="#16345c" />
          <stop offset="100%" stopColor="#1d4a3c" />
        </linearGradient>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f4e2c4" />
          <stop offset="100%" stopColor="#e2c49a" />
        </linearGradient>
        <linearGradient id="roof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8d2433" />
          <stop offset="100%" stopColor="#5e1522" />
        </linearGradient>
        <linearGradient id="snowCap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#dce9f7" />
        </linearGradient>
        <radialGradient id="windowGlow" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#fff4c2" />
          <stop offset="100%" stopColor="#f0b84a" />
        </radialGradient>
      </defs>

      <rect width="1200" height="760" fill="url(#nightSky)" />

      <g className="sky-stars" fill="#fff8dc">
        <circle cx="80" cy="70" r="2" />
        <circle cx="160" cy="40" r="1.4" />
        <circle cx="250" cy="90" r="1.8" />
        <circle cx="340" cy="36" r="1.5" />
        <circle cx="980" cy="58" r="2" />
        <circle cx="1080" cy="88" r="1.6" />
        <circle cx="1140" cy="42" r="1.3" />
        <circle cx="890" cy="30" r="1.7" />
      </g>
      <circle cx="1048" cy="92" r="38" fill="#ffe9a8" />
      <circle cx="1062" cy="84" r="38" fill="#16345c" opacity="0.18" />

      <ellipse cx="600" cy="742" rx="760" ry="90" fill="#dceaf6" />
      <ellipse cx="180" cy="700" rx="260" ry="70" fill="#c9dced" />
      <ellipse cx="1040" cy="708" rx="240" ry="64" fill="#c9dced" />

      <g className="yard-tree left-tree">
        <rect x="168" y="560" width="22" height="70" rx="4" fill="#6b3b22" />
        <polygon points="179,300 90,470 268,470" fill="#1f6b43" />
        <polygon points="179,360 78,530 280,530" fill="#185837" />
        <polygon points="179,430 70,590 288,590" fill="#13482d" />
        <polygon points="179,292 150,340 208,340" fill="#f4fbff" />
        <circle className="twinkle-light l1" cx="140" cy="430" r="7" fill="#ff5d73" />
        <circle className="twinkle-light l2" cx="210" cy="455" r="7" fill="#ffe08a" />
        <circle className="twinkle-light l3" cx="155" cy="500" r="7" fill="#7dffb3" />
        <circle className="twinkle-light l1" cx="220" cy="520" r="7" fill="#7aa2ff" />
        <circle className="twinkle-light l2" cx="130" cy="545" r="7" fill="#ff5d73" />
        <circle className="twinkle-light l3" cx="200" cy="560" r="7" fill="#ffe08a" />
        <polygon points="179,286 186,304 206,304 190,316 196,336 179,324 162,336 168,316 152,304 172,304" fill="#ffe08a" />
      </g>

      <g className="yard-tree right-tree">
        <rect x="1008" y="575" width="18" height="58" rx="4" fill="#6b3b22" />
        <polygon points="1017,360 948,500 1086,500" fill="#1f6b43" />
        <polygon points="1017,410 936,555 1098,555" fill="#185837" />
        <polygon points="1017,470 928,600 1106,600" fill="#13482d" />
        <circle className="twinkle-light l2" cx="990" cy="470" r="6" fill="#ff5d73" />
        <circle className="twinkle-light l3" cx="1044" cy="500" r="6" fill="#ffe08a" />
        <circle className="twinkle-light l1" cx="980" cy="530" r="6" fill="#7dffb3" />
        <circle className="twinkle-light l2" cx="1048" cy="555" r="6" fill="#7aa2ff" />
        <polygon points="1017,348 1023,364 1040,364 1027,374 1032,390 1017,380 1002,390 1007,374 994,364 1011,364" fill="#ffe08a" />
      </g>

      <rect x="548" y="168" width="42" height="78" fill="#7a3140" />
      <rect x="540" y="158" width="58" height="16" rx="3" fill="#f4fbff" />
      <g className="chimney-smoke" fill="rgba(255,255,255,0.55)">
        <circle className="puff p1" cx="568" cy="140" r="10" />
        <circle className="puff p2" cx="580" cy="118" r="13" />
        <circle className="puff p3" cx="560" cy="96" r="16" />
      </g>

      <polygon points="250,318 600,118 950,318" fill="url(#roof)" />
      <polygon points="250,318 600,118 950,318 930,318 600,142 270,318" fill="url(#snowCap)" />
      <path d="M268 318 C 360 300, 470 292, 600 286 C 730 292, 840 300, 932 318" fill="none" stroke="#f7fbff" strokeWidth="16" strokeLinecap="round" />

      <g className="roof-lights">
        <circle className="twinkle-light l1" cx="340" cy="292" r="7" fill="#ff5d73" />
        <circle className="twinkle-light l2" cx="400" cy="262" r="7" fill="#ffe08a" />
        <circle className="twinkle-light l3" cx="460" cy="232" r="7" fill="#7dffb3" />
        <circle className="twinkle-light l1" cx="520" cy="202" r="7" fill="#7aa2ff" />
        <circle className="twinkle-light l2" cx="580" cy="176" r="7" fill="#ff5d73" />
        <circle className="twinkle-light l3" cx="640" cy="176" r="7" fill="#ffe08a" />
        <circle className="twinkle-light l1" cx="700" cy="202" r="7" fill="#7dffb3" />
        <circle className="twinkle-light l2" cx="760" cy="232" r="7" fill="#7aa2ff" />
        <circle className="twinkle-light l3" cx="820" cy="262" r="7" fill="#ff5d73" />
        <circle className="twinkle-light l1" cx="880" cy="292" r="7" fill="#ffe08a" />
      </g>

      <rect x="292" y="312" width="616" height="292" fill="url(#wall)" />
      <rect x="292" y="312" width="616" height="18" fill="#c9a36e" />
      <rect x="278" y="292" width="644" height="28" rx="4" fill="#f7fbff" />

      <g>
        <rect x="338" y="352" width="92" height="78" rx="6" fill="#6b2d28" />
        <rect x="348" y="362" width="72" height="58" rx="4" fill="url(#windowGlow)" />
        <path d="M384 368 L384 414 M360 391 L408 391" stroke="#c9843a" strokeWidth="4" />
        <circle cx="384" cy="348" r="16" fill="#1f6b43" />
        <circle cx="384" cy="348" r="8" fill="#f4e2c4" />
        <path d="M372 356 Q384 372 396 356" fill="#b4233a" />
      </g>
      <g>
        <rect x="770" y="352" width="92" height="78" rx="6" fill="#6b2d28" />
        <rect x="780" y="362" width="72" height="58" rx="4" fill="url(#windowGlow)" />
        <path d="M816 368 L816 414 M792 391 L840 391" stroke="#c9843a" strokeWidth="4" />
        <circle cx="816" cy="348" r="16" fill="#1f6b43" />
        <circle cx="816" cy="348" r="8" fill="#f4e2c4" />
        <path d="M804 356 Q816 372 828 356" fill="#b4233a" />
      </g>
      <g>
        <rect x="554" y="348" width="92" height="86" rx="6" fill="#6b2d28" />
        <rect x="564" y="358" width="72" height="66" rx="4" fill="url(#windowGlow)" />
        <polygon points="600,366 584,404 616,404" fill="#1f6b43" />
        <rect x="596" y="404" width="8" height="10" fill="#6b3b22" />
        <circle cx="592" cy="382" r="3" fill="#ff5d73" />
        <circle cx="608" cy="390" r="3" fill="#ffe08a" />
      </g>

      <path d="M310 448 C 390 468, 500 468, 600 448 C 700 468, 810 468, 890 448" fill="none" stroke="#1f6b43" strokeWidth="14" />
      <path d="M310 448 C 390 468, 500 468, 600 448 C 700 468, 810 468, 890 448" fill="none" stroke="#2f8a55" strokeWidth="6" />
      <circle cx="360" cy="458" r="6" fill="#b4233a" />
      <circle cx="470" cy="462" r="6" fill="#ffe08a" />
      <circle cx="600" cy="450" r="7" fill="#b4233a" />
      <circle cx="730" cy="462" r="6" fill="#ffe08a" />
      <circle cx="840" cy="458" r="6" fill="#b4233a" />

      <g>
        <rect x="338" y="486" width="110" height="86" rx="6" fill="#6b2d28" />
        <rect x="350" y="498" width="86" height="62" rx="4" fill="url(#windowGlow)" />
        <path d="M393 504 L393 554 M356 529 L430 529" stroke="#c9843a" strokeWidth="4" />
      </g>
      <g>
        <rect x="752" y="486" width="110" height="86" rx="6" fill="#6b2d28" />
        <rect x="764" y="498" width="86" height="62" rx="4" fill="url(#windowGlow)" />
        <path d="M807 504 L807 554 M770 529 L844 529" stroke="#c9843a" strokeWidth="4" />
      </g>

      <rect x="548" y="478" width="104" height="126" rx="8" fill="#7a2a28" />
      <rect x="560" y="490" width="80" height="114" rx="6" fill="#9b3330" />
      <circle cx="624" cy="548" r="5" fill="#ffe08a" />
      <circle cx="600" cy="478" r="28" fill="#1f6b43" />
      <circle cx="600" cy="478" r="16" fill="#9b3330" />
      <path d="M578 492 Q600 518 622 492" fill="#b4233a" />
      <circle cx="586" cy="468" r="5" fill="#ff5d73" />
      <circle cx="614" cy="470" r="5" fill="#ffe08a" />

      <rect x="470" y="590" width="260" height="18" fill="#d9c09a" />
      <rect x="456" y="604" width="288" height="16" fill="#c9a36e" />
      <rect x="500" y="548" width="16" height="56" fill="#f4e2c4" />
      <rect x="684" y="548" width="16" height="56" fill="#f4e2c4" />
      <path d="M492 548 H708" stroke="#1f6b43" strokeWidth="10" />
      <circle className="twinkle-light l1" cx="520" cy="548" r="5" fill="#ff5d73" />
      <circle className="twinkle-light l2" cx="560" cy="548" r="5" fill="#ffe08a" />
      <circle className="twinkle-light l3" cx="600" cy="548" r="5" fill="#7dffb3" />
      <circle className="twinkle-light l1" cx="640" cy="548" r="5" fill="#7aa2ff" />
      <circle className="twinkle-light l2" cx="680" cy="548" r="5" fill="#ff5d73" />

      <path d="M508 560 q10 28 0 40 q-8 -8 -8 -22 q0 -12 8 -18" fill="#b4233a" />
      <path d="M692 560 q-10 28 0 40 q8 -8 8 -22 q0 -12 -8 -18" fill="#1f6b43" />
      <rect x="500" y="556" width="16" height="8" fill="#f4fbff" />
      <rect x="684" y="556" width="16" height="8" fill="#f4fbff" />

      <rect x="430" y="500" width="14" height="120" rx="7" fill="#f4fbff" />
      <path d="M430 500 q0 -28 22 -28 q16 0 16 16" fill="none" stroke="#b4233a" strokeWidth="14" />
      <rect x="756" y="500" width="14" height="120" rx="7" fill="#f4fbff" />
      <path d="M770 500 q0 -28 -22 -28 q-16 0 -16 16" fill="none" stroke="#b4233a" strokeWidth="14" />

      <rect x="548" y="620" width="104" height="12" rx="3" fill="#d9c09a" />
      <rect x="532" y="632" width="136" height="12" rx="3" fill="#c9a36e" />
      <ellipse cx="600" cy="690" rx="210" ry="18" fill="#c5d7e8" />

      <g>
        <rect x="250" y="560" width="10" height="70" fill="#6b3b22" />
        <rect x="214" y="528" width="82" height="40" rx="6" fill="#b4233a" />
        <rect x="286" y="540" width="18" height="8" fill="#ffe08a" />
        <circle cx="236" cy="548" r="6" fill="#1f6b43" />
      </g>

      <g fill="#f7fbff">
        <ellipse cx="150" cy="640" rx="28" ry="16" />
        <circle cx="150" cy="616" r="18" />
        <circle cx="150" cy="592" r="13" />
        <circle cx="145" cy="590" r="2" fill="#3b2416" />
        <circle cx="155" cy="590" r="2" fill="#3b2416" />
        <polygon points="150,596 146,604 154,604" fill="#e07a2f" />
      </g>
    </svg>
  );
}
