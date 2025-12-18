import React, { useState, lazy, Suspense } from 'react'
const Globe = lazy(() => import('../components/Globe'))
import { Github, Linkedin, Instagram, Mail } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
  }

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center bg-transparent overflow-hidden py-32">
      <div className="relative z-10 w-full max-w-7xl px-6 md:px-12">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20 items-center w-full">
          
          {/* Left Column - Form */}
          <div className="flex flex-col justify-center space-y-8">
            {/* Headline */}
            <div>
              <h2 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40 mb-6">
                Let's Connect.
              </h2>
              
              {/* Social Icons */}
              <div className="flex gap-4 mb-6">
                <a 
                  href="https://github.com/yourusername" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-cyan-500/50 transition-all duration-300 group"
                >
                  <Github size={24} className="text-neutral-400 group-hover:text-cyan-400 transition-colors" />
                </a>
                <a 
                  href="https://linkedin.com/in/yourusername" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-cyan-500/50 transition-all duration-300 group"
                >
                  <Linkedin size={24} className="text-neutral-400 group-hover:text-cyan-400 transition-colors" />
                </a>
                <a 
                  href="https://instagram.com/yourusername" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-cyan-500/50 transition-all duration-300 group"
                >
                  <Instagram size={24} className="text-neutral-400 group-hover:text-cyan-400 transition-colors" />
                </a>
                <a 
                  href="mailto:your.email@example.com"
                  className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-cyan-500/50 transition-all duration-300 group"
                >
                  <Mail size={24} className="text-neutral-400 group-hover:text-cyan-400 transition-colors" />
                </a>
              </div>

              <p className="text-neutral-400 text-lg">
                Have a project in mind? Reach out.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name Input */}
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-neutral-500 focus:outline-none focus:border-cyan-500/50 focus:bg-white/10 transition-all"
                  required
                />
              </div>

              {/* Email Input */}
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-neutral-500 focus:outline-none focus:border-cyan-500/50 focus:bg-white/10 transition-all"
                  required
                />
              </div>

              {/* Message Textarea */}
              <div>
                <textarea
                  name="message"
                  placeholder="Tell me about your project..."
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-neutral-500 focus:outline-none focus:border-cyan-500/50 focus:bg-white/10 transition-all resize-none"
                  required
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-full hover:shadow-xl hover:shadow-cyan-500/50 transition-all duration-300"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Right Column - Globe */}
          <div className="flex items-center justify-center">
            <div className="relative w-full h-[500px] md:h-[600px] flex items-center justify-center">
              <Suspense fallback={<div className="h-full w-full bg-black/50" />}>
                <Globe />
              </Suspense>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact
