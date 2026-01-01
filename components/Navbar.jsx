const PHONE_DISPLAY = "098916 66919";
const PHONE_TEL = "tel:09891666919";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-slate-200">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-16 items-center justify-between">
          <a href="#top" className="font-semibold tracking-tight text-slate-900">
            <span className="text-brand-700">Quick</span> Dry Cleaner
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-700">
            <a className="hover:text-slate-900" href="#services">
              Services
            </a>
            <a className="hover:text-slate-900" href="#how-it-works">
              How it works
            </a>
            <a className="hover:text-slate-900" href="#reviews">
              Reviews
            </a>
            <a className="hover:text-slate-900" href="#faq">
              FAQ
            </a>
            <a className="hover:text-slate-900" href="#location">
              Location
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PHONE_TEL}
              className="inline-flex items-center justify-center rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
            >
              Call: {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
