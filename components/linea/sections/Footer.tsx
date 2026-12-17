import type { CSSProperties } from 'react';

/** Footer follows the Linea template, with SokoX destinations and the original design credit. */
export default function Footer() {
  return (
    <footer className="footer on-dark" id="footer" data-8b-section="footer" aria-labelledby="footer-title">
      <div className="footer__sheet m-band-4" aria-hidden="true" />
      <div className="footer__inner l-wrap">
        <div className="footer__top">
          <div className="footer__pitch">
            <h2 className="m-text-5" id="footer-title">Inventory, orders and sales for your shop.</h2>
            <p className="m-text-4">A business workspace connected to your existing SokoX account.</p>
            <a className="m-link m-text-6" href="#hero">Back to the top</a>
          </div>
          <div className="footer__cols m-text-6" data-8b-items=":scope > .footer__col">
            <div className="footer__col">
              <h2 className="m-text-6">Product</h2>
              <ul>
                <li><a className="m-link-2" href="#listen">How it works</a></li>
                <li><a className="m-link-2" href="#calls">Inventory</a></li>
                <li><a className="m-link-2" href="#rooms">Sales channels</a></li>
                <li><a className="m-link-2" href="#tune">Workspace views</a></li>
              </ul>
            </div>
            <div className="footer__col">
              <h2 className="m-text-6">Your workspace</h2>
              <ul>
                <li><a className="m-link-2" href="/dashboard">Open live workspace</a></li>
                <li><a className="m-link-2" href="/demo">View sample demo</a></li>
                <li><a className="m-link-2" href="#contact">Choose where to start</a></li>
                <li><a className="m-link-2" href="#faq">Questions</a></li>
              </ul>
            </div>
            <div className="footer__col">
              <h2 className="m-text-6">SokoX</h2>
              <ul>
                <li><a className="m-link-2" href="#voices">Workspace features</a></li>
                <li><a className="m-link-2" href="#setup">How it works</a></li>
                <li><a className="m-link-2" href="https://sokox.expo.app">Open SokoX</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer__brand" aria-hidden="true">
          <svg className="footer__logo" viewBox="0 0 40 28">
            <path className="footer__logo-a" pathLength="1" d="M3 19C10 5 17 5 21 14s11 9 16-6" />
            <path className="footer__logo-b" pathLength="1" d="M3 10c7 13 14 13 18 4s11-10 16 5" />
          </svg>
          <p className="footer__word m-text-2" style={{ '--len': "14" } as CSSProperties}>SokoX Business</p>
        </div>
        <div className="footer__legal m-text-7">
          <p>© 2026 SokoX Business · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit>8B</a></p>
          <ul data-8b-items=":scope > li">
            <li><a className="m-link" href="/dashboard">Dashboard</a></li>
            <li><a className="m-link" href="/demo">Demo</a></li>
            <li><a className="m-link" href="https://sokox.expo.app">SokoX app</a></li>
          </ul>
        </div>
        <p className="footer__note m-text-7">The live workspace uses business data from your SokoX account. The demo contains sample data; edits in it last only for that session.</p>
      </div>
    </footer>
  );
}
