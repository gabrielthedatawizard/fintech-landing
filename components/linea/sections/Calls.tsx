/** calls: feature list beside a sticky phone whose screen builds one step per feature (animation: scene:calls) */
export default function Calls() {
  return (
    <section className="calls on-dark" id="calls" data-8b-section="calls" aria-labelledby="calls-title">
      <div className="calls__sheet m-band-3" aria-hidden="true" data-8b-motion="bandRise" />
      <div className="calls__inner l-wrap">
        <div className="calls__head">
          <h2 className="m-text-3" id="calls-title" data-8b-motion="captionIn" data-8b-split="lines">Everything your shop needs to see.</h2>
          <div className="calls__head-copy">
            <p className="m-text-4 calls__lead">Review your products, marketplace orders and recorded in-store activity in the workspace linked to your existing SokoX business.</p>
            {" "}
            <a className="m-btn" href="/dashboard">
              <span className="m-btn__label">Open workspace</span>
              <span className="m-btn__wave" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </a>
          </div>
        </div>
        <div className="calls__grid">
          <ul className="calls__list" data-8b-items=":scope > li" data-8b-fixed="5">
            <li className="calls__item">
              <h3 className="m-text-5">Products and quantities</h3>
              <p className="m-text-8">Open your product catalog, review current quantities, and see which products are marked low or out of stock.</p>
            </li>
            <li className="calls__item">
              <h3 className="m-text-5">Track marketplace orders</h3>
              <p className="m-text-8">Follow marketplace orders, review their payment status, and check the fulfilment details available in the workspace.</p>
            </li>
            <li className="calls__item">
              <h3 className="m-text-5">See sales by channel</h3>
              <p className="m-text-8">Review online marketplace sales separately from transactions recorded for the physical shop.</p>
            </li>
            <li className="calls__item">
              <h3 className="m-text-5">Keep store activity in view</h3>
              <p className="m-text-8">Keep the activity recorded for your store with marketplace orders in the same view of your business.</p>
            </li>
            <li className="calls__item">
              <h3 className="m-text-5">Check your current stock</h3>
              <p className="m-text-8">Stock health reflects quantities saved in SokoX; review low and zero quantities before planning your next restock.</p>
            </li>
          </ul>
          <div className="calls__aside">
            <div className="calls__sticky">
              <div className="calls__device">
                <figure className="phone" aria-label="Illustrative SokoX Business workspace preview">
                  <div className="phone__screen">
                    <div className="phone__top">
                      <p className="phone__who">Marketplace order</p>
                      <p className="phone__state"><span className="phone__dot" aria-hidden="true" />SokoX workspace · sample</p>
                      {" "}
                      <span className="phone__end" aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                          <path d="M4 14c4-4 12-4 16 0l-2 3-3-1v-2c-2-1-4-1-6 0v2l-3 1z" />
                        </svg>
                      </span>
                    </div>
                    <p className="phone__number" data-step="2">Inventory · sample view</p>
                    <ol className="phone__log">
                      <li className="phone__msg" data-step="1">
                        <p className="m-caption">
                          <span className="m-caption__wave" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                            <i />
                          </span>
                          <span className="m-caption__text">A new marketplace order needs review.</span>
                        </p>
                      </li>
                      <li className="phone__msg phone__msg--you" data-step="3">
                        <p className="m-caption-2">
                          <span className="m-caption__wave" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                            <i />
                          </span>
                          <span className="m-caption__text">Review the payment and fulfilment status.</span>
                        </p>
                        <p className="phone__note">Order details · sample view</p>
                      </li>
                      <li className="phone__cue" data-step="4">Products · check the current quantities</li>
                      <li className="phone__msg" data-step="4">
                        <p className="m-caption">
                          <span className="m-caption__wave" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                            <i />
                          </span>
                          <span className="m-caption__text">Does the recorded stock match the shelf?</span>
                        </p>
                      </li>
                      <li className="phone__msg phone__msg--you" data-step="5">
                        <p className="m-caption-2">
                          <span className="m-caption__wave" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                            <i />
                          </span>
                          <span className="m-caption__text">Add received stock to update quantities.</span>
                        </p>
                      </li>
                    </ol>
                    <p className="phone__saved" data-step="5"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>Inventory updates saved in SokoX</p>
                    <div className="phone__bar" aria-hidden="true">
                      <span><svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 0 1 0 6" /></svg>Products</span>
                      {" "}
                      <span><svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>Orders</span>
                      {" "}
                      <span><svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M7 10h1M11 10h1M15 10h1M8 14h8" /></svg>Sales</span>
                      {" "}
                      <span><svg viewBox="0 0 24 24"><path d="M6 6h.01M12 6h.01M18 6h.01M6 12h.01M12 12h.01M18 12h.01M6 18h.01M12 18h.01M18 18h.01" /></svg>Store</span>
                    </div>
                  </div>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
