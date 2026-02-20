import { useInView } from "framer-motion";
import { useRef } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { DEMO_URL } from "../lib/constants";

export function DemoVideo() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="demo" className="py-24 bg-dark-secondary">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            See AthleteAI in Action
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Watch our demo to see how AI-powered talent identification works
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <a
            href={DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="block relative aspect-video rounded-xl bg-dark-tertiary border border-white/10 overflow-hidden group"
          >
            <div
              className="absolute inset-0 bg-gradient-to-br from-neon-green/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-neon-green/20 flex items-center justify-center group-hover:bg-neon-green/30 group-hover:shadow-neon-md transition-all">
                <Play className="w-10 h-10 text-neon-green ml-1" fill="currentColor" />
              </div>
            </div>
            <div className="absolute bottom-4 left-4 right-4 text-left">
              <p className="text-white font-medium">Click to watch demo on Google Drive</p>
              <p className="text-sm text-slate-400">Fitness tests, AI analysis, and more</p>
            </div>
          </a>
          <p className="text-center text-slate-500 text-sm mt-4">
            Demo videos and screenshots available on Google Drive
          </p>
        </motion.div>
      </div>
    </section>
  );
}
