import { useState } from 'react'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const skills = {
    Programming: ['HTML', 'CSS', 'JavaScript', 'C++', 'Python', 'SQL', 'PHP'],
    Databases: ['MySQL', 'MongoDB', 'Firebase'],
    Tools: ['Android Studio', 'Visual Studio Code', 'Visual Studio 2022', 'GitHub', 'Figma']
  }

  const projects = [
    {
      name: 'WeFix (FYP)',
      year: '2025',
      description: 'Developed an Android application to locate nearby car and bike mechanics in real-time using maps. Enabled users to contact mechanics instantly from any road location.',
      technologies: ['Android Studio', 'Firebase']
    },
    {
      name: 'Hospital Appointment System',
      year: '2022',
      description: 'Built a web-based system for booking and managing appointments. Integrated SQL database for patient and doctor records.',
      technologies: ['Web Development', 'SQL', 'Database']
    },
    {
      name: 'Hotel Management System',
      year: '2023',
      description: 'Developed a desktop application for reservations, billing, and customer management. Implemented database integration and user-friendly interface.',
      technologies: ['Desktop App', 'Database']
    },
    {
      name: 'Mario Game (Python)',
      year: '2024',
      description: 'Created a 2D platformer using Pygame with collision detection and scoring.',
      technologies: ['Python', 'Pygame']
    }
  ]

  const education = [
    {
      degree: 'Bachelor of Science in Computer Science',
      school: 'ARID Institute of Science, Mandi Bahauddin',
    },
    {
      degree: 'Intermediate (ICS)',
      school: 'Superior College, Malikwal'
    },
    {
      degree: 'Matriculation',
      school: 'SAP Private School, Malikwal'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur border-b border-slate-700 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <a href="#home" className="text-2xl font-bold text-blue-400">
            Ahmad Saeed
          </a>
          <div className="hidden md:flex gap-8">
            <a href="#about" className="hover:text-blue-400 transition">About</a>
            <a href="#skills" className="hover:text-blue-400 transition">Skills</a>
            <a href="#projects" className="hover:text-blue-400 transition">Projects</a>
            <a href="#education" className="hover:text-blue-400 transition">Education</a>
            <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Ahmad Saeed
          </h1>
          <p className="text-2xl text-blue-400 mb-6">
            Aspiring Software Developer
          </p>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Strong foundation in web, desktop, and Android development with hands-on academic project experience and problem-solving skills.
          </p>
          <div className="flex gap-4 justify-center mb-8">
            <a 
              href="https://github.com/AhmadWahlah1" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition"
            >
              GitHub
            </a>
            <a 
              href="https://linkedin.com/in/ahmad-saeed-26030b293" 
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-slate-800/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center">About Me</h2>
          <div className="bg-slate-700/50 p-8 rounded-lg border border-slate-600">
            <p className="text-lg text-gray-300 leading-relaxed">
              I am an aspiring software developer currently in my 6th semester of BSCS at ARID Institute of Science. 
              With a strong foundation in web, desktop, and Android development, I bring hands-on academic project 
              experience and strong problem-solving skills. I am passionate about creating efficient, user-friendly 
              applications and staying updated with the latest technologies.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-700/50 p-6 rounded-lg border border-slate-600">
              <h3 className="text-xl font-bold mb-4">Email</h3>
              <a href="mailto:ahmadwahlah777@gmail.com" className="text-blue-400 hover:text-blue-300">
                ahmadwahlah777@gmail.com
              </a>
            </div>
            <div className="bg-slate-700/50 p-6 rounded-lg border border-slate-600">
              <h3 className="text-xl font-bold mb-4">Phone</h3>
              <a href="tel:+923480141107" className="text-blue-400 hover:text-blue-300">
                +92 3480141107
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 bg-slate-800/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Skills</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="bg-slate-700/50 p-6 rounded-lg border border-slate-600">
                <h3 className="text-xl font-bold mb-4 text-blue-400">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-blue-600/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Projects</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-slate-700/50 p-6 rounded-lg border border-slate-600 hover:border-blue-500 transition">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-blue-400">{project.name}</h3>
                  <span className="text-sm text-gray-400">{project.year}</span>
                </div>
                <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="px-2 py-1 bg-slate-600/50 text-gray-300 rounded text-xs border border-slate-500">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-4 bg-slate-800/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Education</h2>
          <div className="space-y-6 max-w-3xl mx-auto">
            {education.map((edu, index) => (
              <div key={index} className="bg-slate-700/50 p-6 rounded-lg border border-slate-600 hover:border-blue-500 transition">
                <h3 className="text-xl font-bold text-blue-400 mb-2">{edu.degree}</h3>
                <p className="text-gray-300 mb-1">{edu.school}</p>
                {edu.detail && <p className="text-gray-400 text-sm">{edu.detail}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Let's Connect</h2>
          <p className="text-xl text-gray-300 mb-8">Feel free to reach out to me on LinkedIn or GitHub</p>
          <div className="flex gap-4 justify-center">
            <a 
              href="https://github.com/AhmadWahlah1" 
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition border border-slate-600"
            >
              Visit GitHub
            </a>
            <a 
              href="https://linkedin.com/in/ahmad-saeed-26030b293"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition"
            >
              Visit LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700 py-8 px-4 text-center text-gray-400">
        <p>© 2025 Ahmad Saeed. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
