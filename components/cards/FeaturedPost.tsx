import Link from "next/link";
import { FeaturedPost as FeaturedPostType } from "@/types/blog";

interface FeaturedPostProps {
  post: FeaturedPostType;
}

export default function FeaturedPost({ post }: FeaturedPostProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="bg-gray-200 aspect-video rounded-lg mb-4 flex items-center justify-center">
        <span className="text-gray-500">Imagen destacada</span>
      </div>
      <h3 className="text-2xl font-bold text-gray-900 mb-3">{post.title}</h3>
      <p className="text-gray-600 mb-4 leading-relaxed">{post.summary}</p>
      <Link 
        href={`/blog/${post.id}`} 
        className="inline-block bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors"
      >
        Leer más
      </Link>
    </div>
  );
}
