import type { CSSProperties } from 'react';

/** caption-styles: a wall-sized sample sentence over a list of eight settings with drawn controls (animation: scene:tune) */
export default function Tune() {
  return (
    <section className="tune" id="tune" data-8b-section="caption-styles" aria-labelledby="tune-title">
      <div className="tune__sheet m-band-2" aria-hidden="true" />
      <div className="tune__inner l-wrap">
        <div className="tune__stage">
          <p className="tune__meta m-text-6">
            <span><i aria-hidden="true" />Workspace preview</span>
            <span>Products · stock and orders</span>
          </p>
          <p className="tune__sample m-text-2"><span className="tune__line" style={{ '--len': "17" } as CSSProperties}>Inventory in view</span> <span className="tune__line" style={{ '--len': "16" } as CSSProperties}>Orders in motion</span></p>
        </div>
        <div className="tune__body">
          <div className="tune__head">
            <h2 className="m-text-3" id="tune-title" data-8b-motion="captionIn" data-8b-split="lines">A workspace for the way your shop runs.</h2>
            <p className="m-text-4">Products, current quantities, marketplace orders and sales activity sit together in the business workspace connected to your SokoX account.</p>
          </div>
          <ul className="tune__settings" data-8b-items=":scope > li" data-8b-fixed="8">
            <li className="tune__row">
              <h3 className="m-text-5">Inventory</h3>
              <p className="m-text-8">Review product details and quantities saved for your SokoX business.</p>
              <span className="tune__ctl tune__slider" data-ctl="size" aria-hidden="true">
                <span className="tune__fill" />
                <span className="tune__thumb" />
              </span>
            </li>
            <li className="tune__row">
              <h3 className="m-text-5">Marketplace orders</h3>
              <p className="m-text-8">Follow marketplace orders, payment and fulfilment details.</p>
              <span className="tune__ctl tune__slider" data-ctl="weight" aria-hidden="true">
                <span className="tune__fill" />
                <span className="tune__thumb" />
              </span>
            </li>
            <li className="tune__row">
              <h3 className="m-text-5">Sales channels</h3>
              <p className="m-text-8">Review online orders alongside recorded in-store sales.</p>
              <span className="tune__ctl tune__seg" data-ctl="contrast" aria-hidden="true">
                <b className="tune__pill" />
                <span>Online</span>
                <span>In store</span>
              </span>
            </li>
            <li className="tune__row">
              <h3 className="m-text-5">Payment status</h3>
              <p className="m-text-8">Review payment details available for marketplace orders.</p>
              <span className="tune__ctl tune__tag" aria-hidden="true">Orders</span>
            </li>
            <li className="tune__row">
              <h3 className="m-text-5">In-store sales</h3>
              <p className="m-text-8">Keep transactions recorded for your physical shop in view.</p>
              <span className="tune__ctl tune__toggle" aria-hidden="true" />
            </li>
            <li className="tune__row">
              <h3 className="m-text-5">Customers</h3>
              <p className="m-text-8">Open customer information associated with your business workspace.</p>
              <span className="tune__ctl tune__tag" aria-hidden="true">Records</span>
            </li>
            <li className="tune__row">
              <h3 className="m-text-5">Stores</h3>
              <p className="m-text-8">Review store information associated with your business account.</p>
              <span className="tune__ctl tune__toggle" aria-hidden="true" />
            </li>
            <li className="tune__row">
              <h3 className="m-text-5">Team</h3>
              <p className="m-text-8">See team details and workspace access available to your account.</p>
              <span className="tune__ctl tune__toggle" aria-hidden="true" />
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
