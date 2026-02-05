import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom'; // Import Link & useLocation
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation(); // Untuk cek kita lagi di halaman mana

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Update Links: Gunakan path URL, bukan ID
  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Projects', href: '/' }, // Projects ada di Home, nanti kita handle scrollnya
  ];

  return (
    <>
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, type: "spring" }}
        className={`fixed top-6 left-0 right-0 z-50 mx-auto w-[90%] md:w-[600px] transition-all duration-300 rounded-full border ${
          scrolled 
            ? 'bg-white/70 backdrop-blur-xl border-gray-200 shadow-xl py-3 px-6' 
            : 'bg-white border-gray-100 shadow-md py-4 px-8'
        }`}
      >
        <div className="flex justify-between items-center">
          
          {/* LOGO */}
          <Link to="/" className="flex items-center gap-2 group">
             <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white font-bold text-sm group-hover:rotate-12 transition">R</div>
             <span className="font-bold text-sm tracking-tight">rtech<span className="text-gray-400">.dev</span></span>
          </Link>

          {/* DESKTOP LINKS */}
          <div className="hidden md:flex items-center gap-1">
             {navLinks.map((link) => (
                <Link 
                    key={link.name} 
                    to={link.href}
                    className={`px-4 py-2 text-xs font-bold uppercase tracking-wide rounded-full transition-all ${
                        location.pathname === link.href 
                        ? 'bg-black text-white' 
                        : 'text-gray-500 hover:text-black hover:bg-gray-100'
                    }`}
                >
                    {link.name}
                </Link>
             ))}
          </div>

          {/* RIGHT ICONS */}
          <div className="hidden md:flex items-center gap-3 pl-4 border-l border-gray-200">
             <a href="#" className="text-gray-400 hover:text-black transition"><FaGithub /></a>
             <a href="#" className="text-gray-400 hover:text-black transition"><FaLinkedin /></a>
          </div>

          {/* MOBILE TOGGLE */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-black bg-gray-100 rounded-full">
            <div className={`w-4 h-0.5 bg-black mb-1 transition-all ${isOpen ? 'rotate-45 translate-y-1.5' : ''}`}></div>
            <div className={`w-4 h-0.5 bg-black transition-all ${isOpen ? '-rotate-45' : ''}`}></div>
          </button>
        </div>
      </motion.nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                className="fixed top-24 left-6 right-6 bg-white rounded-3xl shadow-2xl border border-gray-100 z-40 p-6 flex flex-col gap-4 md:hidden"
            >
                {navLinks.map((link) => (
                    <Link 
                        key={link.name} 
                        to={link.href} 
                        onClick={() => setIsOpen(false)} 
                        className="text-lg font-bold p-4 bg-gray-50 rounded-2xl text-center active:bg-black active:text-white"
                    >
                        {link.name}
                    </Link>
                ))}
                <div className="flex justify-center gap-6 pt-4 border-t border-gray-100">
                    <FaGithub className="text-2xl" />
                    <FaLinkedin className="text-2xl" />
                </div>
            </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

