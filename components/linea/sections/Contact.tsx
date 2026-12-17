import ContactForm from '@/components/linea/ui/ContactForm';

/** contact: support hours, a photo, three ways to reach the team and a contact form (placeholders) */
export default function Contact() {
  return (
    <section className="contact" id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="contact__sheet m-band-2" aria-hidden="true" data-8b-motion="bandRise" />
      <div className="contact__inner l-wrap">
        <div className="contact__info">
          <h2 className="m-text-3" id="contact-title" data-8b-motion="captionIn" data-8b-split="lines">Questions about your SokoX Business workspace?</h2>
          <p className="m-text-4">Open the live workspace or explore the sample dashboard. For help, use the support channel connected to your SokoX account.</p>
          <figure className="contact__photo">
            <img src="https://images.unsplash.com/photo-1766066014237-00645c74e9c6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y3VzdG9tZXIlMjBzdXBwb3J0JTIwd29tYW4lMjBoZWFkc2V0JTIwc21pbGluZ3xlbnwxfDB8fHwxNzkxMjA5NjI1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" width="1600" height="1067" alt="A smiling support specialist wearing a headset at her desk" loading="lazy" decoding="async" />
          </figure>
          <ul className="contact__ways" data-8b-items=":scope > li">
            <li>
              <p className="m-text-6">Live workspace</p>
              <a className="m-link m-text-5" href="/dashboard">Open workspace</a>
            </li>
            <li>
              <p className="m-text-6">Sample data</p>
              <a className="m-link m-text-5" href="/demo">View the demo</a>
            </li>
            <li>
              <p className="m-text-6">SokoX app</p>
              <a className="m-link m-text-5" href="https://sokox.expo.app">Open SokoX</a>
            </li>
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
