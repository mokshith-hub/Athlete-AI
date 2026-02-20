import { useInView } from "framer-motion";
import { useRef } from "react";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "../lib/animation-variants";
import { User } from "lucide-react";

const team = [
  { name: "Team Member 1", role: "Lead Developer" },
  { name: "Team Member 2", role: "AI/ML Engineer" },
  { name: "Team Member 3", role: "Mobile Developer" },
  { name: "Team Member 4", role: "Backend Developer" },
  { name: "Team Member 5", role: "UI/UX Designer" },
  { name: "Team Member 6", role: "Project Lead" },
];

export function Team() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="team" className="py-24 bg-dark-primary">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Meet the Team
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            The minds behind AthleteAI—building the future of sports talent
            identification
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {team.map((member, index) => (
            <motion.div
              key={index}
              variants={staggerItem}
              className="flex flex-col items-center p-6 rounded-xl bg-dark-tertiary/50 border border-white/5 hover:border-neon-green/20 transition-all"
            >
              <div className="w-20 h-20 rounded-full bg-dark-surface flex items-center justify-center mb-4 border border-neon-green/20">
                <User className="w-10 h-10 text-neon-green/70" />
              </div>
              <h3 className="text-lg font-semibold text-white">{member.name}</h3>
              <p className="text-sm text-slate-400">{member.role}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
