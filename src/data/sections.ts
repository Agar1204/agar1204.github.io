import { profile } from "./profile";
import { experience } from "./experience";
import { research } from "./research";
import { education } from "./education";
import { webAgents } from "./publications";
export const sections = [
  { id: "about", heading: "About Me", about: profile.about },
  { id: "experience", heading: "Experience", entries: experience },
  { id: "research", heading: "Research", entries: research },
  { id: "publications", heading: "Publications", papers: [webAgents] },
  { id: "education", heading: "Education", entries: education },
];
