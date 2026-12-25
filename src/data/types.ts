import type { ImageMetadata } from "astro";
export interface Profile {
  name: string;
  portrait?: ImageMetadata;
  contacts: {
    label: string;
    icon: "email" | "github" | "linkedin" | "scholar";
    href: string;
  }[];
  about: [string, string];
  updated: string;
}
export interface Publication {
  id: string;
  title: string;
  conference: string;
  conferenceUrl: string;
  venue: string;
  venueUrl: string;
  year: number;
  url: string;
}
export interface DetailSection {
  heading: string;
  paragraphs: string[];
  paper?: Publication;
}
export interface Entry {
  organization: string;
  location?: string;
  role: string;
  start: string;
  end: string;
  expected?: boolean;
  incoming?: boolean;
  logo: string;
  overview?: string;
  workshop?: { label: string; url: string };
  details?: DetailSection[];
}
