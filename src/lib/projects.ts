import superteamLogo from "@/assets/Superteamin.jpg";
import turbineLogo from "@/assets/Turbine.webp";
import wormholeBlack from "@/assets/wormhole-black.webp";
import stellarLogo from "@/assets/stellarLogo.png";
import zcashLogo from "@/assets/zcashLogo.png";

export type Involvement = {
  id: string;
  index: string;
  period: string;
  title: string;
  role: string;
  description: string;
  tags: string[];
  logo?: string;
  logoDark?: string;
  /** Short text shown in the logo tile when no logo image is set. */
  mark?: string;
  link?: string;
};

export type Project = {
  id: string;
  index: string;
  title: string;
  status: string;
  description: string;
  tags: string[];
  github: string;
  live?: {
    url: string;
    label: string;
  };
  featured?: boolean;
};

export const involvements: Involvement[] = [
  {
    id: "superteam",
    index: "01",
    period: "Mar 2025 — Present",
    title: "Member — Superteam India",
    role: "Ecosystem Growth",
    description:
      "Contributing across hackathons, ecosystem initiatives, and community-driven collaboration within the Solana ecosystem.",
    tags: ["Community", "Solana", "Hackathons", "Ecosystem"],
    logo: superteamLogo,
  },
  {
    id: "wormhole",
    index: "02",
    period: "Oct 2025 — Present",
    title: "Fellow — Wormhole Foundation",
    role: "Protocol Research",
    description:
      "Exploring interoperability systems, cross-chain infrastructure, and protocol ecosystems through collaborative research and experimentation.",
    tags: ["Infrastructure", "Cross-chain", "Research", "Protocols"],
    logo: wormholeBlack,
  },
  {
    id: "turbine",
    index: "03",
    period: "Oct 2025 — Dec 2025",
    title: "Research — Solana Turbine",
    role: "System Engineering",
    description:
      "Studied Solana’s infrastructure architecture, validator communication systems, and SIMDs as part of Cohort 3.",
    tags: ["Research", "SIMDs", "Solana", "Infrastructure"],
    logo: turbineLogo,
  },
  {
  id: "stellar",
  index: "04",
  period: "Jun 2026 — Present",
  title: "Ambassador — Stellar India",
  role: "Ecosystem Growth",
  description:
    "Supporting ecosystem expansion through developer education, community initiatives, and builder-focused programs within Stellar’s open financial network.",
  tags: ["Stellar", "Ecosystem", "Community", "Education"],
  logo: stellarLogo,
},
  {
    id: "zcash",
    index: "05",
    period: "Dec 2026 — Present",
    title: "Ambassador — Zcash India Community Clubs",
    role: "Ecosystem Growth",
    description:
      "Leading a local club under the Zcash India Community Clubs program, helping more people understand financial privacy and contribute to the Zcash ecosystem through sessions, meetups, and builder programs.",
    tags: ["Zcash", "Privacy", "Community", "Education"],
    logo: zcashLogo,
  },
];

export const projects: Project[] = [
  {
    id: "epic",
    index: "01",
    title: "EPIC",
    status: "Public Beta · v0.6.3",
    description:
      "A semantic security analyzer for smart contracts, built Soroban-first with Solana Anchor alongside. It models each entrypoint as a control-flow graph in SSA form and proves whether an authorization check guards every path to the state it protects, with a witness path for every bypass.",
    tags: ["Security", "Soroban", "Solana", "Static Analysis"],
    github: "https://github.com/epic-sec/epic",
    live: {
      url: "https://crates.io/crates/epic",
      label: "Crates.io",
    },
    featured: true,
  },
  {
    id: "syn8x",
    index: "02",
    title: "syn8x",
    status: "Active Build",
    description:
      "A systems-focused collective exploring decentralized infrastructure, developer tooling, and AI-native coordination across emerging protocol ecosystems.",
    tags: ["Web3", "Infrastructure", "Protocols", "AI Systems"],
    github: "https://github.com/akxh5/syn8x-terminal-web",
    live: {
      url: "https://syn8x.vercel.app",
      label: "Agency",
    },
  },
  {
    id: "oper8a",
    index: "03",
    title: "Oper8a",
    status: "Finished · v0",
    description:
      "A duplicate-awareness and monitoring system designed to reduce redundant downloads and optimize storage workflows through proactive detection, browser interception, and SHA256-based file analysis.",
    tags: ["Monitoring", "SHA256", "Infrastructure", "Systems"],
    github: "https://github.com/akxh5/oper8a",
    live: {
      url: "https://oper8a.up.railway.app/",
      label: "Live For Institutions",
    },
  },
  {
    id: "terraledger",
    index: "04",
    title: "TerraLedger",
    status: "Currently Building",
    description:
      "A validator-backed ownership protocol on Solana designed to create portable and auditable land ownership records through IPFS anchoring, validator attestations, and dispute-aware governance systems.",
    tags: ["Solana", "IPFS", "Governance", "Infrastructure"],
    github: "https://github.com/akxh5/terraledger.solana",
    live: {
      url: "https://terraledger-waitlist.vercel.app/",
      label: "Waitlist",
    },
  },
  {
  id: "akshansh-experience",
  index: "05",
  title: "The Akshansh Experience",
  status: "Published",
  description:
    "A digital poetry and storytelling platform built around curated collections, editorial sequencing, and immersive reading experiences. Designed as an exploration of memory, emotion, and interface design.",
  tags: ["Design", "Writing", "Editorial", "Experience"],
  github: "https://github.com/akxh5/the-akshansh-experience",
  live: {
    url: "https://the-akshansh-experience.vercel.app",
    label: "Read & Feel",
  },
}
];
