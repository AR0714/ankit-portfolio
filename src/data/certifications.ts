export type Certification = {
  id: string;
  title: string;
  issuer: string;
  /** Where the course was taken, when that differs from who issued it. */
  platform?: string;
  /** The Anthropic certificates carry no printed date, so this is the issue month. */
  date: string;
  /** A few lines on what the course covered and what it is worth. */
  description: string;
  /** Short chips listing what it covered. */
  topics: string[];
  /** Path to the certificate PDF in /public. */
  certificate: string;
  /** Public verification page, where the issuer provides one. */
  verifyUrl?: string;
};

export const certifications: Certification[] = [
  {
    id: "ai-fluency",
    title: "AI Fluency: Framework & Foundations",
    issuer: "Anthropic",
    date: "November 2026",
    description:
      "Anthropic's course on working with AI deliberately instead of by trial and error. It is built around four habits — Delegation, Description, Discernment and Diligence — covering what is worth handing to a model, how to describe a task so it can actually be done, how to judge what comes back, and who stays accountable for the result. Developed with University College Cork, Ringling College of Art + Design, Ireland's Higher Education Authority and the National Forum for Teaching and Learning.",
    topics: ["Delegation", "Description", "Discernment", "Diligence"],
    certificate: "/certificates/ai-fluency-framework-and-foundations.pdf",
  },
  {
    id: "claude-api",
    title: "Claude with the Anthropic API",
    issuer: "Anthropic",
    date: "November 2026",
    description:
      "Building with Claude through the API rather than a chat window: the Messages API, system prompts, multi-turn conversations, streaming, tool use and structured output. The same patterns sit behind the Ask Ankit assistant on this site — a server-side route that holds a fixed persona, validates every incoming message and rate-limits the endpoint so a public chat box cannot be turned into someone else's free model.",
    topics: ["Messages API", "System prompts", "Tool use", "Streaming"],
    certificate: "/certificates/claude-with-the-anthropic-api.pdf",
  },
  {
    id: "mcp",
    title: "Introduction to Model Context Protocol",
    issuer: "Anthropic",
    date: "November 2026",
    description:
      "MCP is the open standard for connecting a model to real tools and data: servers expose resources, tools and prompts over one protocol instead of a bespoke integration per application. The course covers how clients and servers talk to each other and how to build a server of your own. This is the piece that turns a chatbot into something that can actually act on a system.",
    topics: [
      "MCP servers",
      "Tools & resources",
      "Client–server flow",
      "Agent integrations",
    ],
    certificate: "/certificates/introduction-to-model-context-protocol.pdf",
  },
  {
    id: "prompt-engineering",
    title: "Prompt Engineering for Generative AI: Build Better AI Prompts",
    issuer: "IBM",
    platform: "Coursera",
    date: "November 2026",
    description:
      "IBM's course on prompt design for generative models: how the structure of a prompt changes what comes out, and when techniques like zero-shot, few-shot and chain-of-thought prompting earn the extra tokens they cost. Useful groundwork for writing the system prompts behind this site's assistant, where a prompt has to stay accurate and in character without being re-tuned for every question.",
    topics: [
      "Prompt design",
      "Few-shot prompting",
      "Chain of thought",
      "Generative AI",
    ],
    certificate: "/certificates/prompt-engineering-for-generative-ai.pdf",
    verifyUrl: "https://coursera.org/verify/I1E64IHNQ4M0",
  },
];
