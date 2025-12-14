import React from 'react'
import SpotlightCard from '../components/SpotlightCard'
import SplitText from '../components/react-bits/SplitText'

const Projects = () => {
  const projects = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500',
      title: 'E-Commerce Dashboard',
      description: 'A modern dashboard built with React and Tailwind CSS featuring real-time analytics and inventory management.',
      tech: ['React', 'Node.js', 'MongoDB', 'Tailwind']
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=500',
      title: 'AI Content Generator',
      description: 'An AI-powered application that generates creative content using advanced machine learning models.',
      tech: ['Next.js', 'OpenAI', 'TypeScript', 'Vercel']
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=500',
      title: 'Real-Time Collaboration Tool',
      description: 'A collaborative workspace with real-time editing, video calls, and project management features.',
      tech: ['React', 'WebRTC', 'Socket.io', 'Express']
    }
  ];

  return (
    <section className="relative min-h-screen w-full bg-transparent text-white py-20">
      <div className="relative z-10 container mx-auto px-10">
        {/* Header with SplitText */}
        <div className="text-center mb-16">
          <SplitText
            text="Featured Work"
            className="text-5xl md:text-7xl font-bold"
            delay={50}
          />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project) => (
            <SpotlightCard
              key={project.id}
              className="bg-white/5 backdrop-blur-sm border-white/10"
              spotlightColor="rgba(82, 39, 255, 0.3)"
            >
              {/* Project Image */}
              <div className="w-full h-48 mb-6 rounded-lg overflow-hidden bg-gray-800">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Project Title */}
              <h3 className="text-2xl font-bold mb-3">{project.title}</h3>

              {/* Project Description */}
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 text-xs font-medium bg-white/10 rounded-full border border-white/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
