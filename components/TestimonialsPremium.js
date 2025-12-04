import { motion } from "framer-motion";

export default function TestimonialsPremium() {
  const testimonials = [
    {
      text: "AutobotWA helped our small team move 3x faster. The UI feels productive.",
      name: "Sana Kapoor",
      role: "Product Lead",
    },
    {
      text: "We replaced multiple tools and reduced context-switching. Solid build.",
      name: "Rahul Mehra",
      role: "Founder",
    },
  ];

  return (
    <section className="py-24 px-6 sm:px-12 lg:px-24 relative">
      {/* background glow */}
      <div className="absolute inset-0 -z-10 opacity-30 blur-[120px] bg-gradient-to-br from-[#7c5cff33] to-[#4cc6f033]"></div>

      <h2 className="text-3xl font-semibold text-center mb-16 tracking-tight">Loved by teams</h2>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -10 }}
            className="
              p-8 rounded-2xl 
              bg-neutral-900/[0.03] 
              border border-white/10 
              backdrop-blur-xl 
              shadow-[0_0_50px_-20px_rgba(0,0,0,0.7)]
              relative overflow-hidden
              
            "
          >
            {/* subtle accent bar */}
            <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-[#ffffff] to-[#044253]"></div>

            <p className="text-lg text-gray-200 leading-relaxed">“{t.text}”</p>

            <div className="mt-6">
              <div className="font-semibold text-white">{t.name}</div>
              <div className="text-sm text-gray-400">{t.role}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
