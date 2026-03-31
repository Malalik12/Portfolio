import { motion } from "motion/react";
import { ArrowUp, Github, Linkedin, Facebook, Instagram, Heart } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-background border-t border-white/5 py-12 px-6 relative">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-8">
        {/* Logo */}
        <motion.a
          href="#"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="flex items-center gap-2 group"
        >
          <div className="relative w-12 h-12 flex items-center justify-center">
            <div className="absolute inset-0 bg-primary/20 rounded-xl rotate-45 group-hover:rotate-90 transition-transform duration-500" />
            <div className="absolute inset-0 border border-primary/50 rounded-xl rotate-45 group-hover:rotate-90 transition-transform duration-500" />
            <span className="relative text-primary font-bold text-2xl">M</span>
          </div>
          <span className="text-3xl font-bold bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
            Noor<span className="text-primary">.</span>
          </span>
        </motion.a>

        {/* Navigation Links */}
        <div className="flex flex-wrap justify-center gap-8 text-sm font-medium text-white/50">
          {["About", "Skills", "Experience", "Projects", "Contact"].map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="hover:text-primary transition-colors">
              {link}
            </a>
          ))}
        </div>

       {/* Social Links */}
<div className="flex items-center gap-6">
  {[
    { icon: Github, url: "https://github.com/Malalik12" },
    { icon: Linkedin, url: "https://www.linkedin.com/in/malika-noor-developer/" },
    { icon: Facebook, url: "https://www.facebook.com/malaika.noor.585262" },
    { icon: Instagram, url: "https://www.instagram.com/malaikaayan23/" }
  ].map(({ icon: Icon, url }, i) => (
    <motion.a
      key={i}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.2, rotate: 5 }}
      className="text-white/30 hover:text-white transition-colors"
    >
      <Icon size={20} />
    </motion.a>
  ))}
</div>
        {/* Divider */}
        <div className="w-full h-px bg-white/5" />

        {/* Copyright & Back to Top */}
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-white/30">
          <p>© 2026 Malaika Noor. All rights reserved.</p>
          
          <div className="flex items-center gap-2">
            Built with <Heart size={14} className="text-red-500 fill-red-500" /> using React & Three.js
          </div>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -5 }}
            className="p-3 bg-white/5 hover:bg-white/10 rounded-full text-white/50 hover:text-white transition-all"
          >
            <ArrowUp size={20} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
