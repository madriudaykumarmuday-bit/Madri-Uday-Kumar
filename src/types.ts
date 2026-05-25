/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TopicItem {
  id: string;
  name: string;
}

export interface RoadmapSection {
  title: string;
  description: string;
  topics: TopicItem[];
  color: string;
  icon: string; // lucide icon identifier
}

export interface TeamMember {
  name: string;
  role: string;
  phone: string;
  email: string;
  avatar: string;
  highlights: string[];
}

export interface LiveDeploymentEvent {
  id: string;
  location: string;
  project: string;
  status: "success" | "sync" | "live";
  latency: number;
  timestamp: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface JoinRequest {
  fullName: string;
  email: string;
  phone: string;
  courseSelected: string;
  experienceLevel: string;
  whyInterested: string;
}

// Full curriculum data matching M Uday Kumar's flyer
export const CURRICULUM_DATA: RoadmapSection[] = [
  {
    title: "Aptitude Roadmap",
    description: "Master quantitative analysis and logical calculation skills for competitive scaling and problem-solving.",
    color: "from-blue-600 to-cyan-500",
    icon: "Calculator",
    topics: [
      { id: "apt-01", name: "Number System" },
      { id: "apt-02", name: "Simplification" },
      { id: "apt-03", name: "Percentage" },
      { id: "apt-04", name: "Profit & Loss" },
      { id: "apt-05", name: "Ratio & Proportion" },
      { id: "apt-06", name: "Average" },
      { id: "apt-07", name: "Time & Work" },
      { id: "apt-08", name: "Time, Speed & Distance" },
      { id: "apt-09", name: "Simple & Compound Interest" },
      { id: "apt-10", name: "Data Interpretation" },
      { id: "apt-11", name: "Mensuration" },
      { id: "apt-12", name: "Probability" },
      { id: "apt-13", name: "Partnership" },
      { id: "apt-14", name: "Mixture & Alligation" },
      { id: "apt-15", name: "Permutation & Combination" }
    ]
  },
  {
    title: "Reasoning Roadmap",
    description: "Develop sharp logical reasoning, pattern recognition, and structural thinking capabilities.",
    color: "from-amber-500 to-orange-600",
    icon: "Brain",
    topics: [
      { id: "reas-01", name: "Alphabet Series" },
      { id: "reas-02", name: "Number Series" },
      { id: "reas-03", name: "Coding - Decoding" },
      { id: "reas-04", name: "Blood Relations" },
      { id: "reas-05", name: "Direction Sense" },
      { id: "reas-06", name: "Syllogism" },
      { id: "reas-07", name: "Inequality" },
      { id: "reas-08", name: "Statement - Arguments" },
      { id: "reas-09", name: "Statement - Assumptions" },
      { id: "reas-10", name: "Statement - Conclusions" },
      { id: "reas-11", name: "Venn Diagrams" },
      { id: "reas-12", name: "Puzzle" },
      { id: "reas-13", name: "Seating Arrangement" },
      { id: "reas-14", name: "Order & Ranking" },
      { id: "reas-15", name: "Data Sufficiency" }
    ]
  },
  {
    title: "Frontend Development Roadmap",
    description: "Craft pixel-perfect user experiences, interactive apps, and globally deployed production environments.",
    color: "from-emerald-500 to-teal-600",
    icon: "CodeXml",
    topics: [
      { id: "front-01", name: "HTML5 Structure" },
      { id: "front-02", name: "CSS3 Styling & Grid" },
      { id: "front-03", name: "JavaScript (ES6+) Core" },
      { id: "front-04", name: "DOM Manipulation & Events" },
      { id: "front-05", name: "Responsive Web Design" },
      { id: "front-06", name: "Bootstrap 5 & Tailwind" },
      { id: "front-07", name: "Git & GitHub Workflows" },
      { id: "front-08", name: "JavaScript Projects" },
      { id: "front-09", name: "Live Production Projects" },
      { id: "front-10", name: "Deployment (Netlify / Vercel)" }
    ]
  },
  {
    title: "Full Stack Development Roadmap",
    description: "Architect high-performance backends, secure relational & NoSQL databases, and deploy global dockerized containers with cloud monitoring.",
    color: "from-indigo-600 to-violet-500",
    icon: "Server",
    topics: [
      { id: "full-01", name: "Node.js Core & Async V8 Runtime" },
      { id: "full-02", name: "Express.js REST API Design" },
      { id: "full-03", name: "SQL vs NoSQL Schemas (Postgres/MongoDB)" },
      { id: "full-04", name: "Database Relationships & Indexing" },
      { id: "full-05", name: "ORM Modeling with Prisma & Mongoose" },
      { id: "full-06", name: "Real-time Sync with Socket.IO" },
      { id: "full-07", name: "Token Authentication (JWT / OAuth)" },
      { id: "full-08", name: "Docker Containerization & Multi-stage Builds" },
      { id: "full-09", name: "CI/CD Orchestration (GitHub Actions)" },
      { id: "full-10", name: "Cloud Scaling & Global Deploypoints (GCP / AWS)" }
    ]
  }
];

export const MOCK_CITIES = [
  { name: "Singapore", lat: 1.3521, lon: 103.8198, x: 74, y: 64 },
  { name: "Frankfurt", lat: 50.1109, lon: 8.6821, x: 48, y: 39 },
  { name: "Bangalore", lat: 12.9716, lon: 77.5946, x: 67, y: 55 },
  { name: "New York", lat: 40.7128, lon: -74.006, x: 26, y: 41 },
  { name: "London", lat: 51.5074, lon: -0.1278, x: 46, y: 36 },
  { name: "Sydney", lat: -33.8688, lon: 151.2093, x: 86, y: 79 },
  { name: "Tokyo", lat: 35.6762, lon: 139.6503, x: 81, y: 46 },
  { name: "San Francisco", lat: 37.7749, lon: -122.4194, x: 16, y: 42 },
  { name: "Mumbai", lat: 19.076, lon: 72.8777, x: 65, y: 53 },
  { name: "Cape Town", lat: -33.9249, lon: 18.4241, x: 53, y: 75 }
];
