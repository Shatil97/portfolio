import Link from 'next/link'
import { getProjects, getSkills } from '@/lib/actions'
import { 
  Download, 
  Github, 
  Linkedin, 
  Twitter, 
  Monitor, 
  Server, 
  Smartphone,
  ArrowRight,
  ExternalLink,
  Mail,
  MapPin,
  Code2,
  Palette
} from 'lucide-react'

export const revalidate = 60 // Revalidate every 60 seconds

export default async function HomePage() {
  const [projects, skills] = await Promise.all([
    getProjects().catch(() => []),
    getSkills().catch(() => [])
  ])

  const featuredProjects = projects?.filter(p => p.featured).slice(0, 3) || projects?.slice(0, 3) || []

  return (
    <div className="antialiased selection:bg-purple-500 selection:text-white">
      {/* Background Blobs */}
      <div className="blob bg-purple-600 w-96 h-96 rounded-full top-0 left-0 fixed" />
      <div className="blob bg-cyan-600 w-96 h-96 rounded-full bottom-0 right-0 fixed" />

      {/* Navigation */}
      <nav className="fixed w-full z-50 top-0 left-0 border-b border-white/5 bg-black/50 backdrop-blur-md transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold font-mono tracking-tighter">
            &lt;Dev/<span className="text-primary">Port</span>&gt;
          </Link>
          <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-400">
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
          <a href="#contact" className="px-5 py-2 rounded-full border border-white/10 hover:bg-white hover:text-black transition-all text-sm font-bold">
            Let&apos;s Talk
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center relative pt-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center w-full">
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-2 bg-white/5 px-3 py-1 rounded-full border border-white/10">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-xs font-mono text-gray-300">Available for work</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              Hello, I&apos;m <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 glow-text">
                Shatil Ahmed
              </span>
            </h1>
            
            <h2 className="text-xl lg:text-2xl text-gray-400 font-light border-l-4 border-primary pl-4">
              A Full Stack Developer <br />
              <span className="text-white">&amp;</span> UX/UI Designer
            </h2>
            
            <p className="text-gray-400 max-w-lg leading-relaxed">
              I craft digital experiences that merge clean code with pixel-perfect design. 
              Building the future of the web, one line at a time.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href="#contact" 
                className="group relative px-8 py-3 rounded-lg bg-white text-black font-bold overflow-hidden"
              >
                <span className="relative z-10 group-hover:text-white transition-colors">Contact Me</span>
                <div className="absolute inset-0 h-full w-full scale-0 rounded-lg transition-all duration-300 group-hover:scale-100 group-hover:bg-primary" />
              </a>
              
              <button className="px-8 py-3 rounded-lg border border-white/20 hover:border-primary hover:bg-white/5 transition-all flex items-center gap-2">
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </button>
            </div>

            <div className="flex gap-6 pt-8 text-gray-500">
              <a href="#" className="hover:text-white transition-colors"><Github className="w-6 h-6" /></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><Linkedin className="w-6 h-6" /></a>
              <a href="#" className="hover:text-blue-300 transition-colors"><Twitter className="w-6 h-6" /></a>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-72 h-72 lg:w-96 lg:h-96">
              <div className="absolute inset-0 rounded-full border border-dashed border-gray-700 animate-[spin_10s_linear_infinite]" />
              <div className="absolute inset-4 rounded-full border border-primary/20" />
              
              <div className="absolute inset-4 rounded-full overflow-hidden border-2 border-white/10 bg-gradient-to-b from-purple-900/50 to-black">
                <svg className="w-full h-full object-cover" viewBox="0 0 200 200" fill="none">
                  <rect width="200" height="200" fill="#1a1a1a"/>
                  <circle cx="100" cy="90" r="35" fill="#8b5cf6" opacity="0.8"/>
                  <path d="M100 135 C 60 135, 30 180, 30 200 L 170 200 C 170 180, 140 135, 100 135" fill="#06b6d4" opacity="0.8"/>
                </svg>
              </div>

              <div className="absolute -top-4 right-10 bg-black/80 backdrop-blur border border-white/10 p-3 rounded-xl shadow-xl animate-bounce">
                <Code2 className="text-secondary w-6 h-6" />
              </div>
              <div className="absolute bottom-10 -left-6 bg-black/80 backdrop-blur border border-white/10 p-3 rounded-xl shadow-xl animate-pulse">
                <Palette className="text-primary w-6 h-6" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-black/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4 font-mono">
              <span className="text-primary">01.</span> Services
            </h2>
            <p className="text-gray-400">High-impact solutions for your business</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-card p-8 rounded-2xl group">
              <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <Monitor className="w-7 h-7 text-primary group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Frontend Development</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Building responsive, pixel-perfect websites with modern technologies like React and Tailwind.
              </p>
              <span className="text-xs font-mono text-secondary">React • Vue • HTML5</span>
            </div>

            <div className="glass-card p-8 rounded-2xl group">
              <div className="w-14 h-14 bg-secondary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-secondary transition-colors">
                <Server className="w-7 h-7 text-secondary group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Backend Systems</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Robust server-side logic and database architecture designed for scale and security.
              </p>
              <span className="text-xs font-mono text-primary">Node.js • Python • SQL</span>
            </div>

            <div className="glass-card p-8 rounded-2xl group">
              <div className="w-14 h-14 bg-pink-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-pink-500 transition-colors">
                <Smartphone className="w-7 h-7 text-pink-400 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">UI/UX Design</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Intuitive interfaces designed with the user in mind, from wireframes to high-fidelity prototypes.
              </p>
              <span className="text-xs font-mono text-pink-400">Figma • Prototyping</span>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4 font-mono">
              <span className="text-secondary">02.</span> Tech Stack
            </h2>
            <p className="text-gray-400">The tools I use to bring ideas to life</p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {skills && skills.length > 0 ? skills.map((skill) => (
              <div 
                key={skill.id}
                className="skill-tag flex items-center gap-3 px-6 py-3 bg-white/5 rounded-full border border-white/10 cursor-default transition-all hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:border-transparent"
              >
                <img 
                  src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${skill.icon_name}/${skill.icon_name}-original.svg`}
                  className="w-6 h-6" 
                  alt={skill.name}
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none'
                  }}
                />
                <span className="font-medium">{skill.name}</span>
              </div>
            )) : (
              // Fallback static skills
              ['JavaScript', 'React', 'TypeScript', 'Tailwind', 'Node.js', 'Figma', 'Git', 'Python'].map((skill) => (
                <div 
                  key={skill}
                  className="skill-tag flex items-center gap-3 px-6 py-3 bg-white/5 rounded-full border border-white/10 cursor-default transition-all hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:border-transparent"
                >
                  <span className="font-medium">{skill}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-black/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold mb-2 font-mono">
                <span className="text-primary">03.</span> Featured Projects
              </h2>
              <p className="text-gray-400">Selected works &amp; experiments</p>
            </div>
            <a href="#" className="text-sm font-bold text-primary hover:text-white transition-colors mt-4 md:mt-0 flex items-center gap-2">
              View Github <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.length > 0 ? featuredProjects.map((project, index) => (
              <div 
                key={project.id}
                className="group rounded-xl overflow-hidden bg-white/5 border border-white/10 hover:border-primary/50 transition-all"
              >
                <div className={`h-48 bg-gradient-to-br ${project.image_url?.startsWith('from-') ? project.image_url : 'from-gray-800 to-gray-900'} relative overflow-hidden`}>
                  {project.image_url && !project.image_url.startsWith('from-') && (
                    <img 
                      src={project.image_url} 
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 flex items-center justify-center text-white/20 font-bold text-4xl group-hover:scale-105 transition-transform duration-500">
                    {!project.image_url && `P${index + 1}`}
                  </div>
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    {project.github_url && (
                      <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="p-2 bg-white rounded-full text-black hover:bg-primary hover:text-white transition-colors">
                        <Github className="w-5 h-5" />
                      </a>
                    )}
                    {project.live_url && (
                      <a href={project.live_url} target="_blank" rel="noopener noreferrer" className="p-2 bg-white rounded-full text-black hover:bg-secondary hover:text-white transition-colors">
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech_stack?.map((tech) => (
                      <span 
                        key={tech}
                        className="text-xs px-2 py-1 rounded bg-primary/10 text-primary border border-primary/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )) : (
              // Fallback static projects
              [
                { title: 'E-Commerce Dashboard', desc: 'A complete analytics dashboard for online stores.', tags: ['React', 'D3.js'] },
                { title: 'TaskMaster App', desc: 'Productivity app with Kanban boards and live chat.', tags: ['Vue', 'Firebase'] },
                { title: 'AI Image Gen', desc: 'Generate art from text prompts using AI.', tags: ['Next.js', 'OpenAI'] },
              ].map((project, index) => (
                <div 
                  key={index}
                  className="group rounded-xl overflow-hidden bg-white/5 border border-white/10 hover:border-primary/50 transition-all"
                >
                  <div className="h-48 bg-gradient-to-br from-gray-800 to-gray-900 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center text-white/20 font-bold text-4xl group-hover:scale-105 transition-transform duration-500">
                      P{index + 1}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-gray-400 text-sm mb-4">{project.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tech) => (
                        <span key={tech} className="text-xs px-2 py-1 rounded bg-primary/10 text-primary border border-primary/20">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative">
        <div className="max-w-4xl mx-auto px-6">
          <div className="glass-card rounded-3xl p-8 md:p-12 overflow-hidden relative">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary rounded-full filter blur-3xl opacity-20" />

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold mb-4">Let&apos;s work together</h2>
                <p className="text-gray-400 mb-8">
                  Have a project in mind or just want to say hi? I&apos;m always open to discussing new projects and opportunities.
                </p>

                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                      <Mail className="text-secondary w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Email</p>
                      <p className="font-medium">hello@alexdev.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                      <MapPin className="text-primary w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Location</p>
                      <p className="font-medium">San Francisco, CA</p>
                    </div>
                  </div>
                </div>
              </div>

              <form className="space-y-4">
                <div>
                  <input 
                    type="text" 
                    placeholder="Your Name" 
                    required 
                    className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:bg-black/50 focus:border-primary focus:outline-none transition-all" 
                  />
                </div>
                <div>
                  <input 
                    type="email" 
                    placeholder="Your Email" 
                    required 
                    className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:bg-black/50 focus:border-primary focus:outline-none transition-all" 
                  />
                </div>
                <div>
                  <textarea 
                    rows={4} 
                    placeholder="Message" 
                    required 
                    className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:bg-black/50 focus:border-primary focus:outline-none transition-all resize-none"
                  />
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-primary to-secondary text-white font-bold py-3 rounded-lg hover:opacity-90 transition-opacity"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-black py-8">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-500 text-sm">
          <p>&copy; 2025 Shatil Ahmed. Built with <span className="text-red-500">♥</span> and Code.</p>
        </div>
      </footer>
    </div>
  )
}
