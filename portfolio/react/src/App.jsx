import React, { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun, Github, Linkedin, Mail, Phone, ExternalLink, Database, Code, Brain, Terminal, ChevronRight, Download } from 'lucide-react';
import { motion } from 'framer-motion';

// Mock Data
const skills = {
  programming: ["Python (Pandas, NumPy, Scikit-learn, TensorFlow)", "R", "C++"],
  data: ["Data Preprocessing", "Data Visualization (Matplotlib, Seaborn)", "Tableau"],
  ml: ["Machine Learning Fundamentals", "Deep Learning", "Generative AI", "NLP"],
  databases: ["SQL (MySQL, SQL Server)", "PostgreSQL", "MongoDB"],
  tools: ["Git & GitHub", "Docker", "AWS", "Jupyter Notebook", "VS Code"],
  softSkills: ["Analytical Thinking", "Problem Solving", "Teamwork", "Communication"],
  languages: ["Turkish (Native)", "English (B1 - Reading/Writing: Good, Speaking: Medium)"]
};

const projects = [
  {
    title: "Meslek Keşif & Yapay Zeka Destekli Eğitim Platformu",
    role: "Team Leader – Mobile & Web Developer",
    scope: "Vodafone “Bi’ Düşünsene” Competition",
    description: "A career discovery platform integrating AI, mentorship matching, and gamification to help users find their path.",
    tags: ["Mobile Dev", "Web Dev", "AI Integration", "Gamification"],
    year: "2025"
  },
  {
    title: "Generative AI Tabanlı TV Satın Alma Rehberi",
    role: "Web Developer",
    scope: "Aygaz & Koç Holding GenAI Camp",
    description: "An AI-based TV recommendation system that suggests products based on user inputs using generative AI.",
    tags: ["Generative AI", "Prompt Engineering", "Web Dev", "Python"],
    year: "2024"
  }
];

const certifications = [
  { year: "2024", title: "Generative AI Bootcamp", issuer: "Aygaz & Koç Holding" },
  { year: "2024", title: "Data Science Bootcamp", issuer: "Vodafone" },
  { year: "2023", title: "Python for Data Science", issuer: "Coursera" },
  { year: "2023", title: "SQL Fundamentals", issuer: "DataCamp" },
  { year: "2022", title: "AWS Cloud Practitioner", issuer: "AWS" },
  { year: "2022", title: "Advanced Excel", issuer: "Udemy" }
];

const Navbar = ({ darkMode, setDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/80 dark:bg-dark/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0 font-bold text-2xl tracking-tighter">
            SMG<span className="text-primary">.</span>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#about" className="hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">About</a>
              <a href="#skills" className="hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">Skills</a>
              <a href="#projects" className="hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">Projects</a>
              <a href="#certifications" className="hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">Certifications</a>
              <a href="#contact" className="hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">Contact</a>
              <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button onClick={() => setDarkMode(!darkMode)} className="p-2 mr-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 dark:text-gray-200 hover:text-primary focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white dark:bg-dark border-b border-gray-200 dark:border-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#about" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium hover:text-primary hover:bg-gray-50 dark:hover:bg-gray-800">About</a>
            <a href="#skills" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium hover:text-primary hover:bg-gray-50 dark:hover:bg-gray-800">Skills</a>
            <a href="#projects" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium hover:text-primary hover:bg-gray-50 dark:hover:bg-gray-800">Projects</a>
            <a href="#certifications" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium hover:text-primary hover:bg-gray-50 dark:hover:bg-gray-800">Certifications</a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium hover:text-primary hover:bg-gray-50 dark:hover:bg-gray-800">Contact</a>
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-primary uppercase bg-primary/10 rounded-full">
            Data Scientist & AI Developer
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Saffettin Mert <span className="text-primary">Genç</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-lg leading-relaxed">
            Management Information Systems Student passionate about solving real-world problems with scalable data products.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="px-8 py-3 bg-primary text-white rounded-lg font-medium hover:bg-blue-600 transition-all transform hover:scale-105 shadow-lg shadow-blue-500/30">
              View Projects
            </a>
            <a href="#contact" className="px-8 py-3 border border-gray-300 dark:border-gray-700 rounded-lg font-medium hover:border-primary hover:text-primary transition-all">
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden md:block"
        >
          <div className="relative w-full aspect-square max-w-md mx-auto">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-2xl rotate-3 opacity-20"></div>
            <div className="absolute inset-0 bg-gray-200 dark:bg-gray-800 rounded-2xl flex items-center justify-center overflow-hidden border border-gray-200 dark:border-gray-700 shadow-2xl">
              {/* Placeholder for Hero Image */}
              <div className="text-center p-8">
                <div className="w-32 h-32 bg-gray-300 dark:bg-gray-700 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-4xl">🧑‍💻</span>
                </div>
                <p className="text-sm text-gray-500">Profile Photo Placeholder</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-gray-50 dark:bg-darkSecondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl font-bold mb-8">About Me</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
            I am a Management Information Systems student with a strong focus on Data Science and Artificial Intelligence.
            I have successfully completed bootcamp processes in collaboration with Vodafone & Koç Holding, gaining hands-on experience in Python, SQL, Data Analysis, and Generative AI.
          </p>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            My goal is to develop scalable data products that solve real-life problems. I thrive in analytical thinking, problem-solving, and team environments, always eager to learn and implement the latest technologies in AI.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold mb-4">Technical Skills</h2>
          <p className="text-gray-600 dark:text-gray-400">My technical toolkit and areas of expertise</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(skills).map(([category, items], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-darkSecondary p-6 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-3 mb-4">
                {category === 'programming' && <Code className="text-primary" size={24} />}
                {category === 'data' && <Database className="text-primary" size={24} />}
                {category === 'ml' && <Brain className="text-primary" size={24} />}
                {category === 'databases' && <Terminal className="text-primary" size={24} />}
                {/* Default icon for others */}
                {['tools', 'softSkills', 'languages'].includes(category) && <div className="w-6 h-6 rounded bg-primary/10"></div>}

                <h3 className="text-xl font-semibold capitalize">{category.replace(/([A-Z])/g, ' $1').trim()}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((skill, i) => (
                  <span key={i} className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-sm rounded-full text-gray-700 dark:text-gray-300">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-gray-50 dark:bg-darkSecondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold mb-4">Featured Projects</h2>
          <p className="text-gray-600 dark:text-gray-400">Recent work highlighting my expertise in AI and Web Development</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group bg-white dark:bg-dark rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-xs font-semibold text-primary uppercase tracking-wider">{project.scope}</span>
                    <h3 className="text-2xl font-bold mt-1 group-hover:text-primary transition-colors">{project.title}</h3>
                  </div>
                  <span className="text-sm font-mono text-gray-400">{project.year}</span>
                </div>

                <p className="text-gray-600 dark:text-gray-300 mb-6">{project.description}</p>

                <div className="mb-6">
                  <p className="text-sm font-semibold mb-2 text-gray-900 dark:text-white">Role: <span className="font-normal text-gray-600 dark:text-gray-400">{project.role}</span></p>
                </div>

                <div className="flex flex-wrap gap-2 pt-6 border-t border-gray-100 dark:border-gray-800">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="text-xs font-medium px-2.5 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-300 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Certifications = () => {
  return (
    <section id="certifications" className="py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold mb-4">Certifications & Education</h2>
        </motion.div>

        <div className="relative border-l-2 border-gray-200 dark:border-gray-800 ml-4 md:ml-0 space-y-12">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="md:flex items-center justify-between group">
                <div className="hidden md:block w-5/12 text-right pr-8">
                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{cert.title}</h3>
                  <p className="text-gray-500">{cert.issuer}</p>
                </div>

                <div className="absolute left-[-5px] md:left-1/2 md:-translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-white dark:border-dark"></div>

                <div className="md:w-5/12 md:pl-8">
                  <span className="inline-block px-3 py-1 mb-2 md:mb-0 text-sm font-semibold text-primary bg-primary/10 rounded-full">
                    {cert.year}
                  </span>
                  <div className="md:hidden">
                    <h3 className="text-xl font-bold mt-2">{cert.title}</h3>
                    <p className="text-gray-500">{cert.issuer}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-gray-50 dark:bg-darkSecondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold mb-4">Get In Touch</h2>
          <p className="text-gray-600 dark:text-gray-400">Open for opportunities and collaborations</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Phone</p>
                <a href="tel:+905076757188" className="text-lg font-medium hover:text-primary transition-colors">+90 507 675 71 88</a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <a href="mailto:smertgnc@gmail.com" className="text-lg font-medium hover:text-primary transition-colors">smertgnc@gmail.com</a>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <a href="https://github.com/smertgenc" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-gray-200 dark:bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all transform hover:scale-110">
                <Github size={24} />
              </a>
              <a href="https://linkedin.com/in/saffettin-mert-genç-a32b41289" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-gray-200 dark:bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all transform hover:scale-110">
                <Linkedin size={24} />
              </a>
            </div>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
              <input type="text" id="name" className="w-full px-4 py-3 rounded-lg bg-white dark:bg-dark border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="Your Name" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
              <input type="email" id="email" className="w-full px-4 py-3 rounded-lg bg-white dark:bg-dark border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="your@email.com" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
              <textarea id="message" rows="4" className="w-full px-4 py-3 rounded-lg bg-white dark:bg-dark border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="Your message..."></textarea>
            </div>
            <button type="submit" className="w-full px-8 py-3 bg-primary text-white rounded-lg font-medium hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/30">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-8 border-t border-gray-200 dark:border-gray-800 text-center">
      <p className="text-gray-500 dark:text-gray-400">
        © {new Date().getFullYear()} Saffettin Mert Genç. All rights reserved.
      </p>
    </footer>
  );
};

function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-white dark:bg-dark text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
