/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  GraduationCap, 
  Code2, 
  Database, 
  LineChart, 
  Users, 
  ChevronRight,
  ExternalLink,
  BookOpen,
  Briefcase
} from 'lucide-react';
import { motion } from 'motion/react';

const CV_DATA = {
  name: "Md Naim Hossain",
  title: "Data Science & Machine Learning Specialist",
  summary: "A highly motivated and analytical 2nd-year undergraduate student specializing in Data Science and Machine Learning. Possesses a stellar academic background with GPA 5.00 in both SSC and HSC. Equipped with strong technical skills in Python, SQL, and Advanced Excel, alongside practical knowledge in Meta Marketing. Also brings 3 years of extensive teaching experience, demonstrating excellent communication, leadership, and analytical problem-solving abilities.",
  contact: {
    phone: "01750562455",
    email: "nayemhossain1080@gmail.com",
    linkedin: "linkedin.com/in/yourprofile",
    github: "github.com/yourusername"
  },
  skills: [
    { category: "Programming & Databases", items: ["Python", "SQL"], icon: <Code2 className="w-5 h-5" /> },
    { category: "Data Analysis", items: ["Advanced Excel", "Machine Learning (Academic)"], icon: <Database className="w-5 h-5" /> },
    { category: "Digital Marketing", items: ["Meta Marketing"], icon: <LineChart className="w-5 h-5" /> },
    { category: "Soft Skills", items: ["Teaching & Mentoring", "Complex Problem Solving", "Effective Communication", "Adaptability"], icon: <Users className="w-5 h-5" /> }
  ],
  education: [
    {
      institution: "United International University (UIU)",
      degree: "B.Sc. (Honours) in Data Science and Machine Learning",
      status: "Current Student (2nd Year)",
      period: "Present"
    },
    {
      institution: "Kushtia Government College",
      degree: "Higher Secondary Certificate (HSC)",
      result: "GPA 5.00 / 5.00",
      period: "Completed"
    },
    {
      institution: "Khulishakundi Secondary School",
      degree: "Secondary School Certificate (SSC)",
      result: "GPA 5.00 / 5.00",
      period: "Completed"
    }
  ],
  experience: [
    {
      role: "Academic Tutor & Mentor",
      type: "Freelance / Private Tutoring",
      period: "2021 – Present (3 Years)",
      description: [
        "Provided comprehensive tutoring in Mathematics, Higher Mathematics, Physics, and Chemistry to secondary and higher secondary students.",
        "Highly specialized in teaching Math and Higher Math, simplifying complex mathematical theories and equations for better student comprehension.",
        "Developed custom lesson plans to cater to individual student needs, resulting in significant academic improvements.",
        "Fostered an engaging learning environment to build students' confidence in analytical subjects."
      ]
    }
  ]
};

const SectionTitle = ({ children, icon }: { children: React.ReactNode, icon?: React.ReactNode }) => (
  <div className="flex items-center gap-3 mb-8">
    {icon && <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">{icon}</div>}
    <h2 className="text-2xl font-bold tracking-tight">{children}</h2>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-[#020617] selection:bg-emerald-500/30 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-500/5 blur-[120px] rounded-full"></div>
      </div>
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#020617]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-mono font-bold text-emerald-400">NAIM.DS</span>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#education" className="hover:text-white transition-colors">Education</a>
            <a href="#experience" className="hover:text-white transition-colors">Experience</a>
          </div>
          <a 
            href={`mailto:${CV_DATA.contact.email}`}
            className="px-4 py-2 rounded-full bg-white text-black text-sm font-bold hover:bg-emerald-400 transition-colors"
          >
            Hire Me
          </a>
        </div>
      </nav>

      <main className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <section id="about" className="mb-32">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  Available for Projects
                </div>
                <h1 className="text-6xl md:text-7xl font-bold tracking-tighter mb-6 leading-[1.1]">
                  Hi, I'm <span className="text-gradient">{CV_DATA.name}</span>
                </h1>
                <p className="text-xl text-zinc-400 mb-8 leading-relaxed max-w-xl">
                  {CV_DATA.summary}
                </p>
                <div className="flex flex-wrap gap-4">
                  <a 
                    href={`https://${CV_DATA.contact.linkedin}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 rounded-xl glass-card hover:bg-white/10 transition-all group"
                  >
                    <Linkedin className="w-5 h-5 group-hover:text-emerald-400" />
                    <span>LinkedIn</span>
                  </a>
                  <a 
                    href={`https://${CV_DATA.contact.github}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 rounded-xl glass-card hover:bg-white/10 transition-all group"
                  >
                    <Github className="w-5 h-5 group-hover:text-emerald-400" />
                    <span>GitHub</span>
                  </a>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="relative"
              >
                <div className="aspect-square rounded-3xl overflow-hidden glass-card p-8 flex flex-col justify-center items-center text-center">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 mb-6 flex items-center justify-center text-4xl font-bold">
                    NH
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{CV_DATA.name}</h3>
                  <p className="text-zinc-400 mb-6">{CV_DATA.title}</p>
                  <div className="space-y-3 w-full max-w-xs">
                    <div className="flex items-center gap-3 text-sm text-zinc-400 bg-white/5 p-3 rounded-xl">
                      <Mail className="w-4 h-4 text-emerald-400" />
                      {CV_DATA.contact.email}
                    </div>
                    <div className="flex items-center gap-3 text-sm text-zinc-400 bg-white/5 p-3 rounded-xl">
                      <Phone className="w-4 h-4 text-emerald-400" />
                      {CV_DATA.contact.phone}
                    </div>
                  </div>
                </div>
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-emerald-500/20 blur-3xl rounded-full"></div>
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-cyan-500/20 blur-3xl rounded-full"></div>
              </motion.div>
            </div>
          </section>

          {/* Skills Section */}
          <section id="skills" className="mb-32">
            <SectionTitle icon={<Code2 />}>Technical Expertise</SectionTitle>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {CV_DATA.skills.map((skill, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="glass-card p-6"
                >
                  <div className="mb-4 text-emerald-400">{skill.icon}</div>
                  <h3 className="font-bold mb-4 text-zinc-200">{skill.category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item, i) => (
                      <span key={i} className="px-3 py-1 rounded-full bg-white/5 text-xs text-zinc-400 border border-white/5">
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Education & Experience */}
          <div className="grid lg:grid-cols-2 gap-16 mb-32">
            <section id="education">
              <SectionTitle icon={<GraduationCap />}>Education</SectionTitle>
              <div className="space-y-8">
                {CV_DATA.education.map((edu, idx) => (
                  <div key={idx} className="relative pl-8 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-px before:bg-white/10">
                    <div className="absolute left-[-4px] top-0 w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                    <span className="text-xs font-mono text-emerald-400 mb-2 block">{edu.period}</span>
                    <h3 className="text-lg font-bold mb-1">{edu.institution}</h3>
                    <p className="text-zinc-400 text-sm mb-2">{edu.degree}</p>
                    {edu.status && <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">{edu.status}</span>}
                    {edu.result && <p className="text-xs text-zinc-500 mt-2">Result: {edu.result}</p>}
                  </div>
                ))}
              </div>
            </section>

            <section id="experience">
              <SectionTitle icon={<Briefcase />}>Experience</SectionTitle>
              <div className="space-y-8">
                {CV_DATA.experience.map((exp, idx) => (
                  <div key={idx} className="glass-card p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-bold">{exp.role}</h3>
                        <p className="text-emerald-400 text-sm">{exp.type}</p>
                      </div>
                      <span className="text-xs font-mono text-zinc-500">{exp.period}</span>
                    </div>
                    <ul className="space-y-3">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex gap-3 text-sm text-zinc-400 leading-relaxed">
                          <ChevronRight className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Featured Projects Placeholder */}
          <section className="mb-32">
            <SectionTitle icon={<BookOpen />}>Academic Projects</SectionTitle>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="glass-card overflow-hidden group">
                <div className="aspect-video bg-zinc-900 flex items-center justify-center">
                  <Database className="w-12 h-12 text-zinc-800 group-hover:text-emerald-500/20 transition-colors" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">Predictive Analytics Model</h3>
                  <p className="text-zinc-400 text-sm mb-4">A machine learning project focusing on data preprocessing and predictive modeling using Python.</p>
                  <div className="flex gap-2">
                    <span className="text-[10px] font-mono px-2 py-1 bg-white/5 rounded">Python</span>
                    <span className="text-[10px] font-mono px-2 py-1 bg-white/5 rounded">Scikit-Learn</span>
                  </div>
                </div>
              </div>
              <div className="glass-card overflow-hidden group">
                <div className="aspect-video bg-zinc-900 flex items-center justify-center">
                  <LineChart className="w-12 h-12 text-zinc-800 group-hover:text-emerald-500/20 transition-colors" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">Market Data Visualization</h3>
                  <p className="text-zinc-400 text-sm mb-4">Interactive dashboard created using Advanced Excel for visualizing marketing campaign performance.</p>
                  <div className="flex gap-2">
                    <span className="text-[10px] font-mono px-2 py-1 bg-white/5 rounded">Excel</span>
                    <span className="text-[10px] font-mono px-2 py-1 bg-white/5 rounded">Data Analysis</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="border-t border-white/5 pt-20">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="text-center md:text-left">
                <h2 className="text-3xl font-bold mb-2">Let's build something <span className="text-gradient">extraordinary</span>.</h2>
                <p className="text-zinc-500">Currently open to internship and project opportunities.</p>
              </div>
              <div className="flex gap-4">
                <a href={`mailto:${CV_DATA.contact.email}`} className="p-4 rounded-2xl glass-card hover:bg-emerald-500 hover:text-black transition-all">
                  <Mail className="w-6 h-6" />
                </a>
                <a href={`https://${CV_DATA.contact.linkedin}`} className="p-4 rounded-2xl glass-card hover:bg-emerald-500 hover:text-black transition-all">
                  <Linkedin className="w-6 h-6" />
                </a>
                <a href={`https://${CV_DATA.contact.github}`} className="p-4 rounded-2xl glass-card hover:bg-emerald-500 hover:text-black transition-all">
                  <Github className="w-6 h-6" />
                </a>
              </div>
            </div>
            <div className="mt-20 text-center text-zinc-600 text-xs font-mono">
              © {new Date().getFullYear()} {CV_DATA.name}. Built with Precision.
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
