const PHONE_TEL = "tel:09891666919";
const WHATSAPP_URL = "https://wa.me/919891666919";

export default function MobileStickyCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 backdrop-blur md:hidden">
      <div className="mx-auto max-w-6xl px-4 py-3">
        <div className="grid grid-cols-2 gap-3">
          <a
            href={PHONE_TEL}
            className="inline-flex items-center justify-center rounded-xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-700"
          >
            Call
          </a>
          <a
            href={WHATSAPP_URL}
            className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-slate-800"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
