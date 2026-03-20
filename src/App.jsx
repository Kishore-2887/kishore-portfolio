import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Code2, Database, Layout, Terminal, GraduationCap, Briefcase, Award } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function App() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="fixed inset-0 w-full h-full z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full mix-blend-screen filter blur-[100px] opacity-50 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full mix-blend-screen filter blur-[100px] opacity-50 animate-blob animation-delay-2000" style={{ animationDelay: '2s' }}></div>
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-pink-500/20 rounded-full mix-blend-screen filter blur-[100px] opacity-50 animate-blob animation-delay-4000" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative z-10">
        {/* Navigation */}
        <nav className="fixed top-0 w-full z-50 glass border-b-0 border-white/5">
          <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Kishore</span>
            <div className="hidden md:flex gap-6 text-sm font-medium text-slate-300">
              <a href="#about" className="hover:text-white transition-colors">About</a>
              <a href="#skills" className="hover:text-white transition-colors">Skills</a>
              <a href="#experience" className="hover:text-white transition-colors">Experience</a>
              <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            </div>
            <a href="mailto:pmkishore03@gmail.com" className="px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-sm font-medium border border-white/10">
              Contact Me
            </a>
          </div>
        </nav>

        <main className="max-w-6xl mx-auto px-6 pt-32 pb-20 space-y-32">
          
          {/* HERO SECTION */}
          <motion.section 
            className="min-h-[70vh] flex flex-col justify-center items-start"
            initial="initial"
            animate="animate"
            variants={staggerContainer}
          >
            <motion.div variants={fadeIn} className="flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 inline-block">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <span className="text-sm font-medium text-slate-300 ml-2">Available for Opportunities</span>
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
              Hi, I'm <br/>
              <span className="bg-gradient-to-r from-primary via-secondary to-pink-500 bg-clip-text text-transparent glow-text">Kishore PM</span>
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-xl md:text-2xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
              Full-Stack Developer passionate about building efficient, user-focused web applications with modern technologies.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-wrap gap-4">
              <a href="https://github.com/kishore-pm" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-darker font-medium hover:scale-105 transition-transform">
                <Github size={20} /> GitHub Profile
              </a>
              <a href="https://linkedin.com/in/kishore-pm" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3 rounded-xl glass hover:bg-white/10 transition-colors">
                <Linkedin size={20} className="text-blue-400" /> LinkedIn
              </a>
              <a href="tel:8072217123" className="flex items-center gap-2 px-6 py-3 rounded-xl glass hover:bg-white/10 transition-colors">
                Call: 8072217123
              </a>
            </motion.div>
          </motion.section>

          {/* ABOUT SECTION */}
          <motion.section id="about" className="scroll-mt-24" initial="initial" whileInView="animate" viewport={{ once: true }} variants={staggerContainer}>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div variants={fadeIn} className="space-y-6">
                <h2 className="text-3xl font-bold flex items-center gap-3">
                  <Terminal className="text-primary" /> Profile Summary
                </h2>
                <div className="glass p-8 rounded-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"></div>
                  <p className="text-slate-300 leading-relaxed text-lg relative z-10">
                    B.E. CSE graduate with certifications in <strong>Full-Stack Development</strong> and hands-on project experience. Skilled in modern web technologies across front-end and back-end, with strong problem-solving skills and a passion for building efficient, user-focused applications.
                  </p>
                  <p className="text-slate-400 mt-4 relative z-10">
                    Based in Chennai, India. Always eager to learn and tackle complex challenges.
                  </p>
                </div>
              </motion.div>
              
              <motion.div variants={fadeIn} className="grid grid-cols-2 gap-4">
                <div className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center gap-3 hover:border-primary/50 transition-colors">
                  <Code2 size={32} className="text-blue-400" />
                  <span className="font-medium">Frontend Dev</span>
                </div>
                <div className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center gap-3 hover:border-secondary/50 transition-colors">
                  <Database size={32} className="text-purple-400" />
                  <span className="font-medium">Backend Dev</span>
                </div>
                <div className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center gap-3 hover:border-pink-500/50 transition-colors">
                  <Layout size={32} className="text-pink-400" />
                  <span className="font-medium">UI/UX Mindset</span>
                </div>
                <div className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center gap-3 hover:border-green-500/50 transition-colors">
                  <Terminal size={32} className="text-green-400" />
                  <span className="font-medium">Problem Solving</span>
                </div>
              </motion.div>
            </div>
          </motion.section>

          {/* SKILLS SECTION */}
          <motion.section id="skills" className="scroll-mt-24" initial="initial" whileInView="animate" viewport={{ once: true }} variants={staggerContainer}>
            <motion.h2 variants={fadeIn} className="text-3xl font-bold mb-8 flex items-center gap-3 text-center justify-center">
              Tech Stack
            </motion.h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div variants={fadeIn} className="glass p-8 rounded-3xl">
                <h3 className="text-xl font-semibold mb-6 flex items-center gap-2"><Code2 size={24} className="text-primary"/> Languages & Core</h3>
                <div className="flex flex-wrap gap-3">
                  {['Java', 'SQL', 'JavaScript', 'HTML5', 'CSS3'].map((skill) => (
                    <span key={skill} className="px-4 py-2 rounded-lg bg-darker border border-white/5 text-slate-300 hover:border-primary/50 transition-colors cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
              
              <motion.div variants={fadeIn} className="glass p-8 rounded-3xl">
                <h3 className="text-xl font-semibold mb-6 flex items-center gap-2"><Layout size={24} className="text-secondary"/> Frameworks & Tools</h3>
                <div className="flex flex-wrap gap-3">
                  {['React.js', 'Redux', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Bootstrap', 'REST API', 'Git/GitHub'].map((skill) => (
                    <span key={skill} className="px-4 py-2 rounded-lg bg-darker border border-white/5 text-slate-300 hover:border-secondary/50 transition-colors cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.section>

          {/* EXPERIENCE & EDUCATION */}
          <motion.section id="experience" className="scroll-mt-24 max-w-4xl mx-auto" initial="initial" whileInView="animate" viewport={{ once: true }} variants={staggerContainer}>
            <motion.h2 variants={fadeIn} className="text-3xl font-bold mb-12 text-center">Journey</motion.h2>
            
            <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-primary before:via-secondary before:to-pink-500 before:opacity-30">
              
              {/* Internship */}
              <motion.div variants={fadeIn} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-darker text-primary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-transform group-hover:scale-110 group-hover:text-white group-hover:bg-primary">
                  <Briefcase size={18} />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass p-6 rounded-2xl group-hover:border-primary/50 transition-colors">
                  <div className="flex justify-between items-start mb-2 flex-col lg:flex-row gap-2">
                    <h3 className="font-bold text-lg text-white">Java Programming Intern</h3>
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full whitespace-nowrap">Dec 2024 - Jan 2025</span>
                  </div>
                  <div className="text-slate-400 font-medium mb-3">Brainwave Matrix Solutions</div>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Completed an online internship, gaining practical experience and exposure to a professional work environment.
                  </p>
                </div>
              </motion.div>

              {/* College */}
              <motion.div variants={fadeIn} className="relative flex items-center justify-between md:justify-normal group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-darker text-secondary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-transform group-hover:scale-110 group-hover:text-white group-hover:bg-secondary">
                  <GraduationCap size={18} />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass p-6 rounded-2xl group-hover:border-secondary/50 transition-colors">
                  <div className="flex justify-between items-start mb-2 flex-col lg:flex-row gap-2">
                    <h3 className="font-bold text-lg text-white">B.E. Computer Science</h3>
                    <span className="text-xs font-medium text-secondary bg-secondary/10 px-2 py-1 rounded-full whitespace-nowrap">Nov 2021 - May 2025</span>
                  </div>
                  <div className="text-slate-400 font-medium mb-3">Velammal Institute Of Technology</div>
                  <p className="text-slate-400 text-sm">GPA: <span className="text-white font-semibold">8.35/10</span></p>
                </div>
              </motion.div>

              {/* 12th */}
              <motion.div variants={fadeIn} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-darker text-pink-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-transform group-hover:scale-110 group-hover:text-white group-hover:bg-pink-500">
                  <GraduationCap size={18} />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass p-6 rounded-2xl group-hover:border-pink-500/50 transition-colors">
                  <div className="flex justify-between items-start mb-2 flex-col lg:flex-row gap-2">
                    <h3 className="font-bold text-lg text-white">12th Grade (Higher Sec)</h3>
                    <span className="text-xs font-medium text-pink-500 bg-pink-500/10 px-2 py-1 rounded-full whitespace-nowrap">Jun 2020 - Apr 2021</span>
                  </div>
                  <div className="text-slate-400 font-medium mb-3">Velammal Vidhayasharam</div>
                  <p className="text-slate-400 text-sm">Percentage: <span className="text-white font-semibold">79.8%</span></p>
                </div>
              </motion.div>
            </div>
          </motion.section>

          {/* PROJECTS & CERTS */}
          <motion.section id="projects" className="scroll-mt-24" initial="initial" whileInView="animate" viewport={{ once: true }} variants={staggerContainer}>
            <motion.h2 variants={fadeIn} className="text-3xl font-bold mb-12 text-center">Featured Projects</motion.h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-16">
              {/* Project 1 */}
              <motion.div variants={fadeIn} className="group relative glass rounded-3xl p-1 overflow-hidden transition-all hover:-translate-y-2">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative bg-darker h-full rounded-[1.4rem] p-8 flex flex-col">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                      <Layout size={24} />
                    </div>
                    <span className="text-sm font-medium text-slate-500 border border-white/5 bg-white/5 px-2 py-1 rounded-md">2023</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white">HOSPOBIN</h3>
                  <p className="text-slate-400 mb-6 flex-grow">
                    Smart waste management solution for healthcare, integrating sensors and data analytics to monitor waste levels and track disposal.
                  </p>
                  <div className="flex items-center gap-2 text-sm text-yellow-500 bg-yellow-500/10 w-fit px-3 py-1.5 rounded-full mt-auto">
                    <Award size={16} /> 2nd Prize at IDEATHON - CRESCENT
                  </div>
                </div>
              </motion.div>

              {/* Project 2 */}
              <motion.div variants={fadeIn} className="group relative glass rounded-3xl p-1 overflow-hidden transition-all hover:-translate-y-2">
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative bg-darker h-full rounded-[1.4rem] p-8 flex flex-col">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
                      <Database size={24} />
                    </div>
                    <span className="text-sm font-medium text-slate-500 border border-white/5 bg-white/5 px-2 py-1 rounded-md">2025</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white">Next Gen KYC for Banking</h3>
                  <p className="text-slate-400 mb-6 flex-grow">
                    Blockchain-based KYC model integrating facial recognition to enhance security, streamline verification, and enable efficient credit allocation.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {['Blockchain', 'Facial Recognition', 'Security'].map(tag => (
                      <span key={tag} className="text-xs py-1 px-3 rounded-full bg-white/5 text-slate-300">{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Certifications */}
            <motion.div variants={fadeIn} className="glass p-8 rounded-3xl max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 justify-center"><Award className="text-pink-500" /> Certifications</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
                  <div className="mt-1 w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
                  <div>
                    <h4 className="font-semibold text-white">JAVA NPTEL Certificate</h4>
                    <p className="text-sm text-slate-400">Participated in JAVA online course by NPTEL.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
                  <div className="mt-1 w-2 h-2 rounded-full bg-secondary shadow-[0_0_10px_rgba(139,92,246,0.8)]"></div>
                  <div>
                    <h4 className="font-semibold text-white">Cloud Computing</h4>
                    <p className="text-sm text-slate-400">Participated in online course by Oracle.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.section>

        </main>

        <footer className="border-t border-white/10 bg-darker mt-20 relative z-10">
          <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">Kishore PM</h2>
              <p className="text-slate-400 text-sm">Full-Stack Developer | Chennai, India</p>
            </div>
            <div className="flex gap-4">
              <a href="https://github.com/kishore-pm" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white hover:text-darker transition-all hover:scale-110">
                <Github size={18} />
              </a>
              <a href="https://linkedin.com/in/kishore-pm" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-primary hover:text-white transition-all hover:scale-110">
                <Linkedin size={18} />
              </a>
              <a href="mailto:pmkishore03@gmail.com" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white hover:text-darker transition-all hover:scale-110">
                <Mail size={18} />
              </a>
            </div>
          </div>
          <div className="py-4 text-center border-t border-white/5 text-slate-500 text-xs">
            © {new Date().getFullYear()} Kishore PM. All rights reserved. Built with React & Tailwind.
          </div>
        </footer>
      </div>
    </div>
  );
}
