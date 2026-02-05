import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaReact, FaNodeJs, FaDatabase, FaArrowRight, FaPaperPlane } from 'react-icons/fa';
import { SiNextdotjs, SiTailwindcss, SiTypescript, SiGo, SiDocker, SiFigma } from 'react-icons/si';

// Helper: Bento Box Wrapper
const BentoBox = ({ children, className, delay = 0 }) => (
    <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: delay }}
        className={`rounded-3xl p-8 hover:shadow-xl transition-all duration-300 ${className}`}
    >
        {children}
    </motion.div>
);

export default function Home() {
  return (
    <main className="bg-white text-gray-900 pt-32 px-4 md:px-0">
        
        {/* --- HERO BENTO GRID (Sama seperti sebelumnya) --- */}
        <section id="about" className="container mx-auto max-w-6xl mb-32">
            <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-[600px]">
                
                {/* 1. MAIN INTRO */}
                <BentoBox className="md:col-span-2 md:row-span-2 flex flex-col justify-between bg-white border-2 border-black text-black shadow-lg">
                    <div>
                        <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center text-3xl mb-6">👋</div>
                        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 tracking-tight">
                            Fullstack <br/> 
                            <span className="text-gray-600">Software Engineer.</span>
                        </h1>
                        <p className="text-gray-600 text-lg leading-relaxed font-medium">
                            Hi, I'm <strong className="text-black">Riko</strong>. I build accessible, pixel-perfect, and performant web experiences. Currently focused on scalable backend systems.
                        </p>
                    </div>
                    <div className="mt-8">
                        <a href="#projects" className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-gray-800 transition shadow-lg">
                            View My Work <FaArrowRight />
                        </a>
                    </div>
                </BentoBox>

                {/* 2. PROFILE PHOTO */}
                <BentoBox className="md:col-span-1 md:row-span-1 bg-gray-100 border border-gray-200 flex items-center justify-center relative overflow-hidden group p-0">
                     <img 
                        src="/port.jpg" 
                        onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop"}}
                        className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition duration-500 scale-100 group-hover:scale-110" 
                        alt="Profile Riko" 
                     />
                     <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                        📍 Based in Indonesia
                     </div>
                </BentoBox>

                {/* 3. STATUS */}
                <BentoBox className="md:col-span-1 md:row-span-1 bg-green-50 border border-green-100 flex flex-col justify-center items-center text-center">
                    <div className="relative">
                        <div className="w-4 h-4 bg-green-500 rounded-full animate-ping absolute inset-0"></div>
                        <div className="w-4 h-4 bg-green-500 rounded-full relative"></div>
                    </div>
                    <h3 className="font-bold text-xl mt-4 text-green-900">Available</h3>
                    <p className="text-xs text-green-700 font-bold uppercase tracking-widest mt-2">For Freelance</p>
                </BentoBox>

                {/* 4. TECH STACK PREVIEW */}
                <BentoBox className="md:col-span-2 md:row-span-1 bg-gray-50 border border-gray-200 flex flex-col justify-center">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Core Technologies</h4>
                    <div className="flex flex-wrap gap-6 text-4xl text-gray-700">
                        <FaReact title="React" className="hover:text-[#61DAFB] transition" />
                        <SiNextdotjs title="Next.js" className="hover:text-black transition" />
                        <SiTailwindcss title="Tailwind" className="hover:text-[#38B2AC] transition" />
                        <SiTypescript title="TypeScript" className="hover:text-[#3178C6] transition" />
                        <FaNodeJs title="Node.js" className="hover:text-[#339933] transition" />
                        <SiGo title="Golang" className="hover:text-[#00ADD8] transition" />
                        <SiDocker title="Docker" className="hover:text-[#2496ED] transition" />
                    </div>
                </BentoBox>
            </div>
        </section>

        {/* --- DETAILED TECH STACK --- */}
        <section id="stack" className="container mx-auto max-w-6xl mb-32">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">Development Arsenal</h2>
                <p className="text-gray-500">The tools I use to bring ideas to life.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                    { name: 'Frontend', tools: ['React', 'Next.js', 'Tailwind', 'Framer Motion'], icon: <FaReact /> },
                    { name: 'Backend', tools: ['Node.js', 'Express', 'Golang', 'Python'], icon: <FaNodeJs /> },
                    { name: 'Database', tools: ['PostgreSQL', 'MongoDB', 'Redis', 'Supabase'], icon: <FaDatabase /> },
                    { name: 'Design', tools: ['Figma', 'Adobe XD', 'Photoshop', 'UI/UX'], icon: <SiFigma /> },
                ].map((category, idx) => (
                    <BentoBox key={idx} delay={idx * 0.1} className="bg-white border border-gray-100 hover:border-black hover:shadow-lg">
                        <div className="text-3xl mb-4 text-black">{category.icon}</div>
                        <h3 className="font-bold text-lg mb-4">{category.name}</h3>
                        <ul className="space-y-2 text-sm text-gray-600">
                            {category.tools.map(tool => (
                                <li key={tool} className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 bg-gray-300 rounded-full"></span> {tool}
                                </li>
                            ))}
                        </ul>
                    </BentoBox>
                ))}
            </div>
        </section>

        {/* --- SELECTED PROJECTS (UPDATED LINKS) --- */}
        <section id="projects" className="container mx-auto max-w-6xl mb-32">
            <div className="flex justify-between items-end mb-12 px-4 md:px-0">
                <div>
                    <h2 className="text-3xl md:text-5xl font-bold mb-2">Selected Works</h2>
                    <p className="text-gray-500">Highlights of my recent engineering projects.</p>
                </div>
                <span className="hidden md:inline-block font-bold border-b border-black pb-1">View Github</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                    { id: "evoting", title: "E-Voting Platform", cat: "Government Tech", desc: "A secure, blockchain-inspired voting system handling 5k+ concurrent users.", stack: ["Golang", "React", "PostgreSQL"], bg: "bg-blue-50/50" },
                    { id: "dashboard", title: "Nexus Dashboard", cat: "SaaS Product", desc: "Comprehensive analytics dashboard for a marketing agency with real-time data.", stack: ["Next.js", "Tremor", "Supabase"], bg: "bg-purple-50/50" },
                    { id: "scraper", title: "Comic Scraper API", cat: "Microservice", desc: "High-throughput web scraper API designed to bypass rate limits.", stack: ["Node.js", "Puppeteer", "Redis"], bg: "bg-orange-50/50" },
                    { id: "portfolio", title: "Rtech Portfolio", cat: "Personal Brand", desc: "The website you are looking at. Designed with Bento Grid principles.", stack: ["React", "Vite", "Tailwind v4"], bg: "bg-gray-100/50" }
                ].map((project, idx) => (
                    // UPDATE: Ganti div jadi Link
                    <Link to={`/project/${project.id}`} key={idx}>
                        <BentoBox delay={idx * 0.1} className={`!p-0 overflow-hidden group min-h-[400px] flex flex-col justify-between border border-gray-200 ${project.bg}`}>
                            <div className="p-8">
                                <div className="flex justify-between items-start mb-6">
                                    <span className="px-3 py-1 bg-white rounded-full text-[10px] font-bold uppercase tracking-widest border border-gray-200 shadow-sm">{project.cat}</span>
                                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center group-hover:bg-black group-hover:text-white transition shadow-sm border border-gray-200">
                                        <FaArrowRight className="-rotate-45 group-hover:rotate-0 transition" />
                                    </div>
                                </div>
                                <h3 className="text-3xl font-bold mb-4">{project.title}</h3>
                                <p className="text-gray-600 leading-relaxed mb-6 max-w-sm">
                                    {project.desc}
                                </p>
                                <div className="flex gap-2">
                                    {project.stack.map(tag => (
                                        <span key={tag} className="text-xs font-bold text-gray-500">#{tag}</span>
                                    ))}
                                </div>
                            </div>
                            
                            <div className="h-40 w-full bg-white/50 border-t border-gray-200/50 mt-auto translate-y-10 group-hover:translate-y-4 transition duration-500 rounded-t-3xl shadow-inner mx-auto w-[90%]"></div>
                        </BentoBox>
                    </Link>
                ))}
            </div>
        </section>

        {/* --- CONTACT FORM (NEW) --- */}
        <section id="contact" className="container mx-auto max-w-4xl mb-20 px-4 md:px-0">
            <div className="bg-black text-white rounded-3xl p-8 md:p-16 text-center">
                <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to start a project?</h2>
                <p className="text-gray-400 mb-10 max-w-xl mx-auto">
                    Fill out the form below and I'll get back to you within 24 hours. Let's build something amazing together.
                </p>

                <form className="max-w-md mx-auto space-y-4 text-left">
                    <div>
                        <input type="text" placeholder="Your Name" className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white transition" />
                    </div>
                    <div>
                        <input type="email" placeholder="Your Email" className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white transition" />
                    </div>
                    <div>
                        <textarea rows="4" placeholder="Tell me about your project" className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white transition"></textarea>
                    </div>
                    <button className="w-full bg-white text-black font-bold py-4 rounded-lg hover:bg-gray-200 transition flex items-center justify-center gap-2">
                        <FaPaperPlane /> Send Message
                    </button>
                </form>
            </div>
        </section>

    </main>
  );
}

