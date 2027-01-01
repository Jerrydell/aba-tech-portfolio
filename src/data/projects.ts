export type Project = { slug: string; title: string; summary: string; status?: string; tech: string[]; image: string; url?: string };

// Put a Cloudinary URL in `image` when a screenshot is ready. Empty = placeholder.
export const projects: Project[] = [
  { slug: "tarkwa-robotic-hub", title: "Tarkwa Robotic Hub", summary: "Robotics lessons, quizzes, projects and collaborative learning.", status: "In development", tech: ["Next.js", "Supabase"], image: "" },
  { slug: "studyhub", title: "StudyHub", summary: "A learning platform concept for study resources, collaboration and learning tools.", status: "In development", tech: ["Python", "Flask"], image: "" },
  { slug: "ultra-data-hub", title: "Ultra Data Hub", summary: "A web application concept for a digital data reselling service.", status: "Concept", tech: [], image: "" },
  { slug: "motion-design", title: "ABA-TECH motion design video", summary: "A cinematic promo for the ABA-TECH brand.", tech: ["Remotion", "TypeScript"], image: "" },
];
