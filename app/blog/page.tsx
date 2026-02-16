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
      },
      {
        id: 4,
        title: "React Hooks Deep Dive",
        summary: "Understanding React Hooks and how to use them effectively in your applications.",
        thumbnail: "/placeholder-4.jpg"
      },
      {
        id: 5,
        title: "Web Performance Optimization",
        summary: "Techniques and strategies to optimize your web application performance.",
        thumbnail: "/placeholder-5.jpg"
      },
      {
        id: 6,
        title: "Modern CSS Layouts",
        summary: "Explore modern CSS layout techniques including Grid and Flexbox.",
        thumbnail: "/placeholder-6.jpg"
      }
    ];
  }
}

export default async function Blog() {
  const allPosts = await getPosts();
  const blogPosts = allPosts;
  const featuredPost = allPosts[0] || {
    id: 0,
    title: "Building Modern Web Applications",
    summary: "A comprehensive guide to building modern, scalable web applications using the latest technologies and best practices.",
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

      <main className="flex-1 bg-white">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="bg-gray-200 aspect-video rounded-lg flex items-center justify-center">
              <span className="text-gray-500">Imagen destacada</span>
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{featuredPost.title}</h1>
              <p className="text-gray-700 mb-6 leading-relaxed">
                {featuredPost.summary}
              </p>
              <a 
                href={`/blog/${featuredPost.id}`} 
                className="inline-block bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors"
              >
                Leer más
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {blogPosts.map((post) => (
              <div key={post.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-gray-200 aspect-square flex items-center justify-center">
                  <span className="text-gray-500">Miniatura</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{post.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{post.summary}</p>
                  <a 
                    href={`/blog/${post.id}`} 
                    className="text-gray-900 font-semibold hover:underline"
                  >
                    Leer
                  </a>
                </div>
              </div>
            ))}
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
