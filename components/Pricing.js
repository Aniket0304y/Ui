import { motion } from "framer-motion";

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "Free for everyone",
    features: [
      "Unlimited members",
      "2 teams",
      "250 issues",
      "Slack and GitHub integration",
      "AI agents (basic)"
    ],
    button: "Get started"
  },
  {
    name: "Basic",
    price: "$10 / user",
    description: "Billed yearly",
    toggle: true,
    features: [
      "All Free features +",
      "5 teams",
      "Unlimited issues",
      "Unlimited file uploads",
      "Admin roles",
      "Email support"
    ],
    button: "Get started",
    popular: true
  },
  {
    name: "Business",
    price: "$16 / user",
    description: "Billed yearly",
    toggle: true,
    features: [
      "All Basic features +",
      "Unlimited teams",
      "Private teams & guests",
      "Triage Intelligence",
      "Linear Insights",
      "Linear Asks",
      "Issue SLAs",
      "Zendesk & Intercom integrations"
    ],
    button: "Get started"
  },
  {
    name: "Enterprise",
    price: "Contact us",
    description: "Annual billing only",
    features: [
      "All Business features +",
      "Sub-initiatives",
      "Advanced Linear Asks",
      "Dashboards",
      "SSO, SAML, SCIM",
      "Advanced security",
      "Migration & onboarding support"
    ],
    button: "Request trial"
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6 sm:px-12 lg:px-24">
      <h2 className="text-center text-4xl font-semibold mb-14">
        Simple plans, predictable pricing
      </h2>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {plans.map((p, idx) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className={`
              relative rounded-3xl p-8 bg-white/[0.03] border border-white/10 shadow-xl
              ${p.popular ? "ring-2 ring-[#7c5cff]" : ""}
            `}
          >
            
            //popular tag
            
            {p.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#7c5cff] text-xs px-3 py-1 rounded-full text-white">
                Most Popular
              </span>
            )}

            <h3 className="text-xl font-semibold mb-1">{p.name}</h3>

            <div className="text-3xl font-semibold mb-1">{p.price}</div>

            <p className="text-sm text-gray-400 mb-6">{p.description}</p>

            {p.toggle && (
              <div className="flex items-center gap-2 mb-6 text-sm text-gray-300">
                <div className="w-9 h-5 rounded-full bg-white/10 flex items-center p-1">
                  <div className="w-3 h-3 bg-white rounded-full" />
                </div>
                Billed yearly
              </div>
            )}

            <ul className="space-y-3 text-[0.92rem] text-gray-300 font-medium">
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="text-[#7c5cff] text-lg">✔</span>
                  {f}
                </li>
              ))}
            </ul>

            {/* BUTTON */}
            <button
              className="w-full mt-10 py-3 rounded-xl bg-gradient-to-r from-[#b2a8ff] to-[#8fd3ff]
              font-semibold hover:opacity-90 transition text-black"
            >
              {p.button}
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
