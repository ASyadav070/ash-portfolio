import React from 'react'
import { LogoLoop } from './LogoLoop'
import { 
  SiReact, 
  SiTailwindcss, 
  SiNodedotjs, 
  SiMongodb, 
  SiPostgresql, 
  SiDocker, 
  SiGit,
  SiTypescript,
  SiFramer,
  SiPrisma,
  SiNextdotjs
} from 'react-icons/si'

const TechStack = () => {
  const techStack = [
    { icon: <SiReact className="text-neutral-400 w-16 h-16 grayscale hover:grayscale-0 hover:text-white transition-all duration-300" />, name: 'React' },
    { icon: <SiNextdotjs className="text-neutral-400 w-16 h-16 grayscale hover:grayscale-0 hover:text-white transition-all duration-300" />, name: 'Next.js' },
    { icon: <SiTypescript className="text-neutral-400 w-16 h-16 grayscale hover:grayscale-0 hover:text-white transition-all duration-300" />, name: 'TypeScript' },
    { icon: <SiTailwindcss className="text-neutral-400 w-16 h-16 grayscale hover:grayscale-0 hover:text-white transition-all duration-300" />, name: 'Tailwind' },
    { icon: <SiFramer className="text-neutral-400 w-16 h-16 grayscale hover:grayscale-0 hover:text-white transition-all duration-300" />, name: 'Framer Motion' },
    { icon: <SiNodedotjs className="text-neutral-400 w-16 h-16 grayscale hover:grayscale-0 hover:text-white transition-all duration-300" />, name: 'Node.js' },
    { icon: <SiMongodb className="text-neutral-400 w-16 h-16 grayscale hover:grayscale-0 hover:text-white transition-all duration-300" />, name: 'MongoDB' },
    { icon: <SiPostgresql className="text-neutral-400 w-16 h-16 grayscale hover:grayscale-0 hover:text-white transition-all duration-300" />, name: 'PostgreSQL' },
    { icon: <SiPrisma className="text-neutral-400 w-16 h-16 grayscale hover:grayscale-0 hover:text-white transition-all duration-300" />, name: 'Prisma' },
    { icon: <SiDocker className="text-neutral-400 w-16 h-16 grayscale hover:grayscale-0 hover:text-white transition-all duration-300" />, name: 'Docker' },
    { icon: <SiGit className="text-neutral-400 w-16 h-16 grayscale hover:grayscale-0 hover:text-white transition-all duration-300" />, name: 'Git' }
  ]

  return (
    <section className="relative w-full py-20 bg-transparent overflow-hidden">
      {/* Fade-out mask on edges for 'river' effect */}
      <div 
        className="relative w-full"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 20%, black 80%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 20%, black 80%, transparent)'
        }}
      >
        <LogoLoop
          logos={techStack}
          speed={50}
          direction="left"
          logoHeight={90}
          gap={60}
          pauseOnHover={true}
          fadeOut={false}
          renderItem={(item) => (
            <div className="flex flex-col items-center justify-center gap-3 px-8">
              <div className="transition-transform hover:scale-110">
                {item.icon}
              </div>
              <span className="text-sm font-medium text-white/60 whitespace-nowrap">
                {item.name}
              </span>
            </div>
          )}
        />
      </div>
    </section>
  )
}

export default TechStack
