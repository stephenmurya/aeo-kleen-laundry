export function ContactForm() {
  return (
    <section className="surface-card p-6 sm:p-8">
      <span className="eyebrow">Contact Form</span>
      <h2 className="mt-4 font-display text-3xl leading-tight text-brand-ink">
        Send a quick message
      </h2>
      <p className="mt-4 text-base leading-7 text-brand-slate">
        This form is ready for a Formspree-style setup. Replace the placeholder action with your
        live endpoint whenever you are ready.
      </p>

      <form
        action="https://formspree.io/f/your-form-id"
        method="POST"
        className="mt-8 grid gap-5"
      >
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-semibold text-brand-ink">
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Your name"
            className="w-full rounded-2xl border border-brand-line bg-white px-4 py-3 text-base text-brand-ink placeholder:text-slate-400"
          />
        </div>

        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-brand-ink">
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="0703 578 8627"
            className="w-full rounded-2xl border border-brand-line bg-white px-4 py-3 text-base text-brand-ink placeholder:text-slate-400"
          />
        </div>

        <div>
          <label htmlFor="message" className="mb-2 block text-sm font-semibold text-brand-ink">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={6}
            required
            placeholder="Tell us what you need cleaned, pressed, or prepared."
            className="w-full rounded-2xl border border-brand-line bg-white px-4 py-3 text-base text-brand-ink placeholder:text-slate-400"
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-full bg-brand-green px-6 py-3 text-base font-semibold text-white transition hover:bg-emerald-600"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
