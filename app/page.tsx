import type { ReactNode } from "react";
import Image from "next/image";

type IconName =
  | "arrow"
  | "arrowDown"
  | "bell"
  | "briefcase"
  | "calendar"
  | "card"
  | "chart"
  | "check"
  | "chevron"
  | "clock"
  | "coins"
  | "document"
  | "eye"
  | "globe"
  | "heart"
  | "help"
  | "lock"
  | "mobile"
  | "pie"
  | "package"
  | "receipt"
  | "shield"
  | "spark"
  | "target"
  | "wallet";

const iconPaths: Record<IconName, string[]> = {
  arrow: ["M5 12h14", "m13 6 6 6-6 6"],
  arrowDown: ["M12 5v14", "m19 12-7 7-7-7"],
  bell: ["M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9", "M10 21h4"],
  briefcase: ["M3 8h18v12H3z", "M8 8V5h8v3", "M3 13h18", "M10 13v2h4v-2"],
  calendar: ["M4 5h16v16H4z", "M8 3v4", "M16 3v4", "M4 10h16"],
  card: ["M3 6h18v12H3z", "M3 10h18", "M7 15h4"],
  chart: ["M4 19V5", "M4 19h17", "m7 15 4-4 3 2 6-7"],
  check: ["m5 12 4 4L19 6"],
  chevron: ["m7 10 5 5 5-5"],
  clock: ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z", "M12 6v6l4 2"],
  coins: ["M12 8c4.4 0 8-1.3 8-3s-3.6-3-8-3-8 1.3-8 3 3.6 3 8 3Z", "M4 5v5c0 1.7 3.6 3 8 3s8-1.3 8-3V5", "M4 10v5c0 1.7 3.6 3 8 3 1.3 0 2.5-.1 3.6-.4", "M4 15v4c0 1.7 3.6 3 8 3 1.4 0 2.8-.2 4-.5"],
  document: ["M6 3h9l5 5v13H6z", "M14 3v6h6", "M9 13h8", "M9 17h8"],
  eye: ["M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z", "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"],
  globe: ["M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z", "M3 12h18", "M12 3a15 15 0 0 1 0 18", "M12 3a15 15 0 0 0 0 18"],
  heart: ["M20.8 8.8c0 5.1-8.8 10.2-8.8 10.2S3.2 13.9 3.2 8.8A4.3 4.3 0 0 1 12 6.4a4.3 4.3 0 0 1 8.8 2.4Z"],
  help: ["M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3", "M12 17h.01", "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z"],
  lock: ["M5 11h14v10H5z", "M8 11V7a4 4 0 0 1 8 0v4", "M12 15v2"],
  mobile: ["M7 2h10v20H7z", "M11 18h2"],
  pie: ["M12 3a9 9 0 1 0 9 9h-9z", "M15 3.5A9 9 0 0 1 20.5 9H15z"],
  package: ["m12 3 9 4.5v9L12 21l-9-4.5v-9z", "m12 12 9-4.5", "m12 12-9-4.5", "M12 21v-9", "m7.5 5.25 9 4.5"],
  receipt: ["M5 3 7 4.5 9 3l3 1.5L15 3l2 1.5L19 3v18l-2-1.5-2 1.5-3-1.5L9 21l-2-1.5L5 21z", "M9 9h6", "M9 13h6", "M9 17h3"],
  shield: ["M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z", "m9 12 2 2 4-4"],
  spark: ["m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z", "m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14Z"],
  target: ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z", "M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z", "M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"],
  wallet: ["M4 6h16v15H4z", "M4 6l2-3h14v3", "M15 13h5", "M15 13a1 1 0 1 0 0 .01"],
};

function Icon({ name, size = 24, className = "" }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconPaths[name].map((path) => <path key={path} d={path} />)}
    </svg>
  );
}

function BrandMark() {
  return (
    <svg aria-hidden="true" width="34" height="34" viewBox="0 0 34 34" fill="none">
      <path d="M7 9h20M7 17h15M7 25h10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="25" cy="25" r="2" fill="currentColor" />
    </svg>
  );
}

function ArrowLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} className={`arrow-link ${className}`}>
      <span>{children}</span>
      <Icon name="arrow" size={18} className="directional-icon" />
    </a>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
}) {
  return (
    <div className={`section-heading${centered ? " is-centered" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}

const navItems = [
  ["Overview", "#overview"],
  ["Inventory", "#features"],
  ["How it works", "#how-it-works"],
  ["For your shop", "#plans"],
  ["Questions", "#questions"],
];

function Navbar() {
  return (
    <header className="site-header border-b border-border bg-background">
      <div className="nav-inner mx-auto flex w-full max-w-[1368px] items-center px-6">
        <a href="#overview" className="brand focus-ring" aria-label="SokoX Business home">
          <BrandMark />
          <span>SokoX Business</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(([label, href], index) => (
            <a key={label} href={href} className={index === 1 ? "nav-link is-active" : "nav-link"} aria-current={index === 1 ? "page" : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="nav-link hidden md:inline-flex" href="/demo">View current demo</a>
          <a className="button button-small button-primary" href="/dashboard">Open live workspace</a>
          <details className="mobile-menu">
            <summary className="menu-trigger focus-ring"><span className="menu-bars" aria-hidden="true"><i /><i /></span><span>Menu</span></summary>
            <div className="mobile-menu-panel">
              {navItems.map(([label, href]) => <a key={label} href={href} className="mobile-nav-link">{label}</a>)}
              <a className="mobile-nav-link" href="/dashboard">Live workspace</a>
              <a className="mobile-nav-link" href="/demo">View current demo</a>
              <a className="button button-primary mobile-menu-cta" href="#plans">Explore SokoX Business</a>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

function HeroVisual() {
  return (
    <div className="hero-visual" aria-label="A shop owner reviewing clothing inventory">
      <div className="hero-photo-frame">
        <Image src="/images/stock-owner.jpg" alt="A clothing shop owner checking inventory on a tablet" width={1400} height={788} priority className="hero-shop-photo" />
        <div className="photo-caption"><span className="caption-check"><Icon name="check" size={16} /></span><span><strong>One clear stock view</strong><small>Products, orders, and restocks together</small></span></div>
      </div>
      <div className="inventory-float-card">
        <div className="inventory-float-heading"><span className="inventory-float-icon"><Icon name="package" size={19} /></span><span><strong>Stock overview</strong><small>Demo data · sample shop</small></span></div>
        <div className="inventory-float-metrics"><span><bdi dir="ltr">1,284</bdi><small>items tracked</small></span><span><bdi dir="ltr">12</bdi><small>need a restock</small></span></div>
        <div className="inventory-float-progress"><span /></div>
        <div className="inventory-float-foot"><span>Stock health</span><strong>Looking steady</strong></div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero-section" id="overview">
      <div className="hero-inner mx-auto grid w-full max-w-[1368px] items-center px-6">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" />A calmer way to run your shop</p>
          <h1 className="hero-title">Know what you have. <span>Move what you make.</span></h1>
          <p className="hero-description">The live workspace reads inventory, marketplace orders, and sales from SokoX. Open the separate demo to explore additional sample workflows.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="/dashboard">Open the live workspace <Icon name="arrow" size={18} className="directional-icon" /></a>
            <a className="button button-secondary" href="/demo">Explore the current demo</a>
            <a className="button button-quiet" href="#how-it-works">See how it works</a>
          </div>
          <div className="hero-assurance"><span className="assurance-icon"><Icon name="shield" size={16} /></span><span>Live data stays in your existing SokoX business.</span></div>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}

const tools: { icon: IconName; title: string; text: string }[] = [
  { icon: "package", title: "Live stock counts", text: "See current quantities from your SokoX business." },
  { icon: "receipt", title: "Marketplace orders", text: "Review recent orders linked to your business." },
  { icon: "bell", title: "Stock attention", text: "See products SokoX estimates may run out soon." },
  { icon: "target", title: "Receive stock", text: "Owners can record incoming stock through SokoX." },
  { icon: "chart", title: "Sales trends", text: "Review marketplace sales from SokoX's summary." },
  { icon: "globe", title: "Separate sales views", text: "Marketplace and recorded in-shop sales stay distinct." },
  { icon: "receipt", title: "Sample supplier flow", text: "Explore a purchase-order concept in the demo." },
  { icon: "shield", title: "SokoX permissions", text: "Existing business roles control stock receipts." },
  { icon: "coins", title: "Selling prices", text: "Review product prices; costs and valuation are not shown." },
  { icon: "document", title: "Demo exports", text: "Try sample exports without exporting business records." },
  { icon: "mobile", title: "Responsive workspace", text: "Open the web dashboard on desktop or phone." },
];

function ToolsGrid() {
  return (
    <section className="section-block grid-section" id="features">
      <div className="mx-auto w-full max-w-[1368px] px-6">
        <div className="section-topline">
          <SectionHeading eyebrow="Live SokoX data and sample tools" title="Every product has a place in the picture." description="The live workspace reads your SokoX products, stock, orders, and sales. The demo previews additional inventory workflows with sample data." />
          <ArrowLink href="#how-it-works">Explore the sample workflow</ArrowLink>
        </div>
        <div className="tools-grid">
          {tools.map((tool, index) => (
            <article className="tool-card" key={tool.title}>
              <div className="tool-card-top"><span className="tool-icon"><Icon name={tool.icon} size={22} /></span><span className="tool-number"><bdi dir="ltr">{String(index + 1).padStart(2, "0")}</bdi></span></div>
              <h3>{tool.title}</h3>
              <p>{tool.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const principles: { icon: IconName; title: string; text: string }[] = [
  { icon: "eye", title: "See a sample shop", text: "Explore the demo's example products and store views." },
  { icon: "target", title: "Try reorder points", text: "Preview custom stock thresholds in the sample dashboard." },
  { icon: "shield", title: "Review team access", text: "Live access follows the owner and staff roles in SokoX." },
];

function PrincipleSection() {
  return (
    <section className="section-block principles-section">
      <div className="mx-auto w-full max-w-[1368px] px-6">
        <SectionHeading eyebrow="Sample workflows" title="A little more clarity on every shelf." description="Use the demo to explore example stock views and reorder flows. The live workspace shows the inventory and sales SokoX already records." centered />
        <div className="principles-grid">
          {principles.map((item, index) => (
            <article className="principle-card" key={item.title}>
              <span className="principle-index"><bdi dir="ltr">0{index + 1}</bdi></span>
              <span className="principle-icon"><Icon name={item.icon} size={24} /></span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <ArrowLink href={index === 0 ? "#overview" : index === 1 ? "#stock" : "#security"}>Learn more</ArrowLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function StockHealthVisual() {
  return (
    <div className="visual-panel goal-panel" aria-label="Example of inventory health">
      <div className="visual-panel-head"><div><p className="micro-label">Across two shop locations</p><h3>Stock health</h3></div><span className="dots" aria-hidden="true">•••</span></div>
      <div className="goal-center">
        <div className="goal-ring"><div className="goal-ring-inner"><span>Healthy stock</span><strong><bdi dir="ltr">87%</bdi></strong></div></div>
        <div className="goal-amount"><span><bdi dir="ltr">148</bdi> items</span><span>across <bdi dir="ltr">42</bdi> products</span></div>
      </div>
      <div className="goal-progress"><div className="progress-label"><span>Above your reorder point</span><strong><bdi dir="ltr">36</bdi> items</strong></div><div className="progress-track"><span /></div></div>
      <div className="goal-footer"><span className="avatar-stack"><i>M</i><i>J</i></span><span>Updated by your team</span><span className="goal-date">Just now</span></div>
    </div>
  );
}

function StockReadinessSection() {
  return (
    <section className="section-block feature-section" id="stock">
      <div className="feature-layout mx-auto grid w-full max-w-[1368px] items-center px-6">
        <div className="feature-visual"><StockHealthVisual /></div>
        <div className="feature-copy">
          <p className="eyebrow">Demo preview · Stock health</p>
          <h2 className="section-title">Know what is ready, low, and worth a closer look.</h2>
          <p className="section-description">Explore sample stock filters and reorder points in the demo. The live workspace shows quantities and stock-risk estimates from SokoX.</p>
          <ul className="check-list">
            <li><Icon name="check" size={18} />See on-hand stock by product and location</li>
            <li><Icon name="check" size={18} />Set a low-stock point that makes sense</li>
            <li><Icon name="check" size={18} />Adjust a count as stock moves</li>
          </ul>
          <ArrowLink href="/demo">Explore demo stock controls</ArrowLink>
        </div>
      </div>
    </section>
  );
}

function TransferVisual() {
  return (
    <div className="visual-panel transfer-panel" aria-label="Example of a supplier restock order">
      <div className="transfer-panel-head"><div><span className="small-icon"><Icon name="package" size={18} /></span><div><p className="micro-label">Restock draft</p><h3>Review purchase order</h3></div></div><span className="step-count">Step 2 of 2</span></div>
      <div className="transfer-amount"><span>Supplier</span><strong>Clay &amp; Co.</strong><small>Pottery and homewares</small></div>
      <div className="transfer-route"><div className="route-avatar">C</div><div className="route-copy"><strong>Stoneware Mug, Fog</strong><span>SKU <bdi dir="ltr">ST-MUG-01</bdi> · reorder point <bdi dir="ltr">18</bdi></span></div><span className="verified"><Icon name="check" size={16} /></span></div>
      <div className="transfer-detail"><span>Suggested quantity</span><strong><bdi dir="ltr">24</bdi> units</strong></div>
      <div className="transfer-detail"><span>Expected delivery</span><strong>Confirm with supplier</strong></div>
      <div className="review-button">Review restock <Icon name="arrow" size={16} /></div>
      <div className="secure-note"><Icon name="lock" size={14} />Check quantities before you place an order.</div>
    </div>
  );
}

function MovingMoneySection() {
  return (
    <section className="section-block feature-section" id="how-it-works">
      <div className="feature-layout reverse-layout mx-auto grid w-full max-w-[1368px] items-center px-6">
        <div className="feature-copy">
          <p className="eyebrow">Sample workflow · Restocking</p>
          <h2 className="section-title">Turn a stock warning into a clear next step.</h2>
          <p className="section-description">This demo sketches a supplier restock flow. Supplier records and purchase orders are not connected to the live SokoX workspace.</p>
          <div className="numbered-steps">
            <div><span><bdi dir="ltr">01</bdi></span><p><strong>Spot what is running low</strong><small>Filter the catalogue to products needing attention.</small></p></div>
            <div><span><bdi dir="ltr">02</bdi></span><p><strong>Review the quantity</strong><small>Check your on-hand count and reorder point.</small></p></div>
            <div><span><bdi dir="ltr">03</bdi></span><p><strong>Update your stock</strong><small>Record a delivery when it reaches the shop.</small></p></div>
          </div>
        </div>
        <div className="feature-visual"><TransferVisual /></div>
      </div>
    </section>
  );
}

const safetyQuestions = [
  { q: "Who can receive stock?", a: "Business owners can record incoming stock in the live workspace. SokoX checks the user's role again before saving. Edits in the demo stay in that browser session." },
  { q: "What can I review in the live workspace?", a: "It reads your SokoX inventory, marketplace sales, and recent marketplace orders. The demo has a separate sample activity view." },
  { q: "Does this connect to my shop?", a: "The live workspace connects to the businesses already linked to your SokoX account. The demo uses separate sample data, and other POS systems are not connected." },
];

function FaqBlock({
  id,
  eyebrow,
  title,
  description,
  items,
  openFirst = false,
  asideTitle = "A little more peace of mind",
  asideText = "Good support starts with useful information and a clear next step.",
}: {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  items: { q: string; a: string }[];
  openFirst?: boolean;
  asideTitle?: string;
  asideText?: string;
}) {
  return (
    <section className="section-block faq-section" id={id}>
      <div className="faq-layout mx-auto grid w-full max-w-[1368px] px-6">
        <div className="faq-aside">
          <SectionHeading eyebrow={eyebrow} title={title} description={description} />
          <div className="faq-help-card"><span className="faq-help-icon"><Icon name="help" size={23} /></span><h3>{asideTitle}</h3><p>{asideText}</p><ArrowLink href="#footer">Visit our help centre</ArrowLink></div>
        </div>
        <div className="faq-list">
          {items.map((item, index) => (
            <details className="faq-item" key={item.q} open={openFirst && index === 0}>
              <summary><span>{item.q}</span><Icon name="chevron" size={20} className="faq-chevron" /></summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function CardVisual() {
  return (
    <div className="product-photo-grid" aria-label="Product photography of a shop's ceramic stock">
      <figure className="product-photo-main">
        <Image src="/images/sunlit-ceramics.jpg" alt="Rows of ceramic vases and jars in a pottery workshop" width={1200} height={800} />
        <figcaption><span>Pottery and homewares</span><strong>42 products tracked</strong></figcaption>
      </figure>
      <figure className="product-photo-side">
        <Image src="/images/neutral-collection.jpg" alt="A collection of handmade ceramic vases in neutral tones" width={900} height={600} />
        <figcaption><span>New arrivals</span><strong>Ready to catalogue</strong></figcaption>
      </figure>
      <div className="product-photo-chip"><span className="caption-check"><Icon name="check" size={16} /></span><span>Photos alongside stock details</span></div>
    </div>
  );
}

function CardSection() {
  return (
    <section className="section-block feature-section" id="catalogue">
      <div className="feature-layout mx-auto grid w-full max-w-[1368px] items-center px-6">
        <div className="feature-visual"><CardVisual /></div>
        <div className="feature-copy">
          <p className="eyebrow">Demo preview · Product catalogue</p>
          <h2 className="section-title">Let every product photo lead to the details that matter.</h2>
          <p className="section-description">Browse sample product images, SKUs, and categories in the demo. The live workspace reads product names, variants, prices, and quantities from SokoX.</p>
          <div className="feature-facts">
            <div><span className="fact-icon"><Icon name="package" size={19} /></span><p><strong>Search the whole catalogue</strong><small>Use a product name, SKU, or category.</small></p></div>
            <div><span className="fact-icon"><Icon name="chart" size={19} /></span><p><strong>Review price and stock</strong><small>The live workspace shows selling prices and current counts.</small></p></div>
          </div>
          <ArrowLink href="/demo">Browse the sample catalogue</ArrowLink>
        </div>
      </div>
    </section>
  );
}

const setupQuestions = [
  { q: "What do I need to get started?", a: "Add a product name, SKU, and starting stock count to see how the catalogue works. The demo begins with sample products already loaded." },
  { q: "Can I manage more than one location?", a: "The demo includes sample store scopes. The live workspace follows the business-wide data available from your SokoX account." },
  { q: "Can I use this with my existing shop system?", a: "The live workspace uses your SokoX account and business. Other shop or point-of-sale systems are not connected." },
];

function SetupVisual() {
  return (
    <div className="visual-panel setup-panel" aria-label="A simple three-step inventory setup">
      <div className="setup-heading"><p className="micro-label">A clear start</p><h3>Set up your catalogue</h3></div>
      <div className="setup-steps">
        <div className="setup-step is-complete"><span className="setup-step-mark"><Icon name="check" size={16} /></span><div><strong>Add your first products</strong><small>Names, SKUs, and categories</small></div><span className="setup-step-status">Done</span></div>
        <div className="setup-step is-complete"><span className="setup-step-mark"><Icon name="check" size={16} /></span><div><strong>Set starting stock</strong><small>Counts for each location</small></div><span className="setup-step-status">Done</span></div>
        <div className="setup-step is-current"><span className="setup-step-mark"><bdi dir="ltr">03</bdi></span><div><strong>Choose reorder points</strong><small>Know when to take a look</small></div><span className="setup-step-status">Next</span></div>
      </div>
      <div className="setup-footer"><span className="setup-footer-icon"><Icon name="shield" size={17} /></span><span>Start with a sample catalogue in the demo.</span></div>
    </div>
  );
}

function GettingStartedSection() {
  return (
    <section className="section-block feature-section" id="getting-started">
      <div className="feature-layout reverse-layout mx-auto grid w-full max-w-[1368px] items-center px-6">
        <div className="feature-copy">
          <p className="eyebrow">Demo preview · A practical start</p>
          <h2 className="section-title">Bring the catalogue into focus, one shelf at a time.</h2>
          <p className="section-description">Start with the sample catalogue in the demo and try its product and stock controls. The live workspace currently reads the products already saved in SokoX.</p>
          <div className="inline-note"><span className="inline-note-icon"><Icon name="clock" size={19} /></span><p><strong>Keep it manageable.</strong><span>You can build your product list in small steps.</span></p></div>
          <ArrowLink href="/demo">Start with the sample inventory</ArrowLink>
        </div>
        <div className="feature-visual"><SetupVisual /></div>
      </div>
    </section>
  );
}

const cardQuestions = [
  { q: "Can I search products by SKU?", a: "Yes. The sample inventory view lets you search by name, SKU, or category so a teammate can find the right product quickly." },
  { q: "Can I change a product's stock count?", a: "Use the plus and minus controls on a product row to adjust its on-hand quantity in the interactive preview. Those changes stay in the current browser session." },
  { q: "Can I add a product?", a: "Choose Add product in the Products view to add a sample item with a name, SKU, category, and starting quantity." },
];

function SavingsAutomationVisual() {
  return (
    <div className="visual-panel auto-save-panel" aria-label="Example of a low-stock reorder reminder">
      <div className="visual-panel-head"><div><p className="micro-label">A useful nudge</p><h3>Low-stock alert</h3></div><span className="toggle-on" aria-label="Stock reminder enabled"><i /></span></div>
      <div className="auto-save-amount"><span>Notify me when stock reaches</span><strong><bdi dir="ltr">8</bdi> units</strong></div>
      <div className="auto-save-days"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span className="day-active">Fri</span><span>Sat</span><span>Sun</span></div>
      <div className="auto-save-destination"><span className="destination-mark"><Icon name="package" size={19} /></span><div><small>Watching product</small><strong>Stoneware Mug, Fog</strong></div><span className="destination-end"><bdi dir="ltr">24</bdi> now</span></div>
      <div className="auto-save-note"><Icon name="spark" size={16} /><span>Set a reminder that fits how your shop works.</span></div>
    </div>
  );
}

function AutomaticSavingsSection() {
  return (
    <section className="section-block feature-section" id="reorder-points">
      <div className="feature-layout mx-auto grid w-full max-w-[1368px] items-center px-6">
        <div className="feature-visual"><SavingsAutomationVisual /></div>
        <div className="feature-copy">
          <p className="eyebrow">Demo preview · Reorder reminders</p>
          <h2 className="section-title">Set a low-stock point before the shelf gets empty.</h2>
          <p className="section-description">Try sample reorder levels and low-stock filters in the demo. The live workspace uses SokoX's own stock-risk estimates instead of custom thresholds.</p>
          <ul className="check-list">
            <li><Icon name="check" size={18} />Choose a reorder point for each product</li>
            <li><Icon name="check" size={18} />Filter the catalogue to low-stock items</li>
            <li><Icon name="check" size={18} />Adjust counts as deliveries arrive</li>
          </ul>
          <ArrowLink href="/demo">Review sample stock levels</ArrowLink>
        </div>
      </div>
    </section>
  );
}

const feeQuestions = [
  { q: "Does the live workspace use real inventory data?", a: "Yes. It reads the inventory attached to your existing SokoX business. The demo at /demo uses separate sample records." },
  { q: "Are stock changes saved to SokoX?", a: "Owners can record incoming stock through SokoX's existing stock function. Quantity edits in the demo are temporary and do not change SokoX." },
  { q: "Can I export business inventory?", a: "The live workspace does not export business records. The demo has sample export controls, and those contain demonstration data only." },
];

function ActivityVisual() {
  return (
    <div className="visual-panel activity-panel" aria-label="Recent inventory movement preview">
      <div className="activity-heading"><div><p className="micro-label">Today, across all locations</p><h3>Stock movement</h3></div><span className="activity-total"><bdi dir="ltr">+24</bdi><small>units received</small></span></div>
      <div className="activity-meter"><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
      <div className="activity-legend"><span><i />Received</span><span><i />Sold</span></div>
      <div className="activity-list">
        <div><span className="merchant-avatar merchant-one">+</span><p><strong>Stoneware Mug, Fog</strong><small>Delivery received · Main shop</small></p><bdi dir="ltr">+24</bdi></div>
        <div><span className="merchant-avatar merchant-two">−</span><p><strong>Wool Throw, Moss</strong><small>Online order · Fulfilled</small></p><bdi dir="ltr">−2</bdi></div>
        <div><span className="merchant-avatar merchant-three">+</span><p><strong>Glass Carafe, 1 L</strong><small>Count adjusted · Harbor shop</small></p><bdi dir="ltr">+6</bdi></div>
      </div>
    </div>
  );
}

function ActivitySection() {
  return (
    <section className="section-block feature-section activity-feature" id="activity">
      <div className="feature-layout reverse-layout mx-auto grid w-full max-w-[1368px] items-center px-6">
        <div className="feature-copy">
          <p className="eyebrow">Demo preview · Stock activity</p>
          <h2 className="section-title feature-six-heading">See what moved, and where it went.</h2>
          <p className="section-description">Keep incoming deliveries, fulfilled orders, and manual count changes in view. A tidy activity trail makes stock movement easier to understand.</p>
          <div className="activity-callout"><span className="activity-callout-icon"><Icon name="pie" size={20} /></span><p><strong>Useful context, at a glance.</strong><span>Follow stock as it moves through the shop.</span></p></div>
          <ArrowLink href="/demo">Open the sample activity view</ArrowLink>
        </div>
        <div className="feature-visual"><ActivityVisual /></div>
      </div>
    </section>
  );
}

const planCards = [
  { name: "Essentials", label: "For a focused product list", price: "Core", period: "inventory", icon: "package" as const, features: ["Product catalogue", "Stock counts and reorder points", "Sample order workflow"], featured: false },
  { name: "Growing shop", label: "For a busier daily rhythm", price: "Plus", period: "workspace", icon: "chart" as const, features: ["Online and in-store views", "Movement and order summaries", "Team-ready workspace"], featured: true },
  { name: "Multi-location", label: "For stock in more places", price: "Team", period: "workspace", icon: "briefcase" as const, features: ["Location-aware stock views", "Shared product records", "A clear view across the shop"], featured: false },
];

function PlansGrid() {
  return (
    <section className="section-block plans-section" id="plans">
      <div className="mx-auto w-full max-w-[1368px] px-6">
        <div className="plans-heading"><SectionHeading eyebrow="Inventory that fits your setup" title="Start with the way your shop works." description="Explore a simple catalogue, a growing team view, or stock across multiple locations." /><p className="plan-note"><Icon name="check" size={16} />Example packages for the product preview.</p></div>
        <div className="plans-grid">
          {planCards.map((plan) => (
            <article className={`plan-card${plan.featured ? " plan-featured" : ""}`} key={plan.name}>
              {plan.featured ? <span className="plan-badge">A thoughtful balance</span> : null}
              <span className="plan-icon"><Icon name={plan.icon} size={23} /></span>
              <p className="plan-label">{plan.label}</p>
              <h3>{plan.name}</h3>
              <div className="plan-price"><strong><bdi dir="ltr">{plan.price}</bdi></strong><span>{plan.period}</span></div>
              <ul>{plan.features.map((feature) => <li key={feature}><Icon name="check" size={16} />{feature}</li>)}</ul>
              <a className={plan.featured ? "button button-primary plan-cta" : "button button-secondary plan-cta"} href="/demo">View {plan.name} in the demo</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ClosingSection() {
  return (
    <section className="section-block closing-section" id="next-step">
      <div className="closing-card mx-auto grid w-full max-w-[1368px] items-center px-6">
        <div className="closing-copy">
          <p className="eyebrow">A clearer shop floor</p>
          <h2 className="section-title">Bring your inventory into view.</h2>
          <p className="section-description">Open the live workspace to review your SokoX data, or browse the separate demo to try sample inventory flows.</p>
          <div className="closing-actions"><a className="button button-primary" href="/dashboard">Open live workspace <Icon name="arrow" size={18} className="directional-icon" /></a><a href="/demo" className="closing-text-link">Explore the current demo</a></div>
        </div>
        <div className="closing-visual" aria-hidden="true">
          <div className="closing-circle closing-circle-one" />
          <div className="closing-circle closing-circle-two" />
          <div className="closing-mark"><BrandMark /></div>
          <div className="closing-note"><span className="note-mark"><Icon name="spark" size={16} /></span><span><strong>Made for real life</strong><small>Simple tools, thoughtful details</small></span></div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="footer-main mx-auto w-full max-w-[1368px] px-6">
        <div className="footer-intro">
          <a href="#overview" className="brand footer-brand" aria-label="SokoX Business home"><BrandMark /><span>SokoX Business</span></a>
          <h2>A clearer view of the stock that keeps your shop moving.</h2>
          <p>Thoughtful inventory tools for independent shops and small teams.</p>
        </div>
        <div className="footer-column"><h3>Explore</h3><a href="#features">Inventory tools</a><a href="#stock">Stock health</a><a href="#catalogue">Product catalogue</a><a href="/dashboard">Live workspace</a></div>
        <div className="footer-column"><h3>Here to help</h3><a href="#questions">Common questions</a><a href="#getting-started">Getting started</a><a href="#security">Sample data</a><a href="/demo">Open current demo</a></div>
        <div className="footer-column"><h3>About SokoX Business</h3><a href="#overview">Our approach</a><a href="#activity">Stock movement</a><a href="#footer">Privacy</a><a href="#footer">Terms</a></div>
      </div>
      <div className="footer-bottom mx-auto flex w-full max-w-[1368px] items-center justify-between px-6">
        <p>© <bdi dir="ltr">2026</bdi> SokoX Business. Made for the work you do.</p>
        <div className="footer-meta"><a href="#footer">Privacy</a><a href="#footer">Terms</a><a href="#footer">Accessibility</a></div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <ToolsGrid />
        <PrincipleSection />
        <StockReadinessSection />
        <MovingMoneySection />
        <FaqBlock id="security" eyebrow="Connected workspace and demo" title="Know which data each dashboard uses." description="The live workspace reads from your SokoX account. The current demo stays separate and uses sample records." items={safetyQuestions} openFirst asideTitle="Your SokoX business" asideText="Sign in to review its inventory, marketplace sales, and orders." />
        <CardSection />
        <FaqBlock id="questions" eyebrow="Getting started" title="A good start for your product list." description="A few practical details can make a new inventory workspace easier to explore." items={setupQuestions} asideTitle="One shelf at a time" asideText="Browse the sample catalogue and try the stock controls." />
        <GettingStartedSection />
        <FaqBlock id="card-questions" eyebrow="Demo catalogue" title="Everyday inventory questions, answered clearly." description="Find out how the sample product list and stock controls work in the demo." items={cardQuestions} asideTitle="A practical catalogue" asideText="Search products and adjust sample quantities in the demo." />
        <AutomaticSavingsSection />
        <FaqBlock id="fees" eyebrow="Data and permissions" title="Explore both workspaces with confidence." description="Live stock receipts use SokoX's owner check. Sample edits remain isolated in the demo." items={feeQuestions} asideTitle="Permission checked" asideText="SokoX verifies the owner role when incoming stock is saved." />
        <ActivitySection />
        <PlansGrid />
        <ClosingSection />
      </main>
      <Footer />
    </>
  );
}
