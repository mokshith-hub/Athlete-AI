import { useInView } from "framer-motion";
import { useRef } from "react";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "../lib/animation-variants";

const tech = [
  { name: "Flutter", desc: "Cross-platform mobile" },
  { name: "TensorFlow Lite", desc: "On-device ML" },
  { name: "MediaPipe", desc: "Computer vision" },
  { name: "Node.js", desc: "Backend APIs" },
  { name: "React", desc: "Admin dashboard" },
  { name: "PostgreSQL", desc: "Data storage" },
];

export function TechStack() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="tech" className="py-24 bg-dark-secondary">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Powered by Advanced Technology
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Built on cutting-edge AI, cloud infrastructure, and sports science
            research
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {tech.map((item, index) => (
            <motion.div
              key={index}
              variants={staggerItem}
              className="group p-6 rounded-xl bg-dark-tertiary/50 border border-white/5 hover:border-neon-green/30 hover:shadow-neon-sm transition-all duration-300 text-center"
            >
              <div className="font-mono font-semibold text-white mb-1 group-hover:text-neon-green transition-colors">
                {item.name}
              </div>
              <div className="text-xs text-slate-500">{item.desc}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
