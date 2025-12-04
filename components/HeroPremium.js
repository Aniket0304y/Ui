import { motion } from "framer-motion";

export default function HeroPremium() {
  return (
    <header className="px-6 sm:px-12 lg:px-24 py-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* LEFT SECTION */}
        <div>
          {/* HEADLINE */}
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.6 }}
            className="text-5xl sm:text-5xl font-extrabold h-clamp leading-tight"
          >
            Make work feel effortless —{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#b7b3ff] to-[#8ec5ff]">
              focused, fast, and calm
            </span>
            .
          </motion.h1>

          {/* SUBTEXT */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.18 }}
            className="mt-6 text-lg text-gray-200 max-w-2xl leading-relaxed font"
          >
            AutobotWA blends minimalism and power: lightweight boards, instant
            search, and smart automations — designed for teams that value speed
            and clarity.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.26 }}
            className="mt-8 flex gap-4"
          >
            {/* PRIMARY BUTTON */}
            <a
              href="#pricing"
              className="
                inline-flex items-center px-6 py-3 rounded-lg
                bg-gradient-to-r from-[#858291] to-[#083446de]
                font-semibold shadow-lg hover:opacity-90 transition
                text-white
              "
            >
              Start free trial
            </a>

            {/* SECONDARY BUTTON */}
            <a
              href="#features"
              className="
                inline-flex items-center px-6 py-3 rounded-lg
                bg-white/5 border border-white/10
                text-gray-200 hover:bg-white/10 transition
              "
            >
              Explore features
            </a>
          </motion.div>

          {/* FOOTNOTE */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.36 }}
            className="mt-6 text-sm text-gray-400"
          >
            → No credit card required • Cancel anytime
          </motion.div>
        </div>

        
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.16 }}
          className="w-full"
        >
          <div className="glass rounded-2xl p-6 shadow-2xl border border-white/6">
            {/* MAIN PREVIEW BOX */}
            <div className="relative overflow-hidden rounded-xl border border-white/4">
              <div className="bg-gradient-to-b from-[#0b0b0d] to-[#060607] p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-xs uppercase text-gray-400">
                    Project • Autobot
                  </div>
                  <div className="text-xs text-gray-400">Live</div>
                </div>

                <div className="h-56 bg-gradient-to-br from-[#071228] to-[#0b0712] rounded-md flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-sm text-gray-300">
                      Dashboard preview
                    </div>
                    <div className="mt-2 text-xs text-gray-500">
                      Compact, fast, and readable.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* FEATURE TAGS */}
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
  <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-xs 
       backdrop-blur-md hover:bg-white/[0.08] transition">
    Generated with Vercel v0
  </div>

  <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-xs 
       backdrop-blur-md hover:bg-white/[0.08] transition">
    Clean UI Kit Included
  </div>

  <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-xs 
       backdrop-blur-md hover:bg-white/[0.08] transition">
    Fully Responsive Design
  </div>

  <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-xs 
       backdrop-blur-md hover:bg-white/[0.08] transition">
    Tailwind + Next.js Optimized
  </div>
</div>

          </div>
        </motion.div>
      </div>
    </header>
  );
}
