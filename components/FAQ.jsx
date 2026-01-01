const faqs = [
  {
    q: "Turnaround time?",
    a: "Most regular items are ready within 24–48 hours. Complex items and heavy stains may take a bit longer—message us for an exact timeline.",
  },
  {
    q: "Pickup & delivery available?",
    a: "Pickup and delivery may be available depending on area and order size. WhatsApp your location and we’ll confirm quickly.",
  },
  {
    q: "Delicate fabric handling?",
    a: "Yes. We use fabric-specific processes for silk, wool, embellished, and delicate garments, followed by quality checks.",
  },
  {
    q: "Tough stain removal?",
    a: "We handle common tough stains like ink, oil, sweat marks. Results depend on fabric and stain age—share a photo for best guidance.",
  },
  {
    q: "Price estimate?",
    a: "Send a WhatsApp photo with garment type and quantity. We’ll share an estimate and options (regular/express).",
  },
  {
    q: "Best way to contact?",
    a: "For fastest response, WhatsApp us. For urgent requests, call directly.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-12 md:py-16 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900">
            FAQ
          </h2>
          <p className="mt-3 text-slate-600">
            Quick answers to common questions.
          </p>
        </div>

        <div className="mt-8 grid gap-3">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
            >
              <summary className="cursor-pointer list-none select-none font-semibold text-slate-900 flex items-center justify-between">
                <span>{item.q}</span>
                <span className="ml-4 text-brand-700 group-open:rotate-45 transition-transform" aria-hidden>
                  +
                </span>
              </summary>
              <p className="mt-3 text-slate-600">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
