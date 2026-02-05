import { motion } from 'framer-motion';
import { FaBriefcase, FaGraduationCap, FaDownload, FaArrowRight } from 'react-icons/fa';

export default function About() {
  
  // Data Pengalaman (Timeline)
  const experiences = [
    {
      year: "2024 - Present",
      role: "Freelance Fullstack Developer",
      company: "Rtech Developer",
      desc: "Building scalable web applications for international clients using React, Next.js, and Golang. Delivering high-performance solutions with 100% client satisfaction."
    },
    {
      year: "2022 - 2024",
      role: "Junior Frontend Engineer",
      company: "StartUp Indo",
      desc: "Collaborated with UI/UX designers to implement responsive interfaces. Optimized website performance, achieving a 98/100 Lighthouse score."
    },
    {
      year: "2019 - 2022",
      role: "Computer Science Student",
      company: "University of Technology",
      desc: "Majored in Software Engineering. Active in coding clubs and won 2nd place in National Hackathon 2021."
    }
  ];

  return (
    <main className="bg-white text-gray-900 pt-32 pb-20 px-4 md:px-0">
      <div className="container mx-auto max-w-4xl">
        
        {/* HEADER SECTION */}
        <section className="mb-20 text-center md:text-left">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-8"
          >
            More About <br/> <span className="text-gray-400">The Developer.</span>
          </motion.h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
             <motion.p 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
                className="text-lg text-gray-600 leading-relaxed"
             >
                I'm Riko, a software engineer based in Indonesia with a passion for building digital products that are not only functional but also beautiful and accessible.
                <br/><br/>
                My journey started when I customized my first blog theme. Since then, I've been obsessed with code structure, system architecture, and pixel-perfect design.
             </motion.p>
             <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                className="flex flex-col justify-center items-start"
             >
                <button className="flex items-center gap-3 bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-gray-800 transition shadow-lg group">
                    <FaDownload /> Download Resume
                </button>
             </motion.div>
          </div>
        </section>

        {/* TIMELINE SECTION */}
        <section>
            <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
                <FaBriefcase className="text-gray-400" /> Experience & Education
            </h2>

            <div className="space-y-12 border-l-2 border-gray-100 ml-3 md:ml-0 pl-8 md:pl-0">
                {experiences.map((item, idx) => (
                    <motion.div 
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.2 }}
                        className="relative md:pl-12 group"
                    >
                        {/* Dot Timeline */}
                        <div className="absolute -left-[9px] md:left-[-5px] top-2 w-4 h-4 bg-white border-4 border-gray-300 rounded-full group-hover:border-black transition duration-500"></div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
                            <div className="md:col-span-3">
                                <span className="text-sm font-bold uppercase tracking-widest text-gray-400">{item.year}</span>
                            </div>
                            <div className="md:col-span-9">
                                <h3 className="text-2xl font-bold mb-1 group-hover:text-blue-600 transition">{item.role}</h3>
                                <h4 className="text-sm font-bold text-gray-500 mb-4 uppercase tracking-wide">{item.company}</h4>
                                <p className="text-gray-600 leading-relaxed">
                                    {item.desc}
                                </p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>

        {/* CERTIFICATIONS / AWARDS (Optional) */}
        <section className="mt-24 pt-12 border-t border-gray-100">
             <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <FaGraduationCap className="text-gray-400" /> Certifications
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {['Google Cloud Associate Engineer', 'AWS Certified Developer', 'HackerRank React Gold'].map((cert, i) => (
                    <div key={i} className="flex items-center justify-between p-6 bg-gray-50 rounded-2xl border border-gray-100">
                        <span className="font-bold">{cert}</span>
                        <FaArrowRight className="text-gray-300 -rotate-45" />
                    </div>
                ))}
            </div>
        </section>

      </div>
    </main>
  );
}

