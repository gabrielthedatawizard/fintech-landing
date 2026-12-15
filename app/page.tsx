import type { ReactNode } from "react";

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
  ["Features", "#features"],
  ["How it works", "#how-it-works"],
  ["Plans", "#plans"],
  ["Questions", "#questions"],
];

function Navbar() {
  return (
    <header className="site-header border-b border-border bg-background">
      <div className="nav-inner mx-auto flex w-full max-w-[1368px] items-center px-6">
        <a href="#overview" className="brand focus-ring" aria-label="Nasaq home">
          <BrandMark />
          <span>Nasaq</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(([label, href], index) => (
            <a key={label} href={href} className={index === 1 ? "nav-link is-active" : "nav-link"} aria-current={index === 1 ? "page" : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="button button-small button-primary" href="#plans">Choose your plan</a>
          <details className="mobile-menu">
            <summary className="menu-trigger focus-ring"><span className="menu-bars" aria-hidden="true"><i /><i /></span><span>Menu</span></summary>
            <div className="mobile-menu-panel">
              {navItems.map(([label, href]) => <a key={label} href={href} className="mobile-nav-link">{label}</a>)}
              <a className="button button-primary mobile-menu-cta" href="#plans">Choose your plan</a>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

function HeroVisual() {
  return (
    <div className="hero-visual" aria-label="Nasaq account overview preview">
      <div className="visual-orbit visual-orbit-one" />
      <div className="visual-orbit visual-orbit-two" />
      <div className="account-preview">
        <div className="preview-topline">
          <div className="preview-brand"><BrandMark /><span>Nasaq</span></div>
          <button className="icon-button" aria-label="Notifications"><Icon name="bell" size={19} /></button>
        </div>
        <div className="balance-block">
          <p className="micro-label">Everyday account</p>
          <p className="preview-balance"><bdi dir="ltr">£8,240.60</bdi></p>
          <p className="balance-note"><span className="trend-dot" />You are on track this month</p>
        </div>
        <div className="preview-chart" aria-label="Account balance trending up over the last week">
          <div className="chart-labels"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
          <svg width="100%" height="116" viewBox="0 0 520 116" role="img" aria-label="A steady upward balance line">
            <path d="M4 94C35 88 47 80 73 83s37 11 63 0 40-32 67-26 36 23 63 10 43-40 68-30 39 16 62 3 38-23 57-12 31 6 63-11" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <circle cx="516" cy="17" r="5" fill="currentColor" />
          </svg>
        </div>
        <div className="preview-bottom">
          <div className="preview-stat"><span className="stat-icon"><Icon name="arrowDown" size={18} /></span><div><p className="micro-label">Income</p><strong><bdi dir="ltr">£3,420</bdi></strong></div></div>
          <div className="preview-stat"><span className="stat-icon"><Icon name="arrow" size={18} /></span><div><p className="micro-label">Spent</p><strong><bdi dir="ltr">£1,180</bdi></strong></div></div>
        </div>
      </div>
      <div className="floating-note"><span className="note-mark"><Icon name="check" size={16} /></span><span><strong>All up to date</strong><small>Last updated just now</small></span></div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero-section" id="overview">
      <div className="hero-inner mx-auto grid w-full max-w-[1368px] items-center px-6">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" />A more considered way to bank</p>
          <h1 className="hero-title">Make room for the <span>life you want.</span></h1>
          <p className="hero-description">One clear view of your everyday money. Thoughtful tools for spending, saving, and moving forward with confidence.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#plans">Find your way forward <Icon name="arrow" size={18} className="directional-icon" /></a>
            <a className="button button-quiet" href="#how-it-works">See how it works</a>
          </div>
          <div className="hero-assurance"><span className="assurance-icon"><Icon name="shield" size={16} /></span><span>Built around clarity, control, and care.</span></div>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}

const tools: { icon: IconName; title: string; text: string }[] = [
  { icon: "wallet", title: "Everyday account", text: "Your spending and income, together." },
  { icon: "card", title: "Flexible card", text: "A card that fits your day-to-day." },
  { icon: "arrow", title: "Simple transfers", text: "Move money with a few clear steps." },
  { icon: "target", title: "Savings goals", text: "Give every plan a place to grow." },
  { icon: "chart", title: "Spending insights", text: "See patterns without the guesswork." },
  { icon: "bell", title: "Helpful alerts", text: "Know when something needs a look." },
  { icon: "receipt", title: "Bill reminders", text: "Keep recurring costs in view." },
  { icon: "shield", title: "Account controls", text: "Manage access when you need to." },
  { icon: "coins", title: "Shared spaces", text: "Plan together with people you trust." },
  { icon: "document", title: "Clear statements", text: "Find the details behind each total." },
  { icon: "mobile", title: "On your phone", text: "Your money tools, wherever you are." },
];

function ToolsGrid() {
  return (
    <section className="section-block grid-section" id="features">
      <div className="mx-auto w-full max-w-[1368px] px-6">
        <div className="section-topline">
          <SectionHeading eyebrow="One account, many possibilities" title="A little more clarity in every part of your day." description="The essentials work better when they work together. Find the tools you need, all in one calm, connected place." />
          <ArrowLink href="#how-it-works">Explore the details</ArrowLink>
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
  { icon: "eye", title: "See the whole picture", text: "Bring balances, bills, and day-to-day spending into one view that is easy to scan." },
  { icon: "target", title: "Choose what matters", text: "Set a goal that feels right for you, then take it one small step at a time." },
  { icon: "shield", title: "Stay in control", text: "Simple controls keep your account feeling like yours, at every step." },
];

function PrincipleSection() {
  return (
    <section className="section-block principles-section">
      <div className="mx-auto w-full max-w-[1368px] px-6">
        <SectionHeading eyebrow="A better kind of everyday" title="Good money habits start with a clearer view." description="Small choices add up. Nasaq makes it easier to understand where you are and decide what comes next." centered />
        <div className="principles-grid">
          {principles.map((item, index) => (
            <article className="principle-card" key={item.title}>
              <span className="principle-index"><bdi dir="ltr">0{index + 1}</bdi></span>
              <span className="principle-icon"><Icon name={item.icon} size={24} /></span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <ArrowLink href={index === 0 ? "#overview" : index === 1 ? "#savings" : "#security"}>Learn more</ArrowLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function GoalVisual() {
  return (
    <div className="visual-panel goal-panel" aria-label="Savings goal example">
      <div className="visual-panel-head"><div><p className="micro-label">Your next chapter</p><h3>Weekend away</h3></div><span className="dots" aria-hidden="true">•••</span></div>
      <div className="goal-center">
        <div className="goal-ring"><div className="goal-ring-inner"><span>Saved</span><strong><bdi dir="ltr">68%</bdi></strong></div></div>
        <div className="goal-amount"><span><bdi dir="ltr">£1,360</bdi></span><span>of <bdi dir="ltr">£2,000</bdi></span></div>
      </div>
      <div className="goal-progress"><div className="progress-label"><span>On your way</span><strong><bdi dir="ltr">£640</bdi> to go</strong></div><div className="progress-track"><span /></div></div>
      <div className="goal-footer"><span className="avatar-stack"><i>A</i><i>J</i></span><span>Shared with Jordan</span><span className="goal-date">By 18 Aug</span></div>
    </div>
  );
}

function SavingsSection() {
  return (
    <section className="section-block feature-section" id="savings">
      <div className="feature-layout mx-auto grid w-full max-w-[1368px] items-center px-6">
        <div className="feature-visual"><GoalVisual /></div>
        <div className="feature-copy">
          <p className="eyebrow">Make plans feel possible</p>
          <h2 className="section-title">A goal is easier when you can see it growing.</h2>
          <p className="section-description">Create a space for the things you are looking forward to. Set a target, add a little when it suits you, and watch the progress become real.</p>
          <ul className="check-list">
            <li><Icon name="check" size={18} />Name each goal in your own words</li>
            <li><Icon name="check" size={18} />Choose a pace that works for you</li>
            <li><Icon name="check" size={18} />Share a plan with someone you trust</li>
          </ul>
          <ArrowLink href="#plans">Explore savings spaces</ArrowLink>
        </div>
      </div>
    </section>
  );
}

function TransferVisual() {
  return (
    <div className="visual-panel transfer-panel" aria-label="Example of a money transfer review">
      <div className="transfer-panel-head"><div><span className="small-icon"><Icon name="arrow" size={18} className="directional-icon" /></span><div><p className="micro-label">New transfer</p><h3>Review and send</h3></div></div><span className="step-count">Step 2 of 2</span></div>
      <div className="transfer-amount"><span>Amount</span><strong><bdi dir="ltr">£240.00</bdi></strong><small>From your Everyday account</small></div>
      <div className="transfer-route"><div className="route-avatar">J</div><div className="route-copy"><strong>Jordan Taylor</strong><span>Saved recipient · ends in <bdi dir="ltr">2048</bdi></span></div><span className="verified"><Icon name="check" size={16} /></span></div>
      <div className="transfer-detail"><span>Arrives</span><strong>Usually within a few moments</strong></div>
      <div className="transfer-detail"><span>Reference</span><strong>Weekend plans</strong></div>
      <div className="review-button">Review transfer <Icon name="arrow" size={16} className="directional-icon" /></div>
      <div className="secure-note"><Icon name="lock" size={14} />You will see every detail before you confirm.</div>
    </div>
  );
}

function MovingMoneySection() {
  return (
    <section className="section-block feature-section" id="how-it-works">
      <div className="feature-layout reverse-layout mx-auto grid w-full max-w-[1368px] items-center px-6">
        <div className="feature-copy">
          <p className="eyebrow">Money, moving simply</p>
          <h2 className="section-title">Send with a clear head and a clear view.</h2>
          <p className="section-description">A thoughtful transfer flow gives you the right details at the right time, so you can feel sure about what is happening before money moves.</p>
          <div className="numbered-steps">
            <div><span><bdi dir="ltr">01</bdi></span><p><strong>Choose who</strong><small>Pick a saved person or add a new recipient.</small></p></div>
            <div><span><bdi dir="ltr">02</bdi></span><p><strong>Check the details</strong><small>Review the amount, timing, and reference.</small></p></div>
            <div><span><bdi dir="ltr">03</bdi></span><p><strong>Confirm when ready</strong><small>Keep the final decision in your hands.</small></p></div>
          </div>
        </div>
        <div className="feature-visual"><TransferVisual /></div>
      </div>
    </section>
  );
}

const safetyQuestions = [
  { q: "How does Nasaq help protect my account?", a: "Your account includes secure sign-in, device controls, and clear ways to review activity. You can check the latest security information before opening an account." },
  { q: "Can I freeze my card if I misplace it?", a: "Card controls are designed to be easy to find, so you can pause your card while you look for it and turn it back on if it turns up." },
  { q: "What should I do if something looks unfamiliar?", a: "Open the transaction details and use the in-app support route to get help. You can also pause your card while you review the activity." },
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
    <div className="card-stage" aria-label="Illustration of a Nasaq debit card">
      <div className="card-shadow-shape" />
      <div className="debit-card">
        <div className="debit-card-top"><span>Nasaq</span><span className="contactless-mark">)))</span></div>
        <div className="card-chip"><span /><span /><span /><span /></div>
        <p className="card-number"><bdi dir="ltr">•••• •••• •••• 2048</bdi></p>
        <div className="debit-card-bottom"><span>EVERYDAY</span><span className="card-circles"><i /><i /></span></div>
      </div>
      <div className="card-stage-caption"><span className="caption-check"><Icon name="check" size={16} /></span><span>Ready when you are</span></div>
    </div>
  );
}

function CardSection() {
  return (
    <section className="section-block feature-section" id="card">
      <div className="feature-layout mx-auto grid w-full max-w-[1368px] items-center px-6">
        <div className="feature-visual"><CardVisual /></div>
        <div className="feature-copy">
          <p className="eyebrow">Your money, your way</p>
          <h2 className="section-title">The everyday card, with room to make it yours.</h2>
          <p className="section-description">Keep everyday spending straightforward. Set useful controls, get a clear view of activity, and make adjustments whenever life changes.</p>
          <div className="feature-facts">
            <div><span className="fact-icon"><Icon name="mobile" size={19} /></span><p><strong>Manage from your phone</strong><small>See activity and update your card settings.</small></p></div>
            <div><span className="fact-icon"><Icon name="lock" size={19} /></span><p><strong>Controls within reach</strong><small>Pause your card and review the details.</small></p></div>
          </div>
          <ArrowLink href="#plans">Find the right account</ArrowLink>
        </div>
      </div>
    </section>
  );
}

const setupQuestions = [
  { q: "What do I need to get started?", a: "You will need a supported device and the details requested during the application. We explain each step as you go, so you can see what is needed before you continue." },
  { q: "How long does an application take?", a: "Most people can complete the initial steps in a few minutes. If we need more information, we will explain what to provide and how to do it." },
  { q: "Can I use Nasaq alongside another account?", a: "Yes. You can decide which parts of your everyday money you want to manage with Nasaq and keep using your other accounts as you do today." },
];

function SetupVisual() {
  return (
    <div className="visual-panel setup-panel" aria-label="A simple three-step account setup">
      <div className="setup-heading"><p className="micro-label">A clear start</p><h3>Three small steps</h3></div>
      <div className="setup-steps">
        <div className="setup-step is-complete"><span className="setup-step-mark"><Icon name="check" size={16} /></span><div><strong>Tell us a little about you</strong><small>About 2 minutes</small></div><span className="setup-step-status">Done</span></div>
        <div className="setup-step is-complete"><span className="setup-step-mark"><Icon name="check" size={16} /></span><div><strong>Confirm it is really you</strong><small>A quick secure check</small></div><span className="setup-step-status">Done</span></div>
        <div className="setup-step is-current"><span className="setup-step-mark"><bdi dir="ltr">03</bdi></span><div><strong>Make the account yours</strong><small>Choose how you want to begin</small></div><span className="setup-step-status">Next</span></div>
      </div>
      <div className="setup-footer"><span className="setup-footer-icon"><Icon name="shield" size={17} /></span><span>Your information stays protected throughout.</span></div>
    </div>
  );
}

function GettingStartedSection() {
  return (
    <section className="section-block feature-section" id="getting-started">
      <div className="feature-layout reverse-layout mx-auto grid w-full max-w-[1368px] items-center px-6">
        <div className="feature-copy">
          <p className="eyebrow">Start without the fog</p>
          <h2 className="section-title">Know what comes next, from the very first step.</h2>
          <p className="section-description">Opening an account should feel considered, not complicated. Clear guidance helps you move at your own pace and understand what each step is for.</p>
          <div className="inline-note"><span className="inline-note-icon"><Icon name="clock" size={19} /></span><p><strong>Your time matters.</strong><span>See what is involved before you begin.</span></p></div>
          <ArrowLink href="#questions">Read about getting started</ArrowLink>
        </div>
        <div className="feature-visual"><SetupVisual /></div>
      </div>
    </section>
  );
}

const cardQuestions = [
  { q: "Can I use my card online and in shops?", a: "The card is designed for everyday purchases. Check the account terms and supported use cases in the app before relying on it for a particular payment." },
  { q: "How can I keep track of card spending?", a: "Your activity view brings recent card payments together with the rest of your account, with merchant details to help you recognize each purchase." },
  { q: "What happens if a payment is declined?", a: "You can review the payment details and card settings in the app. If you still need help, our support team can guide you through the next step." },
];

function SavingsAutomationVisual() {
  return (
    <div className="visual-panel auto-save-panel" aria-label="Example of a weekly savings rule">
      <div className="visual-panel-head"><div><p className="micro-label">A small step, on repeat</p><h3>Friday save</h3></div><span className="toggle-on" aria-label="Savings rule enabled"><i /></span></div>
      <div className="auto-save-amount"><span>Move each week</span><strong><bdi dir="ltr">£25</bdi></strong></div>
      <div className="auto-save-days"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span className="day-active">Fri</span><span>Sat</span><span>Sun</span></div>
      <div className="auto-save-destination"><span className="destination-mark"><Icon name="target" size={19} /></span><div><small>Saving towards</small><strong>New beginnings</strong></div><span className="destination-end"><bdi dir="ltr">£450</bdi></span></div>
      <div className="auto-save-note"><Icon name="spark" size={16} /><span>Change or pause your plan whenever you like.</span></div>
    </div>
  );
}

function AutomaticSavingsSection() {
  return (
    <section className="section-block feature-section" id="automatic-savings">
      <div className="feature-layout mx-auto grid w-full max-w-[1368px] items-center px-6">
        <div className="feature-visual"><SavingsAutomationVisual /></div>
        <div className="feature-copy">
          <p className="eyebrow">Consistency, made gentle</p>
          <h2 className="section-title">Make progress in the background, on your terms.</h2>
          <p className="section-description">Set a regular amount for a goal and let the routine take care of itself. You stay in charge of the timing, the amount, and every change along the way.</p>
          <ul className="check-list">
            <li><Icon name="check" size={18} />Pick a day and an amount that feels right</li>
            <li><Icon name="check" size={18} />See what is scheduled before it happens</li>
            <li><Icon name="check" size={18} />Pause whenever your plans change</li>
          </ul>
          <ArrowLink href="#plans">Explore flexible plans</ArrowLink>
        </div>
      </div>
    </section>
  );
}

const feeQuestions = [
  { q: "What does an account cost?", a: "Account features and any associated costs are explained clearly before you apply. Review the current terms for the latest details that apply to your chosen plan." },
  { q: "Will I know about a charge before it happens?", a: "We aim to show costs alongside the action they relate to, so you have an opportunity to review the details before you confirm." },
  { q: "Where can I find the full account terms?", a: "The full terms and fee information are available from the account information area. Take your time to read them before making a decision." },
];

function ActivityVisual() {
  return (
    <div className="visual-panel activity-panel" aria-label="Recent account activity preview">
      <div className="activity-heading"><div><p className="micro-label">Tuesday, 14 May</p><h3>Looking good</h3></div><span className="activity-total"><bdi dir="ltr">£124.80</bdi><small>spent today</small></span></div>
      <div className="activity-meter"><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
      <div className="activity-legend"><span><i />Everyday spend</span><span><i />Planned bills</span></div>
      <div className="activity-list">
        <div><span className="merchant-avatar merchant-one">M</span><p><strong>Market Street</strong><small>Groceries · 11:42 am</small></p><bdi dir="ltr">−£38.40</bdi></div>
        <div><span className="merchant-avatar merchant-two">C</span><p><strong>Corner Coffee</strong><small>Food &amp; drink · 9:18 am</small></p><bdi dir="ltr">−£6.80</bdi></div>
        <div><span className="merchant-avatar merchant-three">T</span><p><strong>Travel card</strong><small>Transport · 8:05 am</small></p><bdi dir="ltr">−£12.00</bdi></div>
      </div>
    </div>
  );
}

function ActivitySection() {
  return (
    <section className="section-block feature-section activity-feature" id="activity">
      <div className="feature-layout reverse-layout mx-auto grid w-full max-w-[1368px] items-center px-6">
        <div className="feature-copy">
          <p className="eyebrow">No more piecing it together</p>
          <h2 className="section-title feature-six-heading">See where today fits into the bigger picture.</h2>
          <p className="section-description">Bring your recent activity into focus. Useful categories and simple summaries can help you make sense of spending without making it feel like homework.</p>
          <div className="activity-callout"><span className="activity-callout-icon"><Icon name="pie" size={20} /></span><p><strong>Patterns, not pressure.</strong><span>Use insights when they are useful to you.</span></p></div>
          <ArrowLink href="#features">See everyday tools</ArrowLink>
        </div>
        <div className="feature-visual"><ActivityVisual /></div>
      </div>
    </section>
  );
}

const planCards = [
  { name: "Everyday", label: "A clear place to begin", price: "£0", period: "monthly", icon: "wallet" as const, features: ["A personal money overview", "Everyday card controls", "Helpful spending summaries"], featured: false },
  { name: "Together", label: "Make plans side by side", price: "£4", period: "monthly", icon: "heart" as const, features: ["Shared spaces for your plans", "A view you can manage together", "Everything in Everyday"], featured: true },
  { name: "Independent", label: "For work that moves with you", price: "£8", period: "monthly", icon: "briefcase" as const, features: ["A clearer work money view", "Set-aside spaces for tax", "Everything in Everyday"], featured: false },
];

function PlansGrid() {
  return (
    <section className="section-block plans-section" id="plans">
      <div className="mx-auto w-full max-w-[1368px] px-6">
        <div className="plans-heading"><SectionHeading eyebrow="A good fit for real life" title="Choose a plan that feels like you." description="Start with what you need today. You can always take a fresh look as life changes." /><p className="plan-note"><Icon name="check" size={16} />No pressure. Clear details before you choose.</p></div>
        <div className="plans-grid">
          {planCards.map((plan) => (
            <article className={`plan-card${plan.featured ? " plan-featured" : ""}`} key={plan.name}>
              {plan.featured ? <span className="plan-badge">A thoughtful balance</span> : null}
              <span className="plan-icon"><Icon name={plan.icon} size={23} /></span>
              <p className="plan-label">{plan.label}</p>
              <h3>{plan.name}</h3>
              <div className="plan-price"><strong><bdi dir="ltr">{plan.price}</bdi></strong><span>{plan.period}</span></div>
              <ul>{plan.features.map((feature) => <li key={feature}><Icon name="check" size={16} />{feature}</li>)}</ul>
              <a className={plan.featured ? "button button-primary plan-cta" : "button button-secondary plan-cta"} href="#footer">Explore {plan.name}</a>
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
          <p className="eyebrow">A little more room to move</p>
          <h2 className="section-title">Your next step can be a small one.</h2>
          <p className="section-description">Take a closer look at the tools, find the account that fits, and move forward when you feel ready.</p>
          <div className="closing-actions"><a className="button button-primary" href="#plans">Explore Nasaq <Icon name="arrow" size={18} className="directional-icon" /></a><a href="#questions" className="closing-text-link">Read the common questions</a></div>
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
          <a href="#overview" className="brand footer-brand" aria-label="Nasaq home"><BrandMark /><span>Nasaq</span></a>
          <h2>A clearer relationship with your money.</h2>
          <p>Thoughtful tools for the everyday decisions that shape what comes next.</p>
        </div>
        <div className="footer-column"><h3>Explore</h3><a href="#features">Everyday tools</a><a href="#savings">Savings spaces</a><a href="#card">Your card</a><a href="#plans">Plans</a></div>
        <div className="footer-column"><h3>Here to help</h3><a href="#questions">Common questions</a><a href="#getting-started">Getting started</a><a href="#security">Account safety</a><a href="#footer">Contact support</a></div>
        <div className="footer-column"><h3>About Nasaq</h3><a href="#overview">Our approach</a><a href="#activity">Money insights</a><a href="#footer">Privacy</a><a href="#footer">Terms</a></div>
      </div>
      <div className="footer-bottom mx-auto flex w-full max-w-[1368px] items-center justify-between px-6">
        <p>© <bdi dir="ltr">2026</bdi> Nasaq Financial. Made for the life you want.</p>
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
        <SavingsSection />
        <MovingMoneySection />
        <FaqBlock id="security" eyebrow="Care comes first" title="Keeping money safe should feel simple." description="Clear information is part of feeling confident. Here are a few things people often ask about account safety." items={safetyQuestions} openFirst asideTitle="Your choices stay close" asideText="Find controls and helpful guidance without having to search for them." />
        <CardSection />
        <FaqBlock id="questions" eyebrow="Getting started" title="A good beginning, at your pace." description="A few practical details can make a new account feel easier to explore." items={setupQuestions} asideTitle="One step at a time" asideText="See what is needed, understand why, then decide how you would like to continue." />
        <GettingStartedSection />
        <FaqBlock id="card-questions" eyebrow="Using your account" title="Everyday questions, answered clearly." description="A little context can make the day-to-day feel that bit more straightforward." items={cardQuestions} asideTitle="A clearer way to manage" asideText="Review recent activity and card settings in one connected account view." />
        <AutomaticSavingsSection />
        <FaqBlock id="fees" eyebrow="Clear from the start" title="Know what to expect from your plan." description="We believe account details should be easy to find and easy to understand." items={feeQuestions} asideTitle="No fine-print surprises" asideText="Take your time with the terms and account details before you make a choice." />
        <ActivitySection />
        <PlansGrid />
        <ClosingSection />
      </main>
      <Footer />
    </>
  );
}
