interface BlogPost {
  id: number;
  title: string;
  summary: string;
  thumbnail: string;
}

async function getPosts(): Promise<BlogPost[]> {
  try {
    const res = await fetch('http://localhost:3001/posts', {
      cache: 'no-store'
    });
    if (!res.ok) {
      throw new Error('API response not ok');
    }
    return res.json();
  } catch (error) {
    console.error('Failed to fetch posts from API:', error);
    return [
      {
        id: 1,
        title: "Getting Started with Next.js",
        summary: "Learn the basics of Next.js and how to build modern web applications.",
        thumbnail: "/placeholder-1.jpg"
      },
      {
        id: 2,
        title: "TypeScript Best Practices",
        summary: "Discover the best practices for writing clean and maintainable TypeScript code.",
        thumbnail: "/placeholder-2.jpg"
      },
      {
        id: 3,
        title: "Tailwind CSS Tips",
        summary: "Master Tailwind CSS with these essential tips and tricks.",
        thumbnail: "/placeholder-3.jpg"
      }
    ];
  }
}

export default async function Home() {
  const allPosts = await getPosts();
  const blogPosts = allPosts.slice(0, 3);
  const featuredPost = allPosts[0] || {
    id: 0,
    title: "Building Modern Web Applications",
    summary: "A comprehensive guide to building modern, scalable web applications using the latest technologies and best practices. Learn about architecture, performance optimization, and user experience design.",
    thumbnail: "/placeholder-featured.jpg"
  };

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

      <main className="flex-1">
        <section className="bg-white max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bg-gray-200 aspect-square rounded-lg flex items-center justify-center">
              <span className="text-gray-500">Imagen</span>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">About me</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Soy un desarrollador apasionado por crear experiencias web modernas y funcionales. 
                Me especializo en tecnologías como React, Next.js y TypeScript.
              </p>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Con varios años de experiencia en el desarrollo frontend, disfruto construyendo 
                aplicaciones que no solo se ven bien, sino que también ofrecen una excelente 
                experiencia de usuario.
              </p>
              <a 
                href="/about" 
                className="inline-block bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors"
              >
                Ver más
              </a>
            </div>
          </div>
        </section>

        <section className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Blog</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="bg-gray-200 aspect-video rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-gray-500">Imagen destacada</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{featuredPost.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{featuredPost.summary}</p>
                <a 
                  href={`/blog/${featuredPost.id}`} 
                  className="inline-block bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors"
                >
                  Leer más
                </a>
              </div>

              <div className="space-y-4">
                {blogPosts.map((post) => (
                  <div key={post.id} className="bg-white rounded-lg shadow-md p-4 flex gap-4">
                    <div className="bg-gray-200 w-24 h-24 rounded flex-shrink-0 flex items-center justify-center">
                      <span className="text-gray-500 text-xs">Img</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-gray-900 mb-2">{post.title}</h4>
                      <p className="text-gray-500 text-sm mb-3 leading-relaxed">{post.summary}</p>
                      <a 
                        href={`/blog/${post.id}`} 
                        className="text-gray-900 font-semibold hover:underline text-sm"
                      >
                        Leer
                      </a>
                    </div>
                  </div>
                ))}
              </div>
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
