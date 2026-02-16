import { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
      <div className="bg-gray-200 aspect-square flex items-center justify-center">
        <span className="text-gray-500">Proyecto {project.id}</span>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-900">{project.title}</h3>
      </div>
    </div>
  );
}
