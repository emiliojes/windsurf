import { BlogPost, FeaturedPost } from "@/types/blog";

export const blogPosts: BlogPost[] = [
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

export const featuredPost: FeaturedPost = {
  id: 0,
  title: "Building Modern Web Applications",
  summary: "A comprehensive guide to building modern, scalable web applications using the latest technologies and best practices. Learn about architecture, performance optimization, and user experience design.",
  thumbnail: "/placeholder-featured.jpg"
};
