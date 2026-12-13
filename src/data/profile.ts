import type { Profile } from "./types";
import headshot from "../assets/headshot.webp";
export const profile: Profile = {
  name: "Rishi Agarwal",
  portrait: headshot,
  about: [
    "Hi! I’m an MS Computer Science student at UCLA. Previously, I studied Computer Science and Data Science at UW-Madison, where I helped develop a benchmark for evaluating LLM web agents on complex navigation tasks and explored deep learning methods for stellarator coil optimization in nuclear fusion research. In January 2027, I’ll be joining BMW as a software engineering intern on the Intelligent Car Team!",
    "My technical interests span full-stack development, ML engineering, inference engineering, agentic systems, and AI interpretability. I’m particularly fascinated by how intelligent systems work under the hood, from understanding and evaluating model behavior to designing reliable agent architectures and enabling efficient inference. I’m always looking to deepen my understanding of emerging AI technologies, tackle interesting engineering problems, and learn from those working at the frontier. If you share any of these interests, feel free to reach out!",
  ],
  contacts: [
    {
      label: "Email",
      icon: "email",
      href: "mailto:rishiagarwal1217@gmail.com",
    },
    {
      label: "GitHub",
      icon: "github",
      href: "https://github.com/Agar1204",
    },
    {
      label: "LinkedIn",
      icon: "linkedin",
      href: "https://www.linkedin.com/in/rishiagarwal3/",
    },
    {
      label: "Scholar",
      icon: "scholar",
      href: "https://scholar.google.com/citations?hl=en&user=w1RnSAMAAAAJ",
    },
  ],
  updated: "Dec 12, 2026",
};
