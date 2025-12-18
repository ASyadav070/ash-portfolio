import React from 'react'
import SpotlightCard from '../components/SpotlightCard'
import SplitText from '../components/react-bits/SplitText'

const Projects = () => {
  const projects = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&q=75&auto=format&fit=crop',
      name: 'E-Commerce Dashboard',
      content: 'A modern dashboard built with React and Tailwind CSS featuring real-time analytics and inventory management.',
      designation: ['React', 'Node.js', 'MongoDB', 'Tailwind']
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=400&q=75&auto=format&fit=crop',
      name: 'AI Content Generator',
      content: 'An AI-powered application that generates creative content using advanced machine learning models.',
      designation: ['Next.js', 'OpenAI', 'TypeScript', 'Vercel']
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=400&q=75&auto=format&fit=crop',
      name: 'Real-Time Collaboration Tool',
      content: 'A collaborative workspace with real-time editing, video calls, and project management features.',
      designation: ['React', 'WebRTC', 'Socket.io', 'Express']
    }
  ];

  return (
    <section className="relative min-h-screen w-full bg-transparent text-white py-20">
      <div className="relative z-10 flex flex-col items-center justify-center px-4">
        {/* Header with SplitText */}
        <div className="text-center mb-16 px-8">
          <SplitText
            text="MY PROJECTS"
            className="text-5xl md:text-7xl font-black tracking-tighter bg-gradient-to-b from-white via-white/90 to-white/50 bg-clip-text text-transparent inline-block px-4"
            delay={50}
          />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
          {projects.map((project) => (
            <SpotlightCard
              key={project.id}
              className="rounded-3xl bg-zinc-900/90 border-2 border-white/10 overflow-hidden p-0 transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(34,211,238,0.3),0_0_60px_rgba(34,211,238,0.2),0_0_90px_rgba(34,211,238,0.1)] hover:border-cyan-400/60 group relative before:absolute before:inset-0 before:rounded-3xl before:p-[2px] before:bg-gradient-to-br before:from-cyan-400/20 before:via-transparent before:to-purple-500/20 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-500 before:-z-10"
              spotlightColor="rgba(34, 211, 238, 0.4)"
            >
              <div className="relative z-10 h-full flex flex-col p-[2px]">
                {/* Image Area - Top Half */}
                <div className="relative w-full h-48 rounded-2xl overflow-hidden mb-4">
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent z-10 group-hover:opacity-50 transition-opacity duration-500" />
                  <img 
                    src={project.image} 
                    alt={project.name} 
                    loading="lazy"
                    decoding="async"
                    width="400"
                    height="200"
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out" 
                  />
                </div>

                {/* Content Area - Bottom Half */}
                <div className="flex-1 px-4 pb-4 flex flex-col gap-3">
                  {/* Tech Badge Row */}
                  <div className="flex flex-wrap gap-2">
                    {project.designation.map((tech, i) => (
                      <span 
                        key={i} 
                        className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-md bg-white/5 border border-white/10 text-neutral-400 group-hover:bg-cyan-500/10 group-hover:border-cyan-500/30 group-hover:text-cyan-300 transition-all duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  {/* Title & Desc */}
                  <h3 className="text-xl font-bold text-white mt-1 group-hover:text-cyan-50 transition-colors duration-300">{project.name}</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed line-clamp-2 group-hover:text-neutral-300 transition-colors duration-300">
                    {project.content}
                  </p>
                  
                  {/* Link */}
                  <div className="mt-auto pt-4 flex items-center text-cyan-400 text-xs font-bold uppercase tracking-widest gap-2 cursor-pointer group-hover:text-cyan-300 group-hover:gap-3 transition-all duration-300">
                    View Case Study <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
