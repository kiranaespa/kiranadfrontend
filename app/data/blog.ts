export interface BlogPost {
   id: number;
   title: string;
   slug: string;
   date: string;
   excerpt: string;
   content: string;
 }
  export const blogPosts: BlogPost[] = [
   {
     id: 1,
     title: "Getting Started with Next.js",
     slug: "getting-started-with-nextjs",
     date: "2024-03-15",
     excerpt: "Learn the basics of Next.js and start building your first app.",
     content: `
     Next.js is a powerful React framework that makes it easy to build server-side rendered and statically generated web applications.


     Key Features of Next.js:


     - Server-Side Rendering (SSR)
     - Static Site Generation (SSG)
     - File-based Routing
     - API Routes


     In this tutorial, we'll walk through the process of setting up a Next.js project and creating your first pages.
   `
   },


   {
  id: 2,
  title: "Why I'm a Korean Drama Addict",
  slug: "korean-drama-addict",
  date: "2024-03-21",
  excerpt: "Exploring the emotional depth and beautiful storytelling of K-Dramas.",
  content: `
    Watching Korean dramas is more than just a hobby; it's a way to explore different 
    perspectives, cultures, and emotional storytelling. From heart-wrenching melodramas 
    to uplifting rom-coms, K-Dramas have a unique way of connecting with viewers. 
    Here are the things that make me a true addict:
    
      1. Exceptional storytelling and plot twists
      2. High-quality cinematography and aesthetic visuals
      3. Deep emotional connection with characters
      4. Beautifully composed Original Soundtracks (OST)
      5. Exploring Korean culture and traditions
      6. Relatable life lessons and moral values
      7. Masterful acting performances
      8. Unique genre combinations (e.g., Thriller-Romance)
      9. The sense of community among international fans
      10. Perfect escapism after a long day of coding
  `
   },
];
