"use client";

import { motion } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";
import Image from "next/image";

// Custom Brand Icons (since lucide-react 1.0+ removed them)
const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

const XIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/>
  </svg>
);

export function TeamAndRegistration() {
  const team = [
    {
      name: "Adesina Yinka Abeeb",
      role: "Project Lead / Frontend Developer",
      image: "/adesina_yinka_abeeb.png",
      linkedin: "https://linkedin.com/in/adesina-yinka-abeeb",
      twitter: "https://x.com/yinka_abeeb"
    },
    {
      name: "Ridwan Tijani",
      role: "Co-Host / Student Coordinator",
      image: "/ridwan_tijani.jpg",
      linkedin: "#",
      twitter: "#"
    },
    {
      name: "Modinat Oluwaseun",
      role: "Community Engagement Lead",
      image: "/modinat_oluwaseun_avatar.png",
      linkedin: "#",
      twitter: "#"
    },
    {
      name: "Kehinde Abidoye",
      role: "Tech Community Liaison",
      image: "/abidoye_kehinde.jpeg",
      linkedin: "#",
      twitter: "#"
    },
  ];

  return (
    <section id="team-register" className="py-16 relative overflow-hidden bg-midnight">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-0 w-full h-[500px] bg-electric-blue/10 rounded-full blur-[120px] -translate-y-1/2 mix-blend-screen pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left Column: Team */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                Meet The <span className="text-gradient-blue">Team</span>
              </h2>
              <p className="text-gray-400 text-lg mb-12 max-w-lg">
                The brilliant minds coordinating this immersive experience, dedicated to bridging the gap between innovation and accessibility.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
              {team.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative"
                >
                  <div className="premium-glass rounded-[2.5rem] p-6 flex flex-col items-center text-center transition-all duration-500 hover:shadow-2xl hover:shadow-electric-blue/20">
                    
                    {/* Avatar Section - Premium Animated Ring */}
                    <div className="relative w-28 h-28 mb-6">
                      {/* Rotating Gradient Ring */}
                      <div className="absolute -inset-1 bg-gradient-to-tr from-cyan-glow via-electric-blue/50 to-soft-purple rounded-full animate-rotate-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />
                      
                      {/* Image Container */}
                      <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white/10 group-hover:border-transparent transition-all duration-500 bg-navy">
                        <Image 
                          src={member.image} 
                          alt={member.name}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        {/* Overlay Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      </div>

                      {/* Floating Indicator */}
                      <div className="absolute -bottom-1 -right-1 w-10 h-10 bg-electric-blue rounded-full flex items-center justify-center border-4 border-midnight scale-0 group-hover:scale-100 transition-transform duration-500 delay-100">
                        <ArrowUpRight className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    
                    <h3 className="font-heading text-xl font-bold text-white mb-2">
                      {member.name}
                    </h3>
                    <p className="text-xs text-electric-blue font-bold mb-4 uppercase tracking-[0.2em]">
                      {member.role}
                    </p>
                    
                    <div className="flex items-center gap-3">
                      <a 
                        href={member.linkedin} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-electric-blue/20 hover:border-electric-blue/50 transition-all"
                        aria-label="LinkedIn"
                      >
                        <LinkedInIcon className="w-5 h-5" />
                      </a>
                      <a 
                        href={member.twitter} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/30 transition-all"
                        aria-label="X (Twitter)"
                      >
                        <XIcon className="w-4 h-4" />
                      </a>
                      <a 
                        href={`mailto:contact@lugacity.com`} 
                        className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-soft-purple/20 hover:border-soft-purple/50 transition-all"
                        aria-label="Email"
                      >
                        <Mail className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Registration */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col h-full"
          >
            <div className="mb-8">
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                Reserve Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-soft-purple to-cyan-glow">Spot</span>
              </h2>
              <p className="text-gray-400 text-lg">
                Seats are highly limited. Register now to secure your attendance at this exclusive gathering.
              </p>
            </div>

            <div className="glass-card rounded-[2.5rem] p-3 flex-grow min-h-[600px] relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-glow/5 to-soft-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              {/* Registration Form Container */}
              <div className="w-full h-full bg-navy/20 backdrop-blur-xl rounded-[2.25rem] overflow-hidden relative z-10 border border-white/5">
                <iframe
                  src="https://docs.google.com/forms/d/e/1FAIpQLScUqyHQLjdJrzVQReUUxV6nBRzBHGwGwchu2Du4E_xdt5ajSA/viewform?embedded=true"
                  className="w-full h-full min-h-[600px]"
                  title="Registration Form"
                >
                  Loading…
                </iframe>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}