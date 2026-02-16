import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400">© 2026 MiLogo. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <Link href="https://twitter.com" className="text-gray-400 hover:text-white" target="_blank" rel="noopener noreferrer">
              Twitter/X
            </Link>
            <Link href="https://tiktok.com" className="text-gray-400 hover:text-white" target="_blank" rel="noopener noreferrer">
              TikTok
            </Link>
            <Link href="https://linkedin.com" className="text-gray-400 hover:text-white" target="_blank" rel="noopener noreferrer">
              Linkedin
            </Link>
            <Link href="https://github.com" className="text-gray-400 hover:text-white" target="_blank" rel="noopener noreferrer">
              Github
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
