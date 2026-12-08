export type ProductLocalContent = {
  title: string;
  description: string;
  keywords: string[];
  heading: string;
  intro: string;
  guideTitle: string;
  paragraphs: string[];
  faqs: { question: string; answer: string }[];
};

const localContent: Record<string, ProductLocalContent> = {
  "floor-wall-tiles": {
    title: "Best Tiles in Purnia (Purnea) | Floor & Wall Tiles",
    description: "Explore floor, wall, bathroom, kitchen and outdoor tiles at Aravali Marbles in Purnia (Purnea), Bihar. Compare styles, sizes and finishes with local selection support.",
    keywords: ["best tiles in Purnia", "best tiles in Purnea", "floor tiles Purnia", "wall tiles Purnea", "tiles shop Purnia", "tile showroom Purnea"],
    heading: "Floor & Wall Tiles in Purnia (Purnea)",
    intro: "Looking for tiles in Purnia or Purnea? Explore floor and wall tile options for bathrooms, kitchens, living rooms and outdoor spaces at Aravali Marbles.",
    guideTitle: "Find the Right Tiles for Your Purnia Home or Project",
    paragraphs: [
      "Choosing tiles is easier when you compare the room, surface, size, finish and maintenance together. Browse vitrified, porcelain and ceramic floor tile options, decorative wall tiles, bathroom surfaces, kitchen tiles and textured outdoor choices in one collection.",
      "For wet areas, ask about floor grip and coordinated wall finishes. For halls and living rooms, compare tile size, light reflection and the number of joints. For balconies, passages and parking, look for a suitable texture and intended-use rating. Availability, sizes and finishes can vary, so contact our Purnea showroom to confirm current options and get help shortlisting tiles for your space.",
    ],
    faqs: [
      { question: "Where can I find floor and wall tiles in Purnia (Purnea)?", answer: "Aravali Marbles in Purnea offers floor, wall, bathroom, kitchen and outdoor tile options. Contact the showroom to check current designs, sizes and availability." },
      { question: "Which tiles are suitable for bathroom floors?", answer: "Bathroom floors generally need a finish with appropriate grip for wet use. Compare the intended application and maintenance requirements with the showroom team before choosing." },
      { question: "Can I compare tiles for different rooms in one place?", answer: "Yes. Explore floor, wall, kitchen, bathroom and outdoor tile categories in this collection, then contact Aravali Marbles for selection and availability support." },
    ],
  },
  "pipes-fittings": {
    title: "Best Pipes & Fittings in Purnia (Purnea)",
    description: "Find plumbing pipes and fittings in Purnia (Purnea), Bihar. Explore CPVC water-supply and SWR drainage options from available brands at Aravali Marbles.",
    keywords: ["best pipes and fittings in Purnia", "best pipes and fittings in Purnea", "plumbing pipes Purnia", "pipe fittings Purnea", "CPVC pipes Purnia", "SWR pipes Purnea"],
    heading: "Pipes & Fittings in Purnia (Purnea)",
    intro: "Searching for plumbing pipes or fittings in Purnia/Purnea? Explore water-supply and drainage product ranges for homes and commercial projects at Aravali Marbles.",
    guideTitle: "Choose Plumbing Pipes and Fittings for Your Project",
    paragraphs: [
      "A reliable plumbing system depends on selecting pipe material and matching fittings for the application. This collection includes options such as CPVC systems for hot and cold water supply and SWR pipes and fittings for soil, waste and rainwater drainage, subject to current availability.",
      "Before purchasing, confirm the pipe application, sizes, pressure or temperature requirements, connection method and compatibility of fittings with your plumber or project professional. Ask Aravali Marbles in Purnea about current brands, matching components and availability for your plumbing requirement.",
    ],
    faqs: [
      { question: "Where can I buy pipes and fittings in Purnia (Purnea)?", answer: "Aravali Marbles serves customers in Purnea with plumbing pipe and fitting options. Contact the showroom to confirm available brands, sizes and matching components." },
      { question: "What is the difference between CPVC and SWR pipes?", answer: "CPVC systems are commonly used for hot and cold water supply, while SWR systems are designed for soil, waste and rainwater drainage. Confirm the correct specification for your project with a plumbing professional." },
      { question: "How do I choose compatible plumbing fittings?", answer: "Match fittings to the pipe system, material, size and connection method, and follow the project specification. A plumber can verify compatibility before installation." },
    ],
  },
};

export function getProductLocalContent(slug: string, title: string, description: string): ProductLocalContent {
  return localContent[slug] || {
    title: `${title} in Purnea | Aravali Marbles`,
    description: `${description} Explore ${title.toLowerCase()} at Aravali Marbles in Purnea, Bihar. Contact the showroom to confirm current options and availability.`,
    keywords: [`${title} Purnea`, `${title} Purnia`, `best ${title.toLowerCase()} in Purnea`],
    heading: `${title} in Purnea`,
    intro: `Explore ${title.toLowerCase()} for homes and projects in Purnea and nearby areas. Contact Aravali Marbles for product details and current availability.`,
    guideTitle: `${title} for Homes and Projects in Purnea`,
    paragraphs: [
      `Compare ${title.toLowerCase()} options by application, size, finish and project requirements. Review the products in this collection to find a suitable starting point.`,
      `Product specifications and availability can change. Contact Aravali Marbles in Purnea to confirm current options and get help with your project requirements before purchasing.`,
    ],
    faqs: [
      { question: `Where can I find ${title.toLowerCase()} in Purnea?`, answer: `Aravali Marbles in Purnea offers options from the ${title.toLowerCase()} collection. Contact the showroom to confirm current availability.` },
      { question: `How do I choose ${title.toLowerCase()} for my project?`, answer: `Consider the intended application, required specifications, finish and maintenance. Consult your project professional and contact Aravali Marbles for available options.` },
    ],
  };
}
