/** Final workspace choice: the reference's photo-and-panel composition with working SokoX destinations. */
export default function Contact() {
  return (
    <section className="contact" id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="contact__sheet m-band-2" aria-hidden="true" data-8b-motion="bandRise" />
      <div className="contact__inner l-wrap">
        <div className="contact__info">
          <h2 className="m-text-3" id="contact-title" data-8b-motion="captionIn" data-8b-split="lines">Choose how to explore SokoX Business.</h2>
          <p className="m-text-4">Use the live workspace for your existing SokoX business, or open the demo with sample data.</p>
          <figure className="contact__photo">
            <img src="https://images.unsplash.com/photo-1766066014237-00645c74e9c6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y3VzdG9tZXIlMjBzdXBwb3J0JTIwd29tYW4lMjBoZWFkc2V0JTIwc21pbGluZ3xlbnwxfDB8fHwxNzkxMjA5NjI1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" width="1600" height="1067" alt="A smiling support specialist wearing a headset at her desk" loading="lazy" decoding="async" />
          </figure>
          <ul className="contact__ways" data-8b-items=":scope > li">
            <li>
              <p className="m-text-6">Live business data</p>
              <a className="m-link m-text-5" href="/dashboard">Open workspace</a>
            </li>
            <li>
              <p className="m-text-6">Sample data</p>
              <a className="m-link m-text-5" href="/demo">View the demo</a>
            </li>
            <li>
              <p className="m-text-6">SokoX marketplace</p>
              <a className="m-link m-text-5" href="https://sokox.expo.app">Open SokoX</a>
            </li>
          </ul>
        </div>
        <div className="contact__form" aria-labelledby="workspace-options-title">
          <h3 className="m-text-5" id="workspace-options-title">Choose where to start</h3>
          <div className="m-field">
            <p className="m-field__label">Live business data</p>
            <a className="m-field__input" href="/dashboard">Open your SokoX workspace</a>
          </div>
          <div className="m-field">
            <p className="m-field__label">Sample dashboard</p>
            <a className="m-field__input" href="/demo">Explore sample data</a>
          </div>
          <div className="m-field">
            <p className="m-field__label">SokoX marketplace</p>
            <a className="m-field__input" href="https://sokox.expo.app">Open SokoX</a>
          </div>
          <a className="m-btn-2" href="/dashboard">
            <span className="m-btn__label">Open live workspace</span>
            <span className="m-btn__wave" aria-hidden="true"><i /><i /><i /></span>
          </a>
        </div>
      </div>
    </section>
  );
}
