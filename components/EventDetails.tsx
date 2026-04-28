"use client";

import { motion } from "framer-motion";
import { MapPin, Calendar, Clock, Ticket } from "lucide-react";

export function EventDetails() {
  const details = [
    {
      title: "Venue",
      value: "Federal University Oye-Ekiti",
      icon: <MapPin className="w-6 h-6 text-cyan-glow" />,
    },
    {
      title: "Date",
      value: "Coming Soon",
      icon: <Calendar className="w-6 h-6 text-electric-blue" />,
    },
    {
      title: "Time",
      value: "To Be Announced",
      icon: <Clock className="w-6 h-6 text-soft-purple" />,
    },
    {
      title: "Entry",
      value: "Free",
      icon: <Ticket className="w-6 h-6 text-white" />,
    },
  ];

  return (
    <section className="py-12 relative z-20 -mt-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {details.map((detail, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="glass-card rounded-2xl p-6 flex items-center gap-5 group"
            >
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 group-hover:bg-white/10">
                {detail.icon}
              </div>
              <div>
                <p className="text-sm text-gray-400 font-medium mb-1">{detail.title}</p>
                <p className="text-white font-heading font-semibold text-lg">{detail.value}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
