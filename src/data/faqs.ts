export type FAQ = { q: string; a: string };
export type FAQGroup = { title: string; items: FAQ[] };
export type ComparisonTable = {
  caption: string;
  columns: string[];
  rows: string[][];
};

// ---- Direct-answer paragraphs (40–60 words, self-contained) ----

export const serviceDirectAnswers: Record<string, string> = {
  cybersecurity:
    "Secure Traces cybersecurity services provide 24×7 managed detection and response, SOC operations, vulnerability management, and offensive testing for regulated enterprises in healthcare, insurance, financial services, and critical infrastructure. The practice delivers measurable risk reduction through analyst-led investigations, automation, and framework-aligned controls that shorten dwell time and satisfy audit and regulatory requirements.",
  "ai-solutions":
    "Secure Traces AI and agentic automation services help enterprises design, govern, and deploy production AI systems — from LLM-powered copilots to multi-agent workflows secured by an MCP gateway. Built for CIOs, CISOs, and data leaders in regulated industries, the practice delivers agents that pass audit, connect safely to enterprise data, and produce measurable business outcomes rather than pilots.",
  "oracle-cloud-erp":
    "Secure Traces Oracle Cloud services deliver end-to-end Oracle Cloud Infrastructure (OCI) architecture, Oracle Fusion and Cloud ERP implementation, migration, security hardening, and managed operations. Designed for CIOs, CFOs, and enterprise architects modernizing legacy Oracle estates, the practice shortens the financial close, reduces run cost, and produces an audit-ready cloud footprint aligned to Oracle and CIS benchmarks.",
  "ot-security":
    "Secure Traces OT security services protect industrial control systems, SCADA, and connected manufacturing environments with a dedicated OT SOC, passive asset discovery, IEC 62443-aligned controls, and 24×7 threat monitoring. Built for plant, energy, utilities, and pharma operations leaders, the practice reduces cyber-physical risk without disrupting production and closes the gap between IT security and plant-floor reality.",
  "healthcare-pharmacy":
    "Secure Traces healthcare and pharmacy technology services modernize clinical, pharmacy, and payer platforms with HIPAA-aligned engineering, GxP-ready validation, HL7/FHIR integrations, and PHI-safe AI copilots. Designed for hospital, PBM, and pharma technology leaders, the practice reduces documentation burden, secures connected medical devices, and delivers compliant AI that clinicians and auditors both trust.",
  "insurance-pc":
    "Secure Traces insurance technology services modernize Property & Casualty core systems, automate claims, and add AI-driven underwriting analytics and fraud detection on top of existing policy administration platforms. Built for CIOs and COOs at carriers and MGAs, the practice improves combined ratio, accelerates straight-through processing, and delivers NAIC-aligned model governance auditors can defend.",
  "workforce-enablement":
    "Secure Traces workforce enablement services provide specialized technology talent — cybersecurity analysts, Oracle consultants, cloud engineers, AI/ML engineers, and OT specialists — through staff augmentation, managed teams, and outcome-based delivery. Designed for enterprises scaling programs faster than they can hire, the practice fills senior gaps quickly, including security-cleared resources for regulated and government-adjacent engagements.",
};

export const industryDirectAnswers: Record<string, string> = {
  healthcare:
    "Secure Traces healthcare and pharma solutions combine HIPAA-aligned cybersecurity, GxP-ready modernization, and PHI-safe AI copilots for hospitals, health systems, PBMs, and pharmaceutical manufacturers. The practice secures connected medical devices, integrates EHR and pharmacy platforms via HL7 and FHIR, and delivers governed AI that reduces clinician burden while satisfying HIPAA, HITECH, and FDA-relevant validation expectations.",
  insurance:
    "Secure Traces insurance solutions modernize Property & Casualty core systems, automate claims, and layer AI-driven underwriting and fraud analytics onto existing policy administration platforms. Built for P&C carriers, reinsurers, and MGAs, the practice improves combined ratio and customer experience together while producing the NAIC-aligned model governance and audit trails that state regulators expect.",
  "financial-services":
    "Secure Traces financial services solutions deliver cloud, Oracle ERP, AI, and cybersecurity programs for banks, lenders, and capital-markets firms. The practice builds audit-ready landing zones, real-time fraud and AML detection, and regulator-aligned reporting — designed to meet the resilience, segregation-of-duties, and third-party risk expectations of OCC, FFIEC, and equivalent global authorities.",
  manufacturing:
    "Secure Traces manufacturing solutions secure and modernize connected operations with a dedicated OT SOC, ICS and SCADA monitoring, IEC 62443-aligned controls, and Oracle Cloud ERP programs that connect the plant floor to finance. Designed for CISOs and plant operations leaders, the practice reduces cyber-physical risk, improves predictive uptime, and unifies operational and financial reporting without disrupting production.",
};

// ---- Comparison / specification tables per service ----

export const serviceTables: Record<string, ComparisonTable> = {
  cybersecurity: {
    caption: "SOC vs MDR vs MSSP — how the models compare",
    columns: ["Dimension", "In-house SOC", "MSSP", "MDR (Secure Traces)"],
    rows: [
      ["Primary focus", "Full-stack security ops", "Alert monitoring & device mgmt", "Threat detection & response"],
      ["Response actions", "Owned by client", "Notify only", "Analyst-led containment"],
      ["24×7 coverage", "Requires 8–12 FTEs", "Included", "Included"],
      ["Time to value", "9–18 months", "60–90 days", "2–4 weeks"],
      ["Tuning & threat hunting", "Client-owned", "Rarely included", "Continuous"],
      ["Best fit", "Fortune 500 with mature SOC", "Compliance-driven baselines", "Mid-market and enterprise seeking outcomes"],
    ],
  },
  "ai-solutions": {
    caption: "Chatbot vs RAG assistant vs Agentic AI — capability comparison",
    columns: ["Capability", "Chatbot", "RAG assistant", "Agentic AI (governed)"],
    rows: [
      ["Answers from knowledge base", "Limited", "Yes", "Yes"],
      ["Executes actions in systems", "No", "Rare", "Yes, via MCP gateway"],
      ["Multi-step reasoning", "No", "Partial", "Yes"],
      ["Audit trail of tool calls", "No", "Partial", "Full, immutable"],
      ["Policy & PII guardrails", "Optional", "Optional", "Enforced at gateway"],
      ["Typical use case", "FAQ deflection", "Employee search", "Claims, ops, security workflows"],
    ],
  },
  "oracle-cloud-erp": {
    caption: "OCI vs AWS vs Azure — for Oracle workloads",
    columns: ["Consideration", "OCI", "AWS", "Azure"],
    rows: [
      ["Oracle DB & Exadata performance", "Native, lowest latency", "Supported via BYOL", "Supported via BYOL"],
      ["License mobility", "Full BYOL + Universal Credits", "BYOL with restrictions", "BYOL with restrictions"],
      ["Cost for Oracle workloads", "Typically lowest", "Higher", "Higher"],
      ["Fusion Cloud ERP native", "Yes", "No", "No"],
      ["Interconnect to Azure", "FastConnect + direct peering", "N/A", "Yes"],
      ["Best fit", "Oracle-centric enterprises", "Broad polyglot estates", "Microsoft-centric estates"],
    ],
  },
  "ot-security": {
    caption: "IT security vs OT security — key differences",
    columns: ["Dimension", "IT security", "OT security"],
    rows: [
      ["Primary objective", "Confidentiality", "Safety & availability"],
      ["Asset lifespan", "3–5 years", "15–30 years"],
      ["Patch cadence", "Monthly", "Rare / plant-window only"],
      ["Traffic profile", "Diverse, encrypted", "Deterministic, often plaintext"],
      ["Standard frameworks", "NIST CSF, ISO 27001", "IEC 62443, NIST 800-82"],
      ["Monitoring approach", "Active EDR, agents", "Passive discovery, protocol-aware"],
    ],
  },
  "healthcare-pharmacy": {
    caption: "HIPAA vs HITRUST vs GxP — how they apply",
    columns: ["Framework", "Scope", "Applies to", "Enforced by"],
    rows: [
      ["HIPAA", "PHI privacy & security", "Providers, payers, business associates", "HHS / OCR"],
      ["HITECH", "Breach notification & incentives", "Same as HIPAA", "HHS / OCR"],
      ["HITRUST CSF", "Prescriptive control set", "Health tech vendors, payers", "HITRUST assessors"],
      ["GxP (GMP/GCP/GLP)", "Data integrity & validation", "Pharma, med-device, labs", "FDA / EMA"],
      ["21 CFR Part 11", "Electronic records & signatures", "Regulated GxP systems", "FDA"],
    ],
  },
  "insurance-pc": {
    caption: "P&C core system modernization paths",
    columns: ["Path", "Timeline", "Risk", "Best for"],
    rows: [
      ["Full replatform (Guidewire, Duck Creek)", "24–36 months", "High", "Carriers with legacy monolith"],
      ["Progressive modernization + APIs", "12–18 months", "Medium", "Mid-size carriers & MGAs"],
      ["AI wrap around existing core", "3–6 months", "Low", "Faster claims & underwriting wins"],
      ["SaaS core (cloud-native)", "9–15 months", "Medium", "Greenfield lines & new entrants"],
    ],
  },
  "workforce-enablement": {
    caption: "Engagement model comparison",
    columns: ["Model", "Control", "Speed to start", "Best for"],
    rows: [
      ["Staff augmentation", "Client-led", "1–3 weeks", "Filling specific skill gaps"],
      ["Managed team", "Shared", "3–5 weeks", "Ongoing product or platform work"],
      ["Outcome-based delivery", "Vendor-led", "4–8 weeks", "Fixed-scope programs & SLAs"],
      ["Security-cleared talent", "Client-led", "4–10 weeks", "Regulated / gov-adjacent work"],
    ],
  },
};

// ---- Per-page FAQ blocks (5–6 each) ----

export const homepageFAQs: FAQ[] = [
  {
    q: "What does Secure Traces do?",
    a: "Secure Traces is an enterprise technology partner that delivers cybersecurity, agentic AI, Oracle Cloud and ERP, OT security, and industry-specific modernization for healthcare, insurance, financial services, and manufacturing. The firm designs, builds, and operates the underlying platforms — combining senior consultants, 24×7 managed services, and governed AI to reduce risk and accelerate measurable business outcomes.",
  },
  {
    q: "Where is Secure Traces located?",
    a: "Secure Traces is headquartered in the United States and delivers globally through distributed engineering, SOC, and consulting teams. Clients across North America, EMEA, and APAC are served through a follow-the-sun model that supports 24×7 security monitoring, ERP operations, and AI platform support without hand-off gaps.",
  },
  {
    q: "What industries does Secure Traces serve?",
    a: "Secure Traces focuses on regulated and mission-critical industries: healthcare and pharma, insurance (Property & Casualty), financial services, and manufacturing with connected operations. Each industry practice combines domain specialists with the firm's core cybersecurity, AI, and Oracle capabilities so programs are engineered for the specific compliance, uptime, and audit requirements of that sector.",
  },
  {
    q: "Is Secure Traces certified?",
    a: "Yes. Secure Traces is ISO 9001 certified for quality management and ISO/IEC 20000-1:2018 certified for IT service management, and is an NMSDC-certified Minority Business Enterprise (MBE). Client engagements are additionally aligned to NIST CSF, ISO/IEC 27001, HIPAA, and IEC 62443 depending on scope and industry.",
  },
  {
    q: "How do I start an engagement with Secure Traces?",
    a: "Start with a discovery call by contacting Secure Traces through the website. Most engagements begin with a two- to four-week assessment covering current state, priority risks, and outcomes; the resulting roadmap includes fixed-scope options, managed service pricing, and a delivery plan. From signed statement of work to first value is typically four to eight weeks.",
  },
];

export const serviceFAQs: Record<string, FAQ[]> = {
  cybersecurity: [
    {
      q: "What cybersecurity services does Secure Traces provide?",
      a: "Secure Traces provides 24×7 managed detection and response (MDR), Security Operations Center (SOC) build and run, SIEM and XDR engineering, vulnerability management, penetration testing, red teaming, cloud security posture management, identity security, and incident response. Services are delivered by senior analysts and mapped to NIST CSF, ISO/IEC 27001, HIPAA, and PCI DSS as required.",
    },
    {
      q: "What is the difference between SOC, SIEM and XDR?",
      a: "A SOC is the team and process that monitors and responds to threats. A SIEM is the technology that aggregates logs and generates alerts for that team. XDR extends detection across endpoint, identity, cloud, and email with correlated analytics and automated response. In practice, a modern SOC uses a SIEM for compliance evidence and an XDR platform for faster, higher-fidelity detection.",
    },
    {
      q: "Does Secure Traces offer 24/7 SOC monitoring?",
      a: "Yes. Secure Traces operates a follow-the-sun SOC that provides 24×7×365 monitoring, triage, and analyst-led response with defined SLAs for time-to-detect, time-to-acknowledge, and time-to-contain. Coverage spans endpoints, cloud, identity, email, network, and OT, and integrates with the client's existing SIEM, XDR, or ITSM tooling.",
    },
    {
      q: "How often should an organization run penetration testing?",
      a: "Most organizations should conduct a full external and internal penetration test at least annually, plus targeted tests after any significant change — new application release, cloud migration, merger, or infrastructure redesign. Regulated environments (PCI, HIPAA, SOC 2, ISO 27001) typically require annual testing with continuous vulnerability management running alongside.",
    },
    {
      q: "What frameworks does Secure Traces align to?",
      a: "Secure Traces engagements align to NIST CSF and NIST 800-53, ISO/IEC 27001 and 27002, CIS Controls v8, HIPAA Security Rule, PCI DSS, SOC 2, IEC 62443 for OT, and NAIC Model Law #668 for insurance. The framework is chosen based on the client's regulatory obligations and business risk profile, then mapped into a single control set to avoid duplication.",
    },
  ],
  "ai-solutions": [
    {
      q: "What is agentic AI and how is it different from a chatbot?",
      a: "A chatbot answers questions from a fixed knowledge source. An agent plans, uses tools, and takes actions across enterprise systems to complete a goal — reading data, calling APIs, updating records, and escalating when it hits a policy boundary. Agentic AI is what turns a chat interface into an autonomous worker; that shift is what requires governance, observability, and an MCP gateway.",
    },
    {
      q: "What is an MCP gateway?",
      a: "An MCP (Model Context Protocol) gateway is the governance and security layer between AI agents and the tools they call. It authenticates the agent, authorizes each tool call, enforces data policies, redacts sensitive fields, and produces an immutable audit trail. Without an MCP gateway, agentic AI in production is effectively an ungoverned integration surface — which is why enterprises need one before scaling agents.",
    },
    {
      q: "How does Secure Traces govern AI models in production?",
      a: "Secure Traces applies a full AI governance stack: model registry, evaluation harness, PII and PHI guardrails, prompt-injection defenses, red-team testing, human-in-the-loop review, and continuous drift monitoring. Every agent call is logged through the MCP gateway with the prompt, retrieved context, tool calls, and output, giving compliance and security teams a defensible record aligned to NIST AI RMF and ISO/IEC 42001.",
    },
    {
      q: "Can AI agents be deployed securely in a regulated environment?",
      a: "Yes, but only with governance in place. In regulated environments, agents run behind an MCP gateway with data-loss prevention, PHI/PII redaction, per-tool authorization, and complete audit trails. Secure Traces has deployed agentic AI in healthcare, insurance, and financial services where HIPAA, HITRUST, and NAIC-aligned controls are enforced at the gateway, not left to the model.",
    },
    {
      q: "What does an AI readiness assessment include?",
      a: "A Secure Traces AI readiness assessment reviews data foundations, security and identity posture, model and vendor inventory, governance and policy gaps, high-value use cases, and total-cost economics. It concludes with a prioritized 12-month roadmap covering guardrails, MCP gateway, first production agents, and the operating model needed to scale AI safely across the enterprise.",
    },
  ],
  "oracle-cloud-erp": [
    {
      q: "What Oracle services does Secure Traces provide?",
      a: "Secure Traces delivers Oracle Cloud Infrastructure (OCI) architecture, migration, and managed operations; Oracle Fusion Cloud ERP, HCM, and SCM implementation and support; Oracle Database and Exadata on OCI; Oracle Analytics Cloud; and Oracle Cloud security and governance. Programs cover greenfield deployments, lift-and-shift migrations, and modernization of on-premises E-Business Suite and PeopleSoft estates.",
    },
    {
      q: "What is the difference between OCI and Oracle Cloud ERP?",
      a: "Oracle Cloud Infrastructure (OCI) is Oracle's underlying IaaS and PaaS platform — compute, storage, networking, databases, and Kubernetes. Oracle Cloud ERP (Fusion) is a SaaS application suite for finance, procurement, supply chain, and projects that runs on Oracle-managed infrastructure. OCI is where custom workloads and Oracle Database run; Cloud ERP is a delivered business application.",
    },
    {
      q: "How long does an Oracle Cloud migration take?",
      a: "A typical Oracle Cloud migration takes 4–9 months for OCI infrastructure and Oracle Database workloads, and 9–18 months for a full Fusion Cloud ERP implementation. Timelines depend on the number of environments, integrations, customizations, and data-migration complexity. Secure Traces uses a wave-based approach that delivers early business value while continuing migration in parallel.",
    },
    {
      q: "Does Secure Traces support Oracle Fusion?",
      a: "Yes. Secure Traces supports Oracle Fusion Cloud ERP, HCM, and SCM across implementation, quarterly release management, integrations, reporting, extensions, and managed application support. The team includes certified functional and technical consultants who can run Fusion as a managed service or augment an existing internal Oracle team.",
    },
    {
      q: "How do you secure an Oracle Cloud environment?",
      a: "Secure Traces hardens Oracle Cloud environments using OCI Landing Zone, Cloud Guard, Security Zones, Vault-managed encryption, IAM with least-privilege compartments, Data Safe for database security, and network isolation via VCNs and service gateways. Controls are mapped to CIS OCI Benchmark, Oracle's own security best practices, and the client's regulatory framework (HIPAA, PCI, SOC 2, or ISO 27001).",
    },
  ],
  "ot-security": [
    {
      q: "What is an OT SOC?",
      a: "An OT SOC (Operational Technology Security Operations Center) is a security monitoring and response function purpose-built for industrial control systems, SCADA, and connected manufacturing environments. It uses passive, protocol-aware sensors instead of endpoint agents, understands industrial protocols like Modbus and DNP3, and prioritizes safety and uptime over confidentiality — the inverse of a traditional IT SOC.",
    },
    {
      q: "How is OT security different from IT security?",
      a: "OT security prioritizes safety and availability over confidentiality, deals with 15-to-30-year asset lifespans, cannot rely on frequent patching, and monitors deterministic industrial protocols. IT security prioritizes confidentiality, works with 3-to-5-year hardware refresh cycles, patches monthly, and inspects encrypted traffic. The tools, staffing, and response playbooks are meaningfully different.",
    },
    {
      q: "What is IEC 62443?",
      a: "IEC 62443 is the leading international standard for industrial cybersecurity, covering people, process, and technology across asset owners, integrators, and product suppliers. It defines security levels (SL 1–4), zones and conduits, and lifecycle requirements. Secure Traces uses IEC 62443 as the baseline framework for OT security assessments and program design across manufacturing, energy, and utilities.",
    },
    {
      q: "Can you monitor SCADA and ICS systems without disrupting operations?",
      a: "Yes. Secure Traces deploys passive network sensors that read a mirror of industrial traffic without injecting packets or requiring agents on control devices. Deployment is coordinated with plant engineers, follows IEC 62443 zone-and-conduit principles, and typically completes without any change to running processes — critical for environments where downtime is measured in millions per hour.",
    },
    {
      q: "How do you handle legacy industrial equipment?",
      a: "Legacy equipment is protected through compensating controls rather than patching: network segmentation, protocol-aware monitoring, strict allow-lists, jump hosts with recorded sessions, and OT-specific detection rules. Where vendor support has ended, virtual patching and micro-segmentation contain risk until equipment can be replaced in a planned refresh cycle.",
    },
  ],
  "healthcare-pharmacy": [
    {
      q: "What healthcare technology services does Secure Traces provide?",
      a: "Secure Traces provides clinical workflow modernization, EHR and pharmacy integrations, HL7 and FHIR interoperability, medical-device security, HIPAA and HITRUST program build, GxP-ready system validation, and PHI-safe AI copilots for clinicians and PBM operations. Services cover hospitals, health systems, payers, PBMs, and pharmaceutical manufacturers.",
    },
    {
      q: "What does HIPAA compliance require technically?",
      a: "HIPAA's Security Rule requires administrative, physical, and technical safeguards for PHI: access controls with unique user IDs, audit logging, integrity controls, transmission encryption, encryption at rest for ePHI, workstation and device security, and a documented risk analysis. Business Associate Agreements are required with every vendor that touches PHI, and breach notification obligations kick in within 60 days.",
    },
    {
      q: "What is GxP and why does it matter for pharma systems?",
      a: "GxP is the umbrella term for FDA and EMA good-practice regulations — GMP for manufacturing, GCP for clinical trials, GLP for laboratories, GDP for distribution. Any system that creates, modifies, or stores GxP data must be validated, produce trustworthy electronic records under 21 CFR Part 11, and support audit trails. It matters because non-compliance can halt product release or trigger FDA warning letters.",
    },
    {
      q: "Do you support HL7 and FHIR integrations?",
      a: "Yes. Secure Traces designs and operates HL7 v2, HL7 v3/CDA, and FHIR R4 integrations across EHRs, PBMs, labs, imaging, and payer platforms. Common patterns include FHIR APIs on top of legacy HL7 v2 feeds, patient-access APIs aligned to CMS Interoperability rules, and provider-directory integrations. All integrations run behind PHI-safe logging and encryption in transit.",
    },
    {
      q: "How do you secure connected medical devices?",
      a: "Connected medical devices are secured through passive network discovery, device-behavior baselining, network micro-segmentation, hardened access via jump hosts, and continuous monitoring for anomalous protocols and outbound connections. The approach follows FDA pre-market and post-market cybersecurity guidance and MDS2 disclosures, and integrates with the hospital SOC so device alerts reach responders in real time.",
    },
  ],
  "insurance-pc": [
    {
      q: "What insurance technology services does Secure Traces provide?",
      a: "Secure Traces provides P&C core system modernization, claims automation, underwriting and pricing analytics, fraud detection, agent and broker portals, data platform modernization, and NAIC-aligned model governance. Programs run across Guidewire, Duck Creek, and homegrown core platforms, and typically include the AI, integration, and cybersecurity work required to operationalize the change.",
    },
    {
      q: "What is P&C core system modernization?",
      a: "P&C core system modernization is the multi-year program of replacing or wrapping legacy policy administration, billing, and claims systems with modern, API-first platforms — often Guidewire, Duck Creek, or a cloud-native core. Done well, it enables straight-through processing, faster product launch, real-time analytics, and a lower cost per policy while keeping regulators and reinsurers satisfied.",
    },
    {
      q: "How does AI improve claims processing?",
      a: "AI accelerates claims by automating first-notice-of-loss intake, extracting structured data from documents and images, triaging severity, detecting fraud signals, and recommending settlement ranges. Straight-through processing handles simple claims end-to-end while complex claims land on adjusters with a fully populated file. The measurable outcomes are shorter cycle time, lower loss-adjustment expense, and higher customer satisfaction.",
    },
    {
      q: "Can you integrate with existing policy administration systems?",
      a: "Yes. Secure Traces integrates with Guidewire (PolicyCenter, ClaimCenter, BillingCenter), Duck Creek, Insurity, Majesco, and legacy mainframe cores via APIs, event streams, ESB, and file interfaces. The pattern is typically an API and event layer in front of the core so AI, portals, and analytics workloads never depend directly on legacy interfaces.",
    },
    {
      q: "How do you handle insurance regulatory reporting?",
      a: "Regulatory reporting is treated as a first-class data product: a governed data platform ingests policy, claims, and financial data, applies NAIC and state-specific rules, produces statutory statements (Yellow Book, Schedule P, and market-conduct filings), and preserves lineage for examination. Model governance for pricing and fraud AI is documented to NAIC Model Bulletin #4 expectations.",
    },
  ],
  "workforce-enablement": [
    {
      q: "What is workforce enablement?",
      a: "Workforce enablement is the practice of scaling technology programs with the right specialized talent — cybersecurity, AI/ML, Oracle, cloud, OT, and data engineering — through staff augmentation, managed teams, or outcome-based delivery. It is distinct from generic staffing because roles are pre-vetted for the specific technology stack and regulatory environment the client operates in.",
    },
    {
      q: "What roles can Secure Traces staff?",
      a: "Secure Traces staffs SOC analysts (L1–L3), incident responders, threat hunters, offensive security engineers, cloud security architects, Oracle Fusion functional and technical consultants, OCI cloud engineers, AI/ML and MLOps engineers, data engineers, platform engineers, and OT/ICS security specialists. Program-management and delivery-lead roles are available to run the resulting teams.",
    },
    {
      q: "What engagement models do you offer?",
      a: "Secure Traces offers four engagement models: staff augmentation for named skills, managed teams for ongoing capacity, outcome-based delivery for fixed-scope programs with SLAs, and security-cleared talent for regulated and government-adjacent engagements. Models can be mixed within a single client so, for example, an SOC runs as an outcome while a cloud team runs as staff augmentation.",
    },
    {
      q: "How quickly can you place specialized talent?",
      a: "Common cybersecurity, Oracle, and cloud roles are placed in one to three weeks. Highly specialized roles — OT security, senior AI/ML engineers, Fusion technical leads — typically land in three to six weeks. Security-cleared resources take four to ten weeks depending on the clearance level required and the client's onboarding process.",
    },
    {
      q: "Do you provide security-cleared resources?",
      a: "Yes. Secure Traces maintains a bench of security-cleared consultants for engagements with regulated and government-adjacent clients, including work that touches critical infrastructure, defense supply chain, or classified environments. Clearance levels, background checks, and citizenship requirements are matched to each specific engagement.",
    },
  ],
};

// ---- Big FAQ page: 20+ questions across 6 categories ----

export const faqPageGroups: FAQGroup[] = [
  {
    title: "About Secure Traces",
    items: [
      homepageFAQs[0], // What does Secure Traces do?
      homepageFAQs[2], // Industries
      homepageFAQs[3], // Certified
      {
        q: "How is Secure Traces different from a traditional consulting firm?",
        a: "Secure Traces combines senior consulting with production engineering and 24×7 managed operations under one roof. Clients get the architecture and strategy of a top-tier consultancy plus the delivery accountability and run-cost economics of a managed service provider — with cybersecurity, AI, and Oracle expertise integrated instead of siloed across three vendors.",
      },
    ],
  },
  {
    title: "Cybersecurity Services",
    items: serviceFAQs.cybersecurity,
  },
  {
    title: "AI & Agentic Automation",
    items: serviceFAQs["ai-solutions"],
  },
  {
    title: "Healthcare & Compliance",
    items: [
      serviceFAQs["healthcare-pharmacy"][1], // HIPAA
      serviceFAQs["healthcare-pharmacy"][2], // GxP
      serviceFAQs["healthcare-pharmacy"][3], // HL7/FHIR
      serviceFAQs["healthcare-pharmacy"][4], // medical devices
    ],
  },
  {
    title: "Oracle & Cloud",
    items: [
      serviceFAQs["oracle-cloud-erp"][1], // OCI vs ERP
      serviceFAQs["oracle-cloud-erp"][2], // migration length
      serviceFAQs["oracle-cloud-erp"][3], // Fusion
      serviceFAQs["oracle-cloud-erp"][4], // security
    ],
  },
  {
    title: "Engagement & Pricing",
    items: [
      homepageFAQs[4], // How to start
      serviceFAQs["workforce-enablement"][2], // engagement models
      serviceFAQs["workforce-enablement"][3], // speed
      {
        q: "How does Secure Traces price its services?",
        a: "Pricing is structured to match the engagement model. Assessments and discrete projects are fixed-fee. Staff augmentation is time-and-materials with published rate cards. Managed services (SOC, Oracle run, AI platform) are monthly subscriptions sized by scope — devices, users, data volume, or agents. Outcome-based work is priced against measurable KPIs with gain-share options.",
      },
      {
        q: "Do you sign HIPAA Business Associate Agreements and standard security contracts?",
        a: "Yes. Secure Traces signs HIPAA Business Associate Agreements, standard MSAs and SOWs, mutual NDAs, and cybersecurity addenda covering breach notification, data handling, subcontractor flow-down, and audit rights. The firm carries cyber, professional, and general liability insurance appropriate for enterprise engagements and can share certificates on request.",
      },
    ],
  },
];