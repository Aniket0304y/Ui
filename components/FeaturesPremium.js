import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const items = [
  { 
    title: "Focused Workflows", 
    desc: "Create distraction-free boards that help teams focus on what matters.",
    more: "Our workflow engine reduces noise, keeps teams aligned, and ensures tasks flow through stages with clarity."
  },
  { 
    title: "Instant Search", 
    desc: "Search across projects, comments, and files in a flash.",
    more: "Built-in indexing gives sub-second results across tasks, comments, history, attachments, and contributors."
  },
  { 
    title: "Smart Integrations", 
    desc: "Connect tools and automate repetitive tasks with ease.",
    more: "Integrate Slack, GitHub, Notion, Zapier & more. Automations help with rules like auto-assign, tagging, and triggers."
  },
];

export default function FeaturesPremium() {
 
  const [openStates, setOpenStates] = useState(
    Array(items.length).fill(false)
  );

  
  const toggleCard = (index) => {
    setOpenStates((prev) => {
      const updated = [...prev];
      updated[index] = !updated[index]; // toggle only that card
      return updated;
    });
  };

  return (
    <section id="features" className="py-16 px-6 sm:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-sm uppercase text-gray-400">Why teams choose us</h3>

        <h2 className="text-3xl font-semibold mt-2 tracking-tight">
          Powerful features with a minimal surface
        </h2>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {items.map((it, idx) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{
                y: -6,
                scale: 1.02,
                boxShadow: "0px 12px 40px rgba(0,0,0,0.55)",
                borderColor: "rgba(124,92,255,0.4)"
              }}
              className="
                relative p-8 rounded-2xl
                bg-white/[0.03]
                border border-white/10
                backdrop-blur-xl
                overflow-hidden group
              "
            >
              {/* Hover Glow */}
              <div className="
                absolute inset-0 
                opacity-0 group-hover:opacity-100
                bg-gradient-to-br from-[#7c5cff22] to-[#4cc6f022]
                transition-opacity duration-300
              "></div>

              {/* Neon Top Bar */}
              <div className="
                absolute top-0 left-0 w-full h-[2px]
                bg-gradient-to-r from-[#7c5cff] to-[#4cc6f0]
                opacity-0 group-hover:opacity-100
                transition-opacity duration-300
              "></div>

              {/* Content */}
              <div className="relative z-10">
                <h4 className="font-medium text-xl text-white tracking-tight">
                  {it.title}
                </h4>

                <p className="mt-3 text-gray-300 text-[15px] leading-relaxed">
                  {it.desc}
                </p>

                {/* Learn More Button */}
                <button
                  onClick={() => toggleCard(idx)}
                  className="
                    mt-5 text-sm text-gray-400 hover:text-white
                    transition-colors duration-300
                  "
                >
                  {openStates[idx] ? "Show less ↑" : "Learn more →"}
                </button>

                {/* Expanded Text */}
                <AnimatePresence>
                  {openStates[idx] && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.25 }}
                      className="mt-4 text-gray-300 text-[14px] leading-relaxed"
                    >
                      {it.more}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
