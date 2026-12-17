import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";

type IconName = "arrow" | "check" | "chart" | "globe" | "package" | "receipt" | "shield" | "store";

const iconPaths: Record<IconName, string[]> = {
  arrow: ["M5 12h14", "m13 6 6 6-6 6"],
  check: ["m5 12 4 4L19 6"],
  chart: ["M4 19V5", "M4 19h17", "m7 15 4-4 3 2 6-7"],
  globe: ["M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z", "M3 12h18", "M12 3a15 15 0 0 1 0 18", "M12 3a15 15 0 0 0 0 18"],
  package: ["m12 3 9 4.5v9L12 21l-9-4.5v-9z", "m12 12 9-4.5", "m12 12-9-4.5", "M12 21v-9", "m7.5 5.25 9 4.5"],
  receipt: ["M5 3 7 4.5 9 3l3 1.5L15 3l2 1.5L19 3v18l-2-1.5-2 1.5-3-1.5L9 21l-2-1.5L5 21z", "M9 9h6", "M9 13h6", "M9 17h3"],
  shield: ["M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z", "m9 12 2 2 4-4"],
  store: ["M3 10h18", "M5 10v10h14V10", "M3 10l2-6h14l2 6", "M9 20v-6h6v6"],
};

function Icon({ name, size = 20, className = "" }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg aria-hidden="true" className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      {iconPaths[name].map((path) => <path key={path} d={path} />)}
    </svg>
  );
}

function BrandMark() {
  return <svg aria-hidden="true" width="34" height="34" viewBox="0 0 34 34" fill="none"><path d="M7 9h20M7 17h15M7 25h10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /><circle cx="25" cy="25" r="2" fill="currentColor" /></svg>;
}

function SectionHeading({ eyebrow, title, description, centered = false }: { eyebrow: string; title: string; description?: string; centered?: boolean }) {
  return (
    <div className={`section-heading reveal${centered ? " is-centered" : ""}`}>
      <p className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}

const navItems = [
  ["Overview", "#overview"],
  ["Inventory", "#features"],
  ["How it works", "#how-it-works"],
  ["For your shop", "#for-businesses"],
  ["Questions", "#questions"],
];

function Navbar() {
  return (
    <header className="site-header">
      <div className="nav-inner page-container">
        <a href="#overview" className="brand focus-ring" aria-label="SokoX Business home"><BrandMark /><span>SokoX Business</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(([label, href]) => <a key={label} className="nav-link" href={href}>{label}</a>)}
        </nav>
        <div className="nav-actions">
          <a href="/demo" className="nav-demo">View demo</a>
          <a href="/dashboard" className="button button-small button-primary">Open workspace <Icon name="arrow" size={16} /></a>
          <details className="mobile-menu">
            <summary className="menu-trigger focus-ring" aria-label="Open navigation menu"><span className="menu-bars" aria-hidden="true"><i /><i /></span><span>Menu</span></summary>
            <div className="mobile-menu-panel">
              {navItems.map(([label, href]) => <a key={label} className="mobile-nav-link" href={href}>{label}</a>)}
              <a className="mobile-nav-link" href="/demo">View current demo</a>
              <a className="button button-primary mobile-menu-cta" href="/dashboard">Open live workspace</a>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

function WorkspacePreview() {
  return (
    <aside className="workspace-preview" aria-label="Illustrative SokoX Business workspace preview">
      <div className="preview-heading"><span className="preview-mark"><Icon name="package" size={18} /></span><span><strong>Workspace preview</strong><small>Illustrative sample · not live business data</small></span></div>
      <div className="preview-row"><span className="preview-row-icon"><Icon name="package" size={16} /></span><span><strong>Product inventory</strong><small>Products and current quantities</small></span><Icon name="arrow" size={15} className="preview-row-arrow" /></div>
      <div className="preview-row"><span className="preview-row-icon"><Icon name="receipt" size={16} /></span><span><strong>Marketplace orders</strong><small>Status, payment and fulfilment</small></span><Icon name="arrow" size={15} className="preview-row-arrow" /></div>
      <div className="preview-row"><span className="preview-row-icon"><Icon name="chart" size={16} /></span><span><strong>Sales channels</strong><small>Online and recorded in-store</small></span><Icon name="arrow" size={15} className="preview-row-arrow" /></div>
    </aside>
  );
}

function Hero() {
  return (
    <section className="hero-section" id="overview">
      <div className="hero-inner page-container">
        <div className="hero-copy reveal">
          <p className="eyebrow"><span className="eyebrow-dot" />A clearer view of your shop</p>
          <h1 className="hero-title">Know what you have. <span>Move what you make.</span></h1>
          <p className="hero-description">See the products, recent orders and sales already connected to your SokoX business, all in one focused workspace.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="/dashboard">Open live workspace <Icon name="arrow" size={18} /></a>
            <a className="button button-secondary" href="/demo">Explore the current demo</a>
          </div>
          <p className="hero-assurance"><Icon name="shield" size={17} />Your live workspace uses your existing SokoX account.</p>
        </div>
        <div className="hero-visual reveal">
          <div className="hero-photo-frame">
            <Image src="/images/shop-owner-local.webp" alt="A shopkeeper at the counter of a well-stocked neighborhood shop" width={1500} height={1000} priority className="hero-shop-photo" />
            <p className="photo-caption"><span className="caption-check"><Icon name="check" size={15} /></span><span><strong>For the work behind every sale</strong><small>Products, orders and stock in view</small></span></p>
          </div>
          <WorkspacePreview />
        </div>
      </div>
    </section>
  );
}

const productPhotos = [
  { src: "/images/sunlit-ceramics.jpg", alt: "Ceramic vases and jars arranged in a pottery workshop", label: "Home and lifestyle", shape: "photo-card-tall" },
  { src: "/images/neutral-collection.jpg", alt: "Handmade ceramic vessels in a range of shapes and finishes", label: "Product photography", shape: "photo-card-wide" },
  { src: "/images/stock-owner.jpg", alt: "A clothing shop owner reviews garments on a tablet", label: "Shop operations", shape: "photo-card-short" },
];

function ProductGallery() {
  return (
    <section className="section gallery-section" aria-labelledby="gallery-title">
      <div className="page-container">
        <div className="gallery-intro reveal">
          <div><p className="eyebrow"><span className="eyebrow-dot" />Made for real products</p><h2 className="section-title" id="gallery-title">A better view of what your shop carries.</h2></div>
          <p className="section-description">Keep product details and photography close to the stock information you use every day. These photos are visual examples, not live SokoX listings.</p>
        </div>
        <div className="photo-gallery">
          {productPhotos.map((photo, index) => (
            <figure className={`photo-card ${photo.shape} reveal`} key={photo.src} style={{ "--reveal-index": index } as CSSProperties}>
              <Image src={photo.src} alt={photo.alt} width={index === 2 ? 1400 : index === 1 ? 900 : 1200} height={index === 2 ? 788 : 600} loading="lazy" />
              <figcaption><span className="photo-card-index"><bdi dir="ltr">0{index + 1}</bdi></span><strong>{photo.label}</strong></figcaption>
            </figure>
          ))}
        </div>
        <p className="gallery-note">Photography illustrates the kinds of products and shops an inventory can hold; it does not represent a SokoX business.</p>
      </div>
    </section>
  );
}

const stories: { icon: IconName; number: string; title: string; text: string }[] = [
  { icon: "package", number: "01", title: "Know what is on hand.", text: "Review the products and current stock quantities already recorded for your SokoX business." },
  { icon: "chart", number: "02", title: "Read each sales channel clearly.", text: "Compare online marketplace sales with in-store transactions recorded in SokoX." },
  { icon: "receipt", number: "03", title: "Keep recent orders moving.", text: "See order status, payment details, and whether an online order is for delivery or pickup." },
];

function WorkspaceStory() {
  return (
    <section className="section story-section" id="features">
      <div className="page-container">
        <SectionHeading eyebrow="One connected workspace" title="The details that keep the day moving." description="SokoX Business brings existing product, stock, order and sales information into one place." />
        <div className="story-layout">
          <div className="story-visual reveal">
            <div className="story-screen">
              <div className="screen-top"><span className="screen-brand"><BrandMark /><b>SokoX Business</b></span><span className="screen-sample">Illustrative view</span></div>
              <div className="screen-title"><span><small>BUSINESS OVERVIEW</small><strong>Your shop, at a glance</strong></span><span className="screen-period">Selected period</span></div>
              <div className="screen-tabs"><span className="is-selected">Overview</span><span>Online</span><span>In store</span></div>
              <div className="screen-chart" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
              <div className="screen-legend"><span><i />Online sales</span><span><i />In-store sales</span></div>
              <div className="screen-lower"><div><small>PRODUCTS</small><strong>Stock and availability</strong></div><div><small>ORDERS</small><strong>Recent order activity</strong></div></div>
            </div>
            <p className="story-caption">Illustrative interface; signed-in data comes from SokoX.</p>
          </div>
          <div className="story-points">
            {stories.map((item) => <article className="story-point reveal" key={item.number}>
              <span className="story-number"><bdi dir="ltr">{item.number}</bdi></span>
              <span className="story-icon"><Icon name={item.icon} size={21} /></span>
              <h3>{item.title}</h3><p>{item.text}</p>
            </article>)}
          </div>
        </div>
      </div>
    </section>
  );
}

const steps = [
  { number: "01", title: "Sign in with SokoX", text: "Use the phone number or email already linked to your SokoX account." },
  { number: "02", title: "Choose your business", text: "Open a business that is already connected to your account." },
  { number: "03", title: "Get to work", text: "Review live products, sales and orders. Owners can record incoming stock." },
];

function HowItWorks() {
  return (
    <section className="section steps-section" id="how-it-works">
      <div className="page-container">
        <SectionHeading eyebrow="A simple way in" title="Start with the SokoX business you already have." description="No second merchant account. Your business membership and permissions continue to come from SokoX." centered />
        <div className="steps-grid">
          {steps.map((step, index) => <article className="step-card reveal" key={step.number} style={{ "--reveal-index": index } as CSSProperties}>
            <span className="step-number"><bdi dir="ltr">{step.number}</bdi></span><span className="step-rule" aria-hidden="true" />
            <h3>{step.title}</h3><p>{step.text}</p>
          </article>)}
        </div>
      </div>
    </section>
  );
}

function SalesChannels() {
  return (
    <section className="section channel-section" aria-labelledby="channels-title">
      <div className="page-container channel-inner">
        <div className="channel-copy reveal">
          <p className="eyebrow"><span className="eyebrow-dot" />Two channels, clearly shown</p>
          <h2 className="section-title" id="channels-title">Online and in store belong in the same picture.</h2>
          <p className="section-description">Review marketplace orders alongside in-store sales recorded in SokoX. Channel totals stay distinct, so each view keeps its meaning.</p>
          <a className="text-link" href="/dashboard">See your sales workspace <Icon name="arrow" size={17} /></a>
        </div>
        <div className="channel-cards reveal">
          <article className="channel-card"><span className="channel-icon"><Icon name="globe" size={20} /></span><p className="channel-label">ONLINE</p><h3>Marketplace orders</h3><p>Review order status, payment, and delivery or pickup fulfilment.</p><span className="channel-foot">From your SokoX marketplace</span></article>
          <article className="channel-card"><span className="channel-icon"><Icon name="store" size={20} /></span><p className="channel-label">IN STORE</p><h3>Recorded sales</h3><p>Review in-store transactions that your business has recorded in SokoX.</p><span className="channel-foot">From your SokoX business</span></article>
        </div>
      </div>
    </section>
  );
}

const questions = [
  { question: "Does SokoX Business use my real inventory?", answer: "The live workspace reads products and stock from the SokoX business you select. The separate demo uses sample records." },
  { question: "Does the demo change my business data?", answer: "No. The demo's product and stock edits stay in that browser session and do not change your SokoX business." },
  { question: "Can I see online and in-store activity?", answer: "Yes. The live workspace separates marketplace sales and orders from in-store sales recorded in SokoX." },
  { question: "Who can record incoming stock?", answer: "The live workspace uses SokoX's existing owner permission check when saving a stock receipt." },
  { question: "Can I connect another point-of-sale system?", answer: "No. SokoX Business reads data from SokoX; it does not connect to other shop or point-of-sale systems." },
];

function FAQ() {
  return (
    <section className="section faq-section" id="questions">
      <div className="page-container faq-layout">
        <div className="faq-intro"><SectionHeading eyebrow="Questions, answered plainly" title="A few things to know before you open the workspace." description="The live workspace and the demo have different data, and each is clearly marked." /></div>
        <div className="faq-list">{questions.map((item, index) => <details className="faq-item reveal" key={item.question} open={index === 0}>
          <summary><span>{item.question}</span><i aria-hidden="true" /></summary><p>{item.answer}</p>
        </details>)}</div>
      </div>
    </section>
  );
}

function BusinessCTA() {
  return (
    <section className="section business-cta" id="for-businesses">
      <div className="page-container business-cta-inner">
        <div className="business-cta-copy reveal">
          <p className="eyebrow"><span className="eyebrow-dot" />For your shop</p>
          <h2 className="section-title">Make the everyday work easier to see.</h2>
          <p className="section-description">Bring products, stock, online orders and in-store sales into a workspace connected to your SokoX business.</p>
          <div className="cta-actions"><a className="button button-primary" href="/dashboard">Open live workspace <Icon name="arrow" size={18} /></a><a className="button button-secondary" href="/demo">Explore the demo</a></div>
        </div>
        <figure className="business-cta-photo reveal">
          <Image src="/images/stock-owner.jpg" alt="A clothing shop owner checks products on a tablet" width={1400} height={788} loading="lazy" />
          <figcaption>Product and shop photography is illustrative.</figcaption>
        </figure>
      </div>
    </section>
  );
}

function DemoNote() {
  return (
    <section className="demo-note" aria-labelledby="demo-title">
      <div className="page-container demo-note-inner">
        <div><p className="eyebrow"><span className="eyebrow-dot" />Want to look around first?</p><h2 id="demo-title">Explore the demo with sample data.</h2><p>Try the dashboard and inventory controls before connecting your SokoX business. Demo changes stay in your browser session.</p></div>
        <a className="button button-primary" href="/demo">View the current demo <Icon name="arrow" size={18} /></a>
      </div>
    </section>
  );
}

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return <div className="footer-column"><h3>{title}</h3>{children}</div>;
}

function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="footer-main page-container">
        <div className="footer-intro"><a href="#overview" className="brand footer-brand"><BrandMark /><span>SokoX Business</span></a><p>A clearer view of the products, orders and sales that keep your shop moving.</p></div>
        <FooterColumn title="Explore"><a href="#features">Workspace features</a><a href="#how-it-works">How it works</a><a href="#for-businesses">For your shop</a></FooterColumn>
        <FooterColumn title="Your workspace"><a href="/dashboard">Open live workspace</a><a href="/demo">View current demo</a><a href="https://sokox.expo.app">Open SokoX</a></FooterColumn>
        <FooterColumn title="Questions"><a href="#questions">Common questions</a><a href="#overview">Back to the top</a></FooterColumn>
      </div>
      <div className="footer-bottom page-container"><p>© <bdi dir="ltr">2026</bdi> SokoX Business</p><a href="#overview">Back to top <Icon name="arrow" size={15} /></a></div>
    </footer>
  );
}

export default function Home() {
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Navbar />
    <main id="main-content">
      <Hero />
      <ProductGallery />
      <WorkspaceStory />
      <SalesChannels />
      <HowItWorks />
      <DemoNote />
      <FAQ />
      <BusinessCTA />
    </main>
    <Footer />
  </>;
}
