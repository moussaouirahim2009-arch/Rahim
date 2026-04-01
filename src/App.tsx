import { motion } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone,
  ExternalLink, 
  Code2, 
  Layout, 
  Smartphone, 
  Globe,
  ChevronRight,
  Terminal
} from "lucide-react";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution with real-time inventory and secure payments.",
    tech: ["React", "Node.js", "PostgreSQL"],
    link: "#"
  },
  {
    title: "SaaS Dashboard",
    description: "Analytics dashboard with complex data visualization and user management.",
    tech: ["TypeScript", "D3.js", "Tailwind"],
    link: "#"
  },
  {
    title: "Portfolio Engine",
    description: "A minimalist engine for developers to showcase their work with ease.",
    tech: ["Next.js", "Motion", "Sanity"],
    link: "#"
  }
];

const skills = [
  { name: "Frontend", icon: <Layout className="w-5 h-5" />, items: ["React", "Vue", "Tailwind CSS", "TypeScript"] },
  { name: "Backend", icon: <Terminal className="w-5 h-5" />, items: ["Node.js", "Express", "PostgreSQL", "Firebase"] },
  { name: "Mobile", icon: <Smartphone className="w-5 h-5" />, items: ["React Native", "Flutter"] },
  { name: "DevOps", icon: <Globe className="w-5 h-5" />, items: ["Docker", "AWS", "CI/CD"] },
];

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: -5 }}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-50 border border-blue-100 shadow-sm"
          >
            <span className="font-logo text-2xl text-blue-600 leading-none mt-1">RM</span>
          </motion.div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
            <a href="#projects" className="hover:text-blue-600 transition-colors">Projects</a>
            <a href="#skills" className="hover:text-blue-600 transition-colors">Skills</a>
            <a href="#contact" className="px-4 py-2 bg-slate-900 text-white rounded-full hover:bg-slate-800 transition-all">
              Contact Me
            </a>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-20 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl"
            >
              <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-6">
                Available for new projects
              </span>
              <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tight leading-[0.9] mb-8">
                Rahim <br />
                <span className="text-blue-600">Moussaoui.</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed mb-10 max-w-xl">
                I'm a site developer dedicated to building high-performance, 
                accessible, and visually stunning web experiences. 
                Turning complex problems into elegant digital solutions.
              </p>
              <div className="flex flex-wrap gap-4">
                <a 
                  href="#projects" 
                  className="px-8 py-4 bg-slate-900 text-white rounded-xl font-medium flex items-center gap-2 hover:translate-y-[-2px] transition-all shadow-lg shadow-slate-200"
                >
                  View My Work <ChevronRight className="w-4 h-4" />
                </a>
                <div className="flex items-center gap-4 px-4">
                  <a href="#" className="p-2 text-slate-400 hover:text-slate-900 transition-colors">
                    <Github className="w-6 h-6" />
                  </a>
                  <a href="#" className="p-2 text-slate-400 hover:text-slate-900 transition-colors">
                    <Linkedin className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats/About Section */}
        <section id="about" className="py-20 bg-white border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Building the future of the web, one pixel at a time.</h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                  With over 5 years of experience in the industry, I've worked with startups and established companies to deliver robust web applications. My approach combines technical excellence with a deep understanding of user experience.
                </p>
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <div className="text-4xl font-display font-bold text-blue-600">50+</div>
                    <div className="text-sm text-slate-500 uppercase tracking-wide font-medium">Projects Completed</div>
                  </div>
                  <div>
                    <div className="text-4xl font-display font-bold text-blue-600">100%</div>
                    <div className="text-sm text-slate-500 uppercase tracking-wide font-medium">Client Satisfaction</div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-3xl bg-slate-100 overflow-hidden">
                  <img 
                    src="https://picsum.photos/seed/rahim/800/800" 
                    alt="Workplace" 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-600 rounded-full flex items-center justify-center text-white p-4 text-center text-xs font-bold leading-tight transform rotate-12">
                  SITE DEVELOPER SPECIALIST
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="text-4xl font-display font-bold mb-4">Selected Projects</h2>
                <p className="text-slate-500">A glimpse into some of my recent work.</p>
              </div>
              <a href="#" className="text-blue-600 font-medium flex items-center gap-1 hover:gap-2 transition-all">
                View all <ChevronRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {projects.map((project, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -8 }}
                  className="group bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all"
                >
                  <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-50 transition-colors">
                    <Code2 className="w-6 h-6 text-slate-400 group-hover:text-blue-600 transition-colors" />
                  </div>
                  <h3 className="text-xl font-display font-bold mb-3">{project.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((t, i) => (
                      <span key={i} className="px-2 py-1 bg-slate-50 text-slate-500 text-[10px] font-bold uppercase rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                  <a href={project.link} className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    Case Study <ExternalLink className="w-4 h-4" />
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20 bg-slate-900 text-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
              <div className="lg:col-span-1">
                <h2 className="text-4xl font-display font-bold mb-6">Technical <br />Expertise.</h2>
                <p className="text-slate-400 leading-relaxed">
                  I stay at the forefront of technology to provide the best solutions for my clients. My stack is constantly evolving with the industry.
                </p>
              </div>
              <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
                {skills.map((skill, idx) => (
                  <div key={idx} className="p-6 rounded-2xl bg-white/5 border border-white/10">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
                        {skill.icon}
                      </div>
                      <h3 className="font-display font-bold text-lg">{skill.name}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skill.items.map((item, i) => (
                        <span key={i} className="text-sm text-slate-400">
                          {item}{i !== skill.items.length - 1 && " •"}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-8 tracking-tight">
              Let's build something <span className="text-blue-600 underline decoration-blue-200 underline-offset-8">extraordinary.</span>
            </h2>
            <p className="text-xl text-slate-500 mb-12">
              Currently accepting new projects and collaborations. 
              Let's talk about your next big idea.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <a 
                href="mailto:hello@rahim.dev" 
                className="inline-flex items-center gap-3 px-10 py-5 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all hover:scale-105 shadow-xl shadow-blue-100"
              >
                <Mail className="w-6 h-6" /> Get in Touch
              </a>
              <a 
                href="tel:123456789" 
                className="inline-flex items-center gap-3 px-10 py-5 bg-white border-2 border-slate-200 text-slate-900 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all hover:scale-105"
              >
                <Phone className="w-6 h-6 text-blue-600" /> 123 456 789
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-slate-100 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-slate-400 text-sm">
            © {new Date().getFullYear()} Rahim Moussaoui. All rights reserved.
          </div>
          <div className="flex items-center gap-6 text-sm font-medium text-slate-500">
            <a href="tel:123456789" className="flex items-center gap-2 hover:text-slate-900 transition-colors">
              <Phone className="w-4 h-4" /> 123 456 789
            </a>
            <a href="#" className="hover:text-slate-900 transition-colors">Twitter</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Github</a>
            <a href="#" className="hover:text-slate-900 transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
