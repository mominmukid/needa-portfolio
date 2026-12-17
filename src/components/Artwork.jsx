import React from 'react'

export function HeroPortraitIllustration() {
  return (
    <svg
      viewBox="0 0 420 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="hero-illustration-svg"
      aria-label="Editorial creator illustration for Needa V. Borkar"
    >
      {/* Organic warm cream-apricot blob backdrop */}
      <path
        d="M84 195C66 128 118 52 198 44C282 36 358 92 362 178C366 266 318 342 222 350C138 357 102 266 84 195Z"
        fill="#F4D7B6"
      />
      <circle cx="330" cy="96" r="14" fill="#F38B2A" fillOpacity="0.22" />
      <circle cx="96" cy="288" r="10" fill="#F38B2A" fillOpacity="0.28" />

      {/* Camera / Studio Ring Light subtle outline */}
      <circle
        cx="215"
        cy="158"
        r="102"
        stroke="#F38B2A"
        strokeWidth="2"
        strokeDasharray="6 7"
        opacity="0.45"
      />

      {/* Hair back */}
      <path
        d="M150 144C144 102 175 68 216 68C258 68 289 102 283 148C289 188 296 226 286 254C268 242 252 246 216 246C180 246 164 242 146 254C136 226 144 188 150 144Z"
        fill="#231207"
      />

      {/* Cozy Brown Knit Sweater Torso */}
      <path
        d="M126 346C132 276 166 244 216 244C266 244 300 276 306 346H126Z"
        fill="#6D432B"
      />
      {/* Sweater knit ribbing */}
      <path
        d="M182 248C194 264 238 264 250 248"
        stroke="#4B2B18"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M158 292C176 286 196 286 216 288C236 286 256 286 274 292"
        stroke="#8B5A3C"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* Neck & Chin */}
      <rect x="198" y="210" width="36" height="44" rx="18" fill="#E3A57E" />
      <path d="M198 225C209 233 223 233 234 225V216H198V225Z" fill="#CE8A63" />

      {/* Face */}
      <path
        d="M166 150C166 112 188 90 216 90C244 90 266 112 266 150C266 190 244 222 216 222C188 222 166 190 166 150Z"
        fill="#EBB38F"
      />

      {/* Hair Bangs & Waves */}
      <path
        d="M164 146C166 106 188 82 218 82C250 82 270 108 268 148C258 124 236 112 216 112C196 112 178 126 164 146Z"
        fill="#231207"
      />
      <path
        d="M164 148C152 172 152 216 164 242C172 222 174 188 168 156Z"
        fill="#231207"
      />
      <path
        d="M268 148C280 172 280 216 268 242C260 222 258 188 264 156Z"
        fill="#231207"
      />

      {/* Eyebrows & Warm Smiling Eyes */}
      <path d="M185 144C192 139 201 139 207 143" stroke="#231207" strokeWidth="3" strokeLinecap="round" />
      <path d="M225 143C231 139 240 139 247 144" stroke="#231207" strokeWidth="3" strokeLinecap="round" />
      <circle cx="196" cy="156" r="4.5" fill="#231207" />
      <circle cx="236" cy="156" r="4.5" fill="#231207" />
      <circle cx="197.5" cy="154.5" r="1.4" fill="#FFFFFF" />
      <circle cx="237.5" cy="154.5" r="1.4" fill="#FFFFFF" />

      {/* Warm Cheeks & Smile */}
      <ellipse cx="184" cy="172" rx="9" ry="5" fill="#F38B2A" fillOpacity="0.22" />
      <ellipse cx="248" cy="172" rx="9" ry="5" fill="#F38B2A" fillOpacity="0.22" />
      <path
        d="M202 184C209 194 223 194 230 184"
        stroke="#7A3222"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Supporting Hand & Arm */}
      <path
        d="M150 282C146 250 158 228 176 218L192 224C182 246 178 268 184 294Z"
        fill="#583420"
      />
      <circle cx="184" cy="218" r="12" fill="#EBB38F" />

      {/* Foreground Silver Laptop + Clapper/Creator Desk */}
      <rect
        x="114"
        y="302"
        width="204"
        height="96"
        rx="12"
        fill="#D6D3CE"
        stroke="#231207"
        strokeWidth="2.5"
      />
      <rect x="122" y="310" width="188" height="82" rx="7" fill="#E9E6E1" />
      {/* Brand mark on laptop */}
      <circle cx="216" cy="351" r="11" fill="#F38B2A" />
      <path d="M213 346L222 351L213 356V346Z" fill="#FFFFFF" />

      {/* Floating small clapperboard badge top-left of laptop */}
      <g transform="translate(88, 250) rotate(-8)">
        <rect width="48" height="38" rx="7" fill="#231207" />
        <path d="M4 11H44" stroke="#F38B2A" strokeWidth="3" />
        <path d="M10 4L16 11M22 4L28 11M34 4L40 11" stroke="#FBF7F1" strokeWidth="2.5" />
        <rect x="12" y="18" width="24" height="3" rx="1.5" fill="#FBF7F1" fillOpacity="0.7" />
        <rect x="12" y="25" width="16" height="3" rx="1.5" fill="#F38B2A" />
      </g>
    </svg>
  )
}

export function AboutPortraitIllustration() {
  return (
    <svg
      viewBox="0 0 320 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="about-portrait-svg"
      aria-label="Portrait illustration of Needa V. Borkar"
    >
      {/* Warm Orange Angular Backdrop matching reference */}
      <path
        d="M36 42L272 24L292 316L22 316L36 42Z"
        fill="#F38B2A"
      />
      {/* Subtle geometric accent */}
      <circle cx="242" cy="78" r="26" fill="#FBF7F1" fillOpacity="0.16" />
      <circle cx="72" cy="112" r="14" fill="#231207" fillOpacity="0.14" />

      {/* Hair back */}
      <path
        d="M96 140C92 94 124 58 164 58C204 58 236 94 232 140C238 186 244 232 232 268H96C84 232 90 186 96 140Z"
        fill="#231207"
      />

      {/* Striped Cream & Brown Knit Top */}
      <path
        d="M72 346C78 272 114 238 164 238C214 238 250 272 256 346H72Z"
        fill="#F5ECE1"
      />
      <path d="M84 294H244" stroke="#7A4B2E" strokeWidth="14" />
      <path d="M76 326H252" stroke="#7A4B2E" strokeWidth="14" />

      {/* Neck */}
      <rect x="148" y="204" width="32" height="44" rx="16" fill="#E3A57E" />

      {/* Face */}
      <path
        d="M116 142C116 106 138 84 164 84C190 84 212 106 212 142C212 180 190 212 164 212C138 212 116 180 116 142Z"
        fill="#EBB38F"
      />

      {/* Hair front */}
      <path
        d="M114 140C116 100 138 78 166 78C194 78 214 102 214 140C202 116 184 104 164 104C144 104 126 118 114 140Z"
        fill="#231207"
      />
      {/* Eyes & Smile */}
      <path d="M135 138C141 134 149 134 154 137" stroke="#231207" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M174 137C179 134 187 134 193 138" stroke="#231207" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="145" cy="150" r="4" fill="#231207" />
      <circle cx="183" cy="150" r="4" fill="#231207" />
      <circle cx="146.5" cy="148.5" r="1.3" fill="#FFFFFF" />
      <circle cx="184.5" cy="148.5" r="1.3" fill="#FFFFFF" />
      <path
        d="M150 176C157 185 171 185 178 176"
        stroke="#7A3222"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Resting Hand */}
      <circle cx="192" cy="212" r="11" fill="#EBB38F" />
    </svg>
  )
}

export function ProjectThumbnail({ theme }) {
  if (theme === 'documentary') {
    return (
      <div className="project-thumb project-thumb--doc">
        <div className="thumb-badge">2025 · FINAL YEAR PROJECT</div>
        <div className="thumb-center-graphic">
          <div className="film-frame">
            <div className="film-sun" />
            <div className="film-horizon" />
            <div className="film-title-overlay">VOICES FROM THE WASTE</div>
          </div>
        </div>
        <div className="thumb-footer-bar">
          <span>DIRECTOR · WRITER</span>
          <span>10+ CREW</span>
        </div>
      </div>
    )
  }

  if (theme === 'aks') {
    return (
      <div className="project-thumb project-thumb--aks">
        <div className="thumb-badge">2024 · SHORT FILM</div>
        <div className="thumb-center-graphic">
          <div className="slate-card">
            <div className="slate-top-stripes" />
            <div className="slate-body">
              <strong>AKS</strong>
              <span>SOCIAL DRAMA · 15 CREW</span>
            </div>
          </div>
        </div>
        <div className="thumb-footer-bar">
          <span>PRODUCTION MANAGER</span>
          <span>BUDGET &amp; SCHEDULE</span>
        </div>
      </div>
    )
  }

  if (theme === 'cross') {
    return (
      <div className="project-thumb project-thumb--cross">
        <div className="thumb-badge">2024 · SHORT FILM</div>
        <div className="thumb-center-graphic">
          <div className="lens-ring">
            <div className="lens-inner">
              <span>20</span>
              <small>CREW</small>
            </div>
          </div>
        </div>
        <div className="thumb-footer-bar">
          <span>CROSS CONNECTION</span>
          <span>SET FLOW</span>
        </div>
      </div>
    )
  }

  return (
    <div className="project-thumb project-thumb--fotoowl">
      <div className="thumb-badge">OCT 2025 – PRESENT</div>
      <div className="thumb-center-graphic">
        <div className="creator-dash">
          <div className="creator-phone">
            <div className="phone-play">▶</div>
            <div className="phone-bars">
              <span />
              <span />
            </div>
          </div>
          <div className="creator-metrics">
            <div className="metric-chip">Reels Strategy</div>
            <div className="metric-chip metric-chip--accent">On-Camera</div>
            <div className="metric-chip">Creator Ops</div>
          </div>
        </div>
      </div>
      <div className="thumb-footer-bar">
        <span>FOTO OWL.AI</span>
        <span>PUNE</span>
      </div>
    </div>
  )
}
