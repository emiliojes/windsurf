import { BlogPost } from "@/types/blog";
import { blogPosts } from "@/lib/data/blog-posts";

export function getAllBlogPosts(): BlogPost[] {
  return blogPosts;
}

export function getBlogPostById(id: number): BlogPost | undefined {
  return blogPosts.find(post => post.id === id);
}

export function getRelatedPosts(currentId: number, limit: number = 3): BlogPost[] {
  return blogPosts.filter(post => post.id !== currentId).slice(0, limit);
}
