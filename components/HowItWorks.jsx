function Step({ number, title, desc }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white font-bold">
          {number}
        </div>
        <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      </div>
      <p className="mt-3 text-slate-600">{desc}</p>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900">
            How it works
          </h2>
          <p className="mt-3 text-slate-600">
            Simple steps, consistent quality—so you get great results without the hassle.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <Step
            number="1"
            title="Call/WhatsApp or visit"
            desc="Share what you need cleaned, your timeline, and any stain/fabric notes."
          />
          <Step
            number="2"
            title="Fabric-specific cleaning + quality check"
            desc="We process garments the right way and do a final check before packing."
          />
          <Step
            number="3"
            title="Pickup / delivery-ready packaging"
            desc="Fresh, safe packaging so your clothes stay clean and crease-free."
          />
        </div>
      </div>
    </section>
  );
}
