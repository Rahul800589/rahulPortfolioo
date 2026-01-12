import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Github, Mail, Phone, ExternalLink, Code2, Database, 
  Layout, Smartphone, GraduationCap, Award, Menu, X, 
  ChevronRight, Sparkles, Layers, Globe 
} from 'lucide-react';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      title: "ATS Global Tech Website",
      tech: ["React", "Vite", "TypeScript", "Tailwind CSS"],
      description: "Developed a high-performance website using modern frontend tools for speed and scalability. Implemented a minimalist UI with animations and responsive design for all devices.",
      icon: <Globe className="text-blue-500" />,
      link: "https://atsglobaltech.in/"
    },
    {
      title: "E-Commerce Website",
      tech: ["MongoDB", "Express", "React", "Node.js"],
      description: "Built a modern e-commerce platform with product filters, a cart system, and a smooth user experience. Implemented responsive design and optimized front-end performance.",
      icon: <Smartphone className="text-purple-500" />
    },
    {
      title: "Prolex Website",
      tech: ["React", "CSS3", "SEO"],
      description: "Created a responsive company website using React.js, focusing on reusable components and SEO. Designed clean layouts with smooth navigation and interactive elements.",
      icon: <Layers className="text-green-500" />
    },
    {
      title: "To-Do App",
      tech: ["MERN Stack", "React Hooks", "Redux"],
      description: "Developed a full-stack to-do app using the MERN Stack with CRUD operations and a clean, responsive UI. Focused on smooth user interactions and state management.",
      icon: <Sparkles className="text-orange-500" />
    }
  ];

  const skills = {
    frontend: ["HTML5", "CSS3", "JavaScript (ES6+)", "Bootstrap 5", "Tailwind CSS", "React", "TypeScript", "Responsive Design", "Framer Motion"],
    backend: ["Node.js", "Express.js", "RESTful APIs", "Authentication (JWT)", "API Integration"],
    database: ["MongoDB", "Mongoose", "Firebase Basics"]
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    initial: {},
    whileInView: { transition: { staggerChildren: 0.1 } }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-black selection:text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md py-4 border-b border-gray-100 shadow-sm' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-black tracking-tighter"
          >
            RAHUL.
          </motion.span>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-10 text-sm font-semibold tracking-wide text-gray-500">
            {['About', 'Experience', 'Skills', 'Projects', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-black transition-colors relative group">
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-black transition-all group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-white z-40 pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-8 text-3xl font-bold">
              {['About', 'Experience', 'Skills', 'Projects', 'Contact'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMenuOpen(false)}>
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 text-sm font-bold mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Currently at ATS Global Tech
            </motion.div>
            <h1 className="text-6xl md:text-8xl xl:text-9xl font-black tracking-tighter leading-[0.9] mb-8">
              MERN Stack<br />
              <span className="text-gray-300">Developer.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-500 max-w-xl mb-10 leading-relaxed font-medium">
              I'm <span className="text-black font-bold underline decoration-gray-200">Rahul Kumawat</span>, presently building industry-level solutions at <span className="text-black font-bold">ATS Global Tech</span>, Jaipur.
            </p>
            <div className="flex flex-wrap gap-5">
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact" 
                className="bg-black text-white px-10 py-4 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-black/20 transition-all flex items-center gap-2"
              >
                Let's Talk <ChevronRight size={20} />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://github.com/Rahul800589" 
                target="_blank"
                className="px-10 py-4 rounded-2xl border-2 border-gray-100 font-bold text-lg hover:border-black transition-all flex items-center gap-2"
              >
                <Github size={20} /> GitHub
              </motion.a>
            </div>
          </motion.div>
          
          <div className="hidden lg:block relative">
             <motion.div 
               initial={{ opacity: 0, scale: 0.8 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ duration: 1 }}
               className="relative w-full aspect-square bg-gray-50 rounded-[4rem] overflow-hidden border border-gray-100 shadow-2xl"
             >
                <img 
                  src="/IMG_20250624_082141.jpg" 
                  alt="Rahul Kumawat" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent" />
             </motion.div>
             {/* Decorative element */}
             <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
               className="absolute -top-6 -right-6 w-24 h-24 border-2 border-dashed border-gray-200 rounded-full flex items-center justify-center"
             >
                <Sparkles className="text-gray-300" size={32} />
             </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp}>
            <h2 className="text-sm font-black uppercase tracking-[0.3em] text-gray-400 mb-12">About Me</h2>
            <div className="grid lg:grid-cols-2 gap-16">
               <div className="space-y-6">
                 <p className="text-3xl md:text-5xl font-black leading-tight tracking-tighter">
                   I bridge the gap between design and technology.
                 </p>
                 <div className="flex flex-wrap gap-4 pt-4">
                   <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest bg-white border border-gray-100 px-4 py-2 rounded-full">
                     <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                     Problem Solver
                   </div>
                   <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest bg-white border border-gray-100 px-4 py-2 rounded-full">
                     <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
                     Clean Code
                   </div>
                   <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest bg-white border border-gray-100 px-4 py-2 rounded-full">
                     <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                     User Centric
                   </div>
                 </div>
                 <div className="pt-6 space-y-4">
                   <h4 className="text-sm font-black uppercase tracking-widest text-black">My Philosophy</h4>
                   <p className="text-gray-500 text-sm leading-relaxed italic">
                     "I believe that great software is built at the intersection of rigorous logic and human empathy. Every line of code should serve a purpose and every pixel should enhance the user journey."
                   </p>
                 </div>
               </div>
               <div className="space-y-8 text-lg text-gray-500 leading-relaxed font-medium">
                 <p>
                   My journey in tech began with a deep curiosity for how digital products are built. 
                   After completing my <strong>BCA</strong> and a rigorous internship at <strong>Netparam Technologies</strong>, 
                   I've transitioned into a <strong>Full Stack Developer</strong> role at <strong>ATS Global Tech</strong>.
                 </p>
                 <p>
                   Today, I specialize in the <strong>MERN Stack</strong>, focusing on building high-performance 
                   Ecommerce solutions that can handle real-world traffic. I believe in writing 
                   clean, maintainable code and staying at the forefront of modern web standards like <strong>TypeScript</strong> and <strong>Vite</strong>.
                 </p>
                 <div className="grid grid-cols-2 gap-4 py-6 border-y border-gray-100">
                    <div>
                      <h5 className="text-black font-black text-xs uppercase tracking-widest mb-2">Location</h5>
                      <p className="text-sm text-gray-400">Jaipur, Rajasthan</p>
                    </div>
                    <div>
                      <h5 className="text-black font-black text-xs uppercase tracking-widest mb-2">Current Role</h5>
                      <p className="text-sm text-gray-400">MERN Developer at ATS</p>
                    </div>
                 </div>
                 <div className="grid sm:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-3xl border border-gray-100">
                       <GraduationCap className="mb-4 text-black" size={32} />
                       <h4 className="font-bold text-black mb-1">Education</h4>
                       <p className="text-sm">BCA (72%)<br/>2022 - 2025</p>
                    </div>
                    <div className="bg-white p-6 rounded-3xl border border-gray-100">
                       <Award className="mb-4 text-black" size={32} />
                       <h4 className="font-bold text-black mb-1">Internship</h4>
                       <p className="text-sm">Web Development<br/>Netparam Tech (Grade A)</p>
                    </div>
                 </div>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Current Role */}
          <motion.div {...fadeInUp} className="bg-black text-white p-8 md:p-16 rounded-[3rem] flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-sm font-black uppercase tracking-[0.3em] text-gray-500 mb-6">Current Role</h2>
              <h3 className="text-4xl font-black mb-6 italic text-gray-200 underline decoration-blue-500">ATS Global Tech, Jaipur</h3>
              <p className="text-blue-400 font-bold mb-4 uppercase tracking-wider">MERN Stack Developer</p>
              <p className="text-gray-400 mb-8 max-w-xl leading-relaxed text-lg">
                Since <strong className="text-white">October 2025</strong>, I have been driving innovation at ATS Global Tech. 
                I successfully delivered the <strong className="text-white">Official ATS Global Tech Website</strong> 
                and continue to develop <strong className="text-white">Industry-scale E-commerce live projects</strong> 
                using the modern MERN stack.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <span className="px-4 py-2 bg-zinc-800 rounded-xl text-xs font-bold">Scalable Architecture</span>
                <span className="px-4 py-2 bg-zinc-800 rounded-xl text-xs font-bold">Live Projects</span>
                <span className="px-4 py-2 bg-zinc-800 rounded-xl text-xs font-bold">Production Ready</span>
              </div>
            </div>
          </motion.div>

          {/* Internship */}
          <motion.div {...fadeInUp} className="bg-gray-50 p-8 md:p-16 rounded-[3rem] border border-gray-100 flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-sm font-black uppercase tracking-[0.3em] text-gray-400 mb-6">Internship Experience</h2>
              <h3 className="text-4xl font-black mb-6">Netparam Technologies Pvt. Ltd</h3>
              <p className="text-gray-500 font-bold mb-4 italic">Web Development Intern | Aug 2024 - Feb 2025</p>
              <p className="text-gray-600 mb-8 max-w-xl leading-relaxed">
                Successfully completed a 6-month intensive internship where I developed a full-scale Ecommerce Web application. 
                Awarded <strong>Grade A</strong> for exceptional performance and technical skill demonstration.
              </p>
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/certificate.pdf" 
                target="_blank"
                className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-2xl font-bold"
              >
                View Certificate <ExternalLink size={18} />
              </motion.a>
            </div>
            <div className="flex-1 w-full md:w-auto">
              <div className="aspect-[4/3] bg-gray-200 rounded-[2rem] overflow-hidden shadow-2xl relative group">
                <div className="absolute inset-0 bg-white p-8 flex flex-col justify-between border-8 border-gray-100">
                  <div className="flex justify-between items-start">
                    <div className="w-12 h-12 bg-gray-100 rounded-full" />
                    <div className="text-[10px] font-bold text-gray-400">NTPL/JAIPUR/TS/1976</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-2">Certificate of Completion</div>
                    <div className="text-xl font-black mb-1">Rahul Kumawat</div>
                    <div className="text-[10px] text-gray-500 italic">Web Development Intern</div>
                  </div>
                  <div className="flex justify-between items-end border-t border-gray-100 pt-4">
                    <div className="text-[8px] font-bold">Grade: A</div>
                    <div className="w-16 h-8 bg-gray-50 rounded" />
                  </div>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.h2 {...fadeInUp} className="text-sm font-black uppercase tracking-[0.3em] text-gray-400 mb-16">Expertise</motion.h2>
          <div className="grid md:grid-cols-3 gap-12">
            {(Object.keys(skills) as Array<keyof typeof skills>).map((category, idx) => (
              <motion.div 
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <div className="flex items-center gap-3 mb-8">
                  {category === 'frontend' && <Layout className="group-hover:rotate-12 transition-transform" />}
                  {category === 'backend' && <Code2 className="group-hover:rotate-12 transition-transform" />}
                  {category === 'database' && <Database className="group-hover:rotate-12 transition-transform" />}
                  <h3 className="text-2xl font-bold capitalize">{category}</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {skills[category].map(skill => (
                    <span key={skill} className="px-5 py-2 rounded-xl bg-white text-gray-600 font-bold text-sm hover:bg-black hover:text-white transition-all cursor-default border border-gray-100">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 bg-black text-white">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div>
              <h2 className="text-sm font-black uppercase tracking-[0.3em] text-gray-500 mb-4">Portfolio</h2>
              <h3 className="text-5xl md:text-7xl font-black tracking-tighter">Selected Works.</h3>
            </div>
            <p className="text-gray-400 max-w-sm font-medium">
              A collection of projects that define my technical journey and problem-solving approach.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-10"
          >
            {projects.map((project, index) => (
              <motion.div 
                key={index}
                variants={fadeInUp}
                className="group bg-zinc-900 p-8 md:p-12 rounded-[2.5rem] hover:bg-zinc-800 transition-all duration-500 flex flex-col justify-between min-h-[400px]"
              >
                <div>
                  <div className="w-16 h-16 rounded-2xl bg-zinc-800 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                    {project.icon}
                  </div>
                  <h4 className="text-3xl font-bold mb-4">{project.title}</h4>
                  <p className="text-zinc-400 leading-relaxed mb-8 font-medium italic">
                    {project.description}
                  </p>
                </div>
                <div>
                   <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map(t => (
                      <span key={t} className="text-[10px] uppercase tracking-widest font-black text-zinc-500 px-3 py-1 bg-zinc-800 rounded-full">
                        {t}
                      </span>
                    ))}
                  </div>
                  <a href={project.link || "#"} target={project.link ? "_blank" : "_self"} rel="noopener noreferrer" className="inline-flex items-center gap-2 font-bold hover:gap-4 transition-all">
                    View Project <ChevronRight size={18} />
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-sm font-black uppercase tracking-[0.3em] text-gray-400 mb-8">Get In Touch</h2>
            <h3 className="text-5xl md:text-8xl font-black tracking-tighter mb-12">
              Let's create something <span className="text-gray-300">great.</span>
            </h3>
            
            <div className="grid md:grid-cols-2 gap-8 mb-16">
               <a href="mailto:rahulkumawat0992@gmail.com" className="flex flex-col items-center p-8 rounded-[2rem] bg-gray-50 hover:bg-black hover:text-white transition-all group">
                 <Mail className="mb-4 group-hover:scale-110 transition-transform" size={32} />
                 <span className="font-bold">Email Me</span>
                 <span className="text-sm opacity-60">rahulkumawat0992@gmail.com</span>
               </a>
               <a href="tel:+918005894312" className="flex flex-col items-center p-8 rounded-[2rem] bg-gray-50 hover:bg-black hover:text-white transition-all group">
                 <Phone className="mb-4 group-hover:scale-110 transition-transform" size={32} />
                 <span className="font-bold">Call Me</span>
                 <span className="text-sm opacity-60">+91 8005894312</span>
               </a>
            </div>

            <div className="flex justify-center gap-10">
              <a href="https://github.com/Rahul800589" target="_blank" className="hover:scale-125 transition-transform"><Github /></a>
              <a href="https://www.linkedin.com/in/rahul-kumawat-1168022b6/" target="_blank" rel="noopener noreferrer" className="hover:scale-125 transition-transform font-black italic">LinkedIn</a>
              <a href="#" className="hover:scale-125 transition-transform font-black italic">Twitter</a>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="py-12 px-6 bg-gray-50 border-t border-gray-100 text-center text-xs font-black tracking-widest text-gray-400 uppercase">
        © {new Date().getFullYear()} Rahul Kumawat — Built with Intent.
      </footer>
    </div>
  );
};

export default App;
