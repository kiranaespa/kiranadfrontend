export interface PortofolioItem {
   id: number;
   name: string;
   image: string;
   description: string;
   category: string
}


export const arrayPorto: PortofolioItem[] = [
  {
    id: 1,
    name: "Korean drama addict",
    image: "/drakor.jpg",
    description: "I enjoy exploring various genres of Korean dramas to understand different storytelling techniques and cultural nuances.",
    category: "my hoby"
  },
  {
    id: 2,
    name: "Reading",
    image: "/buku.jpg",
    description: "Deeply passionate about reading books on self-improvement and technical documentation to broaden my horizons.",
    category: "my hoby"
  },
  {
    id: 3,
    name: "Nest.js",
    image: "/nestjs.jpg",
    description: "Experienced in building scalable and efficient server-side applications using the Nest.js framework.",
    category: "my project"
  },
  {
    id: 4,
    name: "Next.js",
    category: "my project",
    image: "/nextjs.jpg",
    description: "Specializing in developing high-performance web applications with server-side rendering using Next.js."
  }
 ]