import HeroSection from '@/components/linea/ui/HeroSection';

/** hero: first screen: headline over a full-bleed photo, lead, proof line, button; caption chips ride curved lines across the photo (animation: scene:hero) */
export default function Hero() {
  return (
    <HeroSection>
      <div className="hero__media">
        <img src="https://images.unsplash.com/photo-1719492172750-4ca0809345b8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cGVyc29uJTIwcmVhZGluZyUyMG1lc3NhZ2UlMjBvbiUyMHBob25lJTIwc21pbGluZyUyMHNreXxlbnwxfDB8fHwxNzkxMjA5NTExfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1160&amp;q=60" width="1600" height="1200" alt="A woman smiles as she reads a message on her phone under a clear blue sky" fetchPriority="high" decoding="async" />
      </div>
      <div className="hero__shade" aria-hidden="true" />
      <div className="hero__talk" aria-hidden="true">
        <div className="hero__draw">
          <svg className="hero__lines">
            {" "}
            <ellipse className="hero__arc hero__arc--a" pathLength="1" />
            {" "}
            <ellipse className="hero__arc hero__arc--b" pathLength="1" />
            {" "}
            <ellipse className="hero__flow hero__flow--a" pathLength="1" />
            {" "}
            <ellipse className="hero__flow hero__flow--b" pathLength="1" />
            {" "}
          </svg>
          {" "}
          <div className="hero__chip hero__chip--1">
            <p className="m-caption">
              <span className="m-caption__wave">
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className="m-caption__text">New products are ready to list.</span>
            </p>
          </div>
          <div className="hero__chip hero__chip--2">
            <p className="m-caption">
              <span className="m-caption__wave">
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className="m-caption__text">Online orders are in one place.</span>
            </p>
          </div>
          <div className="hero__chip hero__chip--3">
            <p className="m-caption-2">
              <span className="m-caption__wave">
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className="m-caption__text">See what is moving in your shop.</span>
            </p>
          </div>
        </div>
      </div>
      <div className="hero__copy l-wrap">
        <div className="hero__intro">
          <h1 className="m-text-2 hero__title" id="hero-title">Your shop, seen clearly.</h1>
          <div className="hero__lower">
            <p className="m-text-4 hero__lead">SokoX Business brings inventory, marketplace orders and in-store sales together in your existing business workspace.</p>
            <ul className="hero__proof m-text-6" data-8b-items=":scope > li">
              <li><svg viewBox="0 0 16 16" aria-hidden="true"><path className="hero__star" d="M8 1.2l2 4.3 4.7.5-3.5 3.2 1 4.6L8 11.4l-4.2 2.4 1-4.6L1.3 6l4.7-.5z" /></svg>Inventory and orders</li>
              <li><svg viewBox="0 0 16 16" aria-hidden="true"><path className="hero__tick" d="M3 8.5l3 3 7-7" /></svg>Online and in-store sales</li>
              <li><svg viewBox="0 0 16 16" aria-hidden="true"><path className="hero__tick" d="M3 8.5l3 3 7-7" /></svg>Live workspace and sample demo</li>
            </ul>
            <div className="hero__actions">
              <a className="m-btn" href="/dashboard">
                <span className="m-btn__label">Open workspace</span>
                <span className="m-btn__wave" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
              </a>
              {" "}
              <a className="m-link m-text-6" href="/demo">View the demo</a>
            </div>
          </div>
        </div>
      </div>
    </HeroSection>
  );
}
