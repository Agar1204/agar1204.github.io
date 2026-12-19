import type { Entry } from "./types";
export const experience: Entry[] = [
  {
    organization: "BMW",
    role: "Software Engineering Intern",
    start: "Jan 2027",
    end: "May 2027",
    logo: "bmw.png",
    location: "Mountain View, CA",
    team: "Intelligent Car Team",
    incoming: true,
  },
  {
    organization: "Birchstore",
    role: "Software Engineering Intern",
    start: "May 2026",
    end: "Sep 2026",
    logo: "birch.png",
    location: "Bellevue, WA",
    overview:
      "I independently designed and developed Birchstore’s initial mobile app using React Native. I also improved mobile web performance, reducing FCP and LCP by 50%, and built a multi-stage web-scraping pipeline for Birchstore’s universal baby registry.",
    details: [
      {
        heading: "Mobile Application Development",
        paragraphs: [
          "I owned the development of Birchstore’s mobile application from initial product requirements through internal testing. I authored product requirements documents (PRDs) and technical design documents, designed the application’s user interface, and developed its core functionality, including product discovery, shopping, checkout, account management, and research articles.",
          "I integrated Shopify’s Storefront and Customer Account APIs to support shopping and account management. I also wrote GraphQL queries to filter and sort products on the shop page by category, availability, and sales ranking. For authentication, I implemented OAuth 2.0 with PKCE and OpenID Connect, supporting third-party sign-in through Google, Apple, Facebook, and Shop.",
          "Following my internship, the engineering team continued development on the application and released it on the App Store.",
        ],
      },
      {
        heading: "Web Performance Optimization",
        paragraphs: [
          "I improved Birchstore’s average mobile Lighthouse performance score by roughly 30 points and reduced both First Contentful Paint (FCP) and Largest Contentful Paint (LCP) by 50%. I achieved these improvements through responsive image delivery, resource caching, compression, lazy loading, and deferred JavaScript execution.",
        ],
      },
      {
        heading: "Web-Scraping Pipeline",
        paragraphs: [
          "I developed a multi-stage web-scraping pipeline in TypeScript that enabled parents to add products from external retailers to their baby registries simply by providing a product URL.",
          "The pipeline prioritized structured product data from Shopify storefronts before falling back to a custom web scraper. It used third-party APIs, like BrightData and ScrapingDog for popular retailers like Amazon, Target, and Walmart. I also configured a daily cronjob on Cloudflare Workers to refresh prices and availability for existing registry items.",
        ],
      },
    ],
  },
];
