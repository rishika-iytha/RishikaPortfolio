import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Mail, 
  Linkedin, 
  Github,
  MapPin, 
  ExternalLink, 
  ChevronRight, 
  Cpu, 
  Database, 
  BrainCircuit,
  GraduationCap,
  Briefcase,
  Layers,
  FileText,
  Bot,
  Sparkles,
  ArrowRight,
  Send,
  RefreshCcw,
  AlertCircle,
  MessageSquare,
  CheckCircle2
} from "lucide-react";
import { RESUME_DATA } from "./constants";

const SectionHeader: React.FC<{ title: string; icon: any }> = ({ title, icon: Icon }) => (
  <div className="flex items-center gap-4 mb-12">
    <div className="p-3 rounded-2xl bg-accent/10 text-accent">
      <Icon className="w-6 h-6" />
    </div>
    <h2 className="text-3xl font-serif font-bold tracking-tight">{title}</h2>
  </div>
);

const SkillBadge: React.FC<{ skill: string }> = ({ skill }) => (
  <span className="pill">
    {skill}
  </span>
);

// Interactive FAQ Widget
const InteractiveFAQ: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number | null>(0);

  const faqs = [
    {
      question: "What is your core expertise?",
      answer: "I specialize in Data Science and Machine Learning, with a heavy focus on Deep Learning and Computer Vision. I have extensive experience building production-grade AI systems using PyTorch, Keras, and specialized architectures like Multihead Attention and FusionNet for complex medical data."
    },
    {
      question: "How do you handle AI model deployment in industry?",
      answer: "I focus on building robust, scalable pipelines. This includes containerizing deep learning models, developing RESTful APIs via Flask, and optimizing inference engines (like ONNX) for real-time performance in clinical and surgical environments."
    },
    {
      question: "What is your experience with Autonomous Agents?",
      answer: "I architect multi-agent orchestration frameworks using crewAI and the OpenAI Agent Framework. I've successfully applied these to automate high-complexity surgical planning and build autonomous tools for profile analysis and automation."
    },
    {
      question: "Tell me about your impact at Smith & Nephew.",
      answer: "As a Data Scientist, I've architected end-to-end surgical AI suites. This involved automating 3D anatomical registration, designing hybrid DL architectures for bone reconstruction, and streamlining model delivery through robust API development."
    }
  ];

  return (
    <div className="card overflow-hidden flex flex-col h-[500px] bg-surface/50 backdrop-blur-sm border-accent/10">
      <div className="p-6 border-b border-ink/5 bg-accent/5 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <MessageSquare className="w-5 h-5 text-accent" />
          <h3 className="font-bold">Quick Insights</h3>
        </div>
        <div className="text-[10px] font-mono uppercase tracking-widest opacity-40">
          Interactive FAQ
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="space-y-2">
            <button
              onClick={() => setActiveTab(activeTab === i ? null : i)}
              className={`w-full text-left p-4 rounded-xl border transition-all flex justify-between items-center group ${
                activeTab === i 
                ? 'bg-accent/10 border-accent/30 text-accent' 
                : 'bg-bg/50 border-ink/5 hover:border-accent/20'
              }`}
            >
              <span className="font-serif font-medium italic">{faq.question}</span>
              <ChevronRight className={`w-4 h-4 transition-transform ${activeTab === i ? 'rotate-90' : 'opacity-20 group-hover:opacity-100'}`} />
            </button>
            <AnimatePresence>
              {activeTab === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-4 pt-0 text-sm text-ink/70 leading-relaxed font-serif italic border-l-2 border-accent/20 ml-4 mt-2">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      <div className="p-6 border-t border-ink/5 bg-accent/5">
        <div className="flex items-center gap-3 text-xs text-ink/40 font-mono uppercase tracking-widest">
          <CheckCircle2 className="w-4 h-4 text-accent/40" />
          <span>Zero-Secret Static Interface</span>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-accent/20 selection:text-accent">
      {/* Header / Hero */}
      <header className="py-24 px-8 md:px-16 lg:px-24 border-b border-ink/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-6 text-accent font-mono text-xs uppercase tracking-[0.3em]">
              <Sparkles className="w-4 h-4" />
              <span>Data Scientist & ML Engineer</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-serif font-bold tracking-tight mb-8 leading-[0.9]">
              {RESUME_DATA.name}
            </h1>
            <p className="text-xl text-ink/60 font-serif italic leading-relaxed max-w-xl mb-12">
              Architecting the future through advanced AI, deep learning, 
              computer vision, and autonomous agent orchestration.
            </p>
            <div className="flex flex-wrap gap-6 text-sm font-mono opacity-60">
              <a href={`mailto:${RESUME_DATA.email}`} className="flex items-center gap-2 hover:text-accent transition-colors">
                <Mail className="w-4 h-4" /> {RESUME_DATA.email}
              </a>
              <a href={`https://${RESUME_DATA.linkedin}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-accent transition-colors">
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
              <a href={`https://${RESUME_DATA.github}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-accent transition-colors">
                <Github className="w-4 h-4" /> GitHub
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" /> {RESUME_DATA.location}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <InteractiveFAQ />
          </motion.div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24 py-24 grid grid-cols-1 lg:grid-cols-12 gap-24">
        {/* Left Column: Experience & Projects */}
        <div className="lg:col-span-8 space-y-24">
          
          {/* Experience */}
          <section id="experience">
            <SectionHeader title="Professional Journey" icon={Briefcase} />
            <div className="space-y-24">
              {RESUME_DATA.experience.map((exp, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                    {/* Left: Metadata */}
                    <div className="md:col-span-4">
                      <div className="sticky top-24">
                        <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-accent mb-2 block">
                          {exp.period}
                        </span>
                        <h3 className="text-2xl font-serif font-bold mb-2 leading-tight group-hover:text-accent transition-colors">
                          {exp.role}
                        </h3>
                        <div className="text-sm font-medium opacity-60 mb-4">
                          {exp.company}
                        </div>
                        <div className="flex items-center gap-2 text-[10px] font-mono opacity-40 uppercase tracking-widest">
                          <MapPin className="w-3 h-3" /> {exp.location}
                        </div>
                        
                        {exp.technologies && (
                          <div className="mt-8 flex flex-wrap gap-2">
                            {exp.technologies.map((tech, i) => (
                              <span key={i} className="text-[9px] font-mono px-2 py-0.5 border border-ink/10 rounded uppercase tracking-tighter opacity-60">
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Right: Impact */}
                    <div className="md:col-span-8">
                      <div className="space-y-8 relative pl-8 border-l border-ink/5">
                        {exp.highlights.map((item, i) => (
                          <div key={i} className="relative">
                            <div className="absolute left-[-36px] top-2 w-2 h-2 rounded-full bg-accent/20 group-hover:bg-accent transition-colors" />
                            <p className="text-ink/70 leading-relaxed font-serif italic text-lg">
                              {item}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section id="projects">
            <SectionHeader title="Projects" icon={Layers} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {RESUME_DATA.projects.map((project, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="card p-8 flex flex-col"
                >
                  <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                  <p className="text-sm text-ink/60 font-serif italic mb-8 leading-relaxed flex-1">
                    {project.description}
                  </p>
                  <div className="flex justify-between items-center">
                    {project.link ? (
                      <a 
                        href={project.link} 
                        target="_blank" 
                        rel="noreferrer"
                        className="text-xs font-bold text-accent flex items-center gap-2 hover:underline"
                      >
                        View Project <ArrowRight className="w-3 h-3" />
                      </a>
                    ) : (
                      <div className="text-[10px] font-mono opacity-20 uppercase tracking-widest">Research Project</div>
                    )}
                    <ChevronRight className="w-4 h-4 opacity-20" />
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Publications */}
          <section id="publications" className="mt-32">
            <SectionHeader title="Research & Publications" icon={FileText} />
            <div className="space-y-8">
              {RESUME_DATA.publications.map((pub, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="card p-8 group"
                >
                  <div className="flex justify-between items-start gap-6">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors">
                        {pub.title}
                      </h3>
                      <p className="text-sm text-ink/60 font-serif italic leading-relaxed">
                        {pub.description}
                      </p>
                    </div>
                    {pub.link && (
                      <a 
                        href={pub.link} 
                        target="_blank" 
                        rel="noreferrer"
                        className="p-3 rounded-full border border-ink/10 hover:bg-accent hover:text-bg hover:border-accent transition-all shrink-0"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Skills & Education */}
        <div className="lg:col-span-4 space-y-24">
          
          {/* Skills */}
          <section id="skills" className="sticky top-12">
            <SectionHeader title="Skills" icon={BrainCircuit} />
            <div className="space-y-12">
              {RESUME_DATA.skills.map((group, idx) => (
                <div key={idx}>
                  <h3 className="text-[10px] font-mono uppercase tracking-[0.3em] opacity-40 mb-6 flex items-center gap-3">
                    <div className="w-8 h-px bg-ink/10" />
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill, i) => (
                      <SkillBadge key={i} skill={skill} />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Education */}
            <div className="mt-24">
              <SectionHeader title="Education" icon={GraduationCap} />
              <div className="space-y-12">
                {RESUME_DATA.education.map((edu, idx) => (
                  <div key={idx}>
                    <h3 className="font-bold text-lg mb-1 leading-tight">{edu.degree}</h3>
                    <p className="text-sm text-accent mb-3">{edu.institution}</p>
                    <div className="flex justify-between text-[10px] font-mono opacity-50 uppercase tracking-widest">
                      <span>{edu.period}</span>
                      <span>GPA: {edu.cgpa}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-ink text-bg py-24 px-8">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8">Let's connect.</h2>
          <div className="flex gap-6 mb-16">
            <a href={`mailto:${RESUME_DATA.email}`} className="p-5 border border-bg/20 rounded-full hover:bg-bg hover:text-ink transition-all">
              <Mail className="w-6 h-6" />
            </a>
            <a href={`https://${RESUME_DATA.linkedin}`} target="_blank" rel="noreferrer" className="p-5 border border-bg/20 rounded-full hover:bg-bg hover:text-ink transition-all">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href={`https://${RESUME_DATA.github}`} target="_blank" rel="noreferrer" className="p-5 border border-bg/20 rounded-full hover:bg-bg hover:text-ink transition-all">
              <Github className="w-6 h-6" />
            </a>
          </div>
          <div className="text-[10px] font-mono opacity-30 uppercase tracking-[0.4em]">
            © {new Date().getFullYear()} Rishika Iytha Sridhar • Designed for Impact
          </div>
        </div>
      </footer>
    </div>
  );
}
