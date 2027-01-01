export type Project = { slug: string; title: string; summary: string; details: string; status?: string; tech: string[]; images: string[]; url?: string };

// Add local paths or Cloudinary URLs to `images`. Empty = placeholder. Add `url` for a live link.
const p = (name: string) => `/images/projects/${name}.jpg`;

export const projects: Project[] = [
  { slug: "tarkwa-robotic-hub", title: "Tarkwa Robotic Hub", status: "In development", tech: ["Next.js", "Supabase"],
    summary: "A robotics learning platform for my school club.",
    details: "Brings robotics lessons, quizzes, projects and collaborative learning into one place for Tarkwa Senior High School, with a student dashboard that tracks progress.",
    images: [p("robotic-1"), p("robotic-2")] },
  { slug: "studyhub", title: "StudyHub", tech: ["Python", "Flask", "Gemini"],
    summary: "A study platform with subjects, notes and AI help.",
    details: "Students organise notes by subject and use an AI assistant to summarise, quiz and explain them. It also has AI note generation and study groups.",
    images: [p("studyhub-1"), p("studyhub-2"), p("studyhub-4"), p("studyhub-3")] },
  { slug: "ultra-data-hub", title: "Ultra Data Hub", status: "Concept", tech: [],
    summary: "A web application concept for reselling digital data.",
    details: "A concept for a digital data selling service. Screenshots will be added as it takes shape.", images: [] },
  { slug: "motion-design", title: "ABA-TECH motion design video", tech: ["Remotion", "TypeScript"],
    summary: "A cinematic promo for the ABA-TECH brand.",
    details: "A motion design piece that introduces ABA-TECH, built with code.", images: [] },
];
