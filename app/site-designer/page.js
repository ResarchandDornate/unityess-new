export const metadata = {
  title: "Site Designer — Coming Soon | UnityESS",
  description:
    "UnityESS BESS Site Designer is coming soon. Plan your battery energy storage site in 3D, size capacity, and generate engineering layout reports directly in your browser.",
  alternates: { canonical: "/site-designer/" },
};

export default function SiteDesignerComingSoonPage() {
  return (
    <>
      <header className="hero centered" id="top">
        <div className="hero-media" data-parallax="0.14">
          <img
            src="/site-designer/login-2-yard3d.webp"
            alt="3D preview of the UnityESS BESS Site Designer layout"
          />
        </div>
        <div className="hero-scrim"></div>
        <div className="hero-inner">
          <div className="eyebrow line-mask" style={{ marginTop: "1.1rem" }}>
            <span>Site Designer · Launching Soon</span>
          </div>
          <h1 className="display" style={{ marginTop: ".9rem" }}>
            <span className="line-mask"><span>Site Designer</span></span>
            <span className="line-mask"><span className="grad">Coming Soon.</span></span>
          </h1>
          <p className="hero-sub" style={{ marginTop: "1.2rem", maxWidth: "56ch", marginInline: "auto" }}>
            We&rsquo;re putting the finishing touches on our browser-based BESS Site Designer. Soon you&rsquo;ll be able to draw your plot on satellite imagery, generate a 3D UnityESS layout to engineering standards, and download a complete site report.
          </p>
          <div className="hero-cta">
            <a href="/contact" className="btn" data-hot><span>Talk to Our Engineering Team</span></a>
            <a href="/products" className="btn ghost" data-hot><span>Explore Our Products</span></a>
          </div>
        </div>
      </header>

      <section className="pad">
        <div className="wrap">
          <div className="eyebrow fade">What&rsquo;s Coming</div>
          <h2 className="h2">
            <span className="line-mask"><span>From plot boundary</span></span>
            <span className="line-mask"><span className="grad">to 3D layout report.</span></span>
          </h2>
          <div className="sd-steps">
            <div className="sd-step reveal">
              <img src="/site-designer/login-1-plot.webp" alt="Plot boundary drawn on satellite imagery" />
              <span>01</span>
              <h4>Draw your plot</h4>
            </div>
            <div className="sd-step reveal">
              <img src="/site-designer/login-3-closeup.webp" alt="BESS yard layout in 3D" />
              <span>02</span>
              <h4>Get the layout in 3D</h4>
            </div>
            <div className="sd-step reveal">
              <img src="/site-designer/login-6-report.webp" alt="Site report pages" />
              <span>03</span>
              <h4>Download the report</h4>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
