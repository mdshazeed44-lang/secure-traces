import hackersImg from "@/assets/blog/hackers.jpg";
import socImg from "@/assets/blog/soc.jpg";
import securityCenterImg from "@/assets/blog/security-center.jpg";
import cyberAttacksImg from "@/assets/blog/cyber-attacks.jpg";
import mcpImg from "@/assets/blog/mcp.png";

export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "callout"; title: string; text: string };

export type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  readTime: string;
  category: string;
  author?: { name: string; role: string };
  content: PostBlock[];
};

export const posts: Post[] = [
  {
    slug: "what-is-an-mcp-gateway",
    title: "What Is an MCP Gateway — and Why Getting It Right Defines the AI Era",
    date: "Apr 12, 2026",
    excerpt:
      "AI agents are only as powerful as the tools they can reach. The MCP Gateway is the invisible layer that decides whether your agentic systems scale gracefully or collapse under their own complexity.",
    image: mcpImg,
    readTime: "9 min read",
    category: "AI Infrastructure · Cybersecurity",
    author: { name: "Natraj Subramaniam", role: "Founder & CEO, Secure Traces" },
    content: [
      { type: "p", text: "AI agents are only as powerful as the tools they can reach. The MCP Gateway is the invisible layer that decides whether your agentic systems scale gracefully or collapse under their own complexity." },
      { type: "h2", text: "The End of the Isolated Model" },
      { type: "p", text: "For years, the most capable AI models in the world shared a frustrating limitation: they were brilliant but isolated. Large language models could write essays, debug code, and analyze data — so long as the data was already stuffed into their prompt. They couldn’t reach your live database, push a commit to your repo, or send a Slack message. They were locked in a cloud prison, powerful in theory but disconnected from the systems where real work happens." },
      { type: "p", text: "That changed in November 2024 when Anthropic open-sourced the Model Context Protocol (MCP). MCP provides a standardized way for AI agents to discover, authenticate with, and invoke external tools — databases, file systems, APIs, SaaS platforms — through a single, unified protocol. Think of it as USB-C for AI: before MCP, every device needed its own cable; after MCP, one connector works everywhere." },
      { type: "p", text: "Adoption was extraordinary. OpenAI adopted MCP in March 2025. Google DeepMind followed. Microsoft integrated it into the Azure AI Agent Service. By December 2025, the protocol had been donated to the Linux Foundation as a founding project of the Agentic AI Foundation, alongside contributions from Block and OpenAI. At the time of donation, MCP had over 97 million monthly SDK downloads and more than 10,000 active servers. Gartner now estimates that 75 percent of API gateway vendors will ship MCP features by the end of 2026." },
      { type: "p", text: "MCP isn’t a niche experiment — it’s critical infrastructure. But connecting AI agents to the outside world is one thing. Doing it safely, at scale, and with governance is another entirely. That’s where the MCP Gateway comes in — and as someone who has spent over three decades in cybersecurity and IT infrastructure, I can tell you: the governance layer is where most organizations will succeed or fail." },
      { type: "h2", text: "So What Exactly Is an MCP Gateway?" },
      { type: "p", text: "An MCP Gateway is an intermediary layer that sits between your AI agents (the “clients”) and the MCP servers that expose external tools and data sources. Instead of each agent connecting directly to every tool it needs — creating a fragile web of one-to-one connections — the gateway acts as a single, centralized control plane that routes, secures, and monitors every interaction." },
      { type: "p", text: "In practical terms, the gateway handles several things that the base MCP protocol deliberately leaves out of scope: centralized authentication and credential management, role-based access control at the tool level, structured audit logging for compliance, request routing and transport abstraction, rate limiting and cost controls, and session management across multi-step agent workflows." },
      { type: "p", text: "If MCP is the protocol that defines what agents can do and how they communicate, the gateway answers the harder operational questions: where, when, and under what conditions those actions are allowed to happen." },
      { type: "h2", text: "Why Direct MCP Connections Break at Scale" },
      { type: "p", text: "Running MCP servers directly works well for prototypes, local development, and single-developer setups. It’s how most teams start — and there’s nothing wrong with that. But the moment you move from a demo to a production environment with multiple agents, multiple tools, and real user data, three critical gaps appear." },
      { type: "h3", text: "Security Vulnerabilities" },
      { type: "p", text: "Each MCP server runs with whatever permissions you grant it. As your agent ecosystem scales from a handful to dozens of tools, managing authentication tokens, role-based access, and security groups across all of them becomes a sprawling, error-prone operation. A single misconfigured server can expose sensitive data or allow unauthorized actions — and you might not know until it’s too late." },
      { type: "h3", text: "Observability Black Holes" },
      { type: "p", text: "Direct connections provide zero centralized insight into what agents are doing with your tools. When an AI agent makes 50 tool calls across 10 different services, understanding where things went wrong requires digging through scattered logs across multiple systems — if those logs exist at all. Without structured telemetry, debugging becomes guesswork." },
      { type: "h3", text: "Credential Sprawl" },
      { type: "p", text: "Without a gateway, each agent-to-tool connection requires its own authentication flow. Across a team of 30 developers, each running agents connected to GitHub, Jira, Slack, and a database, you quickly end up with hundreds of personal access tokens scattered across machines — invisible to security teams and impossible to audit." },
      { type: "callout", title: "The Security Wake-Up Call", text: "In April 2025, researchers publicly documented MCP-specific security issues including prompt injection vectors, permission combinations that could exfiltrate data, and “lookalike” tool attacks. These aren’t theoretical — they’re the kinds of vulnerabilities that emerge when a protocol designed for flexibility meets the realities of production deployment without a governance layer." },
      { type: "h2", text: "The Five Pillars of a Well-Implemented MCP Gateway" },
      { type: "p", text: "Not all gateways are created equal. As the market matures, the difference between a good implementation and a poor one increasingly determines whether an organization’s agentic AI strategy succeeds or creates a new category of operational risk. Here’s what to look for." },
      { type: "h3", text: "Authentication & Identity" },
      { type: "p", text: "The gateway should support OAuth 2.1 (added to the MCP specification in June 2025), integrate with enterprise identity providers like Okta and Entra ID, and enforce role-based access control at the individual tool level — not just at the server level." },
      { type: "h3", text: "Comprehensive Audit Trails" },
      { type: "p", text: "Every tool invocation should be logged in an immutable, structured format sufficient for SOC 2, HIPAA, and GDPR compliance. You need to be able to answer: which agent called which tool, with what parameters, on whose behalf, and what was returned." },
      { type: "h3", text: "Transport Flexibility" },
      { type: "p", text: "The MCP ecosystem includes servers that communicate over STDIO (for local tools), HTTP, and Server-Sent Events. A gateway that only supports remote HTTP/SSE locks you out of the majority of community-built MCP servers. Full transport coverage is essential." },
      { type: "h3", text: "Low-Latency Routing" },
      { type: "p", text: "Agents chain tool calls sequentially — a single workflow might involve dozens of round trips. Every millisecond of gateway overhead compounds. The best gateways add microseconds, not milliseconds." },
      { type: "h3", text: "Policy Enforcement & Governance" },
      { type: "p", text: "Beyond authentication, the gateway should enforce operational policies: rate limits, cost controls, data redaction rules, and approval workflows for sensitive actions. The difference between an agent that reads a database and one that writes to it should be a policy decision managed centrally — not a permission scattered across server configs." },
      { type: "h2", text: "A Cybersecurity Perspective: Why This Can’t Wait" },
      { type: "p", text: "Having spent over three decades in IT and cybersecurity — from architecting enterprise systems at GE to leading security strategy at Verint, and now running Secure Traces — I’ve seen the pattern before. A powerful new technology emerges, adoption races ahead, and security governance scrambles to catch up. We saw it with cloud migration. We saw it with containerization. We’re seeing it again with agentic AI." },
      { type: "p", text: "There’s a temptation to defer the gateway question. Your prototype works fine with direct connections. Your three-person AI team can manage credentials manually. You’ll add governance “when we scale.” But agentic AI doesn’t scale linearly — it scales combinatorially. By the time you feel the pain, the sprawl is already entrenched." },
      { type: "callout", title: "Key Takeaway", text: "MCP solved the connectivity problem — how AI agents talk to tools. The MCP Gateway solves the governance problem — how you ensure they do it safely, observably, and at scale. In the AI era, the second problem is the one that determines whether your agent strategy becomes an asset or a liability." },
    ],
  },
  {
    slug: "why-healthcare-is-the-biggest-target-for-cyber-attacks",
    title: "Why Healthcare is the Biggest Target for Cyber Attacks",
    date: "Feb 23, 2026",
    excerpt:
      "Healthcare has become one of the most significant targets for cyber attacks. From valuable patient data to vulnerable medical devices, here's what makes the sector so attractive to cybercriminals.",
    image: cyberAttacksImg,
    readTime: "7 min read",
    category: "Healthcare · Threat Landscape",
    content: [
      { type: "p", text: "Healthcare has become one of the most significant targets for cyber attacks. There are several reasons for this, ranging from the value of patient data to the vulnerabilities in medical devices. This blog explores the primary factors making healthcare an attractive target for cybercriminals." },
      { type: "h2", text: "1. Medical Devices as Easy Entry Points for Hackers" },
      { type: "p", text: "Medical devices, essential for patient care, can also serve as gateways for cyber attacks. These devices, including pacemakers, insulin pumps, and MRI machines, often lack robust security features, making them susceptible to hacking." },
      { type: "h3", text: "Reasons for Vulnerability" },
      { type: "ul", items: [
        "Outdated Software: Many medical devices run on outdated software that is not regularly updated or patched.",
        "Limited Security Protocols: The primary focus during the design of these devices is often on functionality and reliability, rather than security.",
        "Network Integration: These devices are typically connected to hospital networks, which can be exploited to gain access to sensitive patient data.",
      ]},
      { type: "h3", text: "Impact of Exploitation" },
      { type: "ul", items: [
        "Data Breaches: Hackers can access patient records by compromising these devices.",
        "Device Manipulation: In extreme cases, hackers can manipulate the functioning of these devices, posing direct threats to patient safety.",
      ]},
      { type: "h2", text: "2. The Value of Patient Data" },
      { type: "p", text: "Patient data is incredibly valuable on the black market, fetching higher prices than other types of personal data. This includes financial information, medical histories, and personal identification details." },
      { type: "ul", items: [
        "Financial Information: Billing details, insurance information, and payment methods.",
        "Personal Identification: Names, addresses, Social Security numbers.",
        "Medical Histories: Diagnoses, treatment plans, medication records.",
        "Comprehensive Data Sets: Patient records contain complete profiles that can be used for identity theft and insurance fraud.",
        "Difficulty in Mitigation: Unlike credit card information, medical records are permanent, making recovery from breaches more complex.",
      ]},
      { type: "h2", text: "3. Remote Access of Data" },
      { type: "p", text: "The need for remote access to healthcare data has grown, especially with the rise of telemedicine. While this offers convenience, it also opens up new avenues for cyber attacks." },
      { type: "ul", items: [
        "Unsecured Networks: Remote access often occurs over public or poorly secured home networks.",
        "Increased Attack Surface: The more points of access, the more opportunities for breaches.",
        "Lack of Standardization: Varying security standards among different providers and technologies.",
      ]},
      { type: "h2", text: "4. Older Technologies in Use" },
      { type: "p", text: "Many smaller healthcare providers rely on older technologies that are no longer supported or patched. Budget constraints, compatibility issues with legacy medical equipment, and limited in-house expertise all contribute to this problem — leaving unpatched vulnerabilities exposed and creating incompatibility with modern security solutions." },
      { type: "h2", text: "5. Lack of Cyber-Awareness" },
      { type: "p", text: "Cyber-awareness has not traditionally been a priority for healthcare professionals, who are more focused on patient care. Limited training, high staff turnover, and the primary focus on healthcare delivery contribute to the sector’s vulnerability — resulting in higher phishing susceptibility and poor day-to-day security practices." },
      { type: "h2", text: "6. The Need for Openness" },
      { type: "p", text: "Healthcare systems need to be open and shareable to provide effective patient care. However, this openness can also be a vulnerability — requiring careful balance between access control, secure data sharing, and ongoing HIPAA compliance." },
      { type: "h2", text: "7. Budget Constraints and Lack of Incident Response" },
      { type: "p", text: "Smaller healthcare providers often lack the budget for comprehensive cyber defense and do not have incident response plans in place. Limited funding, competing priorities, and the cost of compliance restrict investment, while unpreparedness leads to prolonged downtime and reputational damage when incidents occur." },
      { type: "h2", text: "Conclusion" },
      { type: "p", text: "Healthcare’s unique combination of valuable data, critical and often outdated technology, need for openness, and financial constraints make it an attractive target for cyber attacks. To mitigate these risks, there must be a concerted effort to prioritize cybersecurity, update technologies, train staff, and develop robust incident response plans." },
    ],
  },
  {
    slug: "ai-governance-cybersecurity-2-0",
    title: "AI Governance = Cybersecurity 2.0: Why Security Teams Must Lead the AI Era",
    date: "Jan 2, 2026",
    excerpt:
      "As AI adoption accelerates, security teams are uniquely positioned to define governance frameworks that protect data, models, and business outcomes.",
    image: securityCenterImg,
    readTime: "6 min read",
    category: "AI Governance · Strategy",
    content: [
      { type: "p", text: "Artificial Intelligence is no longer an emerging technology — it is rapidly becoming the operational backbone of modern organizations. From automated decision-making and predictive analytics to generative AI tools integrated into daily workflows, AI is fundamentally reshaping how businesses operate." },
      { type: "p", text: "But as AI adoption accelerates, so does risk. The organizations that succeed in the next decade will not simply be those that deploy AI faster — they will be those that govern AI smarter. This shift is transforming cybersecurity itself, creating what can best be described as Cybersecurity 2.0 — a model where security teams must lead AI governance, risk management, and responsible innovation." },
      { type: "h2", text: "AI Has Changed the Threat Landscape — Permanently" },
      { type: "p", text: "Traditional cybersecurity focused on protecting networks, endpoints, and data. Today, security teams must also protect algorithms, training data, decision-making models, and automated systems." },
      { type: "p", text: "Attackers are already leveraging AI to:" },
      { type: "ul", items: [
        "Generate highly convincing phishing campaigns",
        "Automate vulnerability discovery",
        "Conduct adaptive attacks that learn from defensive responses",
        "Create deepfake content for social engineering",
      ]},
      { type: "p", text: "At the same time, organizations are deploying AI tools internally without fully understanding their risk exposure. Shadow AI — unauthorized or unmanaged AI usage — is becoming as dangerous as shadow IT once was." },
      { type: "h2", text: "AI Governance Is the New Security Perimeter" },
      { type: "p", text: "AI governance goes beyond compliance checklists or ethical discussions. It establishes the framework that ensures AI systems operate securely, transparently, and responsibly." },
      { type: "ul", items: [
        "Data governance and protection",
        "Model integrity and monitoring",
        "Bias detection and mitigation",
        "Explainability and auditability",
        "Access control and usage policies",
        "Continuous risk assessment",
      ]},
      { type: "h2", text: "Why Security Teams Must Lead — Not Just Participate" },
      { type: "p", text: "Historically, innovation initiatives were driven by business or technology teams, with security added later. That model no longer works. AI operates at the intersection of data, automation, decision-making, and risk — and security teams already specialize in managing those exact concerns." },
      { type: "h3", text: "Risk Visibility" },
      { type: "p", text: "Security teams understand threat modeling, attack surfaces, and operational risk — all essential for evaluating AI systems." },
      { type: "h3", text: "Compliance Alignment" },
      { type: "p", text: "Regulatory frameworks around AI are evolving rapidly. Security professionals already manage compliance requirements and can integrate AI governance into existing frameworks." },
      { type: "h3", text: "Operational Monitoring" },
      { type: "p", text: "SOC teams are experts in monitoring and response — capabilities that translate directly to AI model monitoring and anomaly detection." },
      { type: "h2", text: "AI Governance as Cybersecurity 2.0" },
      { type: "p", text: "Cybersecurity is shifting from reactive defense to proactive intelligence management. Cybersecurity 2.0 includes AI-driven threat detection, automated incident response, model risk governance, secure AI development practices, and continuous monitoring of AI behavior." },
      { type: "h2", text: "The Role of Managed Security Providers in the AI Era" },
      { type: "p", text: "Many small and mid-size organizations lack the internal resources to develop mature AI governance programs. Partnering with specialized providers like Secure Traces enables organizations to implement AI governance frameworks, deploy AI-powered SOC monitoring, integrate AI risk management, maintain compliance, and ensure ethical use of AI technologies." },
      { type: "h2", text: "Conclusion" },
      { type: "p", text: "AI is redefining the future of business — and cybersecurity must evolve alongside it. AI governance represents Cybersecurity 2.0 — where security teams become strategic leaders guiding organizations through the AI transformation. The organizations that embrace this shift today will not only reduce risk but gain a competitive advantage built on trust, resilience, and responsible innovation." },
    ],
  },
  {
    slug: "pitfalls-of-diy-soc-operations",
    title: "The Pitfalls of DIY SOC Operations — and Why AI-Driven Security Changes the Equation for Small and Mid-Size Companies",
    date: "Jan 2, 2026",
    excerpt:
      "Building an in-house SOC is expensive, complex, and hard to scale. Here's how AI-driven managed security levels the playing field for growing organizations.",
    image: socImg,
    readTime: "6 min read",
    category: "SOC · Managed Security",
    content: [
      { type: "p", text: "In today’s digital landscape, small and mid-size organizations face an evolving wave of cyber threats fueled by automation, artificial intelligence, and increasingly sophisticated attack methods. Threat actors are no longer relying solely on manual techniques — AI-powered phishing, automated vulnerability scanning, and adaptive malware are reshaping the threat environment at an unprecedented pace." },
      { type: "p", text: "To defend against this complexity, many organizations consider building their own Security Operations Center (SOC). At first glance, a do-it-yourself (DIY) SOC may seem like a cost-effective way to gain control. However, between rising operational costs, talent shortages, and the growing need for AI-driven detection and governance, DIY SOC operations often create more risk than resilience." },
      { type: "h2", text: "The Real Cost of DIY SOC Operations" },
      { type: "p", text: "Establishing and maintaining a SOC is a major investment — financially, operationally, and strategically. For a company managing approximately 100 endpoints, the costs quickly escalate." },
      { type: "h3", text: "Tools and Technologies" },
      { type: "ul", items: [
        "Endpoint Detection and Response (EDR)",
        "Security Information and Event Management (SIEM)",
        "Data Loss Prevention (DLP)",
        "Identity and access monitoring",
        "AI-powered analytics and behavioral detection",
        "Threat intelligence integration",
      ]},
      { type: "p", text: "Licensing, infrastructure, maintenance, and updates can easily exceed $345,000 annually. With AI becoming central to threat detection, organizations must also invest in advanced analytics platforms capable of processing large volumes of telemetry data." },
      { type: "h3", text: "Manpower Costs" },
      { type: "ul", items: [
        "SOC Analysts",
        "Incident Responders",
        "Threat Hunters",
        "Security Engineers",
        "AI Security Specialists",
        "SOC Leadership",
      ]},
      { type: "p", text: "A minimum team supporting continuous monitoring typically costs around $500,000 annually, and that estimate continues to rise as organizations seek talent with AI expertise and automation skills." },
      { type: "h3", text: "Deployment and Maintenance" },
      { type: "p", text: "Initial deployment, integration of multiple security platforms, automation workflows, and ongoing infrastructure maintenance add roughly $50,000 annually or more. In total, operating a DIY SOC can approach $895,000 per year — a significant financial burden for most small and mid-size organizations." },
      { type: "h2", text: "The Cybersecurity Talent Gap — Now Combined with AI Skills Shortage" },
      { type: "p", text: "The cybersecurity industry continues to face a severe workforce shortage. Organizations aren’t just competing for cybersecurity professionals — they are competing for specialists who understand AI-driven threat detection, automation pipelines, and AI governance. AI-driven threats evolve rapidly, and high demand for talent leads to high turnover, disrupting SOC continuity." },
      { type: "h2", text: "The Case for Outsourcing to an AI-Driven SOC Provider" },
      { type: "p", text: "Given these challenges, outsourcing SOC operations to a specialized provider like Secure Traces offers a powerful alternative." },
      { type: "ul", items: [
        "Cost Efficiency: Enterprise-grade monitoring through a subscription-based model.",
        "Access to Expertise: Immediate access to experienced cybersecurity professionals and AI-driven threat analysts.",
        "Advanced AI-Powered Security: AI-enhanced threat detection, behavioral analytics, and automated incident response.",
        "Scalable Architecture: Flexible SOC services that grow with the organization.",
        "24×7 Monitoring with Intelligent Automation: Continuous visibility with human expert oversight.",
        "Focus on Core Business Innovation: Concentrate on growth while security operations are managed by dedicated specialists.",
      ]},
      { type: "h2", text: "Conclusion" },
      { type: "p", text: "While building a DIY SOC may appear appealing, the financial investment, talent shortages, and AI-driven complexity make it increasingly impractical for small and mid-size companies. Partnering with Secure Traces enables organizations to achieve enterprise-grade security, AI-driven protection, and operational resilience at a fraction of the cost of maintaining an internal SOC." },
    ],
  },
  {
    slug: "enhancing-cybersecurity-with-chatgpt",
    title: "Enhancing Cybersecurity with ChatGPT",
    date: "Dec 16, 2025",
    excerpt:
      "Explore how generative AI is reshaping defensive security operations — from automated threat analysis to intelligent incident response workflows.",
    image: hackersImg,
    readTime: "8 min read",
    category: "Generative AI · SecOps",
    content: [
      { type: "p", text: "Leveraging ChatGPT in cybersecurity involves integrating its capabilities into various aspects of an enterprise’s security infrastructure. Below, we discuss several key areas where ChatGPT can make a significant impact." },
      { type: "h2", text: "Threat Intelligence and Analysis" },
      { type: "p", text: "One of the primary applications of ChatGPT in cybersecurity is in threat intelligence and analysis. By processing and analyzing large volumes of data, ChatGPT can identify potential threats and provide actionable insights." },
      { type: "ul", items: [
        "Automated Threat Detection: ChatGPT can analyze logs, network traffic, and other data sources to detect anomalies and potential threats in real-time.",
        "Threat Hunting: Security analysts can use ChatGPT to assist in threat hunting by querying the model with specific threat indicators.",
        "Contextual Understanding: ChatGPT’s ability to understand context allows it to correlate different data points and provide a holistic view of potential threats.",
      ]},
      { type: "h2", text: "Incident Response and Management" },
      { type: "ul", items: [
        "Automated Playbooks: ChatGPT can generate and update incident response playbooks based on the latest threat intelligence.",
        "Real-time Assistance: During an incident, security teams can interact with ChatGPT to get real-time advice on containment and remediation.",
        "Post-Incident Analysis: ChatGPT can assist in the post-mortem analysis by reviewing logs and incident reports to identify root causes.",
      ]},
      { type: "h2", text: "Security Awareness and Training" },
      { type: "ul", items: [
        "Interactive Training Modules: Engaging modules that educate employees about cybersecurity best practices.",
        "Personalized Learning Paths: Training tailored to address individual weaknesses.",
        "Phishing Simulations: Design and execute phishing simulations to test employee readiness.",
      ]},
      { type: "h2", text: "Policy Development and Compliance" },
      { type: "ul", items: [
        "Policy Drafting: Synthesize information from various sources and incorporate industry best practices.",
        "Compliance Monitoring: Identify gaps and suggest corrective actions for GDPR, HIPAA, and other regulations.",
        "Continuous Improvement: Regular reviews and updates of security policies as threats and regulations evolve.",
      ]},
      { type: "h2", text: "Technical Integration and Implementation" },
      { type: "ul", items: [
        "API Integration: ChatGPT can be integrated into existing security tools like SIEM and EDR via APIs.",
        "Customization: Fine-tune ChatGPT on proprietary data to align with organizational security policies.",
        "Scalability: ChatGPT can scale to handle large volumes of data in real-time.",
        "Security and Privacy: Ensure encryption, access controls, and other protections for sensitive data.",
      ]},
      { type: "h2", text: "Challenges and Considerations" },
      { type: "ul", items: [
        "False Positives and Negatives: Continuous monitoring and tuning are required to improve accuracy.",
        "Bias and Fairness: Regular audits help identify and mitigate biases in the model.",
        "Human Oversight: ChatGPT should augment, not replace, human judgment in critical decisions.",
        "Data Privacy: Strict adherence to relevant data protection laws is essential.",
      ]},
      { type: "h2", text: "Conclusion" },
      { type: "p", text: "ChatGPT is a powerful tool that can significantly enhance the cybersecurity posture of an enterprise. By leveraging its capabilities in threat intelligence, incident response, training, policy development, and technical integration, organizations can better protect their assets. However, it is essential to address the challenges and ensure that ChatGPT is used in conjunction with human expertise to achieve the best results." },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

// ---------- Author profiles ----------

export type AuthorProfile = {
  type: "Person" | "Organization";
  name: string;
  jobTitle: string;
  credentials?: string;
  description: string;
  url?: string;
};

export const ORG_AUTHOR: AuthorProfile = {
  type: "Organization",
  name: "Secure Traces Security Research Team",
  jobTitle: "Security research collective",
  credentials: "SOC analysts · AI governance architects · Compliance advisors",
  description:
    "The Secure Traces Security Research Team is a multidisciplinary group of SOC analysts, AI governance architects, healthcare and pharma domain experts, and compliance advisors publishing field notes from live client engagements across regulated enterprise environments.",
  url: "https://securetraces.com/about",
};

export const authorProfiles: Record<string, AuthorProfile> = {
  "Natraj Subramaniam": {
    type: "Person",
    name: "Natraj Subramaniam",
    jobTitle: "Founder & CEO, Secure Traces",
    credentials: "30+ years in enterprise cybersecurity · Former Verint · Former GE",
    description:
      "Natraj is the Founder and CEO of Secure Traces with over three decades of experience in enterprise cybersecurity, cloud infrastructure, and IT modernization. He has held senior security and architecture roles at Verint and GE, and advises boards on AI governance, SOC modernization, and cyber-risk strategy.",
    url: "https://securetraces.com/about",
  },
};

export function getPostAuthor(post: Post): AuthorProfile {
  if (post.author && authorProfiles[post.author.name]) return authorProfiles[post.author.name];
  return ORG_AUTHOR;
}

// ---------- Dates & word count ----------

export function getPostDates(post: Post): { publishedISO: string; modifiedISO: string; modifiedLabel: string } {
  const d = new Date(post.date);
  const iso = isNaN(d.getTime()) ? new Date().toISOString().slice(0, 10) : d.toISOString().slice(0, 10);
  // No separate revision history yet — modified mirrors published.
  return { publishedISO: iso, modifiedISO: iso, modifiedLabel: post.date };
}

export function getPostWordCount(post: Post): number {
  return post.content.reduce((n, b) => {
    const text =
      b.type === "ul" ? b.items.join(" ") : b.type === "callout" ? `${b.title} ${b.text}` : b.text;
    return n + text.split(/\s+/).filter(Boolean).length;
  }, 0);
}

// ---------- Keywords & related links ----------

export const postKeywords: Record<string, string[]> = {
  "what-is-an-mcp-gateway": [
    "MCP Gateway",
    "Model Context Protocol",
    "agentic AI",
    "AI governance",
    "OAuth 2.1",
    "enterprise AI security",
  ],
  "why-healthcare-is-the-biggest-target-for-cyber-attacks": [
    "healthcare cybersecurity",
    "patient data protection",
    "medical device security",
    "HIPAA",
    "ransomware",
    "telemedicine security",
  ],
  "ai-governance-cybersecurity-2-0": [
    "AI governance",
    "cybersecurity 2.0",
    "shadow AI",
    "model risk management",
    "SOC",
    "AI compliance",
  ],
  "pitfalls-of-diy-soc-operations": [
    "SOC",
    "managed SOC",
    "MDR",
    "AI-driven security",
    "SIEM",
    "cybersecurity operations",
  ],
  "enhancing-cybersecurity-with-chatgpt": [
    "ChatGPT",
    "generative AI",
    "threat intelligence",
    "incident response",
    "SecOps",
    "AI in cybersecurity",
  ],
};

export type RelatedLinks = { posts: string[]; service: { slug: string; name: string } };

export const relatedLinks: Record<string, RelatedLinks> = {
  "what-is-an-mcp-gateway": {
    posts: ["ai-governance-cybersecurity-2-0", "enhancing-cybersecurity-with-chatgpt"],
    service: { slug: "ai-solutions", name: "AI Solutions & Agentic Systems" },
  },
  "why-healthcare-is-the-biggest-target-for-cyber-attacks": {
    posts: ["pitfalls-of-diy-soc-operations", "ai-governance-cybersecurity-2-0"],
    service: { slug: "healthcare-pharmacy", name: "Healthcare & Pharma Solutions" },
  },
  "ai-governance-cybersecurity-2-0": {
    posts: ["what-is-an-mcp-gateway", "enhancing-cybersecurity-with-chatgpt"],
    service: { slug: "ai-solutions", name: "AI Solutions & Agentic Systems" },
  },
  "pitfalls-of-diy-soc-operations": {
    posts: ["enhancing-cybersecurity-with-chatgpt", "ai-governance-cybersecurity-2-0"],
    service: { slug: "cybersecurity", name: "Cybersecurity & Resilience" },
  },
  "enhancing-cybersecurity-with-chatgpt": {
    posts: ["ai-governance-cybersecurity-2-0", "pitfalls-of-diy-soc-operations"],
    service: { slug: "cybersecurity", name: "Cybersecurity & Resilience" },
  },
};