import { motion } from "motion/react";
import { Code2, Layout, Search, PenTool, ShoppingCart } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: <Layout className="text-primary" />,
    skills: [
      { name: "HTML", level: 95 },
      { name: "CSS", level: 90 },
      { name: "JavaScript", level: 85 },
      { name: "React", level: 88 },
      { name: "Next.js", level: 80 },
      { name: "Tailwind CSS", level: 95 },
    ],
  },
  {
    title: "WordPress",
    icon: <Code2 className="text-accent" />,
    skills: [
      { name: "Elementor", level: 98 },
      { name: "WooCommerce", level: 90 },
      { name: "Customization", level: 85 },
      { name: "Speed Optimization", level: 92 },
      { name: "Yoast SEO", level: 95 },
    ],
  },
  {
    title: "E-commerce",
    icon: <ShoppingCart className="text-secondary" />,
    skills: [
      { name: "Shopify", level: 85 },
      { name: "Product Listing", level: 95 },
      { name: "Integrations", level: 80 },
      { name: "Store Setup", level: 90 },
    ],
  },
  {
    title: "SEO",
    icon: <Search className="text-primary" />,
    skills: [
      { name: "On-page SEO", level: 95 },
      { name: "Keyword Research", level: 88 },
      { name: "Technical SEO", level: 82 },
      { name: "Google Search Console", level: 90 },
    ],
  },
  {
    title: "Tools",
    icon: <PenTool className="text-accent" />,
    skills: [
      { name: "Canva", level: 95 },
      { name: "Google AI Studio", level: 85 },
      { name: "DeepSeek", level: 80 },
      { name: "Claude", level: 85 },
      { name: "Figma", level: 75 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-background relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-primary/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-accent/5 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Technical Expertise
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          <p className="text-white/50 mt-6 max-w-2xl mx-auto">
            A comprehensive set of skills acquired through years of professional experience and continuous learning.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-8 group hover:border-primary/30 transition-all duration-500 relative overflow-hidden"
            >
              {/* Decorative background glow */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/5 blur-3xl group-hover:bg-primary/10 transition-all duration-500" />

              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-white/5 rounded-xl group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110">
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold tracking-tight">{category.title}</h3>
              </div>

              <div className="space-y-6">
                {category.skills.map((skill, i) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-white/80 font-medium">{skill.name}</span>
                      <span className="text-primary font-mono">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                        className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
