const capabilities = [
  { label: "Inventory", text: "Review product details and current quantities as recorded for your SokoX business." },
  { label: "Marketplace orders", text: "Follow incoming marketplace orders with the payment, status and fulfilment details provided." },
  { label: "Online sales", text: "Keep marketplace orders and sales activity in the business workspace for review." },
  { label: "In-store sales", text: "Review physical shop transactions recorded in SokoX alongside online activity." },
  { label: "Stock health", text: "See products marked low or out of stock based on quantities saved in SokoX." },
  { label: "Customers", text: "Open customer information associated with the business in the workspace." },
  { label: "Stores", text: "Review store information saved for your SokoX business account." },
  { label: "Team", text: "See team information and workspace access available to the business account." },
];

/** The template's editorial portrait and two-column card composition, with factual workspace capabilities instead of invented reviews. */
export default function Voices() {
  return (
    <section className="voices" id="voices" data-8b-section="testimonials" aria-labelledby="voices-title">
      <div className="voices__sheet m-band" aria-hidden="true" data-8b-motion="bandRise" />
      <div className="voices__inner l-wrap">
        <h2 className="m-text-3 voices__title" id="voices-title" data-8b-motion="captionIn" data-8b-split="lines">A clear view across your business.</h2>
        <div className="voices__grid">
          <figure className="voices__expert">
            <div className="voices__photo">
              <img src="https://images.unsplash.com/photo-1643297654397-97b3201abc7c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8YXVkaW9sb2dpc3QlMjBwb3J0cmFpdCUyMHNtaWxpbmd8ZW58MXwwfHx8MTc5MTIwOTYyNHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=800&amp;q=60" width="1600" height="1290" alt="A smiling clinician with a stethoscope stands outdoors by the water" loading="lazy" decoding="async" />
            </div>
            <blockquote className="voices__quote m-text-4" data-8b-motion="readAlong" data-8b-split="words">
              <p>Products, marketplace orders and in-store sales, together in the SokoX Business workspace.</p>
            </blockquote>
            <figcaption className="voices__who m-text-6">
              <span className="voices__badge" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </span>
              <p>SokoX Business<br /><span>Illustrative stock photograph</span></p>
            </figcaption>
          </figure>
          <div className="voices__cols">
            {[capabilities.slice(0, 4), capabilities.slice(4)].map((items, column) => (
              <ul className="voices__col" data-8b-items=":scope > li" key={column}>
                {items.map((item) => (
                  <li className="m-card" key={item.label}>
                    <p className="voices__tag">{item.label}</p>
                    <p className="m-text">{item.text}</p>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
