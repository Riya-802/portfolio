import { useEffect, useState, useRef } from 'react';

// Custom hook for mouse tracking radial gradient highlight
function useMouseGlow() {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handleMouseMove = (e) => {
      setCoords({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  return coords;
}

// Typing effect hook for rotating headers
function useTypingEffect(words, speed = 80, delay = 2500) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), delay);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? speed / 2 : speed);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, words, speed, delay]);

  return words[index].substring(0, subIndex);
}

// Projects Data
const projects = [
  {
    title: 'PasteIt - Digital Notepad',
    description: 'A web application that allows users to create, format, and share notes or code snippets quickly. Built to support instantaneous loading and sharing.',
    category: 'fullstack',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    image: '/assets/pasteit.png',
    deployUrl: 'https://web-production-a6194.up.railway.app',
    githubUrl: 'https://github.com/riya-pradhan'
  },
  {
    title: 'DineConnect - Restaurant Booking & Delivery',
    description: 'A full-stack restaurant booking & delivery platform with real-time tracking, Razorpay payments integration, and an analytics dashboard for menu management.',
    category: 'fullstack',
    tech: ['React.js', 'Redux Toolkit', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'Twilio'],
    image: '/assets/dineconnect.png',
    deployUrl: '',
    githubUrl: 'https://github.com/riya-pradhan'
  },
  {
    title: 'Gamified-College Learning Platform',
    description: 'A gamified college learning portal containing quests, XP achievements, custom level badges, student leaderboards, and interactive mentorship flows.',
    category: 'fullstack',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Redis', 'Socket.IO', 'JWT'],
    image: '/assets/gamified_learning.png',
    deployUrl: '',
    githubUrl: 'https://github.com/riya-pradhan'
  },
  {
    title: 'TBSL Corporate Chatbot',
    description: 'Designed and developed an automated Chatbot solution for Tata Bluescope to manage customer queries and streamline internal employee requests.',
    category: 'ai',
    tech: ['Python', 'NLP', 'Flask', 'NLTK', 'Chatbot API'],
    image: '',
    deployUrl: '',
    githubUrl: 'https://github.com/riya-pradhan'
  },
  {
    title: 'AI Face Attendance System',
    description: 'Built a smart attendance tracker using OpenCV, DeepFace, Flask, and TensorFlow for real-time face matching and automated CSV logs reporting.',
    category: 'ai',
    tech: ['Python', 'OpenCV', 'DeepFace', 'Flask', 'TensorFlow'],
    image: '',
    deployUrl: '',
    githubUrl: 'https://github.com/riya-pradhan'
  },
  {
    title: 'Smart Blind Stick',
    description: 'Arduino Uno based assistive device featuring ultrasonic obstacle detection, voice module warning, and safety alerts for visually impaired users.',
    category: 'iot',
    tech: ['Arduino Uno', 'Ultrasonic Sensors', 'Buzzer', 'Microcontroller'],
    image: '',
    deployUrl: '',
    githubUrl: 'https://github.com/riya-pradhan'
  },
  {
    title: 'Home Security Alarm System',
    description: 'Designed an Arduino-powered home alarm system utilizing PIR motion sensors, alarm buzzer elements, and safety trip triggers.',
    category: 'iot',
    tech: ['Arduino Uno', 'PIR Motion Sensor', 'Buzzer', 'Embedded Systems'],
    image: '',
    deployUrl: '',
    githubUrl: 'https://github.com/riya-pradhan'
  }
];

export default function App() {
  const coords = useMouseGlow();
  const typingText = useTypingEffect([
    'AI Developer',
    'Full-Stack Developer',
    '4th Year Computer Science Student'
  ]);

  // UI state
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [filter, setFilter] = useState('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [scrollWidth, setScrollWidth] = useState('0%');

  // Contact form state
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [formErrors, setFormErrors] = useState({});
  const [formStatus, setFormStatus] = useState('idle'); // idle, submitting, success

  // Terminal state
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalHistory, setTerminalHistory] = useState([
    { text: 'Riya Pradhan Terminal [Version 1.0.4]', isOutput: true },
    { text: 'Type "help" to view a list of available commands.', isOutput: true },
    { text: '', isOutput: true }
  ]);
  const terminalBodyRef = useRef(null);

  // Sync scroll indicator
  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      setScrollWidth(`${scrolled}%`);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync Dark/Light theme with document element
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
    } else {
      root.classList.remove('light');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Scroll terminal to bottom
  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [terminalHistory]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Filter projects
  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter((p) => p.category === filter);

  // Handle contact form submission
  const handleContactSubmit = (e) => {
    e.preventDefault();
    const errors = {};
    if (!contactForm.name.trim()) errors.name = 'Name is required';
    if (!contactForm.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(contactForm.email)) {
      errors.email = 'Email is invalid';
    }
    if (!contactForm.message.trim()) errors.message = 'Message is required';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setFormStatus('submitting');

    // Simulate sending message
    setTimeout(() => {
      setFormStatus('success');
      setContactForm({ name: '', email: '', message: '' });
    }, 1200);
  };

  // Terminal commands interpreter
  const executeCommand = (cmdText) => {
    const trimmedCmd = cmdText.trim().toLowerCase();
    let responseText = '';
    let isError = false;

    if (trimmedCmd === '') return;

    // Add input command line to history
    const historyEntry = { text: trimmedCmd, isInput: true };
    
    switch (trimmedCmd) {
      case 'help':
        responseText = 'Available commands:\n' +
          '  about       - Detailed biography\n' +
          '  skills      - Lists core technical stack\n' +
          '  experience  - Direct industry training records\n' +
          '  projects    - Showcases highlighted developments\n' +
          '  cv          - Opens printable resume document\n' +
          '  contact     - View direct contact parameters\n' +
          '  theme       - Toggles theme styles between light/dark\n' +
          '  clear       - Clears screen history';
        break;
      case 'about':
        responseText = 'Riya Pradhan | AI & Full-Stack Developer\n' +
          '--------------------------------------------\n' +
          'Pursuing B-Tech in Computer Science & Engineering at GIFT Autonomous College (BPUT).\n' +
          'Passionate about Computer Vision, NLP integrations, full-stack applications, and embedded IoT.';
        break;
      case 'skills':
        responseText = 'Languages: Python, JavaScript\n' +
          'Frontend: HTML5, CSS3, React.js\n' +
          'Backend: Node.js, Express.js\n' +
          'Database: MongoDB, Redis\n' +
          'Tools: Git, GitHub, Postman, Rest APIs';
        break;
      case 'experience':
        responseText = 'Internships Undertaken:\n' +
          '1. Tata Bluescope (May-June 2025) - Industrial Training\n' +
          '   Role: Developer Intern. Created Chatbot solutions & enterprise app utilities.\n' +
          '2. Web Bocket Pvt Ltd (July 2024) - Web Developer Intern\n' +
          '   Role: UI/UX Integrator. Designed responsive UI layouts and integrated REST API protocols.';
        break;
      case 'projects':
        responseText = 'Featured Projects:\n' +
          '  - PasteIt (Digital Notepad) -> Deploy link: https://web-production-a6194.up.railway.app\n' +
          '  - DineConnect (Restaurant Delivery) -> React, Node.js, Socket.IO\n' +
          '  - Gamified-College Learning Platform -> React, Node.js, JWT, Redis\n' +
          '  - TBSL Corporate Chatbot -> Python, Flask, NLP\n' +
          '  - AI Face Attendance Tracker -> TensorFlow, OpenCV, DeepFace';
        break;
      case 'cv':
        setIsResumeOpen(true);
        responseText = 'Opening interactive Resume Modal... Done.';
        break;
      case 'contact':
        responseText = 'Contact Options:\n' +
          '  Email: riyapradha1021@gmail.com\n' +
          '  Alt Email: riyap2023@gift.edu.in\n' +
          '  Mobile: +91 9931808670\n' +
          '  LinkedIn: https://www.linkedin.com/in/riya-pradhan-b7a6b5352';
        break;
      case 'theme':
        setTheme((prev) => {
          const next = prev === 'dark' ? 'light' : 'dark';
          responseText = `Theme updated to ${next.toUpperCase()}.`;
          return next;
        });
        break;
      case 'clear':
        setTerminalHistory([]);
        return;
      default:
        responseText = `Command not recognized: "${trimmedCmd}". Type "help" to view options.`;
        isError = true;
    }

    setTerminalHistory((prev) => [
      ...prev,
      historyEntry,
      { text: responseText, isOutput: true, isError }
    ]);
  };

  return (
    <div className={`page-shell ${theme}`}>
      {/* Scroll indicator */}
      <div className="scroll-progress" style={{ width: scrollWidth }}></div>

      {/* Mouse Radial Gradient Tracker */}
      <div 
        className="mouse-glow" 
        style={{ left: `${coords.x}px`, top: `${coords.y}px` }}
      ></div>

      {/* Header & Navigation */}
      <nav className="navbar">
        <a href="#" className="logo">
          Riya<span>.</span>
        </a>

        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#terminal">Terminal</a></li>
          <li><a href="#achievements">Achievements</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <div className="nav-actions">
          <button onClick={toggleTheme} className="theme-toggle-btn" aria-label="Toggle Theme">
            {theme === 'dark' ? (
              /* Sun Icon */
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
              </svg>
            ) : (
              /* Moon Icon */
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
            )}
          </button>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="hamburger-btn" aria-label="Toggle Menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {mobileMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </>
              ) : (
                <>
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Nav Menu */}
      <ul className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`}>
        <li><a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a></li>
        <li><a href="#skills" onClick={() => setMobileMenuOpen(false)}>Skills</a></li>
        <li><a href="#experience" onClick={() => setMobileMenuOpen(false)}>Experience</a></li>
        <li><a href="#projects" onClick={() => setMobileMenuOpen(false)}>Projects</a></li>
        <li><a href="#terminal" onClick={() => setMobileMenuOpen(false)}>Terminal</a></li>
        <li><a href="#achievements" onClick={() => setMobileMenuOpen(false)}>Achievements</a></li>
        <li><a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a></li>
      </ul>

      {/* Hero Section */}
      <header className="hero">
        <div className="hero-content">
          <div className="badge-student">
            ⚡ 4th Year CSE Student
            <span className="college-tag">GIFT Autonomous College</span>
          </div>
          
          <h1 className="hero-title">
            Hi, I’m <span>Riya Pradhan</span>
          </h1>

          <h2>
            I am a <span style={{ color: 'var(--accent-secondary)' }}>{typingText}</span>
            <span style={{ animation: 'blink 1s steps(1) infinite' }}>|</span>
          </h2>

          <p className="hero-subtitle">
            Aspiring AI and MERN Stack Developer with hands-on experience in developing full-stack web applications, AI-driven solutions, and modern software systems using React.js, Node.js, Express.js, MongoDB, and Python.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '4px'}}>
                <circle cx="12" cy="12" r="10"></circle>
                <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
              </svg>
              View Projects
            </a>
            <button onClick={() => setIsResumeOpen(true)} className="btn btn-secondary">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '4px'}}>
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
              View Resume
            </button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="avatar-wrapper">
            <img src="/assets/riya_photo.jpg" alt="Riya Pradhan Portrait" className="avatar-image" />
          </div>
        </div>
      </header>

      {/* About Me Section */}
      <section className="section" id="about">
        <div className="section-header">
          <span className="section-tagline">Introduction</span>
          <h2 className="section-title">About Me</h2>
        </div>

        <div className="about-grid">
          <div className="about-info">
            <div className="about-card">
              <p style={{marginBottom: '14px'}}>
                I am a graduating B-Tech Computer Science student with a passionate drive for full-stack engineering 
                and machine learning. I enjoy tackling the challenge of building complex software backends, and making 
                highly interactive, premium user interfaces.
              </p>
              <p style={{marginBottom: '14px'}}>
                During my studies, I have completed internship projects in full-stack web architectures and automated chatbots, 
                gaining valuable collaborative experience. 
              </p>
              <p>
                My ultimate career goal is to start my career as a Web Developer in the IT industry, working on real-world projects. 
                I focus on continuous learning, self-improvement, and organizational growth.
              </p>
            </div>
          </div>

          <div className="stat-grid">
            <div className="stat-card">
              <div className="stat-num">2</div>
              <div className="stat-label">Internships Done</div>
            </div>
            <div className="stat-card">
              <div className="stat-num">4+</div>
              <div className="stat-label">NPTEL Certifications</div>
            </div>
            <div className="stat-card">
              <div className="stat-num">7+</div>
              <div className="stat-label">Completed Projects</div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Technical Skills */}
      <section className="section" id="skills">
        <div className="section-header">
          <span className="section-tagline">Core Competencies</span>
          <h2 className="section-title">Technical Skills</h2>
        </div>

        <div className="skills-container">
          <div className="skills-category">
            <h3>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6"></polyline>
                <polyline points="8 6 2 12 8 18"></polyline>
              </svg>
              Languages
            </h3>
            <div className="skill-list">
              <span className="skill-tag">Python</span>
              <span className="skill-tag">JavaScript (ES6+)</span>
              <span className="skill-tag">C++</span>
              <span className="skill-tag">HTML5 / CSS3</span>
            </div>
          </div>

          <div className="skills-category">
            <h3>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                <line x1="8" y1="21" x2="16" y2="21"></line>
                <line x1="12" y1="17" x2="12" y2="21"></line>
              </svg>
              Frontend Frameworks
            </h3>
            <div className="skill-list">
              <span className="skill-tag">React.js</span>
              <span className="skill-tag">Redux Toolkit</span>
              <span className="skill-tag">Responsive Web Design</span>
              <span className="skill-tag">Vanilla CSS / Flexbox</span>
            </div>
          </div>

          <div className="skills-category">
            <h3>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
              </svg>
              Backend & Databases
            </h3>
            <div className="skill-list">
              <span className="skill-tag">Node.js</span>
              <span className="skill-tag">Express.js</span>
              <span className="skill-tag">Flask (Python)</span>
              <span className="skill-tag">MongoDB</span>
              <span className="skill-tag">Redis</span>
            </div>
          </div>

          <div className="skills-category">
            <h3>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
              </svg>
              Tools & APIs
            </h3>
            <div className="skill-list">
              <span className="skill-tag">Git & GitHub</span>
              <span className="skill-tag">REST APIs</span>
              <span className="skill-tag">Postman</span>
              <span className="skill-tag">Arduino / IoT</span>
              <span className="skill-tag">Socket.IO</span>
            </div>
          </div>
        </div>
      </section>

      {/* Experience / Timeline */}
      <section className="section" id="experience">
        <div className="section-header">
          <span className="section-tagline">Professional Internships</span>
          <h2 className="section-title">Work Experience</h2>
        </div>

        <div className="experience-timeline">
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-card">
              <div className="timeline-header">
                <div>
                  <h3 className="timeline-role">Industrial Training Intern</h3>
                  <div className="timeline-company">Tata Bluescope, Jamshedpur</div>
                </div>
                <span className="timeline-duration">May 2025 – June 2025</span>
              </div>
              <p style={{fontSize: '0.95rem', color: 'var(--text-muted)'}}>
                Acquired hands-on experience in enterprise application development and corporate IT solutions 
                through structured technical training.
              </p>
              <ul className="timeline-outcomes">
                <li>Designed and developed a TBSL Chatbot to automate employee and client queries.</li>
                <li>Worked in a team to build server architectures supporting automated workflows.</li>
              </ul>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-card">
              <div className="timeline-header">
                <div>
                  <h3 className="timeline-role">Web Development Intern</h3>
                  <div className="timeline-company">Web Bocket Pvt. Ltd., Bhubaneswar</div>
                </div>
                <span className="timeline-duration">July 2024 – July 2024</span>
              </div>
              <p style={{fontSize: '0.95rem', color: 'var(--text-muted)'}}>
                Worked on creating mobile-first web designs and learning advanced frontend development integrations.
              </p>
              <ul className="timeline-outcomes">
                <li>Developed and maintained responsive web applications using HTML5, CSS3, and JavaScript.</li>
                <li>Built and styled responsive UI components and integrated REST API points.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section" id="projects">
        <div className="section-header">
          <span className="section-tagline">My Works</span>
          <h2 className="section-title">Featured Projects</h2>
        </div>

        {/* Filter Bar */}
        <div className="projects-filter-bar">
          <button onClick={() => setFilter('all')} className={`filter-btn ${filter === 'all' ? 'active' : ''}`}>All</button>
          <button onClick={() => setFilter('fullstack')} className={`filter-btn ${filter === 'fullstack' ? 'active' : ''}`}>Web & Full-Stack</button>
          <button onClick={() => setFilter('ai')} className={`filter-btn ${filter === 'ai' ? 'active' : ''}`}>AI & Chatbots</button>
          <button onClick={() => setFilter('iot')} className={`filter-btn ${filter === 'iot' ? 'active' : ''}`}>IoT & Hardware</button>
        </div>

        {/* Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project, idx) => (
            <article key={idx} className="project-card-v2">
              <div className="project-image-box">
                {project.image ? (
                  <img src={project.image} alt={project.title} />
                ) : (
                  <div className="project-image-fallback">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="16 18 22 12 16 6"></polyline>
                      <polyline points="8 6 2 12 8 18"></polyline>
                    </svg>
                  </div>
                )}
              </div>
              
              <div className="project-content">
                <span className="project-cat-tag">{project.category === 'fullstack' ? 'Full Stack' : project.category === 'ai' ? 'Artificial Intelligence' : 'IoT & Hardware'}</span>
                <div className="project-title-box">
                  <h3>{project.title}</h3>
                </div>
                <p className="project-desc">{project.description}</p>
                
                <div className="project-tech-tags">
                  {project.tech.map((t, tIdx) => (
                    <span key={tIdx} className="project-tech-tag">{t}</span>
                  ))}
                </div>

                <div className="project-links">
                  {project.deployUrl && (
                    <a href={project.deployUrl} target="_blank" rel="noopener noreferrer" className="project-link primary-link">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                        <polyline points="15 3 21 3 21 9"></polyline>
                        <line x1="10" y1="14" x2="21" y2="3"></line>
                      </svg>
                      Live Demo
                    </a>
                  )}
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="project-link">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                    </svg>
                    Source Code
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Command Line Terminal */}
      <section className="section" id="terminal">
        <div className="section-header">
          <span className="section-tagline">Console Sandbox</span>
          <h2 className="section-title">Interactive Terminal</h2>
        </div>

        <div className="terminal-window">
          <div className="terminal-header">
            <div className="terminal-buttons">
              <span className="terminal-btn t-red"></span>
              <span className="terminal-btn t-yellow"></span>
              <span className="terminal-btn t-green"></span>
            </div>
            <div className="terminal-title">visitor@riya-pradhan: ~</div>
            <div style={{width: '36px'}}></div>
          </div>

          <div className="terminal-body" ref={terminalBodyRef}>
            {terminalHistory.map((line, lIdx) => {
              if (line.isInput) {
                return (
                  <div key={lIdx} className="terminal-line">
                    <span className="t-prompt">visitor@riya-pradhan:~$</span> <span className="terminal-output-text">{line.text}</span>
                  </div>
                );
              }
              return (
                <div key={lIdx} className={`terminal-line ${line.isError ? 'terminal-error' : 'terminal-output-text'}`}>
                  {line.text}
                </div>
              );
            })}

            <div className="terminal-prompt-line">
              <span className="t-prompt">visitor@riya-pradhan:~$</span>
              <input 
                type="text" 
                className="t-input" 
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    executeCommand(terminalInput);
                    setTerminalInput('');
                  }
                }}
                placeholder="Type help..."
                aria-label="Terminal Input"
              />
            </div>
          </div>
        </div>

        <div className="terminal-shortcuts-box">
          <button onClick={() => executeCommand('about')} className="terminal-shortcut-btn">about</button>
          <button onClick={() => executeCommand('skills')} className="terminal-shortcut-btn">skills</button>
          <button onClick={() => executeCommand('experience')} className="terminal-shortcut-btn">experience</button>
          <button onClick={() => executeCommand('projects')} className="terminal-shortcut-btn">projects</button>
          <button onClick={() => executeCommand('cv')} className="terminal-shortcut-btn">cv</button>
          <button onClick={() => executeCommand('contact')} className="terminal-shortcut-btn">contact</button>
          <button onClick={() => executeCommand('clear')} className="terminal-shortcut-btn">clear</button>
        </div>
      </section>

      {/* Achievements / Certifications */}
      <section className="section" id="achievements">
        <div className="section-header">
          <span className="section-tagline">Academic Milestones</span>
          <h2 className="section-title">Certifications & Achievements</h2>
        </div>

        <div className="achievements-grid">
          <div className="achievement-card-v2">
            <div className="achievement-icon-box">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="7"></circle>
                <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
              </svg>
            </div>
            <div className="achievement-details">
              <div className="achievement-title">Human Computer Interaction</div>
              <div className="achievement-score">Elite recognition (Score: 90%)</div>
              <div className="achievement-issuer">NPTEL Course (IIIT Delhi, 2026)</div>
            </div>
          </div>

          <div className="achievement-card-v2">
            <div className="achievement-icon-box">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="7"></circle>
                <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
              </svg>
            </div>
            <div className="achievement-details">
              <div className="achievement-title">Affective Computing</div>
              <div className="achievement-score">Elite recognition (Score: 64%)</div>
              <div className="achievement-issuer">NPTEL Course (IIIT Delhi, 2025)</div>
            </div>
          </div>

          <div className="achievement-card-v2">
            <div className="achievement-icon-box">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="7"></circle>
                <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
              </svg>
            </div>
            <div className="achievement-details">
              <div className="achievement-title">Industry 4.0 and Industrial IoT</div>
              <div className="achievement-score">Elite recognition (Score: 61%)</div>
              <div className="achievement-issuer">NPTEL Course (IIT Kharagpur, 2024)</div>
            </div>
          </div>

          <div className="achievement-card-v2">
            <div className="achievement-icon-box">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
              </svg>
            </div>
            <div className="achievement-details">
              <div className="achievement-title">Node.js + Express.js + MongoDB</div>
              <div className="achievement-score">Professional Certification</div>
              <div className="achievement-issuer">KnowledgeGate Academy</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section" id="contact">
        <div className="section-header">
          <span className="section-tagline">Communication</span>
          <h2 className="section-title">Contact Me</h2>
        </div>

        <div className="contact-grid">
          <div className="contact-info-cards">
            <div className="contact-card-item">
              <div className="contact-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </div>
              <div className="contact-card-text">
                <p>Email Addresses</p>
                <p style={{fontSize: '0.95rem'}}><a href="mailto:riyapradha1021@gmail.com">riyapradha1021@gmail.com</a></p>
                <p style={{fontSize: '0.85rem', opacity: 0.7}}><a href="mailto:riyap2023@gift.edu.in">riyap2023@gift.edu.in</a></p>
              </div>
            </div>

            <div className="contact-card-item">
              <div className="contact-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
              </div>
              <div className="contact-card-text">
                <p>Mobile Number</p>
                <p>+91 9931808670</p>
              </div>
            </div>

            <div className="contact-card-item">
              <div className="contact-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </div>
              <div className="contact-card-text">
                <p>LinkedIn Profile</p>
                <p style={{fontSize: '0.9rem'}}><a href="https://www.linkedin.com/in/riya-pradhan-b7a6b5352" target="_blank" rel="noopener noreferrer">riya-pradhan-b7a6b5352</a></p>
              </div>
            </div>
          </div>

          <div className="contact-form-box">
            {formStatus === 'success' ? (
              <div className="form-success-alert">
                <p>⚡ Message Sent Successfully!</p>
                <p style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>Thank you for reaching out, Riya will get back to you shortly.</p>
                <button onClick={() => setFormStatus('idle')} className="btn btn-secondary" style={{width: 'fit-content', margin: '10px auto 0'}}>Send Another</button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  />
                  {formErrors.name && <span className="form-error">{formErrors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  />
                  {formErrors.email && <span className="form-error">{formErrors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea 
                    id="message" 
                    rows="4" 
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  ></textarea>
                  {formErrors.message && <span className="form-error">{formErrors.message}</span>}
                </div>

                <div style={{display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px'}}>
                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    disabled={formStatus === 'submitting'}
                  >
                    {formStatus === 'submitting' ? 'Sending Message...' : 'Send Message'}
                  </button>

                  <a 
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=riyapradha1021@gmail.com&su=Inquiry%20from%20Portfolio&body=Hi%20Riya," 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn btn-secondary"
                    style={{justifyContent: 'center'}}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '4px'}}>
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                    Email Direct via Gmail
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Riya Pradhan. All rights reserved. Pursuing B-Tech at GIFT Autonomous College.</p>
      </footer>

      {/* Interactive Resume CV Modal */}
      {isResumeOpen && (
        <div className="resume-modal-overlay" onClick={() => setIsResumeOpen(false)}>
          <div className="resume-modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="resume-modal-header">
              <h2>Riya Pradhan CV</h2>
              <div className="resume-actions-group">
                <button onClick={() => window.print()} className="btn btn-primary" style={{padding: '8px 16px', borderRadius: '8px', fontSize: '0.9rem'}}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '4px'}}>
                    <polyline points="6 9 6 2 18 2 18 9"></polyline>
                    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
                    <rect x="6" y="14" width="12" height="8"></rect>
                  </svg>
                  Print / Save PDF
                </button>
                <button onClick={() => setIsResumeOpen(false)} className="close-modal-btn" aria-label="Close Modal">&times;</button>
              </div>
            </div>

            <div className="resume-modal-body">
              <div className="cv-sheet">
                <div className="cv-header-grid">
                  <div className="cv-title-box">
                    <h1>Riya Pradhan</h1>
                    <div className="cv-subtitle">AI Developer & Full-Stack Web Developer</div>
                    <div className="cv-contact-details">
                      <p>Address: Somaraidih, Chakradharpur, Jharkhand, 833102</p>
                      <p>Mob No: +91 9931808670</p>
                      <p>Email: <a href="mailto:riyapradha1021@gmail.com">riyapradha1021@gmail.com</a> | <a href="mailto:riyap2023@gift.edu.in">riyap2023@gift.edu.in</a></p>
                      <p>LinkedIn: <a href="https://www.linkedin.com/in/riya-pradhan-b7a6b5352" target="_blank" rel="noopener noreferrer">https://www.linkedin.com/in/riya-pradhan-b7a6b5352</a></p>
                    </div>
                  </div>
                  
                  <div className="cv-photo-box">
                    <img src="/assets/riya_photo.jpg" alt="Riya Pradhan Portrait" />
                  </div>
                </div>

                <div className="cv-section">
                  <h3 className="cv-section-title">Career Objective</h3>
                  <p className="cv-objective-text">
                    To start my career as a Web Developer in the IT industry, working on real-world projects. 
                    Focused on continuous learning, self-improvement, and organizational growth.
                  </p>
                </div>

                <div className="cv-section">
                  <h3 className="cv-section-title">Educational Qualifications</h3>
                  <div className="cv-education-list">
                    <div className="cv-education-item">
                      <div className="cv-edu-meta">
                        <span>Pursuing B-Tech in Computer Science and Engineering</span>
                      </div>
                      <div className="cv-edu-details">
                        GIFT Autonomous College, affiliated to Biju Patnaik University of Technology (BPUT)
                      </div>
                    </div>
                    
                    <div className="cv-education-item">
                      <div className="cv-edu-meta">
                        <span>Completed Intermediate (JAC Board)</span>
                        <span>Jharkhand</span>
                      </div>
                      <div className="cv-edu-details">
                        Jawaharlal Nehru College, Chakradharpur
                      </div>
                    </div>

                    <div className="cv-education-item">
                      <div className="cv-edu-meta">
                        <span>Completed Matriculation (ICSE Board)</span>
                        <span>Chakradharpur</span>
                      </div>
                      <div className="cv-edu-details">
                        S.E. Rly Mixed Higher Secondary School (E/M)
                      </div>
                    </div>
                  </div>
                </div>

                <div className="cv-section">
                  <h3 className="cv-section-title">Technical Skills</h3>
                  <div className="cv-skills-grid">
                    <div className="cv-skill-item"><strong>Programming Languages:</strong> Python, JavaScript</div>
                    <div className="cv-skill-item"><strong>Frontend Development:</strong> HTML5, CSS3, React.js</div>
                    <div className="cv-skill-item"><strong>Backend Development:</strong> Node.js, Express.js</div>
                    <div className="cv-skill-item"><strong>Databases:</strong> MongoDB</div>
                    <div className="cv-skill-item"><strong>Tools & APIs:</strong> Git, GitHub, Postman, Rest APIs</div>
                  </div>
                </div>

                <div className="cv-section">
                  <h3 className="cv-section-title">SIPs Undertaken (Internships)</h3>
                  
                  <div className="cv-internship-item">
                    <div className="cv-intern-meta">
                      <span>Internship on Industrial Training</span>
                      <span>Tata Bluescope, Jamshedpur</span>
                    </div>
                    <div className="cv-intern-duration">Duration: 31 days (26th May 2025 – 26th June 2025)</div>
                    <ul className="cv-intern-outcomes">
                      <li>Acquired hands-on experience in enterprise application development and IT solutions through structured technical training.</li>
                      <li>Designed and developed a TBSL Chatbot to automate employee and client queries.</li>
                    </ul>
                  </div>

                  <div className="cv-internship-item">
                    <div className="cv-intern-meta">
                      <span>Internship on Web Development</span>
                      <span>Web Bocket Pvt. Ltd., Bhubaneswar</span>
                    </div>
                    <div className="cv-intern-duration">Duration: 31 days (1st July 2024 – 31st July 2024)</div>
                    <ul className="cv-intern-outcomes">
                      <li>Developed and maintained responsive web applications using HTML5, CSS, and JavaScript.</li>
                      <li>Built and styled responsive UI components and integrated APIs.</li>
                    </ul>
                  </div>
                </div>

                <div className="cv-section">
                  <h3 className="cv-section-title">Projects</h3>
                  <div className="cv-project-item">
                    <div className="cv-project-meta">
                      <span>DineConnect - Full Stack Restaurant Booking & Delivery</span>
                      <span className="cv-project-tech">React, Redux, Node.js, Express, MongoDB</span>
                    </div>
                    <p className="cv-project-desc">
                      Built a restaurant platform with real-time tracking, Razorpay payment processing, and dashboard panel for menu management.
                    </p>
                  </div>

                  <div className="cv-project-item">
                    <div className="cv-project-meta">
                      <span>Gamified-College Learning Platform</span>
                      <span className="cv-project-tech">React, Node.js, Express, MongoDB, Redis, JWT</span>
                    </div>
                    <p className="cv-project-desc">
                      Developed learning ecosystem involving badges, XP levels, student quests, leaderboards, and mentorship connections.
                    </p>
                  </div>

                  <div className="cv-project-item">
                    <div className="cv-project-meta">
                      <span>PasteIt - Digital Notepad</span>
                      <span className="cv-project-tech">React.js, Node.js, Express.js, MongoDB</span>
                    </div>
                    <p className="cv-project-desc">
                      Designed and launched a quick notepad web app for saving text and code snippets with live sync and sharing support.
                    </p>
                  </div>
                </div>

                <div className="cv-section">
                  <h3 className="cv-section-title">Achievements</h3>
                  <div className="cv-achievement-item">
                    Cleared multiple <strong>NPTEL certifications</strong> with Elite recognition:
                    <ul className="cv-achievement-sublist">
                      <li>Human Computer Interaction (IIIT Delhi, 2026) with a score of <strong>90%</strong></li>
                      <li>Affective Computing (IIIT Delhi, 2025) with a score of <strong>64%</strong></li>
                      <li>Introduction to Industry 4.0 and Industrial Internet of Things (IIT Kharagpur, 2024) with a score of <strong>61%</strong></li>
                    </ul>
                  </div>
                  <div className="cv-achievement-item">
                    <strong>Node.js + Express.js + MongoDB Certification</strong> – KnowledgeGate
                  </div>
                </div>

                <div className="cv-section">
                  <h3 className="cv-section-title">Personal Details</h3>
                  <div className="cv-personal-details-grid">
                    <div className="cv-personal-field"><strong>Father’s Name:</strong> Mr. Ashish Kumar Pradhan</div>
                    <div className="cv-personal-field"><strong>Mother’s Name:</strong> Mrs. Sabitri Pradhan</div>
                    <div className="cv-personal-field"><strong>Nationality:</strong> Indian</div>
                    <div className="cv-personal-field"><strong>Date of Birth:</strong> 07-05-2005</div>
                    <div className="cv-personal-field"><strong>Gender:</strong> Female</div>
                    <div className="cv-personal-field"><strong>Languages:</strong> English, Hindi, and Odia</div>
                    <div className="cv-personal-field"><strong>Strengths:</strong> Interpersonal Skills, Teamwork & Collaboration</div>
                    <div className="cv-personal-field"><strong>Hobbies:</strong> Fashion Designing, Crafting</div>
                  </div>
                </div>

                <p className="cv-declaration">
                  I hereby declare that the above information is true to my knowledge and I shall be liable for any misinformation.
                </p>

                <div className="cv-footer-signatures">
                  <span>Date: June 20, 2026</span>
                  <span>Signature: Riya Pradhan</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}