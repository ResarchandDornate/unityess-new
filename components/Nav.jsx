const PRODUCTS = [
  {
    name: "Terra",
    desc: "Home Series · 2.64–48 kWh",
    href: "/terra",
    img: "/assets/img/terra-card.webp",
    w: 1024,
    h: 768,
  },
  {
    name: "Dura",
    desc: "Modular 3-Phase C&I · 90–675 kWh",
    href: "/dura",
    img: "/assets/img/dura-card.webp",
    w: 1024,
    h: 768,
  },
  {
    name: "Aura",
    desc: "Commercial Cabinet · 100–260 kWh",
    href: "/aura",
    img: "/assets/img/aura.webp?v=4",
    w: 1195,
    h: 896,
  },
  {
    name: "Aqua",
    desc: "Industrial & Open Access · 269–3000 kWh",
    href: "/aqua",
    img: "/assets/img/aqua.webp?v=4",
    w: 1195,
    h: 896,
  },
  {
    name: "Ultima",
    desc: "Containerised Utility Scale · 3–6.25 MWh",
    href: "/ultima",
    img: "/assets/img/unity-ultima-containerised-utility-system.webp?v=3",
    w: 896,
    h: 1200,
  },
];

export default function Nav() {
  return (
    <nav className="nav" id="nav">
      <a className="brand" href="/" data-hot>
        <img className="logo-img" src="/assets/img/unity-ess-logo.webp?v=4" alt="UNITY ESS" width={2212} height={354} fetchPriority="high" decoding="async" />
      </a>
      <div className="nav-links">
        <div className="nav-item">
          <a href="/products" className="hide-sm nav-trigger" data-hot>
            Our Products
            <svg className="nav-chevron" width="11" height="7" viewBox="0 0 11 7" fill="none" aria-hidden="true">
              <path d="M1.25 1.5 5.5 5.5l4.25-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <div className="nav-dropdown nav-products-menu">
            <div className="nav-prod-list">
              {PRODUCTS.map((p) => (
                <a className="nav-prod-item" href={p.href} key={p.href} data-hot>
                  <span className="nav-prod-thumb">
                    <img src={p.img} alt={p.name} width={p.w} height={p.h} loading="lazy" decoding="async" />
                  </span>
                  <span className="nav-prod-text">
                    <span className="nav-prod-title">{p.name}</span>
                    <span className="nav-prod-sub">{p.desc}</span>
                  </span>
                </a>
              ))}
            </div>
            <a className="nav-prod-all" href="/products" data-hot>
              View Full Range
            </a>
          </div>
        </div>
        <a href="/how-it-works" className="hide-sm" data-hot>How We Work</a>
        <a href="/projects" className="hide-sm" data-hot>Projects</a>
        <a href="/applications" className="hide-sm" data-hot>Applications</a>
        <a href="/about" className="hide-sm" data-hot>About</a>
        <div className="nav-item">
          <a href="/blog" className="hide-sm" data-hot>
            Resources
          </a>
          <div className="nav-dropdown">
            <a href="/blog" data-hot>Blogs</a>
            <a href="/white-paper" data-hot>White Papers</a>
            <a href="/contact?datasheet=bess-catalogue-2026.pdf#quote" data-hot>Download Catalogue</a>
          </div>
        </div>
        <a href="https://design-ur-site.unityess.cloud/" target="_blank" rel="noopener" className="hide-sm nav-designer" data-hot>
          Design Your Site <span className="nav-badge">New</span>
        </a>
      </div>
      <a href="/contact" className="btn" data-hot><span>Contact Us</span></a>
    </nav>
  );
}
