import "./DesignRobot.css";

/* Floating mascot, bottom-right: says hi and links to the Site Designer.
   Pure SVG and CSS so it stays sharp on high-resolution screens. No CSS
   filters here: they soften a moving graphic. */
export default function DesignRobot() {
  return (
    <a className="robo" href="https://design-ur-site.unityess.cloud/" target="_blank" rel="noopener" aria-label="Design your site" data-hot>
      <span className="robo-bubble" aria-hidden="true">
        <span className="robo-hi">Hii! <span className="robo-hand">👋</span></span>
        <strong>Design your site <span className="robo-arrow">→</span></strong>
      </span>

      <svg className="robo-svg" viewBox="0 0 120 150" aria-hidden="true">
        <defs>
          <radialGradient id="roboShell" cx="0.36" cy="0.28" r="0.85">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.55" stopColor="#f1f5f6" />
            <stop offset="1" stopColor="#b9cad0" />
          </radialGradient>
          <linearGradient id="roboTeal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#12a0ae" />
            <stop offset="1" stopColor="#00434c" />
          </linearGradient>
          <linearGradient id="roboVisor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0d4a55" />
            <stop offset="1" stopColor="#03161b" />
          </linearGradient>
          <radialGradient id="roboGlow">
            <stop offset="0" stopColor="#7ff4ff" stopOpacity="0.85" />
            <stop offset="1" stopColor="#7ff4ff" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="60" cy="144" rx="24" ry="3.5" className="robo-shadow" />

        <g className="robo-body">
          {/* thruster and its energy rings */}
          <ellipse cx="60" cy="132" rx="17" ry="9" fill="url(#roboGlow)" />
          <ellipse cx="60" cy="129" rx="12" ry="3" className="robo-ring" />
          <ellipse cx="60" cy="129" rx="12" ry="3" className="robo-ring robo-ring-2" />
          <path d="M50 119H70L66 127H54Z" fill="url(#roboTeal)" />

          {/* antenna */}
          <line x1="60" y1="20" x2="60" y2="9" className="robo-line" />
          <circle cx="60" cy="8" r="9" fill="url(#roboGlow)" className="robo-beacon" />
          <circle cx="60" cy="8" r="4" fill="url(#roboTeal)" />

          {/* ears */}
          <rect x="21" y="32" width="11" height="21" rx="5.5" fill="url(#roboTeal)" />
          <rect x="88" y="32" width="11" height="21" rx="5.5" fill="url(#roboTeal)" />

          {/* head */}
          <rect x="28" y="18" width="64" height="49" rx="23" className="robo-shell" />
          <rect x="35" y="27" width="50" height="31" rx="15" fill="url(#roboVisor)" />
          <path d="M40 38Q42 30 53 30H62Q48 33 40 38Z" className="robo-shine" />
          <g className="robo-look">
            <g className="robo-eyes">
              <circle cx="50" cy="41" r="9" fill="url(#roboGlow)" />
              <circle cx="70" cy="41" r="9" fill="url(#roboGlow)" />
              <ellipse cx="50" cy="41" rx="4" ry="5" />
              <ellipse cx="70" cy="41" rx="4" ry="5" />
            </g>
            <path d="M55 50q5 4.500 10 0" className="robo-smile" />
          </g>

          {/* left arm, resting */}
          <g className="robo-rest">
            <ellipse cx="22" cy="94" rx="7" ry="16" transform="rotate(16 22 94)" className="robo-shell" />
          </g>

          {/* right arm, waving */}
          <g className="robo-wave">
            <ellipse cx="100" cy="76" rx="7" ry="16" transform="rotate(40 100 76)" className="robo-shell" />
          </g>

          {/* body with the logo on the chest */}
          <path d="M43 70H77Q93 70 91.500 85Q88 112 71 120Q60 124 49 120Q32 112 28.500 85Q27 70 43 70Z" className="robo-shell" />
          <rect x="47" y="65" width="26" height="8" rx="4" fill="url(#roboTeal)" />
          <image href="/assets/img/unity-ess-logo.webp?v=4" x="32" y="84" width="56" height="10" />
          <path d="M46 105q14 6 28 0" className="robo-trim" />
        </g>
      </svg>
    </a>
  );
}
