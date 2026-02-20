import { useInView } from "framer-motion";
import { useRef } from "react";
import { motion } from "framer-motion";
import {
  Brain,
  Shield,
  WifiOff,
  BarChart3,
  Gamepad2,
  Lock,
  Award,
} from "lucide-react";
import { staggerContainer, staggerItem } from "../lib/animation-variants";

const features = [
  {
    icon: Brain,
    title: "AI Video Analysis",
    description:
      "On-device computer vision verifies fitness assessments with 95% accuracy—jump height, rep counting, timing, and more.",
  },
  {
    icon: Shield,
    title: "Cheat Detection",
    description:
      "Identifies anomalies and manipulations in submitted performance videos for authentic talent evaluation.",
  },
  {
    icon: WifiOff,
    title: "Offline Mode",
    description:
      "All primary features run locally without constant internet connectivity—ideal for rural and remote areas.",
  },
  {
    icon: BarChart3,
    title: "Performance Benchmarking",
    description:
      "Instant feedback comparing results to age and gender benchmarks with detailed analytics.",
  },
  {
    icon: Gamepad2,
    title: "Gamified Experience",
    description:
      "Badges, leaderboards, and progress visuals to encourage athlete engagement and motivation.",
  },
  {
    icon: Lock,
    title: "Secure Data Submission",
    description:
      "Authenticated, encrypted transmission to central authority for validation and compliance.",
  },
  {
    icon: Award,
    title: "Monthly Certificates",
    description:
      "Regular users receive a one-month course completion certificate upon meeting assessment milestones.",
  },
];

export function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="features" className="py-24 bg-dark-secondary">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Innovation Meets Human Performance
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Advanced AI technology and sports science combine to identify and
            develop athletic talent across India.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                variants={staggerItem}
                className="group p-6 rounded-xl bg-dark-tertiary/50 border border-white/5 hover:border-neon-green/30 hover:shadow-neon-sm transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-neon-green/10 flex items-center justify-center mb-4 group-hover:shadow-neon-sm transition-shadow">
                  <Icon className="w-6 h-6 text-neon-green" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-400 text-sm">{feature.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
