const categories = [
  {
    title: "Everyday Laundry",
    desc: "Convenient, consistent cleaning for daily wear.",
    items: [
      {
        kind: "wash",
        title: "Wash & Fold",
        desc: "Daily wear laundry with hygienic cleaning.",
      },
      {
        kind: "iron",
        title: "Wash & Iron",
        desc: "Washed and neatly pressed for a crisp finish.",
      },
      {
        kind: "steam",
        title: "Steam Ironing",
        desc: "Wrinkle-free and garment-safe finishing.",
      },
    ],
  },
  {
    title: "Special Care",
    desc: "Fabric-first processes for your most important garments.",
    items: [
      {
        kind: "dryclean",
        title: "Dry Cleaning",
        desc: "Suits, dresses, and delicate fabrics handled professionally.",
      },
      {
        kind: "stain",
        title: "Stain Removal",
        desc: "Ink, oil, sweat marks—carefully treated based on fabric type.",
      },
      {
        kind: "wedding",
        title: "Wedding & Ethnic Wear Care",
        desc: "Lehengas, sherwanis, sarees—gentle cleaning and finishing.",
      },
    ],
  },
  {
    title: "Home & Seasonal",
    desc: "Bigger items, winter wear, and home linen care.",
    items: [
      {
        kind: "wool",
        title: "Woollens & Winter Wear",
        desc: "Jackets, coats, blankets—season-ready freshness.",
      },
      {
        kind: "home",
        title: "Curtains & Home Linen",
        desc: "Curtains, bedsheets, covers—cleaned and packed neatly.",
      },
      {
        kind: "express",
        title: "Express Service",
        desc: "Optional add-on for urgent timelines (subject to availability).",
      },
    ],
  },
];

function ServiceIllustration({ kind }) {
  const common = {
    viewBox: "0 0 64 64",
    className:
      "h-14 w-14 rounded-2xl bg-gradient-to-br from-brand-50 via-white to-brand-100 ring-1 ring-brand-100 shadow-sm",
    role: "img",
    "aria-hidden": true,
  };

  // Minimal, consistent inline SVGs (no external assets).
  switch (kind) {
    case "dryclean":
      return (
        <svg {...common}>
          <path
            d="M22 14h20l-2 8H24l-2-8Z"
            fill="#00b9e6"
            opacity="0.2"
          />
          <path
            d="M20 50V30a6 6 0 0 1 6-6h12a6 6 0 0 1 6 6v20"
            fill="#00b9e6"
            opacity="0.15"
          />
          <path
            d="M24 22h16"
            stroke="#007390"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M26 26h12a6 6 0 0 1 6 6v18H20V32a6 6 0 0 1 6-6Z"
            stroke="#007390"
            strokeWidth="2.5"
            fill="none"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "wash":
      return (
        <svg {...common}>
          <path
            d="M18 18h28v28H18V18Z"
            fill="#00b9e6"
            opacity="0.12"
          />
          <path
            d="M22 22h20v20H22V22Z"
            stroke="#007390"
            strokeWidth="2.5"
            fill="none"
          />
          <circle cx="32" cy="32" r="7" fill="#00b9e6" opacity="0.25" />
          <path
            d="M28 14h8"
            stroke="#007390"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "iron":
      return (
        <svg {...common}>
          <path
            d="M16 42c6-12 12-18 22-18h10c2 0 4 2 4 4v14H16Z"
            fill="#00b9e6"
            opacity="0.18"
          />
          <path
            d="M16 42c6-12 12-18 22-18h10c2 0 4 2 4 4v14H16Z"
            stroke="#007390"
            strokeWidth="2.5"
            fill="none"
            strokeLinejoin="round"
          />
          <path
            d="M22 46h28"
            stroke="#007390"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "steam":
      return (
        <svg {...common}>
          <path
            d="M18 44h28l-6-20H24l-6 20Z"
            fill="#00b9e6"
            opacity="0.12"
          />
          <path
            d="M18 44h28l-6-20H24l-6 20Z"
            stroke="#007390"
            strokeWidth="2.5"
            fill="none"
            strokeLinejoin="round"
          />
          <path
            d="M28 18c-2 2-2 4 0 6m8-6c-2 2-2 4 0 6"
            stroke="#007390"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      );
    case "stain":
      return (
        <svg {...common}>
          <path
            d="M32 16c8 10 12 16 12 22a12 12 0 1 1-24 0c0-6 4-12 12-22Z"
            fill="#00b9e6"
            opacity="0.16"
          />
          <path
            d="M32 16c8 10 12 16 12 22a12 12 0 1 1-24 0c0-6 4-12 12-22Z"
            stroke="#007390"
            strokeWidth="2.5"
            fill="none"
            strokeLinejoin="round"
          />
          <path
            d="M28 40h8"
            stroke="#007390"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "wedding":
      return (
        <svg {...common}>
          <path
            d="M24 18h16l-2 8H26l-2-8Z"
            fill="#00b9e6"
            opacity="0.18"
          />
          <path
            d="M22 50V32a8 8 0 0 1 8-8h4a8 8 0 0 1 8 8v18"
            stroke="#007390"
            strokeWidth="2.5"
            fill="none"
          />
          <path
            d="M24 34c6 4 10 4 16 0"
            stroke="#007390"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      );
    case "wool":
      return (
        <svg {...common}>
          <path
            d="M20 44c0-10 6-18 12-18s12 8 12 18H20Z"
            fill="#00b9e6"
            opacity="0.14"
          />
          <path
            d="M20 44c0-10 6-18 12-18s12 8 12 18H20Z"
            stroke="#007390"
            strokeWidth="2.5"
            fill="none"
            strokeLinejoin="round"
          />
          <path
            d="M24 44v6m16-6v6"
            stroke="#007390"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "home":
      return (
        <svg {...common}>
          <path
            d="M18 28h28v22H18V28Z"
            fill="#00b9e6"
            opacity="0.12"
          />
          <path
            d="M18 28h28v22H18V28Z"
            stroke="#007390"
            strokeWidth="2.5"
            fill="none"
          />
          <path
            d="M24 34h16M24 40h16"
            stroke="#007390"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "express":
    default:
      return (
        <svg {...common}>
          <path
            d="M18 40h20l8-10-8-10H18v20Z"
            fill="#00b9e6"
            opacity="0.14"
          />
          <path
            d="M18 40h20l8-10-8-10H18v20Z"
            stroke="#007390"
            strokeWidth="2.5"
            fill="none"
            strokeLinejoin="round"
          />
          <path
            d="M24 30h12"
            stroke="#007390"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

function ServiceCard({ kind, title, desc }) {
  return (
    <div className="group relative overflow-hidden rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-brand-50 blur-2xl opacity-70" />
      <div className="relative flex items-start gap-5">
        <ServiceIllustration kind={kind} />
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-slate-900">{title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">{desc}</p>
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-14 md:py-20 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm text-brand-800 ring-1 ring-brand-100">
            Clear pricing on WhatsApp • Careful fabric handling
          </p>
          <h2 className="mt-4 text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">
            Services that keep your clothes ready-to-wear
          </h2>
          <p className="mt-3 text-lg text-slate-600">
            Choose what you need—everyday laundry, delicate fabric care, or home linen
            cleaning. We handle each item with the right process.
          </p>
        </div>

        <div className="mt-10 space-y-10">
          {categories.map((cat) => (
            <div key={cat.title} className="rounded-[2rem] bg-white/60 p-6 ring-1 ring-slate-200 md:p-8">
              <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                <div>
                  <h3 className="text-xl md:text-2xl font-semibold text-slate-900">
                    {cat.title}
                  </h3>
                  <p className="mt-1 text-slate-600">{cat.desc}</p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {cat.items.map((s) => (
                  <ServiceCard
                    key={s.title}
                    kind={s.kind}
                    title={s.title}
                    desc={s.desc}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
