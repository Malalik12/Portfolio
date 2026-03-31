import { motion } from "motion/react";
import { ExternalLink, Github, Code, Layout, Smartphone } from "lucide-react";
import wordpressImg from "../assets/wordpress.png";
import smartImg from "../assets/smart.png" ;
import shopifyImg from "../assets/shopify.png" ;
import ppImg from "../assets/pp.png" ;
import soulImg from "../assets/soul.png" ;
import ahsImg from "../assets/ahs.png" ;
import oneImg from "../assets/one.png" ;
import protfolioImg from "../assets/protfolio.png" ;
const projects = [
  {
    title: "Leather Fashion E-commerce Website",
    description: "Designed and developed a stylish WooCommerce store for leather jackets with responsive layout, fast loading speed, and SEO-friendly structure.",
    image: wordpressImg,
    tags: ["WordPress", "WooCommerce", "SEO", "Elementor"],
    live: "https://chicfashionltd.com/",
    github: "#",
    category: "E-Commerce",
  },
  {
    title: "Digital Services Agency Website",
    description: "A modern service-based website designed to offer web development, Shopify store creation, and social media solutions, with a clean layout, user-friendly navigation, and conversion-focused design.",
    image: smartImg,
    tags: ["WordPress", "SEO", "Hybrid Composer","WPForms" ],
    live: "https://smartservdigital.com/",
    github: "#",
    category: "WordPress",
  },
  {
    title: "Clothing Shopify Store",
    description: "A modern Shopify-based e-commerce store offering a wide range of shirts for boys, girls, and children, featuring a clean design, intuitive navigation, and a seamless shopping experience optimized for conversions.",
    image: shopifyImg,
    tags: ["Shopify", "Liquid", "Apps Integration", "SEO"],
    live: "https://pakbazaar.online/",
    github: "#",
    category: "Shopify",
  },
  {
    title: "Crowdsourcing Platform for Peace & Democracy",
    description: "A modern custom-coded platform that connects people worldwide to support peace initiatives, endorse leaders, and promote democracy through collaboration and dialogue.",
    image: ppImg,
    tags: ["HTML","CSS", "JavaScript",],
    live: "http://furtive-cann.surge.sh/index.html",
    github: "#",
    category: "Frontend",
  },
  {
    title: "SoulDeeds – Faith-Based Muslim Matrimonial Platform",
    description: "A faith-driven matrimonial platform connecting individuals through meaningful relationships, real connections, and community feedback to shape a better experience.",
    image: soulImg,
    tags: ["Next.js", "globals.css", "package.json", "app/page.js","Tailwind"],
    live: "https://soul-deeds-landing-page-eta.vercel.app/",
    github: "#",
    category: "Frontend",
  },
  {
    title: "AHS Education – Interactive Learning Platform for Children",
    description: "A modern, engaging education platform designed to make learning fun and accessible for children through cartoon-based videos, interactive quizzes, and personalized dashboards.",
    image: ahsImg,
    tags: ["HTML", "CSS", "JavaScript"],
    live: "https://ahs-aboutus.surge.sh/",
    github: "#",
    category: "Frontend",
  },
  {
    title: "Accessible Education Without Boundaries",
    description: "AHS provides affordable, flexible education plans for nonprofits with discounts and scholarship options to ensure continuous learning for every student.",
    image: oneImg,
    tags: ["React", "package.json", "App.js"],
    live: "https://accelerated-high-school-landing-pag.vercel.app/",
    github: "#",
    category: "Frontend",
  },
   {
    title: "Professional Portfolio Website",
    description: "A modern portfolio website showcasing web development, WordPress, SEO, and UI/UX design skills, featuring selected projects, services, and a clean, responsive user experience.",
    image: protfolioImg,
    tags: ["HTML","CSS", "JavaScript",],
    live: "http://malaikanoor-portfolio.surge.sh/",
    github: "#",
    category: "Frontend",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-background relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-card overflow-hidden group border-white/5 hover:border-primary/30 transition-all duration-500"
            >
              {/* Project Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60" />
                <div className="absolute top-4 right-4 px-3 py-1 bg-primary/80 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-widest">
                  {project.category}
                </div>
              </div>

              {/* Project Info */}
              <div className="p-8">
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-white/50 text-sm mb-6 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-mono text-white/40 bg-white/5 px-2 py-1 rounded border border-white/5">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-4">
                  <motion.a
                    href={project.live}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 py-3 bg-primary/10 hover:bg-primary text-primary hover:text-white rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all"
                  >
                    <ExternalLink size={16} /> Live Demo
                  </motion.a>
                  <motion.a
                    href={project.github}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-3 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white rounded-xl transition-all"
                  >
                    <Github size={20} />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
