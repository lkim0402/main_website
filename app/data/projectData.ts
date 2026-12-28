import { ProjectType } from "../../types/ProjectTypes";

// src/projectsData.ts
type Link = {
  name: string;
  url: string;
};

export type ProjectStruct = {
  src: string;
  title: string;
  date: string;
  type: ProjectType[]; // categories = ['All', 'AI/ML', 'Games', 'Web/App'];
  links?: Link[];
  skills: string;
  explanation: string[];
  objectPosition?: string;
};

export const projectData: ProjectStruct[] = [
  // ReMind
  {
    src: "/project/remind.gif",
    title: "ReMind",
    date: "Oct 2026",
    type: [ProjectType.AI, ProjectType.Robotics],
    links: [
      {
        name: "github",
        url: "https://github.com/remind-dubhacks/dubhacks-2026",
      },
      {
        name: "devpost",
        url: "https://dev.to/lkim0402/remind-a-talking-memory-game-companion-with-a-robot-arm-574l",
      },
      {
        name: "yt",
        url: "https://www.youtube.com/watch?v=g9GPV6Mq0zw",
      },
    ],
    skills: "Gemini Live, Backboard, Tool calling, Robotics (SO-101)",
    explanation: [
      "Built ReMind with a 4-person team, a voice companion that guides people with memory loss through memory games using a robot arm. Combined a real-time, tool-calling agent (Gemini Live, Backboard long-term memory) with an SO-101 pick-and-place policy trained from teleoperated demos, winning 2nd Place in the Perceptron Robotics Track and Best Use of Backboard at DubHacks 2026.",
    ],
    objectPosition: "center",
  },
  // agent teamflow
  {
    src: "/project/resolve-demo.gif",
    title: "Agent Teamflow",
    date: "May 2026",
    type: [ProjectType.AI, ProjectType.AI_NATIVE],
    links: [
      {
        name: "github",
        url: "https://github.com/lkim0402/agent-teamflow",
      },
      {
        name: "blog",
        url: "https://www.leejunkim.com/case-studies/agent-teamflow",
      },
    ],
    skills: "Claude Code, Git Worktrees, GitLab API, Shell",
    explanation: [
      "Built a multi-agent Claude Code workflow for a 2-person engineering team using isolated Git worktrees for parallel feature development. Developed 10+ custom skills and commands for context-sharing and task orchestration, and automated GitLab integration for branch creation, MR generation, and pre-merge checks — reducing per-feature shipping overhead to a single command.",
    ],
    objectPosition: "left top",
  },
  // sonocraftar
  {
    src: "/project/sonocraftar.gif",
    title: "SonocraftAR",
    date: "Aug 2025",
    type: [ProjectType.AI, ProjectType.Research],

    links: [
      {
        name: "arxiv paper",
        url: "https://arxiv.org/abs/2508.17597",
      },
    ],
    skills: "Unity/C#, GPT API, HoloLens2, Python",
    explanation: [
      "Developed SonoCraftAR, an AR HoloLens system that enables DHH users to author personalized shape-based visualizations. Implemented real-time audio processing and script generation/compilation in Unity/C#, GPT API (4o); Designed a multi-agent AI pipeline, delegating specific tasks (e.g., prompt enhancement, code generation, code checker).",
      "Co-authored and published a workshop paper at ISMAR IDEATExR 2025.",
    ],
  },
  // Mopl
  {
    src: "/project/mopl.gif",
    title: "Mopl",
    date: "Dec 2025",
    type: [ProjectType.Software],
    links: [
      {
        name: "github",
        url: "https://github.com/sb04-mopl-team2/sb04-mopl-team2",
      },
    ],
    skills:
      "Spring Boot/Java, PostgreSQL, AWS (RDS,S3,ECR/ECS, OpenSearch), Kafka, Redis, GitHub Actions, Docker",
    explanation: [
      "Led development of a content curation platform for media and playlists within a 6-person team. Built real-time chat with WebSocket/STOMP and resolved distributed session issues using Redis Pub/Sub; Boosted performance by migrating watcher count updates to Redis, significantly reducing DB load.",
      "Improved search response times by 15% through refactoring QueryDSL to OpenSearch and JMeter testing.",
    ],
  },
  // MoNew
  {
    src: "/project/monew.gif",
    title: "MoNew",
    date: "Aug 2025",
    type: [ProjectType.Software],

    links: [
      {
        name: "github",
        url: "https://github.com/sb04-team02/sb04-MoNew-team02",
      },
    ],
    skills:
      "Spring Boot (Java), PostgreSQL, MongoDB, Docker, AWS (S3, RDS, ECS/ECR), Github Actions",
    explanation: [
      "Built an AWS news community platform with a team of 6. Implemented async user tracking (Spring Events, MongoTemplate) and a read-only MongoDB model. Automated nightly S3 backups with Spring Batch. Engineered a CI/CD pipeline (GitHub Actions, Docker, ECS), reducing deployment time by 95%. Provisioned supporting AWS infrastructure (IAM, RDS, S3).",
    ],
  },
  // findex
  // {
  //   src: "/project/findex.gif",
  //   title: "Findex",
  //   date: "June 2025",
  //   type: [ProjectType.Software],

  //   links: [
  //     {
  //       name: "github",
  //       url: "https://github.com/Sprint-team-3/sb4-findex-team3",
  //     },
  //   ],
  //   skills: "Spring Boot (Java), PostgreSQL, Spring Data JPA, Open API",
  //   explanation: [
  //     "Led a 5-person team to engineer a financial analysis dashboard. Developed core backend APIs for tracking index performance, moving averages, and rankings. Optimized data processing by implementing a Java sliding window algorithm and complex PostgreSQL queries (aggregations, window functions), significantly reducing query latency.",
  //   ],
  // },

  //crown of persuasion
  {
    src: "/project/crown.gif",
    title: "Crown of Persuasion",
    date: "Jan 2025",
    type: [ProjectType.Game],
    links: [
      { name: "itch.io", url: "https://aki-bread.itch.io/crown-of-persuasion" },
    ],
    skills: "Unity (C#), Procreate / Clip Studio Paint",
    explanation: [
      "Developed a dialogue-driven visual novel where you play as a sentient crown choosing a kingdom’s ruler based on persuasive arguments; leads to 3 different endings & routes. Implemented an event-driven system and the core game mechanics. Made in ~two weeks for the Pirate Game Jam 2025 with a team of 3.",
    ],
  },

  // ImpactEdu
  // {
  //   src: "/project/ImpactEdu.gif",
  //   title: "ImpactEducation Website",
  //   date: "Nov 2025",
  //   type: [ProjectType.Web],

  //   links: [
  //     {
  //       name: "webpage",
  //       url: "https://www.impactedu.org/en",
  //     },
  //   ],
  //   skills: "React, Tailwind(CSS), NextJS",
  //   explanation: [
  //     "Built the main user-facing pages for ImpactEducation with React and Tailwind CSS. Added English–Korean language support through a localization library and ensured consistent, responsive design across platforms.",
  //   ],
  // },

  // bingenius
  {
    src: "/project/bingenius.png",
    title: "BinGenius",
    date: "Jan 2024",
    type: [ProjectType.AI],

    links: [
      {
        name: "github",
        url: "https://github.com/lkim0402/BinGenius?tab=readme-ov-file",
      },
    ],
    skills: "TensorFlow (Python), HuggingFace, React, CSS/HTML/JS, Vercel",
    explanation: [
      "Developed a CNN model for trash classification, fine-tuned on ~5000 images from HuggingFace with VGG16, deployed via a Flask web interface with HTML/CSS, achieving 75% accuracy and winning 3rd place in the EduHacks hackathon 2025 with a team of 4.",
    ],
  },
];
