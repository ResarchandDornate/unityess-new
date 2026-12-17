import "./terra.css";
import ModelSelector from "./ModelSelector";

export const metadata = {
  title: "UnityESS Terra | Residential Energy Storage System",
  description:
    "Terra is plug-and-play hybrid residential energy storage system ranges from 2.64 to 48 kWh with in-built DVT tech.",
  keywords: [
    "residential battery energy storage system",
    "home battery backup system India",
    "solar battery storage system",
    "single-phase hybrid inverter battery",
  ],
  alternates: { canonical: "/terra/" },
};

export default function TerraPage() {
  return (
    <>
      <main className="wrap" style={{ marginTop: "clamp(6rem,14vh,8rem)", maxWidth: 1040 }}>
        <div className="breadcrumb">
          <a href="/">Home</a> / <a href="/products">Products</a> / Terra
        </div>

        {/* HERO */}
        <section className="product-hero">
          <div className="hero-img-wrap">
            <img src="/assets/img/terra.webp" alt="UnityESS Terra residential hybrid battery energy storage system" />
          </div>
          <div>
            <div className="eyebrow">UnityESS &middot; Home Series</div>
            <h1>Terra</h1>
            <div className="badge-row">
              <div className="badge"><div className="num">2.64–48kWh</div><div className="label">Capacity</div></div>
              <div className="badge"><div className="num">0.6–10kW</div><div className="label">Power</div></div>
              <div className="badge"><div className="num">1–15 hrs</div><div className="label">Backup</div></div>
              <div className="badge"><div className="num">&lt;10ms</div><div className="label">Switchover</div></div>
            </div>
            <blockquote>
              Power your home or business with a BESS built for India&rsquo;s daily power needs. Terra delivers clean, reliable, uninterrupted power: storing surplus rooftop solar by day and switching to backup in under 10 ms. Four plug-and-play variants, mini to max, built for homes, apartments, villas, shops, offices, and clinics.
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
            Choose from four plug-and-play single-phase variants &mdash; mini, plus, pro, and max &mdash; tailored to your home or small business backup needs. Click a row to view details.
          </p>

          <div className="selector-meta">
            <div className="mi"><div className="ml">Phase</div><div className="mv">Single-phase hybrid</div></div>
            <div className="mi"><div className="ml">Chemistry</div><div className="mv">LFP (up to 1C)</div></div>
            <div className="mi"><div className="ml">Switchover</div><div className="mv">&lt;10 ms</div></div>
            <div className="mi"><div className="ml">Technology</div><div className="mv">Dynamic Voltage Tracking (DVT)</div></div>
            <div className="mi"><div className="ml">Monitoring</div><div className="mv">Remote via app</div></div>
          </div>

          <ModelSelector />

          <p className="selector-helper">
            <span className="hdot"></span>
            Need help sizing a home or clinic system? <a href="/contact" data-hot style={{ color: "var(--orange)", textDecoration: "none", fontWeight: 500 }}>Talk to our engineering team &rarr;</a>
          </p>
        </section>

        {/* KEY FEATURES */}
        <section className="block">
          <div className="eyebrow">Key Features</div>
          <h2>Plug-and-play power, built as one unit</h2>
          <div className="feature-list">
            <div className="feature-item"><span className="mark">&mdash;</span><p>Plug-and-play: inverter, battery, and controls in one unit</p></div>
            <div className="feature-item"><span className="mark">&mdash;</span><p>LFP cells for long cycle life, discharge up to 1C (1C variant on request)</p></div>
            <div className="feature-item"><span className="mark">&mdash;</span><p>Backup switchover in under 10 ms</p></div>
            <div className="feature-item"><span className="mark">&mdash;</span><p>Proprietary Dynamic Voltage Tracking (DVT) technology</p></div>
            <div className="feature-item"><span className="mark">&mdash;</span><p>Remote monitoring through the app</p></div>
            <div className="feature-item"><span className="mark">&mdash;</span><p>Four variants, mini to max, 2.64&ndash;48 kWh</p></div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="block">
          <div className="eyebrow">About Terra</div>
          <h2>Single-phase hybrid storage for homes and small businesses</h2>
          <div className="about-text">
            <p>
              Terra is UnityESS&rsquo;s family of plug-and-play single-phase hybrid battery energy storage systems for homes and small businesses. Four variants, mini, plus, pro, and max, pair a hybrid inverter with an LFP battery in one unit, storing surplus rooftop solar by day and discharging it when needed, at rates up to 1C. Inverter, battery, and controls are designed to work as one system.
            </p>
          </div>
        </section>

        {/* APPLICATIONS */}
        <section className="block">
          <div className="eyebrow">Applications</div>
          <h2>Where Terra delivers uninterrupted power</h2>
          <div className="detail-app-grid">
            <div className="detail-app-card"><h3>Homes &amp; apartments</h3><p>Keep the lights, fridge, and Wi-Fi running through every outage.</p></div>
            <div className="detail-app-card"><h3>Villas</h3><p>Backs up ACs, pumps, and kitchens without a generator.</p></div>
            <div className="detail-app-card"><h3>Shops &amp; offices</h3><p>Lower electricity bills with solar stored and used on-site.</p></div>
            <div className="detail-app-card"><h3>Clinics</h3><p>Dependable backup for equipment that can&rsquo;t afford downtime.</p></div>
            <div className="detail-app-card"><h3>Schools</h3><p>Quiet, reliable power for classrooms and campuses.</p></div>
            <div className="detail-app-card"><h3>Resorts &amp; campuses</h3><p>Scales from one unit to whole-property backup.</p></div>
          </div>
        </section>

        {/* EXPLORE MORE */}
        <section className="block">
          <div className="eyebrow">Explore More Systems</div>
          <h2>Find the right solution for your needs</h2>
          <div className="explore-grid">
            <a className="explore-card" href="/dura">
              <div><h3>Dura</h3><div className="tag">Modular Three-Phase C&amp;I &middot; 90&ndash;675 kWh</div></div>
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
            <h3>Interested in Terra?</h3>
            <p>Get in touch for pricing, variant sizing, and installation guidance for your home or business.</p>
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
