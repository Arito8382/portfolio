import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowLeft, FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

// Data Dummy untuk Project (Simulasi Database)
const projectsData = [
    {
        id: "evoting",
        title: "E-Voting Platform",
        category: "Government Tech",
        year: "2026",
        client: "Student Council",
        desc: "A secure, blockchain-inspired voting system handling 5k+ concurrent users. Built with scalability and security in mind.",
        challenge: "The main challenge was ensuring data integrity and preventing double voting while handling high traffic during election hours. The system needed to be accessible on low-end devices.",
        solution: "We implemented a custom hashing algorithm to verify votes without storing user identity with the vote. Redis was used for rate limiting and caching real-time results.",
        stack: ["Golang", "React", "PostgreSQL", "Redis"],
        image: "https://images.unsplash.com/photo-1540910419868-4749459ca6c8?q=80&w=2000&auto=format&fit=crop"
    },
    {
        id: "dashboard",
        title: "Nexus Dashboard",
        category: "SaaS Product",
        year: "2025",
        client: "Nexus Corp",
        desc: "Comprehensive analytics dashboard for a marketing agency. Features real-time data visualization and export capabilities.",
        challenge: "Visualizing millions of data points without freezing the browser. The client needed custom report generation exportable to PDF and Excel.",
        solution: "Utilized Web Workers for data processing and virtualized lists for rendering large tables. Implemented server-side generation for heavy reports.",
        stack: ["Next.js", "Tremor", "Supabase", "Tailwind"],
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop"
    },
    {
        id: "scraper",
        title: "Comic Scraper API",
        category: "Microservice",
        year: "2025",
        client: "Personal Project",
        desc: "High-throughput web scraper API designed to bypass rate limits and serve manga content efficiently.",
        challenge: "Target websites had heavy anti-bot protections (Cloudflare). The scraping needed to be distributed to avoid IP bans.",
        solution: "Architected a rotating proxy system using Puppeteer stealth plugin. Deployed worker nodes across multiple regions to distribute load.",
        stack: ["Node.js", "Puppeteer", "Redis", "Docker"],
        image: "https://images.unsplash.com/photo-1614726365723-49cfae968f56?q=80&w=2000&auto=format&fit=crop"
    },
    {
        id: "portfolio",
        title: "Rtech Portfolio",
        category: "Personal Brand",
        year: "2026",
        client: "Self",
        desc: "The website you are looking at right now. Designed with Bento Grid principles and smooth Framer Motion animations.",
        challenge: "Balancing high-end animations with performance on mobile devices. Creating a unique 'Industrial Minimalist' aesthetic.",
        solution: "Used Framer Motion for hardware-accelerated animations. Tailwind CSS v4 for minimal bundle size.",
        stack: ["React", "Vite", "Tailwind v4"],
        image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=2000&auto=format&fit=crop"
    }
];

export default function ProjectDetail() {
    const { id } = useParams();
    const project = projectsData.find(p => p.id === id);

    if (!project) {
        return <div className="min-h-screen flex items-center justify-center text-xl font-bold">Project Not Found</div>;
    }

    return (
        <main className="bg-white text-gray-900 min-h-screen pt-32 pb-20">
            <div className="container mx-auto px-6 max-w-5xl">
                
                {/* 1. HEADER & BACK BUTTON */}
                <div className="mb-12">
                    <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gray-500 hover:text-black transition mb-8">
                        <FaArrowLeft /> Back to Home
                    </Link>
                    <motion.h1 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl font-bold leading-tight mb-6"
                    >
                        {project.title}
                    </motion.h1>
                    <div className="flex flex-wrap gap-4 text-sm font-bold uppercase tracking-widest text-gray-500">
                        <span>{project.category}</span>
                        <span>•</span>
                        <span>{project.year}</span>
                    </div>
                </div>

                {/* 2. HERO IMAGE */}
                <motion.div 
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="w-full h-[400px] md:h-[600px] bg-gray-100 rounded-3xl overflow-hidden mb-20 shadow-xl"
                >
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                </motion.div>

                {/* 3. CONTENT GRID */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                    
                    {/* SIDEBAR INFO */}
                    <div className="md:col-span-4 space-y-12">
                        <div>
                            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Client</h4>
                            <p className="text-lg font-bold">{project.client}</p>
                        </div>
                        <div>
                            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Tech Stack</h4>
                            <div className="flex flex-wrap gap-2">
                                {project.stack.map(tech => (
                                    <span key={tech} className="px-3 py-1 bg-gray-100 text-xs font-bold uppercase tracking-wide rounded-md">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div className="flex flex-col gap-4 pt-8 border-t border-gray-100">
                            <button className="w-full flex items-center justify-center gap-2 bg-black text-white py-3 rounded-lg font-bold hover:bg-gray-800 transition">
                                <FaGithub /> View Code
                            </button>
                            <button className="w-full flex items-center justify-center gap-2 border border-gray-200 py-3 rounded-lg font-bold hover:bg-gray-50 transition">
                                <FaExternalLinkAlt /> Live Demo
                            </button>
                        </div>
                    </div>

                    {/* MAIN TEXT */}
                    <div className="md:col-span-8 space-y-12">
                        <div>
                            <h3 className="text-2xl font-bold mb-4">The Overview</h3>
                            <p className="text-gray-600 leading-relaxed text-lg">
                                {project.desc}
                            </p>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold mb-4">The Challenge</h3>
                            <p className="text-gray-600 leading-relaxed text-lg">
                                {project.challenge}
                            </p>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold mb-4">The Solution</h3>
                            <p className="text-gray-600 leading-relaxed text-lg">
                                {project.solution}
                            </p>
                        </div>
                    </div>

                </div>

                {/* 4. FOOTER NAV */}
                <div className="mt-32 pt-16 border-t border-gray-200 flex justify-between">
                    <div>
                        <p className="text-xs text-gray-400 uppercase tracking-widest mb-2">Next Project</p>
                        <Link to="/" className="text-xl font-bold hover:underline">Return Home</Link>
                    </div>
                </div>

            </div>
        </main>
    );
}

