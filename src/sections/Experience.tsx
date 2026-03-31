import { motion } from "motion/react";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { cn } from "../lib/utils";

const experiences = [
  {
    role: "Senior Web Developer",
    company: "Freelance",
    period: "2023 - Present",
    location: "Remote",
    description: "Leading end-to-end development of complex web applications using React, Next.js, and Node.js. Specialized in creating high-performance, SEO-optimized websites.",
    responsibilities: [
      "Architecting scalable frontend solutions with modern frameworks.",
      "Developing custom WordPress themes and plugins for enterprise clients.",
      "Optimizing website performance and core web vitals.",
      "Implementing advanced SEO strategies to improve organic visibility."
    ]
  },
  {
    role: "WordPress & SEO Specialist",
    company: "Digital Agency",
    period: "2022 - 2023",
    location: "Faisalabad, Pakistan",
    description: "Managed multiple client projects focusing on WordPress development and search engine optimization.",
    responsibilities: [
      "Built 50+ responsive websites using Elementor and Divi.",
      "Conducted technical SEO audits and implemented on-page optimizations.",
      "Integrated e-commerce solutions with WooCommerce and Shopify.",
      "Collaborated with design teams to translate UI/UX into functional code."
    ]
  },
  {
    role: "Junior Frontend Developer",
    company: "Tech Startup",
    period: "2021 - 2022",
    location: "Remote",
    description: "Started professional journey by building responsive landing pages and UI components.",
    responsibilities: [
      "Developed pixel-perfect UI components using HTML, CSS, and JS.",
      "Assisted in the migration of legacy sites to modern stacks.",
      "Performed cross-browser testing and bug fixing.",
      "Learned and implemented basic SEO best practices."
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-background relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.05)_0%,transparent_70%)]" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Professional Journey
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent md:-translate-x-1/2" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={cn(
                  "relative flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-0",
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                )}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-background border-2 border-primary rounded-full -translate-x-1/2 z-20 shadow-[0_0_10px_rgba(168,85,247,0.5)]" />

                {/* Content Card */}
                <div className={cn(
                  "w-full md:w-[45%] ml-12 md:ml-0",
                  index % 2 === 0 ? "" : ""
                )}>
                  <div className="glass-card p-8 hover:bg-white/10 hover:border-primary/30 transition-all duration-500 group">
                    <div className="flex flex-col items-start gap-2 mb-4 text-left">
                      <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-[10px] font-bold uppercase tracking-widest">
                        {exp.period}
                      </span>
                      <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">{exp.role}</h3>
                      <div className="flex flex-wrap items-center gap-3 text-white/50 text-sm">
                        <div className="flex items-center gap-1.5">
                          <Briefcase size={14} className="text-primary" />
                          <span>{exp.company}</span>
                        </div>
                        <span className="hidden md:block w-1 h-1 bg-white/20 rounded-full" />
                        <div className="flex items-center gap-1.5">
                          <MapPin size={14} className="text-accent" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-white/60 text-sm leading-relaxed mb-6 text-left">
                      {exp.description}
                    </p>

                    <div className="flex flex-wrap gap-2 justify-start">
                      {exp.responsibilities.map((resp, i) => (
                        <span key={i} className="text-[10px] bg-white/5 border border-white/10 px-2 py-1 rounded-md text-white/40">
                          {resp}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Spacer for Desktop */}
                <div className="hidden md:block w-[10%]" />
                <div className="hidden md:block w-[45%]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
