import { useInView } from "framer-motion";
import { useRef } from "react";
import { motion } from "framer-motion";
import { Users, Target, Globe, Trophy } from "lucide-react";

const stats = [
  { number: "50,000+", label: "Athletes Assessed", icon: Users },
  { number: "95%", label: "AI Accuracy", icon: Target },
  { number: "28", label: "States Covered", icon: Globe },
  { number: "12", label: "Sports Disciplines", icon: Trophy },
];

export function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-dark-secondary">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + index * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <div className="inline-flex w-14 h-14 rounded-xl bg-neon-green/10 items-center justify-center mb-4">
                  <Icon className="w-7 h-7 text-neon-green" />
                </div>
                <div className="text-3xl sm:text-4xl font-bold text-neon-green mb-2">
                  {stat.number}
                </div>
                <div className="text-slate-400">{stat.label}</div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
