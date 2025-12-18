import React from 'react'
import ScrollFloat from '../components/ScrollFloat'
import ProfileCard from '../components/ProfileCard'
import CountUp from '../components/CountUp'

const About = () => {
  const stats = [
    { value: 2, suffix: '+', label: 'Years Experience' },
    { value: 15, suffix: '+', label: 'Projects Completed' },
    { value: 100, suffix: '%', label: 'Commitment' }
  ]

  return (
    <section className="relative min-h-screen w-full bg-transparent text-white overflow-hidden">
      <div className="relative z-10 flex h-full min-h-screen items-center justify-center px-8 md:px-16 lg:px-24 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20 lg:gap-24 items-center max-w-7xl w-full">
          
          {/* Left Column: Bio & Stats */}
          <div className="flex flex-col gap-12 pr-4 md:pr-8">
            {/* Bio Text */}
            <div className="w-full">
              <ScrollFloat
                textClassName="text-2xl md:text-3xl lg:text-4xl font-bold leading-relaxed"
                containerClassName="hyphens-none"
                animationDuration={0.8}
              >
                Bridging complex backend logic with fluid frontend motion.
                I build AI-integrated systems that look beautiful, run flawlessly, and drive real value.
              </ScrollFloat>
            </div>

            {/* Stats Row */}
            <div className="flex flex-wrap gap-8 md:gap-12">
              {stats.map((stat, index) => (
                <div key={index} className="flex flex-col gap-2">
                  <div className="text-5xl md:text-6xl font-bold text-cyan-400">
                    <CountUp 
                      from={0} 
                      to={stat.value} 
                      separator="," 
                      direction="up" 
                      duration={1.5}
                      className="inline-block"
                    />
                    <span>{stat.suffix}</span>
                  </div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: ProfileCard Visual */}
          <div className="relative w-full flex items-center justify-center">
            <div className="relative w-full max-w-md animate-float">
              <ProfileCard
                name="Ashvini"
                title="Full Stack Developer"
                handle="@ashvini"
                status="Available"
                contactText="Get In Touch"
                avatarUrl="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1000&auto=format&fit=crop"
                miniAvatarUrl="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200&auto=format&fit=crop"
                enableTilt={true}
                behindGlowEnabled={true}
                behindGlowColor="rgba(0, 255, 255, 0.3)"
                onContactClick={() => window.location.href = '#contact'}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default About
