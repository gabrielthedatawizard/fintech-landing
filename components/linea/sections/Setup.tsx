import type { CSSProperties } from 'react';

/** how-it-works: three numbered step cards that stack on top of each other (animation: scene:setup) */
export default function Setup() {
  return (
    <section className="setup" id="setup" data-8b-section="how-it-works" aria-labelledby="setup-title">
      <div className="setup__sheet m-band-2" aria-hidden="true" />
      <div className="setup__inner l-wrap">
        <div className="setup__head">
          <h2 className="m-text-3" id="setup-title" data-8b-motion="captionIn" data-8b-split="lines">Three steps to your workspace.</h2>
          <p className="m-text-4">Use your existing SokoX business account, open the workspace and review your shop activity.</p>
        </div>
        <ol className="setup__steps" data-8b-items=":scope > li" data-8b-fixed="3">
          <li className="setup__card" style={{ '--setup-i': "0" } as CSSProperties}>
            <p className="setup__num m-text-2" aria-hidden="true">1</p>
            <div className="setup__copy">
              <h3 className="m-text-5">Open your account</h3>
              <p className="m-text-8">Use the SokoX business account already connected to the shop you want to review. The live workspace reads its existing business activity.</p>
            </div>
            <div className="setup__ui m-text-6" aria-hidden="true">
              <p className="setup__check"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.5 2.5L16 9.5" /></svg>Existing SokoX account</p>
              <p className="setup__check"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.5 2.5L16 9.5" /></svg>Business workspace</p>
              <p className="setup__check"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.5 2.5L16 9.5" /></svg>Inventory and orders</p>
            </div>
          </li>
          <li className="setup__card" style={{ '--setup-i': "1" } as CSSProperties}>
            <p className="setup__num m-text-2" aria-hidden="true">2</p>
            <div className="setup__copy">
              <h3 className="m-text-5">Open the live workspace</h3>
              <p className="m-text-8">Open the live dashboard to review inventory, marketplace orders and the business activity associated with your SokoX account.</p>
            </div>
            <div className="setup__ui m-text-6" aria-hidden="true">
              <p className="setup__option setup__option--on">Your business workspace<span>Live</span></p>
              <p className="setup__option">Sample dashboard<span>Demo</span></p>
            </div>
          </li>
          <li className="setup__card on-dark" style={{ '--setup-i': "2" } as CSSProperties}>
            <p className="setup__num m-text-2" aria-hidden="true">3</p>
            <div className="setup__copy">
              <h3 className="m-text-5">Review your shop activity</h3>
              <p className="m-text-8">Review product quantities, incoming marketplace orders and sales recorded for the physical shop in the views available to your workspace.</p>
            </div>
            <div className="setup__ui" aria-hidden="true">
              <p className="m-caption">
                <span className="m-caption__wave">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                <span className="m-caption__text">A new marketplace order is ready.</span>
              </p>
              <p className="m-caption-2">
                <span className="m-caption__wave">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                <span className="m-caption__text">Check payment and fulfilment status.</span>
              </p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
