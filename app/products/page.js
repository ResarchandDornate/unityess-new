export const metadata = {
  title: "Product Range: Aura, Aqua, Ultima | UnityESS",
  description:
    "Explore UnityESS's battery energy storage system range — Terra (Home), Dura (Modular C&I), Aura (C&I), Aqua (Industrial/Open-Access) and Ultima (Utility-Scale). www.unityess.ai",
  keywords: ["battery energy storage system", "bess", "energy storage system"],
  alternates: { canonical: "/products/" },
};

export default function ProductsPage() {
  return (
    <>
      {/* HERO */}
      <header className="hero centered" id="top">
        <div className="hero-media" data-parallax="0.14">
          <img src="/assets/img/unityess-complete-product-range.webp" alt="UnityESS complete battery energy storage product lineup — Terra, Dura, Ultima, Aqua, and Aura" />
        </div>
        <div className="hero-scrim"></div>
        <div className="hero-inner">
          <div className="eyebrow line-mask" style={{ marginTop: "1.1rem" }}><span>The Collection</span></div>
          <h1 className="display" style={{ marginTop: ".9rem" }}>
            <span className="line-mask"><span>Architecture that scales</span></span>
            <span className="line-mask"><span className="grad">from kilowatt to megawatt.</span></span>
          </h1>
        </div>
      </header>

      {/* STATS */}
      <section className="stats">
        <div className="stats-inner">
          <div className="stat reveal"><div className="num"><span data-count="100/150+" data-dec="2" data-suf="%">0</span></div><div className="lbl">Life Sites</div></div>
          <div className="stat reveal"><div className="num">&lt;<span data-count="20">0</span> <b>ms</b></div><div className="lbl">Switchover Speed</div></div>
          <div className="stat reveal"><div className="num"><span data-count="24" data-suf="/7">0</span></div><div className="lbl">Live Monitoring</div></div>
          <div className="stat reveal"><div className="num">Tier 1</div><div className="lbl">Safety Certified</div></div>
        </div>
      </section>

      {/* THE COLLECTION - five systems */}
      <section className="pad" id="collection">
        <div className="wrap">
          <div className="prod-grid pcards">
            <div className="card reveal">
              <a className="media" href="/terra" data-hot><img src="/assets/img/terra-card.webp" alt="Unity Terra residential hybrid energy storage system" /></a>
              <div className="body" style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                <a className="btn" href="/terra" data-hot><span>Discover Terra</span></a>
                <a className="btn ghost" href="/contact?datasheet=bess-catalogue-2026.pdf#quote" data-hot><span>Catalogue</span></a>
              </div>
            </div>
            <div className="card reveal">
              <a className="media" href="/dura" data-hot><img src="/assets/img/dura-card.webp" alt="Unity Dura modular three-phase energy storage system" /></a>
              <div className="body" style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                <a className="btn" href="/dura" data-hot><span>Discover Dura</span></a>
                <a className="btn ghost" href="/contact?datasheet=bess-catalogue-2026.pdf#quote" data-hot><span>Catalogue</span></a>
              </div>
            </div>
            <div className="card reveal">
              <a className="media" href="/aura" data-hot><img src="/assets/img/aura.webp?v=4" alt="Unity Aura commercial cabinets on site" /></a>
              <div className="body" style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                <a className="btn" href="/aura" data-hot><span>Discover Aura</span></a>
                <a className="btn ghost" href="/contact?datasheet=aura.pdf#quote" data-hot><span>Download Datasheet</span></a>
              </div>
            </div>
            <div className="card reveal">
              <a className="media" href="/aqua" data-hot><img src="/assets/img/aqua.webp?v=4" alt="Unity Aqua hybrid solar, grid and storage platform" /></a>
              <div className="body" style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                <a className="btn" href="/aqua" data-hot><span>Discover Aqua</span></a>
                <a className="btn ghost" href="/contact?datasheet=aqua.pdf#quote" data-hot><span>Download Datasheet</span></a>
              </div>
            </div>
            <div className="card reveal">
              <a className="media" href="/ultima" data-hot><img src="/assets/img/unity-ultima-containerised-utility-system.webp?v=3" alt="Unity Ultima containerised utility system" /></a>
              <div className="body" style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                <a className="btn" href="/ultima" data-hot><span>Discover Ultima</span></a>
                <a className="btn ghost" href="/contact?datasheet=ultima.pdf#quote" data-hot><span>Download Datasheet</span></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE FOUNDATION */}
      <section className="pad" id="foundation" style={{ paddingBottom: "clamp(2rem,5vh,4rem)" }}>
        <div className="wrap">
          <div className="center-head" style={{ marginBottom: "clamp(2rem,4vw,3rem)" }}>
            <div className="eyebrow center fade">The Foundation</div>
            <h2 className="h2" style={{ marginTop: "1.2rem" }}><span className="line-mask"><span>One family,</span></span><span className="line-mask"><span>one foundation.</span></span></h2>
          </div>
          <div className="found-grid">
            <div className="tcard reveal">
              <div className="tmark">3-Tiered BMS</div>
              <p>Cell, pack, and system-level protection across all three systems.</p>
            </div>
            <div className="tcard reveal">
              <div className="tmark">AI-Enabled EMS</div>
              <p>Real-time monitoring and reporting, from Terra to Ultima.</p>
            </div>
            <div className="tcard reveal">
              <div className="tmark">LFP Chemistry</div>
              <p>Long cycle life, thermal stability, consistent output.</p>
            </div>
            <div className="tcard reveal">
              <div className="tmark">24/7 Monitoring</div>
              <p>Every deployed system, watched around the clock.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SIDE BY SIDE */}
      <section className="pad" id="compare" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <div className="sec-head" style={{ marginBottom: "clamp(2rem,4vw,3rem)" }}>
            <div className="eyebrow fade">Side by side</div>
            <h2 className="h2" style={{ marginTop: "1rem" }}><span className="line-mask"><span>Find your system.</span></span></h2>
          </div>
          <div className="glass-panel reveal">
            <div className="compare-scroll">
              <table className="compare">
                <thead>
                  <tr>
                    <th></th>
                    <th><span className="cname">Terra</span><span className="crange">Home Series</span></th>
                    <th><span className="cname">Dura</span><span className="crange">Modular C&amp;I</span></th>
                    <th><span className="cname">Aura</span><span className="crange">Commercial</span></th>
                    <th><span className="cname">Aqua</span><span className="crange">Industrial</span></th>
                    <th><span className="cname">Ultima</span><span className="crange">Utility</span></th>
                  </tr>
                </thead>
                <tbody>
                  <tr><th>Range</th><td>2.64 &ndash; 48 kWh</td><td>90 &ndash; 675 kWh</td><td>100 &ndash; 260 kWh</td><td>269 &ndash; 3000 kWh</td><td>3 &ndash; 6.25 MWh</td></tr>
                  <tr><th>Power output</th><td>0.6 kW &ndash; 10 kW</td><td>5 kW &ndash; 125 kW</td><td>50 kW &ndash; 100 kW</td><td>125 kW &ndash; 1500 kW</td><td>Up to 2.5 MW</td></tr>
                  <tr><th>Discharge / Backup</th><td>1 &ndash; 15 hrs</td><td>1 &ndash; 6 hrs</td><td>2hr / 4hr configs</td><td>2hr / 4hr configs</td><td>2hr / 4hr configs</td></tr>
                  <tr><th>Cell chemistry</th><td>LFP (up to 1C)</td><td>LFP (up to 1C)</td><td>LFP (314Ah)</td><td>LFP (314Ah)</td><td>LFP (314Ah / 350Ah / 587Ah)</td></tr>
                  <tr><th>Form factor</th><td>Plug-and-play cabinet</td><td>Modular 3-phase tower</td><td>Outdoor/Indoor cabinet</td><td>Outdoor cabinet</td><td>Container</td></tr>
                  <tr><th>Switchover / Cycle life</th><td>&lt;10 ms &middot; Long cycle life</td><td>0 ms &middot; Modular expansion</td><td>&lt;20 ms &middot; 8,000+ cycles</td><td>8,000+ cycles</td><td>8,000+ cycles</td></tr>
                  <tr><th>Best for</th><td>Homes, Apartments, Villas, Clinics</td><td>Shops, Hotels, Hospitals, EV Charging</td><td>Resorts, Hotels, Data centres, CPOs</td><td>Industries, Open Access applications</td><td>Utility-scale solar, grid frequency regulation, IPP/EPC</td></tr>
                  <tr>
                    <th>Datasheet</th>
                    <td><a className="go" href="/contact?datasheet=bess-catalogue-2026.pdf#quote" data-hot>Catalogue <svg width="18" height="12" viewBox="0 0 18 12" fill="none"><path d="M1 6h15M12 1l5 5-5 5" stroke="currentColor" strokeWidth="1.4" /></svg></a></td>
                    <td><a className="go" href="/contact?datasheet=bess-catalogue-2026.pdf#quote" data-hot>Catalogue <svg width="18" height="12" viewBox="0 0 18 12" fill="none"><path d="M1 6h15M12 1l5 5-5 5" stroke="currentColor" strokeWidth="1.4" /></svg></a></td>
                    <td><a className="go" href="/contact?datasheet=aura.pdf#quote" data-hot>Aura Datasheet <svg width="18" height="12" viewBox="0 0 18 12" fill="none"><path d="M1 6h15M12 1l5 5-5 5" stroke="currentColor" strokeWidth="1.4" /></svg></a></td>
                    <td><a className="go" href="/contact?datasheet=aqua.pdf#quote" data-hot>Aqua Datasheet <svg width="18" height="12" viewBox="0 0 18 12" fill="none"><path d="M1 6h15M12 1l5 5-5 5" stroke="currentColor" strokeWidth="1.4" /></svg></a></td>
                    <td><a className="go" href="/contact?datasheet=ultima.pdf#quote" data-hot>Ultima Datasheet <svg width="18" height="12" viewBox="0 0 18 12" fill="none"><path d="M1 6h15M12 1l5 5-5 5" stroke="currentColor" strokeWidth="1.4" /></svg></a></td>
                  </tr>
                  <tr>
                    <th></th>
                    <td><a className="go" href="/terra" data-hot>Discover <svg width="18" height="12" viewBox="0 0 18 12" fill="none"><path d="M1 6h15M12 1l5 5-5 5" stroke="currentColor" strokeWidth="1.4" /></svg></a></td>
                    <td><a className="go" href="/dura" data-hot>Discover <svg width="18" height="12" viewBox="0 0 18 12" fill="none"><path d="M1 6h15M12 1l5 5-5 5" stroke="currentColor" strokeWidth="1.4" /></svg></a></td>
                    <td><a className="go" href="/aura" data-hot>Discover <svg width="18" height="12" viewBox="0 0 18 12" fill="none"><path d="M1 6h15M12 1l5 5-5 5" stroke="currentColor" strokeWidth="1.4" /></svg></a></td>
                    <td><a className="go" href="/aqua" data-hot>Discover <svg width="18" height="12" viewBox="0 0 18 12" fill="none"><path d="M1 6h15M12 1l5 5-5 5" stroke="currentColor" strokeWidth="1.4" /></svg></a></td>
                    <td><a className="go" href="/ultima" data-hot>Discover <svg width="18" height="12" viewBox="0 0 18 12" fill="none"><path d="M1 6h15M12 1l5 5-5 5" stroke="currentColor" strokeWidth="1.4" /></svg></a></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* TALK TO ENGINEERING */}
      <section className="cta-full" id="talk">
        <div className="cta-media" data-parallax="0.1"><img src="/assets/img/unityess-storage-cabinets-on-a-solar-site-at-sunrise.webp?v=2" alt="UnityESS storage cabinets on a solar site at sunrise" /></div>
        <div className="cta-scrim"></div>
        <div className="cta-inner">
          <div className="eyebrow center line-mask" style={{ color: "#a7d6dc" }}><span>Talk to Engineering</span></div>
          <h2 className="h2" style={{ marginTop: "1.2rem" }}><span className="line-mask"><span>Always with you.</span></span><span className="line-mask"><span className="grad">Whatever you&rsquo;re building.</span></span></h2>
          <p className="hero-sub reveal" style={{ marginInline: "auto", maxWidth: "48ch" }}>Our engineering team can recommend the optimal solution based on your load profile &mdash; proven specifications, not projections.</p>
          <div className="reveal" style={{ marginTop: "2.2rem", display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/contact" className="btn" data-hot><span>Talk to Engineering</span></a>
            <a href="/contact?datasheet=bess-catalogue-2026.pdf#quote" className="btn ghost" data-hot><span>Download Catalogue</span></a>
            <a href="/how-it-works#how" className="btn ghost" data-hot><span>How we work</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
