import "./dura.css";
import ModelSelector from "./ModelSelector";

export const metadata = {
  title: "UnityESS Dura | C&I Energy Storage System",
  description:
    "Dura is a modular three-phase c&i energy storage system ranging from 90 to 675 kWh, built to scale by stacking LFP towers.",
  keywords: [
    "c&i energy storage system",
    "three-phase battery energy storage system",
    "modular battery storage system",
    "stackable BESS India",
  ],
  alternates: { canonical: "/dura/" },
};

export default function DuraPage() {
  return (
    <>
      <main className="wrap" style={{ marginTop: "clamp(6rem,14vh,8rem)", maxWidth: 1040 }}>
        <div className="breadcrumb">
          <a href="/">Home</a> / <a href="/products">Products</a> / Dura
        </div>

        {/* HERO */}
        <section className="product-hero">
          <div className="hero-img-wrap">
            <img src="/assets/img/dura.webp" alt="UnityESS Dura modular three-phase C&I battery energy storage system" />
          </div>
          <div>
            <div className="eyebrow">UnityESS &middot; Commercial &amp; Industrial Series</div>
            <h1>Dura</h1>
            <div className="badge-row">
              <div className="badge"><div className="num">90–675kWh</div><div className="label">Capacity</div></div>
              <div className="badge"><div className="num">5–125kW</div><div className="label">Power</div></div>
              <div className="badge"><div className="num">1–6 hrs</div><div className="label">Backup</div></div>
              <div className="badge"><div className="num">0ms</div><div className="label">Switchover</div></div>
            </div>
            <blockquote>
              Power your commercial or industrial site with a BESS built to scale. Dura delivers clean, reliable, three-phase power: stacking modular LFP towers to match your exact load, with grid and diesel generator sharing one AC input. Four modular variants, Dura 7 to 20, built for shops, clinics, schools, hotels, hospitals, and small factories.
            </blockquote>
            <div className="detail-cta">
              <a className="btn" href="/contact" data-hot><span>Request Consultation</span></a>
              <a className="btn ghost" href="/contact?datasheet=bess-catalogue-2026.pdf#quote" data-hot><span>Download Catalogue</span></a>
            </div>
          </div>
        </section>

        {/* MODEL SELECTOR */}
        <section className="block" id="selector">
          <div className="eyebrow">Model Selector</div>
          <h2>Find the right system.</h2>
          <p style={{ fontSize: 15, color: "var(--t-mid)", lineHeight: 1.7, maxWidth: 560, margin: "12px 0 28px" }}>
            Select from four modular three-phase variants &mdash; Dura 7, 10, 16, and 20 &mdash; built to scale from 90 to 675 kWh by stacking LFP battery modules. Click a row to view details.
          </p>

          <div className="selector-meta">
            <div className="mi"><div className="ml">Architecture</div><div className="mv">Three-phase modular</div></div>
            <div className="mi"><div className="ml">Stacking</div><div className="mv">4–15 modules/tower (up to 3 towers)</div></div>
            <div className="mi"><div className="ml">Switchover</div><div className="mv">Up to 0 ms (no separate ATS)</div></div>
            <div className="mi"><div className="ml">Solar Input</div><div className="mv">Up to 250 kWp (8 MPPTs &times; 2 strings)</div></div>
            <div className="mi"><div className="ml">Discharge Rate</div><div className="mv">Up to 1C</div></div>
          </div>

          <ModelSelector />

          <p className="selector-helper">
            <span className="hdot"></span>
            Planning a modular expansion or custom solar-storage tie-in? <a href="/contact" data-hot style={{ color: "var(--orange)", textDecoration: "none", fontWeight: 500 }}>Talk to our engineering team &rarr;</a>
          </p>
        </section>

        {/* KEY FEATURES */}
        <section className="block">
          <div className="eyebrow">Key Features</div>
          <h2>Modular scaling without replacing hardware</h2>
          <div className="feature-list">
            <div className="feature-item"><span className="mark">&mdash;</span><p>Modules stack 4 to 15 high per tower, sized close to the actual need</p></div>
            <div className="feature-item"><span className="mark">&mdash;</span><p>Up to three towers connect to one inverter</p></div>
            <div className="feature-item"><span className="mark">&mdash;</span><p>Grid and diesel generator share one AC input, switchover up to 0 ms, no separate ATS</p></div>
            <div className="feature-item"><span className="mark">&mdash;</span><p>Up to 250 kWp of solar across 8 MPPTs &times; 2 strings</p></div>
            <div className="feature-item"><span className="mark">&mdash;</span><p>Expand later without replacing existing hardware</p></div>
            <div className="feature-item"><span className="mark">&mdash;</span><p>Four variants, Dura 7/10/16/20, 5&ndash;125 kW inverter, 90&ndash;675 kWh</p></div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="block">
          <div className="eyebrow">About Dura</div>
          <h2>Modular three-phase power that grows with your load</h2>
          <div className="about-text">
            <p>
              Dura is UnityESS&rsquo;s modular three-phase battery energy storage system for commercial and industrial sites that need more power and more energy, and want to grow by stacking. Four variants, Dura 7, 10, 16, and 20, pair a three-phase hybrid inverter with stackable LFP battery modules, built to store surplus rooftop solar during the day and discharge it to the load when needed, at rates up to 1C.
            </p>
          </div>
        </section>

        {/* APPLICATIONS */}
        <section className="block">
          <div className="eyebrow">Applications</div>
          <h2>Where Dura delivers scalable performance</h2>
          <div className="detail-app-grid">
            <div className="detail-app-card"><h3>Commercial buildings</h3><p>Three-phase backup that grows as your load grows.</p></div>
            <div className="detail-app-card"><h3>Warehouses</h3><p>Constant energy backup for critical operations.</p></div>
            <div className="detail-app-card"><h3>EV charging</h3><p>High-power infrastructure that stacks with demand.</p></div>
            <div className="detail-app-card"><h3>Small factories</h3><p>Start with a modest battery, add modules as you expand.</p></div>
            <div className="detail-app-card"><h3>Hospitals</h3><p>Long backup time for equipment that can&rsquo;t go dark.</p></div>
            <div className="detail-app-card"><h3>Schools &amp; hotels</h3><p>Whole-site power, backed up without a diesel generator.</p></div>
          </div>
        </section>

        {/* EXPLORE MORE */}
        <section className="block">
          <div className="eyebrow">Explore More Systems</div>
          <h2>Find the right solution for your needs</h2>
          <div className="explore-grid">
            <a className="explore-card" href="/terra">
              <div><h3>Terra</h3><div className="tag">Home Series &middot; 2.64&ndash;48 kWh</div></div>
              <div className="arrow">&rarr;</div>
            </a>
            <a className="explore-card" href="/aura">
              <div><h3>Aura</h3><div className="tag">Commercial Series &middot; 100&ndash;260 kWh</div></div>
              <div className="arrow">&rarr;</div>
            </a>
          </div>
        </section>
      </main>

      <section className="detail-closing">
        <div className="wrap">
          <div className="cta-text-panel">
            <div className="eyebrow">Get Started</div>
            <h3>Interested in Dura?</h3>
            <p>Get in touch for pricing, modular tower sizing, and engineering consultation for your facility.</p>
            <div className="btn-row">
              <a className="btn" href="/contact" data-hot><span>Talk to Engineering</span></a>
              <a className="btn ghost" href="/products" data-hot><span>All Products</span></a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
