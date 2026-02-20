import { useInView } from "framer-motion";
import { useRef } from "react";
import { motion } from "framer-motion";
import { Video, Cpu, Sparkles } from "lucide-react";

const steps = [
  {
    icon: Video,
    title: "Record",
    description: "Capture video of fitness assessments using any smartphone—vertical jump, shuttle run, sit-ups, and more.",
  },
  {
    icon: Cpu,
    title: "Analyze",
    description: "On-device AI processes movement patterns in real-time, measuring performance with 95% accuracy.",
  },
  {
    icon: Sparkles,
    title: "Identify",
    description: "Receive instant talent insights, benchmarking, and secure submission to the Sports Authority of India.",
  },
];

export function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how-it-works" className="py-24 bg-dark-primary">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            How It Works
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Three simple steps to transform athletic assessment with AI
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting line - desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-neon-green/50 to-transparent -translate-y-1/2" />

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="grid md:grid-cols-3 gap-8 lg:gap-12"
          >
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 + index * 0.15, duration: 0.5 }}
                  className="relative flex flex-col items-center text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-dark-tertiary border-2 border-neon-green/50 flex items-center justify-center mb-6 relative z-10 hover:shadow-neon-md transition-shadow">
                    <Icon className="w-8 h-8 text-neon-green" />
                  </div>
                  <div className="text-neon-green font-mono text-sm mb-2">
                    Step {index + 1}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-400 text-sm max-w-xs">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
