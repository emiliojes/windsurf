import Link from "next/link";
import { Talk } from "@/types/talk";

interface TalkCardProps {
  talk: Talk;
}

export default function TalkCard({ talk }: TalkCardProps) {
  return (
    <div className="bg-gray-50 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
      <div className="flex flex-col sm:flex-row">
        <div className="bg-gray-300 w-full sm:w-48 h-48 sm:h-auto flex-shrink-0 flex items-center justify-center">
          <span className="text-gray-600">Charla {talk.id}</span>
        </div>
        <div className="p-6 flex flex-col justify-center">
          <h3 className="text-xl font-bold text-gray-900 mb-3">{talk.title}</h3>
          <p className="text-gray-700 leading-relaxed mb-4">{talk.summary}</p>
          <Link 
            href="#" 
            className="text-gray-900 font-semibold hover:underline"
          >
            Ver charla →
          </Link>
        </div>
      </div>
    </div>
  );
}
