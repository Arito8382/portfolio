import { FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaArrowRight } from 'react-icons/fa';

export default function Footer() {
    return (
        <footer className="bg-[#050505] text-white pt-24 pb-12 rounded-t-[3rem] mt-20 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="container mx-auto px-6 relative z-10">
                
                {/* TOP SECTION: CTA */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 border-b border-white/10 pb-16">
                    <div>
                        <h2 className="text-4xl md:text-7xl font-bold tracking-tighter mb-6">
                            Let's Work <br/> Together.
                        </h2>
                        <a href="mailto:aritofureda@gmail.com" className="inline-flex items-center gap-4 bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-200 transition group">
                            Start a Project
                            <FaArrowRight className="group-hover:-rotate-45 transition duration-300" />
                        </a>
                    </div>
                    <div className="mt-10 md:mt-0">
                        <p className="text-gray-400 max-w-xs text-right hidden md:block">
                            Based in Indonesia. <br/>
                            Available for remote work worldwide.
                        </p>
                    </div>
                </div>

                {/* BOTTOM SECTION: LINKS */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-20">
                    <div>
                        <h4 className="text-gray-500 font-bold uppercase tracking-widest text-xs mb-6">Navigation</h4>
                        <ul className="space-y-4 text-sm font-medium">
                            <li><a href="#about" className="hover:text-white text-gray-400 transition">About</a></li>
                            <li><a href="#stack" className="hover:text-white text-gray-400 transition">Tech Stack</a></li>
                            <li><a href="#projects" className="hover:text-white text-gray-400 transition">Projects</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-gray-500 font-bold uppercase tracking-widest text-xs mb-6">Socials</h4>
                        <ul className="space-y-4 text-sm font-medium">
                            <li><a href="https://github.com/Arito8382" className="flex items-center gap-2 hover:text-white text-gray-400 transition"><FaGithub /> Github</a></li>
                            <li><a href="#" className="flex items-center gap-2 hover:text-white text-gray-400 transition"><FaLinkedin /> LinkedIn</a></li>
                            <li><a href="#" className="flex items-center gap-2 hover:text-white text-gray-400 transition"><FaTwitter /> Twitter</a></li>
                            <li><a href="https://instagram.com/aritofureda" className="flex items-center gap-2 hover:text-white text-gray-400 transition"><FaInstagram /> Instagram</a></li>
                        </ul>
                    </div>
                    <div className="col-span-2 md:col-span-2 bg-white/5 p-6 rounded-2xl border border-white/10">
                         <h4 className="text-white font-bold mb-2">Subscribe to Newsletter</h4>
                         <p className="text-gray-400 text-sm mb-4">Get updates on my latest projects and articles.</p>
                         <div className="flex gap-2">
                             <input type="email" placeholder="Email address" className="bg-black border border-white/20 rounded-lg px-4 py-2 w-full text-sm focus:outline-none focus:border-white" />
                             <button className="bg-white text-black px-4 py-2 rounded-lg text-sm font-bold">Join</button>
                         </div>
                    </div>
                </div>

                {/* COPYRIGHT */}
                <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 uppercase tracking-widest pt-8 border-t border-white/5">
                    <p>&copy; 2026 Rtech Developer. All Rights Reserved.</p>
                    <p>Designed & Coded with Nano  in React</p>
                </div>
            </div>
        </footer>
    );
}

