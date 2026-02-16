import Link from "next/link";
import { BlogPost } from "@/types/blog";

interface BlogCardProps {
  post: BlogPost;
  variant?: "default" | "compact";
}

export default function BlogCard({ post, variant = "default" }: BlogCardProps) {
  if (variant === "compact") {
    return (
      <div className="bg-white rounded-lg shadow-md p-4 flex gap-4">
        <div className="bg-gray-200 w-24 h-24 rounded flex-shrink-0 flex items-center justify-center">
          <span className="text-gray-500 text-xs">Img</span>
        </div>
        <div className="flex-1">
          <h4 className="text-lg font-bold text-gray-900 mb-2">{post.title}</h4>
          <p className="text-gray-500 text-sm mb-3 leading-relaxed">{post.summary}</p>
          <Link 
            href={`/blog/${post.id}`} 
            className="text-gray-900 font-semibold hover:underline text-sm"
          >
            Leer
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="bg-gray-200 aspect-square flex items-center justify-center">
        <span className="text-gray-500">Miniatura</span>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-3">{post.title}</h3>
        <p className="text-gray-600 mb-4 leading-relaxed">{post.summary}</p>
        <Link 
          href={`/blog/${post.id}`} 
          className="text-gray-900 font-semibold hover:underline"
        >
          Leer
        </Link>
      </div>
    </div>
  );
}
