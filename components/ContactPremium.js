export default function ContactPremium() {
  return (
    <section className="py-24 px-6 sm:px-12">
      <div className="mx-auto max-w-4xl rounded-2xl bg-white/5 backdrop-blur-2xl border border-white/10 shadow-[0_0_50px_-12px_rgba(0,0,0,0.7)] p-10">

        {/* Heading */}
        <h2 className="text-3xl font-semibold text-white">Get an enterprise demo</h2>
        <p className="mt-2 text-gray-400">
          Our team will help you onboard, migrate, and integrate smoothly.  
          For direct contact:  
          <a 
  href="mailto:aniketyadav9064@gmail.com?subject=Enterprise Demo Inquiry" 
  className="text-[#9cc4ff] underline underline-offset-2 hover:text-[#b7d6ff] transition ml-1"
>
  aniketyadav9064@gmail.com
</a>

        </p>

        {/* Form */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            className="rounded-lg border border-white/10 bg-white/10 p-3 text-sm text-gray-200 placeholder-gray-400 outline-none focus:border-[#7f9dff]"
            placeholder="Your name"
          />

          <input
            className="rounded-lg border border-white/10 bg-white/10 p-3 text-sm text-gray-200 placeholder-gray-400 outline-none focus:border-[#7f9dff]"
            placeholder="Work email"
          />
        </div>

        <input
          className="mt-4 w-full rounded-lg border border-white/10 bg-white/10 p-3 text-sm text-gray-200 placeholder-gray-400 outline-none focus:border-[#7f9dff]"
          placeholder="Company name"
        />

        <textarea
          className="mt-4 w-full h-32 rounded-lg border border-white/10 bg-white/10 p-3 text-sm text-gray-200 placeholder-gray-400 outline-none focus:border-[#7f9dff]"
          placeholder="Tell us more about your requirements..."
        />

        <button className="mt-6 rounded-lg bg-gradient-to-r from-[#7f76f8] to-[#4ac6ff] px-6 py-3 text-sm font-medium text-black transition hover:opacity-90">
          Request demo
        </button>
      </div>

      {/* FAQ Section */}
      <div className="mx-auto max-w-4xl mt-16">
        <h3 className="text-2xl font-semibold text-white text-center">Frequently Asked Questions</h3>

        <div className="mt-8 space-y-4">
          {/* FAQ ITEM */}
          <details className="bg-white/5 border border-white/10 rounded-lg p-4 cursor-pointer hover:bg-white/10 transition">
            <summary className="text-white font-medium">How long does onboarding take?</summary>
            <p className="mt-2 text-gray-300">
              Most teams get fully onboarded in 2–5 days depending on their workflow complexity.
            </p>
          </details>

          <details className="bg-white/5 border border-white/10 rounded-lg p-4 cursor-pointer hover:bg-white/10 transition">
            <summary className="text-white font-medium">Do you offer custom integrations?</summary>
            <p className="mt-2 text-gray-300">
              Yes, our enterprise team builds custom integrations tailored to your tools.
            </p>
          </details>

          <details className="bg-white/5 border border-white/10 rounded-lg p-4 cursor-pointer hover:bg-white/10 transition">
            <summary className="text-white font-medium">Can we migrate from our existing tools?</summary>
            <p className="mt-2 text-gray-300">
              Absolutely. We assist with full migration from platforms like Trello, Asana, or Notion.
            </p>
          </details>

          <details className="bg-white/5 border border-white/10 rounded-lg p-4 cursor-pointer hover:bg-white/10 transition">
            <summary className="text-white font-medium">Is priority support available?</summary>
            <p className="mt-2 text-gray-300">
              Enterprise plans include priority support with guaranteed response times.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
