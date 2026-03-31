/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy } from "react";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

// Lazy load heavy 3D components if needed, but for now they are in Hero
// We can wrap the whole app in a motion.div for page transitions

export default function App() {
  return (
    <main className="relative bg-background text-white selection:bg-primary/30">
      {/* Global Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <Suspense fallback={<div className="h-screen w-full flex items-center justify-center bg-background text-primary font-mono">Loading Universe...</div>}>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
        <Footer />
      </Suspense>

      {/* Custom Cursor or other global effects could go here */}
    </main>
  );
}
