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

export default async function BlogPost() {
  const allPosts = await getPosts();
  const relatedPosts = allPosts.slice(0, 3);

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
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <header className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Building Modern Web Applications
            </h1>
            <div className="flex gap-4 text-sm text-gray-600">
              <time dateTime="2026-02-15">15 de Febrero, 2026</time>
              <span>·</span>
              <span>5 min de lectura</span>
            </div>
          </header>

          <div className="mb-12">
            <div className="bg-gray-200 aspect-video rounded-lg flex items-center justify-center">
              <span className="text-gray-500">Imagen del artículo</span>
            </div>
          </div>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed mb-6">
              En el mundo del desarrollo web moderno, construir aplicaciones escalables y mantenibles 
              requiere un enfoque cuidadoso en la arquitectura, las mejores prácticas y las herramientas 
              adecuadas. Este artículo explora los conceptos fundamentales que todo desarrollador debe conocer.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Arquitectura de Aplicaciones</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              La arquitectura de una aplicación web moderna debe ser flexible y escalable. Utilizando 
              frameworks como Next.js, podemos aprovechar características como el renderizado del lado 
              del servidor (SSR) y la generación de sitios estáticos (SSG) para mejorar el rendimiento 
              y la experiencia del usuario.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Mejores Prácticas</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Implementar TypeScript desde el inicio del proyecto ayuda a prevenir errores y mejora 
              la mantenibilidad del código. Además, el uso de herramientas como ESLint y Prettier 
              asegura que el código sea consistente y fácil de leer.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Optimización de Rendimiento</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              El rendimiento es crucial para la experiencia del usuario. Técnicas como la carga diferida 
              de imágenes, la división de código y el almacenamiento en caché pueden mejorar 
              significativamente los tiempos de carga y la interactividad de tu aplicación.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Conclusión</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Construir aplicaciones web modernas es un proceso continuo de aprendizaje y mejora. 
              Mantente actualizado con las últimas tendencias y herramientas, y siempre prioriza 
              la experiencia del usuario en tus decisiones de desarrollo.
            </p>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <a 
              href="/blog" 
              className="inline-flex items-center text-gray-900 font-semibold hover:underline"
            >
              ← Volver al Blog
            </a>
          </div>
        </article>

        <section className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Posts relacionados</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedPosts.map((post) => (
                <div key={post.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                  <div className="bg-gray-200 aspect-video flex items-center justify-center">
                    <span className="text-gray-500">Miniatura</span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{post.title}</h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">{post.summary}</p>
                    <a 
                      href={`/blog/${post.id}`} 
                      className="text-gray-900 font-semibold hover:underline"
                    >
                      Leer más →
                    </a>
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
