import { motion } from "motion/react";
import { GraduationCap, Briefcase, User } from "lucide-react";
import profileImg from "../assets/Malaika.jpg";

const education = [
  {
    title: "Intermediate",
    institution: "Punjab Group of Colleges",
    year: "2020 - 2022",
  },
  {
    title: "Graduation",
    institution: "University of the Punjab",
    year: "2025 - Present",
  },
];

const experience = [
  {
    title: "2.5+ Years Experience",
    description: "Working as a freelance web developer and SEO specialist, delivering high-quality projects for clients worldwide.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-background relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Profile Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="aspect-square rounded-3xl overflow-hidden glass-card p-2 relative z-10">
              <div className="w-full h-full rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <User size={120} className="text-white/20" />
              </div>
              <img
  src={profileImg}
  alt="Malaika Noor"
  className="absolute inset-0 w-full h-full object-cover rounded-2xl opacity-90"
/>
            </div>
            {/* Decorative frames */}
            <div className="absolute -top-4 -left-4 w-full h-full border border-primary/30 rounded-3xl -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500" />
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-accent/30 rounded-3xl -z-10 group-hover:-translate-x-2 group-hover:-translate-y-2 transition-transform duration-500" />
          </motion.div>

          {/* Content */}
          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold flex items-center gap-3">
                <Briefcase className="text-primary" /> Experience
              </h3>
              {experience.map((item, i) => (
                <div key={i} className="glass-card p-6 hover:bg-white/10 transition-colors">
                  <h4 className="text-xl font-semibold text-primary mb-2">{item.title}</h4>
                  <p className="text-white/60 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold flex items-center gap-3">
                <GraduationCap className="text-accent" /> Education
              </h3>
              <div className="space-y-4">
                {education.map((item, i) => (
                  <div key={i} className="glass-card p-6 flex justify-between items-center hover:bg-white/10 transition-colors">
                    <div>
                      <h4 className="text-lg font-semibold">{item.title}</h4>
                      <p className="text-white/50 text-sm">{item.institution}</p>
                    </div>
                    <span className="text-accent font-mono text-sm">{item.year}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
