import { Code2, Smartphone, Globe, Database, Mail, Github, Linkedin, ExternalLink, Zap, Shield, Layers, Terminal, Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';

function App() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true;
  });

  useEffect(() => {
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const skills = [
    {
      icon: <Code2 className="w-8 h-8" />,
      title: "Full-Stack Development",
      description: "Expert in building scalable web applications with modern frameworks and technologies. From RESTful APIs to dynamic frontends, I create seamless full-stack experiences."
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile Applications",
      description: "Creating responsive and performant mobile apps for iOS and Android platforms. Native-like experiences with cross-platform efficiency using React Native and modern tools."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Web Applications",
      description: "Developing complete web solutions from frontend to backend architecture. Pixel-perfect interfaces combined with robust server-side logic for exceptional user experiences."
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Database Design",
      description: "Designing and optimizing database structures for high-performance applications. Expert in SQL and NoSQL databases with focus on data integrity and query optimization."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Performance Optimization",
      description: "Optimizing applications for speed and efficiency. From code-splitting to caching strategies, I ensure your applications run at peak performance."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Security Best Practices",
      description: "Implementing industry-standard security measures. Authentication, authorization, data encryption, and protection against common vulnerabilities."
    },
    {
      icon: <Layers className="w-8 h-8" />,
      title: "API Development",
      description: "Building robust and scalable APIs with comprehensive documentation. RESTful and GraphQL APIs designed for reliability and ease of integration."
    },
    {
      icon: <Terminal className="w-8 h-8" />,
      title: "DevOps & Deployment",
      description: "Streamlining development workflows with CI/CD pipelines. Containerization, cloud deployment, and automated testing for smooth production releases."
    }
  ];

  const technologies = [
    "React", "Node.js", "TypeScript", "Python", "PostgreSQL", "MongoDB",
    "React Native", "Next.js", "Express", "AWS", "Docker", "Git",
    "Redux", "GraphQL", "REST APIs", "Tailwind CSS", "Firebase", "Jest"
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark
        ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white'
        : 'bg-gradient-to-br from-gray-50 via-white to-gray-100 text-gray-900'
    }`}>
      <nav className={`fixed top-0 w-full backdrop-blur-md z-50 border-b transition-colors duration-300 ${
        isDark
          ? 'bg-slate-900/80 border-slate-700/50'
          : 'bg-white/80 border-gray-200'
      }`}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            Bhavya
          </div>
          <div className="flex items-center gap-6">
            <a href="#about" className="hover:text-emerald-400 transition-colors duration-300">About</a>
            <a href="#skills" className="hover:text-emerald-400 transition-colors duration-300">Skills</a>
            <a href="#contact" className="hover:text-emerald-400 transition-colors duration-300">Contact</a>
            <button
              onClick={() => setIsDark(!isDark)}
              className={`p-2 rounded-lg transition-all duration-300 ${
                isDark
                  ? 'bg-slate-800 hover:bg-slate-700 text-yellow-400'
                  : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
              }`}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center">
            <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent animate-fade-in">
              Full-Stack Developer
            </h1>
            <p className={`text-xl md:text-2xl mb-8 leading-relaxed ${isDark ? 'text-slate-300' : 'text-gray-700'}`}>
              Hi, I'm <span className="text-emerald-400 font-semibold">Bhavya</span> — I build full-fledged web and mobile applications
            </p>
            <p className={`text-lg max-w-3xl mx-auto mb-12 leading-relaxed ${isDark ? 'text-slate-400' : 'text-gray-600'}`}>
              Transforming ideas into powerful digital solutions with cutting-edge technologies
              and best practices in software development. Specializing in creating end-to-end applications
              that are scalable, secure, and built to last.
            </p>
            <a
              href="mailto:officialbhavyarohilla@gmail.com"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg hover:shadow-emerald-500/50 transition-all duration-300 transform hover:-translate-y-1"
            >
              Get In Touch
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      <section id="about" className={`py-20 px-6 transition-colors duration-300 ${isDark ? 'bg-slate-800/50' : 'bg-gray-100/50'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <p className={`text-lg leading-relaxed mb-6 ${isDark ? 'text-slate-300' : 'text-gray-700'}`}>
                I'm a passionate full-stack developer specializing in building complete digital solutions.
                With expertise spanning both web and mobile development, I bring ideas to life through
                clean code, thoughtful architecture, and user-centered design.
              </p>
              <p className={`text-lg leading-relaxed mb-6 ${isDark ? 'text-slate-300' : 'text-gray-700'}`}>
                From concept to deployment, I handle every aspect of application development, ensuring
                robust, scalable, and maintainable solutions that drive real business value. My approach
                combines technical excellence with a deep understanding of business requirements.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className={`p-6 rounded-lg border text-center transition-colors duration-300 ${
                isDark ? 'bg-slate-700/30 border-slate-600/30' : 'bg-white border-gray-200'
              }`}>
                <div className="text-4xl font-bold text-emerald-400 mb-2">5+</div>
                <div className={isDark ? 'text-slate-300' : 'text-gray-700'}>Years Experience</div>
              </div>
              <div className={`p-6 rounded-lg border text-center transition-colors duration-300 ${
                isDark ? 'bg-slate-700/30 border-slate-600/30' : 'bg-white border-gray-200'
              }`}>
                <div className="text-4xl font-bold text-emerald-400 mb-2">50+</div>
                <div className={isDark ? 'text-slate-300' : 'text-gray-700'}>Projects Completed</div>
              </div>
              <div className={`p-6 rounded-lg border text-center transition-colors duration-300 ${
                isDark ? 'bg-slate-700/30 border-slate-600/30' : 'bg-white border-gray-200'
              }`}>
                <div className="text-4xl font-bold text-emerald-400 mb-2">100%</div>
                <div className={isDark ? 'text-slate-300' : 'text-gray-700'}>Client Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              What I Do
            </span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {skills.map((skill, index) => (
              <div
                key={index}
                className={`backdrop-blur-sm p-8 rounded-xl border transition-all duration-300 hover:shadow-lg transform hover:-translate-y-2 ${
                  isDark
                    ? 'bg-slate-800/50 border-slate-700/50 hover:border-emerald-500/50 hover:shadow-emerald-500/10'
                    : 'bg-white border-gray-200 hover:border-emerald-400 hover:shadow-emerald-400/20'
                }`}
              >
                <div className="text-emerald-400 mb-4">
                  {skill.icon}
                </div>
                <h3 className={`text-2xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>{skill.title}</h3>
                <p className={`leading-relaxed ${isDark ? 'text-slate-300' : 'text-gray-600'}`}>{skill.description}</p>
              </div>
            ))}
          </div>

          <div className={`backdrop-blur-sm p-8 rounded-xl border transition-colors duration-300 ${
            isDark ? 'bg-slate-800/50 border-slate-700/50' : 'bg-white border-gray-200'
          }`}>
            <h3 className={`text-2xl font-bold mb-6 text-center ${isDark ? 'text-white' : 'text-gray-900'}`}>Technologies & Tools</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {technologies.map((tech, index) => (
                <span
                  key={index}
                  className={`px-5 py-2 rounded-full border transition-all duration-300 hover:border-emerald-500/50 hover:text-emerald-400 ${
                    isDark
                      ? 'bg-slate-700/50 text-slate-200 border-slate-600/50'
                      : 'bg-gray-100 text-gray-700 border-gray-300'
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className={`py-20 px-6 transition-colors duration-300 ${isDark ? 'bg-slate-800/50' : 'bg-gray-100/50'}`}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Let's Work Together
            </span>
          </h2>
          <p className={`text-xl mb-12 leading-relaxed ${isDark ? 'text-slate-300' : 'text-gray-700'}`}>
            Ready to bring your project to life? Let's discuss how I can help you build
            something amazing. Whether it's a new venture or scaling an existing product, I'm here to help.
          </p>
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <a
              href="mailto:officialbhavyarohilla@gmail.com"
              className={`flex items-center gap-3 px-6 py-4 rounded-lg border transition-all duration-300 transform hover:-translate-y-1 ${
                isDark
                  ? 'bg-slate-700/50 border-slate-600/50 hover:border-emerald-500/50 hover:bg-slate-700'
                  : 'bg-white border-gray-300 hover:border-emerald-400 hover:bg-gray-50'
              }`}
            >
              <Mail className="w-6 h-6 text-emerald-400" />
              <span className="font-medium">Email Me</span>
            </a>
            <a
              href="https://github.com/BhavyaRohilla"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-3 px-6 py-4 rounded-lg border transition-all duration-300 transform hover:-translate-y-1 ${
                isDark
                  ? 'bg-slate-700/50 border-slate-600/50 hover:border-emerald-500/50 hover:bg-slate-700'
                  : 'bg-white border-gray-300 hover:border-emerald-400 hover:bg-gray-50'
              }`}
            >
              <Github className="w-6 h-6 text-emerald-400" />
              <span className="font-medium">GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/bhavyarohilla/"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-3 px-6 py-4 rounded-lg border transition-all duration-300 transform hover:-translate-y-1 ${
                isDark
                  ? 'bg-slate-700/50 border-slate-600/50 hover:border-emerald-500/50 hover:bg-slate-700'
                  : 'bg-white border-gray-300 hover:border-emerald-400 hover:bg-gray-50'
              }`}
            >
              <Linkedin className="w-6 h-6 text-emerald-400" />
              <span className="font-medium">LinkedIn</span>
            </a>
          </div>
          <div className={isDark ? 'mt-8 text-slate-400' : 'mt-8 text-gray-600'}>
            <p className="mb-2">Available for:</p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className={`px-4 py-2 rounded-lg border ${
                isDark ? 'bg-slate-700/30 border-slate-600/30' : 'bg-gray-100 border-gray-300'
              }`}>Full-time Opportunities</span>
              <span className={`px-4 py-2 rounded-lg border ${
                isDark ? 'bg-slate-700/30 border-slate-600/30' : 'bg-gray-100 border-gray-300'
              }`}>Freelance Projects</span>
              <span className={`px-4 py-2 rounded-lg border ${
                isDark ? 'bg-slate-700/30 border-slate-600/30' : 'bg-gray-100 border-gray-300'
              }`}>Consulting</span>
            </div>
          </div>
        </div>
      </section>

      <footer className={`py-8 px-6 border-t transition-colors duration-300 ${
        isDark ? 'border-slate-700/50' : 'border-gray-200'
      }`}>
        <div className={`max-w-6xl mx-auto text-center ${isDark ? 'text-slate-400' : 'text-gray-600'}`}>
          <p>© 2025 Bhavya. Crafting digital experiences one line of code at a time.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
