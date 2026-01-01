const PHONE_DISPLAY = "098916 66919";
const PHONE_TEL = "tel:09891666919";
const WHATSAPP_URL = "https://wa.me/919891666919";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="text-lg font-semibold text-slate-900">
              <span className="text-brand-700">Quick</span> Dry Cleaner
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Premium dry cleaning & laundry with careful handling and clean finishing.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900">Contact</p>
            <div className="mt-3 flex flex-col gap-2 text-sm">
              <a className="text-brand-700 hover:text-brand-800" href={PHONE_TEL}>
                Call: {PHONE_DISPLAY}
              </a>
              <a className="text-brand-700 hover:text-brand-800" href={WHATSAPP_URL}>
                WhatsApp: +91 98916 66919
              </a>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900">Business hours</p>
            <p className="mt-3 text-sm text-slate-600">Mon–Sun: 9:00 AM – 9:00 PM (placeholder)</p>
            <p className="mt-2 text-xs text-slate-500">
              Service availability may vary by location.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Quick Dry Cleaner. All rights reserved.</p>
          <p>Designed for fast calls & WhatsApp inquiries.</p>
        </div>
      </div>
    </footer>
  );
}
