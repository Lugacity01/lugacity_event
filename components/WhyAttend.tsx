"use client";

import { motion, Variants } from "framer-motion";
import { BookOpen, Award, Network, Briefcase } from "lucide-react";

export function WhyAttend() {
  const reasons = [
    {
      title: "Gain Real AI Knowledge",
      description: "Move beyond the hype. Understand the fundamental mechanics and practical applications of modern AI.",
      icon: <BookOpen className="w-8 h-8 text-cyan-glow" />,
    },
    {
      title: "Learn From Experts",
      description: "Engage with industry leaders and academic pioneers who are actively shaping the AI landscape.",
      icon: <Award className="w-8 h-8 text-electric-blue" />,
    },
    {
      title: "Network With Great Minds",
      description: "Connect with like-minded students, professionals, and visionaries. Build relationships that matter.",
      icon: <Network className="w-8 h-8 text-soft-purple" />,
    },
    {
      title: "Prepare For Future Careers",
      description: "Equip yourself with the critical thinking and technical awareness needed to thrive in an AI-driven economy.",
      icon: <Briefcase className="w-8 h-8 text-cyan-glow" />,
    },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50, damping: 15 } },
  };

  return (
    <section id="why-attend" className="py-24 relative overflow-hidden bg-navy">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-4xl md:text-5xl font-bold mb-4"
          >
            Why You Should <span className="text-gradient-blue">Attend</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            An unparalleled opportunity to upgrade your perspective and prepare for the cognitive revolution.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass-card p-8 rounded-3xl relative group overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:border-electric-blue/50 transition-colors">
                {reason.icon}
              </div>
              
              <h3 className="text-xl font-heading font-semibold text-white mb-3">
                {reason.title}
              </h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
