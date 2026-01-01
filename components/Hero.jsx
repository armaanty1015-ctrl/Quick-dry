import Image from "next/image";

const PHONE_TEL = "tel:09891666919";
const WHATSAPP_URL =
  "https://wa.me/919891666919?text=Hi%20Quick%20Dry%20Cleaner%2C%20I%20want%20a%20pickup%20request.";

function TrustItem({ title, description }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 p-4">
      <div className="mt-0.5 h-9 w-9 shrink-0 rounded-xl bg-brand-50 ring-1 ring-brand-100 flex items-center justify-center">
        <span className="text-brand-700 text-lg" aria-hidden>
          ✓
        </span>
      </div>
      <div>
        <p className="font-semibold text-slate-900">{title}</p>
        <p className="text-sm text-slate-600">{description}</p>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative">
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-16">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm text-brand-800 ring-1 ring-brand-100">
              Fast turnaround • Local support • Quality checks
            </p>
            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
              Premium Dry Cleaning &amp; Laundry, Done Fast
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Fresh, stain-free, perfectly pressed clothes—ready when you need them.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={PHONE_TEL}
                className="inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-brand-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-brand-700"
              >
                Call Now
              </a>
              <a
                href={WHATSAPP_URL}
                className="inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-slate-800"
              >
                WhatsApp Now
              </a>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <TrustItem
                title="Expert Fabric Care"
                description="Delicates handled with the right process."
              />
              <TrustItem title="On-Time Delivery" description="Planned timelines you can trust." />
              <TrustItem
                title="Neat Folding & Pressing"
                description="Crisp finishing for daily & formal wear."
              />
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-brand-50 via-white to-brand-100" />
            <div className="overflow-hidden rounded-[2rem] shadow-lg ring-1 ring-slate-200">
              <Image
                src="/images/hero.jpg"
                alt="Freshly cleaned and neatly pressed clothes"
                width={1200}
                height={900}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
