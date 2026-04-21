import './App.css'
import profilePic from './assets/aman pic.jpeg'

// Portfolio Data - From Aman Chaturvedy's Resume
const portfolioData = {
  personal: {
    name: "Aman Chaturvedy",
    title: "Full Stack Developer & ML Enthusiast",
    email: "chaubeyaman2020@gmail.com",
    phone: "+91-7318442020",
    location: "Greater Noida, UP",
    summary: "B.Tech CSE student passionate about web development, scalable application design, and AI/ML. Proficient in Java, Python, and modern web technologies with strong problem-solving skills."
  },
  about: "I'm a Computer Science student at Noida Institute of Engineering and Technology with a strong passion for building impactful technology solutions. I specialize in web development, scalable application design, and machine learning concepts. With expertise in Java, Python, and modern web frameworks, I combine frontend skills with backend development to create robust applications. My interests include Data Structures & Algorithms, system design, and AI/ML applications. I'm committed to continuous learning and solving real-world problems through innovative technology.",
  skills: [
    {
      category: "Programming Languages",
      items: ["Java", "Python", "SQL", "JavaScript", "HTML5", "CSS3"]
    },
    {
      category: "Web Development",
      items: ["React", "Node.js", "FastAPI", "Flask", "Tailwind CSS", "Material-UI", "Bootstrap", "Spring Boot"]
    },
    {
      category: "Data Science & ML",
      items: ["Scikit-learn", "Pandas", "NumPy", "Machine Learning", "Data Preprocessing", "Classification Models", "Random Forest", "Logistic Regression"]
    },
    {
      category: "Tools & Technologies",
      items: ["Git", "GitHub", "VS Code", "AWS", "MySQL", "PowerBI", "Tableau"]
    },
    {
      category: "Core Concepts",
      items: ["OOP", "OS", "DBMS", "Agile Methodology", "Data Structures & Algorithms", "System Design"]
    }
  ],
  experience: [
    {
      id: "1",
      title: "B.Tech CSE Student",
      company: "Noida Institute of Engineering and Technology (NIET)",
      period: "2022 - 2026",
      location: "Greater Noida, UP",
      description: [
        "Pursuing Bachelor of Technology in Computer Science and Engineering",
        "Strong focus on core CS fundamentals including Data Structures, Algorithms, DBMS, and Operating Systems",
        "Developing proficiency in web development frameworks and machine learning applications",
        "Active participation in coding competitions and technical projects",
        "Maintaining consistent academic performance with focus on practical implementations"
      ],
      skills: ["Java", "Python", "Web Development", "Machine Learning", "DSA"],
      achievements: ["Strong academics", "Active learner", "Project developer", "Problem solver"]
    }
  ],
  projects: [
    {
      id: "1",
      title: "Online Quiz Application",
      description: "A comprehensive web-based quiz platform featuring multiple quiz categories, timed quizzes with score tracking, and secure user authentication. Implemented role-based access control and optimized database queries to handle 5,000+ concurrent quiz attempts efficiently.",
      technologies: ["Java", "Spring Boot", "MySQL", "HTML5", "CSS3", "JavaScript", "Bootstrap"],
      features: [
        "Multiple quiz categories",
        "Timed quizzes with real-time tracking",
        "Score management and history",
        "Secure authentication (Spring Security)",
        "Role-based access control",
        "Responsive UI design",
        "Mobile-optimized interface (30% improvement)"
      ],
       github: "https://github.com/amanchaturvedy20/OnlineQuizApplication",
       metrics: "5,000+ concurrent users, 30% mobile improvement"
     },
     {
       id: "2",
       title: "Kidney Disease Prediction System",
      description: "A machine learning-based predictive system for Chronic Kidney Disease (CKD) detection using clinical patient data. Developed with Flask backend, trained classification models, and built an interactive web interface for real-time medical predictions.",
      technologies: ["Python", "Scikit-learn", "Flask", "Pandas", "NumPy", "HTML5", "CSS3", "JavaScript"],
      features: [
        "Clinical data preprocessing",
        "Missing value handling",
        "Feature encoding and scaling",
        "Multiple classification models",
        "Random Forest implementation",
        "Logistic Regression models",
        "Real-time prediction interface",
        "Interactive Flask web application"
      ],
       github: "https://github.com/amanchaturvedy20/Kidney_Disease_predictor_ML_Model",
       metrics: "ML-based prediction system with high accuracy"
     }
   ],
  education: [
    {
      institution: "Noida Institute of Engineering and Technology (NIET)",
      degree: "Bachelor of Technology",
      field: "Computer Science and Engineering",
      year: "2022 - 2026",
      details: "Current CGPA: Strong, Focused on DSA, DBMS, OS, and practical projects"
    },
    {
      institution: "RPM Academy, Gorakhpur",
      degree: "Intermediate (Class 12)",
      field: "Science",
      year: "2020 - 2021",
      details: "Percentage: 91%"
    },
    {
      institution: "RPM Academy, Gorakhpur",
      degree: "High School (Class 10)",
      field: "General",
      year: "2018 - 2019",
      details: "Percentage: 91.8%"
    }
  ],
  certifications: [
    {
      name: "Object-Oriented Programming in Java",
      issuer: "Coursera",
      year: "2023",
      credential: "Verified Credential"
    },
    {
      name: "Java Programming: Arrays, Lists, and Structured Data",
      issuer: "Coursera",
      year: "2023",
      credential: "Verified Credential"
    },
    {
      name: "Introduction to Artificial Intelligence (AI)",
      issuer: "Coursera",
      year: "2024",
      credential: "Verified Credential"
    },
    {
      name: "Python for Data Science, AI & Development",
      issuer: "Coursera",
      year: "2024",
      credential: "Verified Credential"
    }
  ],
  social: {
    linkedin: "https://linkedin.com/in/aman-chaturvedy",
    github: "https://github.com/amanchaturvedy20",
    resume: "/Aman_Resume.pdf"
  }
}

// Navigation Component
function Navigation() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="fixed top-0 w-full bg-gradient-to-b from-slate-900 to-transparent backdrop-blur-md z-50 border-b border-blue-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 group">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent group-hover:from-blue-300 group-hover:to-cyan-300 transition-all duration-300 cursor-pointer">
              {portfolioData.personal.name}
            </h1>
          </div>
          <ul className="hidden md:flex space-x-8">
            {['Home', 'About', 'Skills', 'Experience', 'Projects', 'Contact'].map((item) => (
              <li key={item}>
                <a 
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-gray-300 hover:text-blue-400 transition-colors duration-300 cursor-pointer font-medium"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
          <button
            onClick={() => window.open(portfolioData.social.resume, '_blank')}
            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-blue-500/50"
          >
            Download Resume
          </button>
        </div>
      </div>
    </nav>
  )
}

// Hero Section
function Hero() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="relative min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text */}
          <div className="space-y-8 animate-slide-up">
            <div>
              <p className="text-blue-400 font-semibold text-lg mb-2">Welcome to my portfolio</p>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
                Hi, I'm <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Aman</span>
              </h1>
              <p className="text-2xl md:text-3xl text-gray-300 font-semibold mb-4">
                {portfolioData.personal.title}
              </p>
            </div>

            <p className="text-xl text-gray-400 leading-relaxed">
              {portfolioData.personal.summary}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => scrollToSection('projects')}
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-blue-500/50 transform hover:scale-105"
              >
                View My Work
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="px-8 py-4 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-bold text-lg transition-all duration-300 border border-slate-600 hover:border-blue-500"
              >
                Contact Me
              </button>
            </div>
          </div>

          {/* Right Column - Profile Picture */}
          <div className="flex justify-center md:justify-end animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-3xl blur-2xl opacity-50"></div>
              <img
                src={profilePic}
                alt="Aman Chaturvedy"
                className="relative w-96 h-96 rounded-3xl object-cover border-4 border-slate-800 shadow-2xl transform hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// About Section
function About() {
  return (
    <section id="about" className="py-20 bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              {portfolioData.about}
            </p>
          </div>

          <div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Problem Solving', icon: '🎯' },
                { label: 'Team Player', icon: '👥' },
                { label: 'Innovation', icon: '💡' },
                { label: 'Leadership', icon: '🚀' }
              ].map((item, idx) => (
                <div key={idx} className="bg-gradient-to-br from-slate-800 to-slate-700 p-6 rounded-lg border border-slate-700 hover:border-blue-500 transition-all duration-300 transform hover:scale-105">
                  <p className="text-3xl mb-2">{item.icon}</p>
                  <p className="text-white font-semibold">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

 // Skills Section
function Skills() {
  return (
    <section id="skills" className="py-20 bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {portfolioData.skills.map((skillGroup, idx) => (
            <div key={idx} className="bg-gradient-to-br from-slate-800 to-slate-700 p-8 rounded-xl border border-slate-700 hover:border-blue-500 transition-all duration-300 group hover:shadow-lg hover:shadow-blue-500/20">
              <h3 className="text-xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text mb-6 group-hover:from-blue-300 group-hover:to-cyan-300 transition-all">
                {skillGroup.category}
              </h3>
              <ul className="space-y-3">
                {skillGroup.items.map((skill, i) => (
                  <li key={i} className="flex items-center text-gray-300 hover:text-blue-400 transition-colors group">
                    <span className="w-2 h-2 bg-blue-400 rounded-full mr-3 group-hover:shadow-md group-hover:shadow-blue-400"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Experience Section
function Experience() {
  return (
    <section id="experience" className="py-20 bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Professional Experience</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto"></div>
        </div>

        <div className="space-y-8">
          {portfolioData.experience.map((job, idx) => (
            <div key={job.id} className="bg-gradient-to-r from-slate-800 to-slate-700 p-8 rounded-xl border-l-4 border-l-blue-500 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white">{job.title}</h3>
                  <p className="text-blue-400 font-semibold text-lg">{job.company}</p>
                  {job.location && <p className="text-gray-400 text-sm mt-1">📍 {job.location}</p>}
                </div>
                <p className="text-gray-400 mt-2 md:mt-0">{job.period}</p>
              </div>

              <ul className="space-y-2 mb-6">
                {job.description.map((desc, i) => (
                  <li key={i} className="text-gray-300 flex items-start">
                    <span className="text-blue-400 mr-3 mt-1">▸</span>
                    <span>{desc}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mb-6">
                {job.skills.map((skill, i) => (
                  <span key={i} className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm font-medium border border-blue-500/50">
                    {skill}
                  </span>
                ))}
              </div>

              {job.achievements && (
                <div className="pt-4 border-t border-slate-600 flex flex-wrap gap-3">
                  {job.achievements.map((achievement, i) => (
                    <span key={i} className="text-xs bg-green-500/20 text-green-400 px-3 py-1 rounded-full border border-green-500/50">
                      ✓ {achievement}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Projects Section
function Projects() {
  return (
    <section id="projects" className="py-20 bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {portfolioData.projects.map((project) => (
            <div key={project.id} className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-xl overflow-hidden border border-slate-700 hover:border-blue-500 transition-all duration-300 group hover:shadow-lg hover:shadow-blue-500/20 hover:scale-105 transform">
              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="mb-6">
                  <p className="text-sm text-gray-400 mb-3 font-semibold">Technologies:</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full text-sm font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {project.metrics && (
                  <div className="mb-6 p-4 bg-slate-900/50 rounded-lg border border-slate-600">
                    <p className="text-gray-300 text-sm"><span className="text-blue-400 font-semibold">📊 Metrics:</span> {project.metrics}</p>
                  </div>
                )}

                <div className="flex gap-4">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-semibold transition-colors text-center">
                      GitHub
                    </a>
                  )}
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white rounded-lg font-semibold transition-all text-center">
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Education Section
function Education() {
  return (
    <section id="education" className="py-20 bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Education & Certifications</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {portfolioData.education.map((edu, idx) => (
            <div key={idx} className="bg-gradient-to-br from-slate-800 to-slate-700 p-8 rounded-xl border border-slate-700 hover:border-blue-500 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20">
              <h3 className="text-xl font-bold text-blue-400 mb-2">{edu.field}</h3>
              <p className="text-white font-semibold text-lg">{edu.degree}</p>
              <p className="text-gray-400 mt-2">{edu.institution}</p>
              <p className="text-gray-500 text-sm mt-2">{edu.year}</p>
              {edu.details && <p className="text-gray-400 text-sm mt-3 italic">{edu.details}</p>}
            </div>
          ))}
        </div>

        <div>
          <h3 className="text-2xl font-bold text-white text-center mb-8">Certifications & Credentials</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {portfolioData.certifications.map((cert, idx) => (
              <div key={idx} className="bg-gradient-to-br from-blue-600 to-cyan-600 p-6 rounded-lg text-white text-center font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-105">
                <p className="mb-2">✓ {cert.name}</p>
                <p className="text-sm text-blue-100">{cert.issuer}</p>
                <p className="text-xs text-blue-200 mt-2">{cert.year}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// Contact Section
function Contact() {
  return (
    <section id="contact" className="py-20 bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Get In Touch</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto"></div>
        </div>

        <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
          I'm always open to exciting opportunities and collaborations. Feel free to reach out!
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-12 max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-slate-800 to-slate-700 p-8 rounded-xl border border-slate-700 hover:border-blue-500 transition-all">
            <p className="text-gray-400 text-sm mb-2">EMAIL</p>
            <a href={`mailto:${portfolioData.personal.email}`} className="text-blue-400 text-lg font-semibold hover:text-blue-300 transition-colors">
              {portfolioData.personal.email}
            </a>
          </div>
          <div className="bg-gradient-to-br from-slate-800 to-slate-700 p-8 rounded-xl border border-slate-700 hover:border-blue-500 transition-all">
            <p className="text-gray-400 text-sm mb-2">PHONE</p>
            <a href={`tel:${portfolioData.personal.phone}`} className="text-blue-400 text-lg font-semibold hover:text-blue-300 transition-colors">
              {portfolioData.personal.phone}
            </a>
          </div>
        </div>

        <div className="flex justify-center gap-6">
           {portfolioData.social.linkedin && (
             <a href={portfolioData.social.linkedin} target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white text-xl hover:shadow-lg hover:shadow-blue-500/50 transition-all transform hover:scale-110">
               in
             </a>
           )}
           {portfolioData.social.github && (
             <a href={portfolioData.social.github} target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-gradient-to-br from-slate-700 to-slate-600 rounded-full flex items-center justify-center text-white text-xl hover:shadow-lg hover:shadow-slate-500/50 transition-all transform hover:scale-110">
               GH
             </a>
           )}
           {portfolioData.social.resume && (
             <a href={portfolioData.social.resume} target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white text-xl hover:shadow-lg hover:shadow-green-500/50 transition-all transform hover:scale-110">
               📄
             </a>
           )}
         </div>
      </div>
    </section>
  )
}

// Main App Component
function App() {
  return (
    <div className="bg-slate-950 text-white overflow-x-hidden">
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Contact />
      <footer className="bg-slate-900 border-t border-slate-800 py-8 text-center text-gray-400">
        <p>© 2026 {portfolioData.personal.name}. All rights reserved. Built with React + Vite + Tailwind CSS</p>
      </footer>
    </div>
  )
}

export default App
