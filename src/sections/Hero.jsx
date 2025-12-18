import React, { lazy, Suspense } from "react";
import { useNavigate } from "react-router-dom";
import { Home, User, Briefcase, Mail } from "lucide-react";
import { motion } from "framer-motion";
import Orb from "../components/react-bits/Orb";
import GradientText from "../components/react-bits/GradientText";
import Magnet from "../components/react-bits/Magnet";
import { ScrollVelocity } from "../components/ScrollVelocity";
const Dock = lazy(() => import("../components/Dock"));

const Hero = () => {
  const navigate = useNavigate();

  // Dock items configuration
  const dockItems = [
    {
      icon: <Home size={24} className="text-white" />,
      label: "Home",
      onClick: () => navigate("/"),
    },
    {
      icon: <User size={24} className="text-white" />,
      label: "About",
      onClick: () => navigate("/about"),
    },
    {
      icon: <Briefcase size={24} className="text-white" />,
      label: "Work",
      onClick: () => navigate("/projects"),
    },
    {
      icon: <Mail size={24} className="text-white" />,
      label: "Contact",
      onClick: () => navigate("/contact"),
    },
  ];

  return (
    <section className="relative h-screen w-full overflow-hidden bg-transparent text-white">
      {/* ========== LAYER 0: Corner Ambient Glows ========== */}
      {/* Top-Left Purple Glow */}
      <div className="absolute -top-[500px] -left-[500px] w-[1000px] h-[1000px] z-0 bg-[radial-gradient(circle,rgba(168,85,247,0.2)_0%,transparent_70%)] blur-3xl" />
      
      {/* Bottom-Right Cyan Glow */}
      <div className="absolute -bottom-[500px] -right-[500px] w-[1000px] h-[1000px] z-0 bg-[radial-gradient(circle,rgba(34,211,238,0.2)_0%,transparent_70%)] blur-3xl" />

      {/* ========== LAYER 2: Background ScrollVelocity ========== */}
      <div className="absolute inset-0 z-[2] flex items-center justify-center opacity-5">
        <ScrollVelocity
          texts={["DEVELOPER", "DESIGNER", "CREATOR"]}
          velocity={100}
          className="text-9xl font-black tracking-tighter"
          scrollerClassName="stroke-white [text-stroke:2px_white] [-webkit-text-stroke:2px_white] text-transparent"
        />
      </div>

      {/* ========== LAYER 10: Main Content ========== */}
      {/* The Orb */}
      <div className="absolute inset-0 z-10 flex items-center justify-center">
        <div className="w-[800px] h-[800px] max-w-[90vw] max-h-[90vh] relative">
          <Orb
            hoverIntensity={0.5}
            rotateOnHover={true}
            hue={0}
            forceHoverState={false}
          />
        </div>
      </div>

      {/* The Content (Verb Stack & Button) */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center pointer-events-none">
        {/* Vertical Verb Stack */}
        <div className="flex flex-col items-center justify-center leading-[0.85] mb-6 px-8">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="text-5xl md:text-7xl font-black tracking-tighter bg-gradient-to-b from-white via-white/90 to-white/50 bg-clip-text text-transparent px-2"
          >
            DESIGN
          </motion.h1>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            className="text-5xl md:text-7xl font-black tracking-tighter bg-gradient-to-b from-white via-white/90 to-white/50 bg-clip-text text-transparent px-2"
          >
            BUILD
          </motion.h1>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
            className="text-5xl md:text-7xl font-black tracking-tighter bg-gradient-to-b from-white via-white/90 to-white/50 bg-clip-text text-transparent px-2"
          >
            SHIP
          </motion.h1>
        </div>

        {/* Subtext */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 1.0 }}
          className="text-cyan-200/70 text-xs md:text-sm tracking-[0.2em] mt-6 text-center"
        >
          Turning concepts into code.
        </motion.p>

        {/* Magnet Button */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 1.2 }}
          className="pointer-events-auto mt-6"
        >
          <Magnet
            padding={100}
            magnetStrength={2}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.5s ease-in-out"
          >
            <button 
              onClick={() => navigate("/projects")}
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-full hover:shadow-xl transition-shadow duration-300"
            >
              View My Work
            </button>
          </Magnet>
        </motion.div>
      </div>

      {/* ========== LAYER 50: Dock Navigation ========== */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <Suspense fallback={null}>
          <Dock
            items={dockItems}
            spring={{ mass: 0.1, stiffness: 150, damping: 12 }}
            magnification={70}
            distance={200}
            panelHeight={64}
            baseItemSize={50}
            className="bg-black/40 backdrop-blur-md"
          />
        </Suspense>
      </div>
    </section>
  );
};

export default Hero;
