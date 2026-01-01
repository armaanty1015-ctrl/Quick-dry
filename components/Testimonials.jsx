const testimonials = [
  {
    name: "Ritika S.",
    text: "My office shirts came back perfectly pressed and smelled fresh. Turnaround was faster than I expected.",
  },
  {
    name: "Aman K.",
    text: "They removed an old oil stain from my kurta without damaging the fabric. Very careful handling.",
  },
  {
    name: "Neha M.",
    text: "WhatsApp communication was smooth and they packed everything neatly for delivery. Reliable local service.",
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900">
            Reviews
          </h2>
          <p className="mt-3 text-slate-600">
            Real feedback from customers who want clean, ready-to-wear clothes—on time.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200"
            >
              <blockquote className="text-slate-700">“{t.text}”</blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-slate-900">
                {t.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
