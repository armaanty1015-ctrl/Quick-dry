export default function LocationMap() {
  return (
    <section id="location" className="py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900">
            Visit Quick Dry Cleaner
          </h2>
          <p className="mt-3 text-slate-600">
            Find us on the map. You can also call or WhatsApp to confirm timings and pickup options.
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl ring-1 ring-slate-200 shadow-sm">
          <div className="aspect-[16/10] w-full md:aspect-[16/7]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112008.08844720175!2d77.21101529726558!3d28.682084600000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfa89ea57082b%3A0x62df1975c07242d9!2sQuick%20Dry%20Cleaner!5e0!3m2!1sen!2sin!4v1767271951144!5m2!1sen!2sin"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full"
              title="Quick Dry Cleaner location"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
