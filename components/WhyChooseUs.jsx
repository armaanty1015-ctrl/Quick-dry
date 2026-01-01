const points = [
  "Separate processing for whites & colors",
  "Quality checks before delivery",
  "Safe packaging for freshness",
  "Care for delicate garments",
  "Transparent pricing (WhatsApp photo for estimate)",
  "Friendly local support",
];

export default function WhyChooseUs() {
  return (
    <section className="py-12 md:py-16 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900">
              Why choose us
            </h2>
            <p className="mt-3 text-slate-600">
              Local service with professional handling—built for convenience and peace of mind.
            </p>

            <ul className="mt-6 space-y-3">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-50 ring-1 ring-brand-100 text-brand-700">
                    ✓
                  </span>
                  <span className="text-slate-700">{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[2rem] bg-gradient-to-br from-brand-50 via-white to-slate-50 p-8 ring-1 ring-slate-200 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">Need a quick estimate?</h3>
            <p className="mt-2 text-slate-600">
              Send a WhatsApp photo of your garments (and any stain close-up). We’ll reply with a transparent estimate and timeline.
            </p>
            <div className="mt-6 grid gap-3">
              <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
                <p className="text-sm font-semibold text-slate-900">Tip</p>
                <p className="mt-1 text-sm text-slate-600">
                  Mention fabric type (cotton, wool, silk) and preferred delivery time.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
                <p className="text-sm font-semibold text-slate-900">For urgent orders</p>
                <p className="mt-1 text-sm text-slate-600">
                  Ask about Express Service for priority processing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
