import { useInView } from "framer-motion";
import { useRef } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { DEMO_URL } from "../lib/constants";

export function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-dark-primary" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="container mx-auto px-6 text-center"
      >
        <div className="max-w-3xl mx-auto p-12 rounded-2xl bg-dark-tertiary border border-neon-green/20">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Transform Sports Talent?
          </h2>
          <p className="text-slate-400 mb-8">
            Join the future of sports talent identification with AI-powered
            precision and government-grade security.
          </p>
          <a
            href={DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-neon-green text-dark-primary font-semibold hover:shadow-neon-md transition-all hover:scale-105"
          >
            <Play size={20} />
            Watch Demo
          </a>
        </div>
      </motion.div>
    </section>
  );
}
