/** faq: questions and answers (native <details>) */
export default function Faq() {
  return (
    <section className="faq" id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="faq__sheet m-band" aria-hidden="true" />
      <div className="faq__inner l-wrap">
        <div className="faq__head">
          <h2 className="m-text-3" id="faq-title" data-8b-motion="captionIn" data-8b-split="lines">Questions, answered plainly.</h2>
          <p className="m-text-8">Want to look around first? <a className="m-link" href="/demo">View the demo</a>.</p>
        </div>
        <div className="faq__list" data-8b-items=":scope > details">
          <details className="faq__item">
            <summary className="m-text-5">What is SokoX Business?<span className="faq__icon" aria-hidden="true" /></summary>
            <p className="m-text">It is a business workspace for reviewing inventory, marketplace orders and sales activity connected to your SokoX business.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-5">Does the live workspace use my business data?<span className="faq__icon" aria-hidden="true" /></summary>
            <p className="m-text">Yes. The dashboard reads the business connected to your existing SokoX account and uses its account permissions.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-5">Can I explore before opening my workspace?<span className="faq__icon" aria-hidden="true" /></summary>
            <p className="m-text">Yes. The demo uses sample data, and its edits last only for your current session.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-5">What inventory details can I review?<span className="faq__icon" aria-hidden="true" /></summary>
            <p className="m-text">Products and their recorded quantities are shown in the workspace, including products marked low or out of stock.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-5">Can I see online and in-store sales?<span className="faq__icon" aria-hidden="true" /></summary>
            <p className="m-text">The dashboard separates marketplace activity from sales recorded for your physical shop.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-5">Can I review marketplace orders?<span className="faq__icon" aria-hidden="true" /></summary>
            <p className="m-text">Yes. Open the order view to review marketplace orders and their available status, payment and fulfilment details.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-5">Does it include customer, store and team views?<span className="faq__icon" aria-hidden="true" /></summary>
            <p className="m-text">The workspace includes the customer, store and team views available to your SokoX business account.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-5">How do I open the live workspace?<span className="faq__icon" aria-hidden="true" /></summary>
            <p className="m-text">Choose Open workspace and use the SokoX account connected to your business. Choose the demo to explore sample data first.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
