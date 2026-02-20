import { useInView } from "framer-motion";
import { useRef } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { staggerContainer, staggerItem } from "../lib/animation-variants";

const testimonials = [
  {
    name: "Dr. Rajesh Kumar",
    role: "Director, SAI Regional Centre",
    content:
      "AthleteAI has revolutionized how we identify and nurture sporting talent. The AI-powered assessments provide objective insights that were previously impossible to achieve.",
    avatar: "RK",
  },
  {
    name: "Priya Sharma",
    role: "National Level Coach",
    content:
      "The detailed movement analysis helps me understand each athlete's strengths and areas for improvement. It's like having a biomechanics expert available 24/7.",
    avatar: "PS",
  },
  {
    name: "Coach Amit Singh",
    role: "State Athletics Coach",
    content:
      "The real-time feedback and comprehensive reporting have significantly improved our training programs and athlete development strategies.",
    avatar: "AS",
  },
];

export function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-dark-primary">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Trusted by the Best
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Leading coaches and sports professionals rely on AthleteAI for talent
            identification
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={staggerItem}
              className="p-6 rounded-xl bg-dark-tertiary/50 border border-white/5"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-neon-green/80 text-neon-green/80"
                  />
                ))}
              </div>
              <p className="text-slate-300 mb-6 italic">"{testimonial.content}"</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-neon-green/20 flex items-center justify-center text-neon-green font-bold">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-white">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-slate-400">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
