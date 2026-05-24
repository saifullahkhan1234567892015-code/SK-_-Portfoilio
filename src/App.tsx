import { motion, AnimatePresence, useScroll, useSpring, useTransform, useMotionValue } from 'motion/react';
import { useState, FormEvent, useEffect, useRef } from 'react';
import { 
  Terminal, 
  Video, 
  Image as ImageIcon, 
  BrainCircuit, 
  Cpu, 
  Mail, 
  Phone, 
  MapPin, 
  Code2, 
  GraduationCap, 
  Gamepad2, 
  Globe2,
  Github,
  Linkedin,
  MessageSquare,
  ExternalLink,
  FolderOpen,
  Send,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

const SKILLS = [
  {
    title: "Python Programming",
    description: "Architecting efficient, scalable solutions using high-level Python logic and libraries.",
    icon: <Terminal className="w-6 h-6" />,
    color: "from-blue-500 to-indigo-500"
  },
  {
    title: "AI Video Generation",
    description: "Leveraging state-of-the-art diffusion and motion models to create dynamic video content.",
    icon: <Video className="w-6 h-6" />,
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "AI Image Generation",
    description: "Expertise in prompt engineering and fine-tuning models for high-fidelity visual assets.",
    icon: <ImageIcon className="w-6 h-6" />,
    color: "from-orange-500 to-red-500"
  },
  {
    title: "ML Classification",
    description: "Building neural networks for precise image and text categorization using deep learning.",
    icon: <BrainCircuit className="w-6 h-6" />,
    color: "from-emerald-500 to-teal-500"
  },
  {
    title: "AI Model Integration",
    description: "Seamlessly connecting diverse AI ecosystems into cohesive software applications.",
    icon: <Cpu className="w-6 h-6" />,
    color: "from-cyan-500 to-blue-500"
  }
];

const Typewriter = ({ texts }: { texts: string[] }) => {
  const [index, setIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentText = texts[index];
    
    const type = () => {
      if (isDeleting) {
        setDisplayText(prev => prev.slice(0, -1));
        if (displayText === "") {
          setIsDeleting(false);
          setIndex((prev) => (prev + 1) % texts.length);
        }
      } else {
        setDisplayText(currentText.slice(0, displayText.length + 1));
        if (displayText === currentText) {
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      }
      
      const speed = isDeleting ? 50 : 100;
      timer = setTimeout(type, speed);
    };

    timer = setTimeout(type, 100);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, index, texts]);

  return (
    <span className="inline-block relative min-w-[200px]">
      {displayText}
      <motion.span
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 0.8, repeat: Infinity }}
        className="inline-block w-0.5 h-6 bg-brand-primary ml-1 align-middle"
      />
    </span>
  );
};

const MouseFollower = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="fixed inset-0 pointer-events-none z-50 overflow-hidden"
      style={{
        background: useTransform(
          [mouseX, mouseY],
          ([x, y]) => `radial-gradient(600px circle at ${x}px ${y}px, rgba(59, 130, 246, 0.08), transparent 80%)`
        ),
      }}
    />
  );
};

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-brand-primary origin-left z-[100]"
      style={{ scaleX }}
    />
  );
};

const GlowEffects = () => (
  <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
    {/* Large Ambient Blurs */}
    <motion.div
      animate={{
        x: [0, 100, 0],
        y: [0, -50, 0],
        scale: [1, 1.2, 1],
      }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px]"
    />
    <motion.div
      animate={{
        x: [0, -100, 0],
        y: [0, 100, 0],
        scale: [1, 1.1, 1],
      }}
      transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[150px]"
    />

    {/* Focused Glowing Orbs (Medium) */}
    {[...Array(5)].map((_, i) => (
      <motion.div
        key={`med-${i}`}
        initial={{ 
          x: Math.random() * 100 + "%", 
          y: Math.random() * 100 + "%",
          opacity: 0 
        }}
        animate={{
          x: [
            `${Math.random() * 100}%`,
            `${Math.random() * 100}%`,
            `${Math.random() * 100}%`
          ],
          y: [
            `${Math.random() * 100}%`,
            `${Math.random() * 100}%`,
            `${Math.random() * 100}%`
          ],
          opacity: [0.1, 0.4, 0.1],
          scale: [1, 1.5, 1],
        }}
        transition={{
          duration: 15 + Math.random() * 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: Math.random() * 5
        }}
        className={`absolute w-32 h-32 rounded-full blur-2xl ${
          i % 2 === 0 ? "bg-blue-400" : "bg-emerald-400"
        }`}
      />
    ))}
    {/* Small Flying Glowing Orbs (Particles) */}
    {[...Array(20)].map((_, i) => (
      <motion.div
        key={`small-${i}`}
        initial={{ 
          x: Math.random() * 100 + "vw", 
          y: Math.random() * 100 + "vh",
          opacity: 0,
          scale: 0
        }}
        animate={{
          x: [
            `${Math.random() * 100}vw`,
            `${Math.random() * 100}vw`,
            `${Math.random() * 100}vw`
          ],
          y: [
            `${Math.random() * 100}vh`,
            `${Math.random() * 100}vh`,
            `${Math.random() * 100}vh`
          ],
          opacity: [0, 0.6, 0],
          scale: [0, Math.random() * 0.8 + 0.2, 0],
        }}
        transition={{
          duration: 10 + Math.random() * 15,
          repeat: Infinity,
          ease: "linear",
          delay: Math.random() * 10
        }}
        className={`absolute w-1.5 h-1.5 rounded-full shadow-[0_0_10px_rgba(255,255,255,0.8)] ${
          i % 3 === 0 ? "bg-blue-300" : i % 3 === 1 ? "bg-emerald-300" : "bg-cyan-200"
        }`}
      />
    ))}
  </div>
);

export default function App() {
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormStatus('loading');
    
    const formData = new FormData(event.currentTarget);
    formData.append("access_key", "9aabafc7-c6a6-4dbe-9c4d-bcc3cc9a8b4a");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: json
      }).then((res) => res.json());

      if (res.success) {
        setFormStatus('success');
        (event.target as HTMLFormElement).reset();
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        setFormStatus('error');
        setErrorMessage(res.message || "Something went wrong.");
      }
    } catch (error) {
      setFormStatus('error');
      setErrorMessage("Network error. Please try again.");
    }
  };

  return (
    <div className="min-h-screen tech-grid p-6 md:p-12 font-sans selection:bg-brand-primary/30 relative overflow-x-hidden">
      <ScrollProgress />
      <MouseFollower />
      <GlowEffects />
      <div className="max-w-6xl mx-auto space-y-24 relative z-10">
        
        {/* Navigation Mockup */}
        <nav className="flex justify-between items-center py-4">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 font-mono text-sm tracking-widest text-slate-400"
          >
            <span className="text-brand-primary">&lt;</span>
            SK_PORTFOLIO
            <span className="text-brand-primary">/&gt;</span>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex gap-6 text-xs uppercase tracking-tighter text-slate-500"
          >
            <a href="#expertise" className="hover:text-brand-primary transition-colors">Expertise</a>
            <a href="#projects" className="hover:text-brand-primary transition-colors">Projects</a>
            <a href="#about" className="hover:text-brand-primary transition-colors">About</a>
            <a href="#contact" className="hover:text-brand-primary transition-colors">Contact</a>
          </motion.div>
        </nav>

        {/* Hero Section */}
        <section className="relative pt-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                Available for Remote Work
              </motion.div>
              
              <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9]">
                <motion.span 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="block text-slate-500"
                >
                  I'm Saifullah
                </motion.span>
                <motion.span 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="block gradient-text"
                >
                  Khan.
                </motion.span>
              </h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-lg text-slate-400 max-w-md leading-relaxed h-[3rem]"
              >
                A high school student and developer shaping the future through{' '}
                <span className="text-slate-200">
                  <Typewriter texts={["Artificial Intelligence", "Machine Learning", "Neural Networks", "Creative Automation"]} />
                </span>
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex items-center gap-4 pt-4"
              >
                <a 
                  href="#contact" 
                  className="px-8 py-3 bg-white text-black rounded-lg font-medium hover:bg-brand-primary hover:text-white transition-all duration-300"
                >
                  Hire Me
                </a>
                <div className="flex gap-4">
                  <Github className="w-5 h-5 text-slate-500 hover:text-white cursor-pointer transition-colors" />
                  <Linkedin className="w-5 h-5 text-slate-500 hover:text-white cursor-pointer transition-colors" />
                </div>
              </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, type: 'spring' }}
              className="relative aspect-square md:aspect-auto md:h-[500px] glass-card overflow-hidden flex items-center justify-center group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-emerald-500/10" />
              <div className="relative text-center space-y-4 p-8">
                <Code2 className="w-16 h-16 mx-auto text-brand-primary opacity-50 group-hover:scale-110 transition-transform duration-500" />
                <div className="font-mono text-xs text-slate-500 space-y-1">
                  <p className="text-blue-400">const developer = {"{"}</p>
                  <p className="pl-4">name: "Saifullah Khan",</p>
                  <p className="pl-4">role: "AI Developer",</p>
                  <p className="pl-4">location: "Gujranwala, PK",</p>
                  <p className="pl-4">status: "High School Student"</p>
                  <p className="text-blue-400">{"}"};</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Expertise Section */}
        <section id="expertise" className="space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4">
              <h2 className="text-sm font-mono uppercase tracking-[0.3em] text-brand-primary">Technical Expertise</h2>
              <p className="text-4xl md:text-5xl font-bold tracking-tight text-white">Specialized in Modern AI.</p>
            </div>
            <p className="text-slate-500 max-w-sm text-sm leading-relaxed">
              Merging traditional programming with cutting-edge generative models to build intelligent systems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILLS.map((skill, idx) => (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass-card p-8 group hover:border-brand-primary/50 transition-colors duration-500"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${skill.color} p-0.5 mb-6`}>
                  <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center text-white">
                    {skill.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{skill.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{skill.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Proof of Work Section */}
        <section id="projects" className="space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4">
              <h2 className="text-sm font-mono uppercase tracking-[0.3em] text-brand-primary">Proof of Work</h2>
              <p className="text-4xl md:text-5xl font-bold tracking-tight text-white">Live Demonstrations.</p>
            </div>
            <p className="text-slate-500 max-w-sm text-sm leading-relaxed">
              Explore a curated collection of my latest AI implementations and machine learning models.
            </p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card overflow-hidden group cursor-pointer border-brand-primary/20 hover:border-brand-primary/50 transition-all duration-700"
          >
            <a 
              href="https://drive.google.com/drive/folders/1h-eMOUWpPfVO7TPV47R2X_FYbrufrr3W?usp=sharing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block p-8 md:p-12 relative"
            >
              <div className="absolute top-0 right-0 p-8 text-slate-700 group-hover:text-brand-primary transition-colors duration-500">
                <ExternalLink className="w-8 h-8" />
              </div>
              
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="w-24 h-24 rounded-3xl bg-blue-500/10 flex items-center justify-center text-blue-400 shrink-0 group-hover:scale-110 transition-transform duration-500">
                  <FolderOpen className="w-12 h-12" />
                </div>
                <div className="space-y-4 text-center md:text-left">
                  <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:gradient-text transition-all duration-500">Google Drive Projects Repository</h3>
                  <p className="text-slate-400 max-w-xl leading-relaxed">
                    This primary repository contains source code, documentation, and demo videos for my classification systems, 
                    video synthesis pipelines, and integrated AI tools.
                  </p>
                  <div className="flex flex-wrap justify-center md:justify-start gap-3 pt-2">
                    {["Source Code", "Demo Videos", "Model Weights", "Documentation"].map(tag => (
                      <span key={tag} className="px-3 py-1 bg-slate-800 rounded-md text-[10px] font-mono text-slate-500 uppercase tracking-widest leading-none">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </a>
          </motion.div>
        </section>

        {/* About & Info Section */}
        <section id="about" className="grid lg:grid-cols-2 gap-8 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 space-y-8"
          >
            <div className="space-y-2">
              <h2 className="text-sm font-mono uppercase tracking-[0.3em] text-brand-primary">Education</h2>
              <div className="flex gap-4 items-center pt-2">
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">High School Student</h3>
                  <p className="text-slate-500 text-sm tracking-wide">Science & Mathematics Focus</p>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-800">
              <h2 className="text-sm font-mono uppercase tracking-[0.3em] text-brand-primary">Hobbies & Passion</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: <Terminal className="w-4 h-4" />, label: "Competitive Coding" },
                  { icon: <MessageSquare className="w-4 h-4" />, label: "Tech Blogging" },
                  { icon: <BrainCircuit className="w-4 h-4" />, label: "AI Research" },
                  { icon: <Gamepad2 className="w-4 h-4" />, label: "Strategy Games" }
                ].map((hobby) => (
                  <div key={hobby.label} className="flex items-center gap-3 text-slate-400 text-sm">
                    <span className="text-brand-primary">{hobby.icon}</span>
                    {hobby.label}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-sm font-mono uppercase tracking-[0.3em] text-brand-primary">Communication</h2>
              <div className="flex flex-wrap gap-3">
                {[
                  { lang: "English", level: "Professional" },
                  { lang: "Urdu", level: "Native" }
                ].map((lang) => (
                  <div key={lang.lang} className="px-4 py-2 bg-slate-800/50 rounded-full border border-slate-700 flex items-center gap-3">
                    <Globe2 className="w-4 h-4 text-emerald-400" />
                    <span className="text-sm font-medium">{lang.lang} <span className="text-slate-500 text-xs">— {lang.level}</span></span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-800">
              <h2 className="text-sm font-mono uppercase tracking-[0.3em] text-brand-primary">Location</h2>
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-red-400 mt-1" />
                <div>
                  <p className="text-slate-200">Gujranwala, Pakistan</p>
                  <p className="text-slate-500 text-sm">Open for remote opportunities worldwide.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-sm font-mono uppercase tracking-[0.3em] text-brand-primary">Inquiry Form</h2>
              <p className="text-4xl md:text-6xl font-bold tracking-tight text-white leading-tight">Got a project?<br/>Let's talk.</p>
              <p className="text-slate-400 text-lg leading-relaxed max-w-md">
                I'm always interested in new projects, AI research collaborations, and remote development opportunities.
              </p>
            </div>
            
            <div className="space-y-4 pt-6">
              <div className="flex items-center gap-4 text-slate-300">
                <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-blue-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-mono uppercase">Direct Email</p>
                  <a href="mailto:saifullahkhan1234567892015@gmail.com" className="hover:text-brand-primary transition-colors">saifullahkhan1234567892015@gmail.com</a>
                </div>
              </div>
              <div className="flex items-center gap-4 text-slate-300">
                <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-emerald-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-mono uppercase">WhatsApp / Call</p>
                  <a href="tel:+923158137765" className="hover:text-brand-primary transition-colors">+92 0315 8137 765</a>
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-8 md:p-10 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 blur-3xl rounded-full -mr-16 -mt-16" />
            
            <form onSubmit={onSubmit} className="space-y-6 relative">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-mono text-slate-500 uppercase tracking-widest pl-1">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    required 
                    placeholder="John Doe"
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all font-sans"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-mono text-slate-500 uppercase tracking-widest pl-1">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required 
                    placeholder="john@example.com"
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all font-sans"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="subject" className="text-xs font-mono text-slate-500 uppercase tracking-widest pl-1">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  name="subject" 
                  required 
                  placeholder="Project Inquiry"
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all font-sans"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-mono text-slate-500 uppercase tracking-widest pl-1">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  required 
                  rows={4}
                  placeholder="How can I help you?"
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all resize-none font-sans"
                />
              </div>

              <button 
                type="submit" 
                disabled={formStatus === 'loading'}
                className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-brand-primary hover:text-white transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group shadow-lg shadow-white/5 hover:shadow-brand-primary/20"
              >
                {formStatus === 'loading' ? (
                  <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                ) : (
                  <>
                    Send Message
                    <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </button>

              <AnimatePresence>
                {formStatus === 'success' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-3 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-sm font-sans"
                  >
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    Message sent successfully! I'll get back to you soon.
                  </motion.div>
                )}
                {formStatus === 'error' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm font-sans"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    {errorMessage}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="pt-12 pb-24 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-xs">
            © 2026 Saifullah Khan. Built with React, Tailwind & AI.
          </p>
          <div className="flex gap-6 text-xs font-mono text-slate-500">
            <span className="hover:text-brand-primary cursor-pointer">PRIVACY</span>
            <span className="hover:text-brand-primary cursor-pointer">TERMS</span>
            <span className="text-blue-500/50">AVAILABLE_FOR_WORK: TRUE</span>
          </div>
        </footer>
        
      </div>
    </div>
  );
}
