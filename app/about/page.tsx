interface Project {
  id: number;
  title: string;
  image: string;
}

interface Talk {
  id: number;
  title: string;
  summary: string;
  thumbnail: string;
}

export default function About() {
  const projects: Project[] = [
    {
      id: 1,
      title: "E-commerce Platform",
      image: "/placeholder-project-1.jpg"
    },
    {
      id: 2,
      title: "Task Management App",
      image: "/placeholder-project-2.jpg"
    },
    {
      id: 3,
      title: "Portfolio Website",
      image: "/placeholder-project-3.jpg"
    },
    {
      id: 4,
      title: "Social Media Dashboard",
      image: "/placeholder-project-4.jpg"
    }
  ];

  const talks: Talk[] = [
    {
      id: 1,
      title: "Modern Web Development with Next.js",
      summary: "Una charla sobre las mejores prácticas y patrones de diseño para construir aplicaciones web modernas usando Next.js y React.",
      thumbnail: "/placeholder-talk-1.jpg"
    },
    {
      id: 2,
      title: "TypeScript: From Basics to Advanced",
      summary: "Explorando TypeScript desde los conceptos fundamentales hasta técnicas avanzadas para mejorar la calidad del código.",
      thumbnail: "/placeholder-talk-2.jpg"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-gray-900">MiLogo</div>
            <div className="flex gap-6">
              <a href="/" className="text-gray-700 hover:text-gray-900">Home</a>
              <a href="/about" className="text-gray-700 hover:text-gray-900">About</a>
              <a href="/blog" className="text-gray-700 hover:text-gray-900">Blog</a>
            </div>
          </div>
        </nav>
      </header>

      <main className="flex-1 bg-white">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-gray-50 rounded-lg p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="flex justify-center">
                <div className="bg-gray-300 w-64 h-64 rounded-full flex items-center justify-center">
                  <span className="text-gray-600">Foto de perfil</span>
                </div>
              </div>
              <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-6">About me</h1>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Soy un desarrollador web apasionado por crear experiencias digitales excepcionales. 
                  Con más de 5 años de experiencia en el desarrollo frontend, me especializo en 
                  tecnologías modernas como React, Next.js y TypeScript.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Mi enfoque se centra en escribir código limpio, mantenible y escalable, siempre 
                  buscando las mejores prácticas y patrones de diseño.
                </p>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Me encanta compartir conocimientos con la comunidad y contribuir a proyectos 
                  de código abierto. Cuando no estoy programando, disfruto aprender nuevas 
                  tecnologías y explorar tendencias en desarrollo web.
                </p>
                <a 
                  href="mailto:contact@example.com" 
                  className="inline-block bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors"
                >
                  Contactar
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Projects</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {projects.map((project) => (
                <div key={project.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                  <div className="bg-gray-200 aspect-square flex items-center justify-center">
                    <span className="text-gray-500">Proyecto {project.id}</span>
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-gray-900">{project.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Talks</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {talks.map((talk) => (
                <div key={talk.id} className="bg-gray-50 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex flex-col sm:flex-row">
                    <div className="bg-gray-300 w-full sm:w-48 h-48 sm:h-auto flex-shrink-0 flex items-center justify-center">
                      <span className="text-gray-600">Charla {talk.id}</span>
                    </div>
                    <div className="p-6 flex flex-col justify-center">
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{talk.title}</h3>
                      <p className="text-gray-700 leading-relaxed mb-4">{talk.summary}</p>
                      <a 
                        href="#" 
                        className="text-gray-900 font-semibold hover:underline"
                      >
                        Ver charla →
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400">© 2026 MiLogo. Todos los derechos reservados.</p>
            <div className="flex gap-6">
              <a href="https://twitter.com" className="text-gray-400 hover:text-white">Twitter/X</a>
              <a href="https://tiktok.com" className="text-gray-400 hover:text-white">TikTok</a>
              <a href="https://linkedin.com" className="text-gray-400 hover:text-white">Linkedin</a>
              <a href="https://github.com" className="text-gray-400 hover:text-white">Github</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
