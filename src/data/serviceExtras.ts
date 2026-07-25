// Extended content for service detail pages — What's included, How we deliver,
// Who this is for, and named tooling / frameworks. Written to be specific and
// verifiable rather than marketing filler.

export type Phase = { name: string; duration: string; activities: string[] };
export type ToolRef = { name: string; purpose: string };
export type WhoFor = { size: string; industries: string; situation: string };

export type ServiceExtras = {
  whatsIncluded: string[];
  howWeDeliver: Phase[];
  whoThisIsFor: WhoFor;
  tooling: ToolRef[];
  standards: string[];
};

export const serviceExtras: Record<string, ServiceExtras> = {
  cybersecurity: {
    whatsIncluded: [
      "24×7 SOC monitoring across endpoint, identity, cloud, email, and network telemetry",
      "SIEM engineering and content development (detection rules, use-case coverage, tuning)",
      "XDR/EDR deployment, policy design, and continuous rule management",
      "Managed vulnerability scanning with risk-based prioritization and remediation tickets",
      "External and internal penetration testing with retest included",
      "Cloud Security Posture Management (CSPM) for AWS, Azure, GCP, and OCI",
      "Identity threat detection and PAM integration",
      "Incident response retainer with 1-hour SLA and forensic imaging",
      "Executive and technical reporting mapped to NIST CSF, ISO 27001, HIPAA, or PCI DSS",
      "Quarterly purple-team exercises and detection engineering reviews",
    ],
    howWeDeliver: [
      {
        name: "Discovery",
        duration: "Weeks 1–2",
        activities: [
          "Asset, identity, and data-flow inventory across on-prem and cloud",
          "Current-state SOC and tooling gap analysis",
          "Threat modeling against MITRE ATT&CK enterprise techniques",
          "Compliance scope mapping (HIPAA, PCI, SOC 2, ISO 27001, NAIC)",
        ],
      },
      {
        name: "Engineer",
        duration: "Weeks 3–8",
        activities: [
          "SIEM / XDR onboarding, log-source connectors, and parser validation",
          "Detection rule pack deployment plus client-specific tuning",
          "SOAR playbook development for containment, eradication, and notification",
          "Runbooks, RACI, and integration with client ITSM and ticketing",
        ],
      },
      {
        name: "Operate",
        duration: "Ongoing",
        activities: [
          "24×7 monitoring, triage, and analyst-led response with defined MTTD/MTTA/MTTC SLAs",
          "Continuous threat hunting and detection engineering",
          "Monthly service reviews, quarterly business reviews, annual pen test",
          "Audit evidence packages for SOC 2, ISO 27001, HIPAA, and PCI",
        ],
      },
    ],
    whoThisIsFor: {
      size: "Mid-market to enterprise (500 – 50,000 endpoints, $50M – $10B revenue)",
      industries: "Healthcare, insurance, financial services, manufacturing, critical infrastructure, SaaS",
      situation:
        "Organizations that need 24×7 detection and response but cannot justify the 10–14 FTEs and tooling required to run a mature in-house SOC, or that already have a SOC and want senior analyst augmentation, threat hunting, and detection engineering.",
    },
    tooling: [
      { name: "Microsoft Sentinel", purpose: "Cloud-native SIEM and SOAR" },
      { name: "Splunk Enterprise Security", purpose: "SIEM for high-volume log estates" },
      { name: "CrowdStrike Falcon", purpose: "EDR / XDR / identity protection" },
      { name: "SentinelOne Singularity", purpose: "Autonomous EDR and XDR" },
      { name: "Palo Alto Cortex XDR/XSIAM", purpose: "Unified XDR and SecOps platform" },
      { name: "Wazuh", purpose: "Open-source XDR and log analysis" },
      { name: "Exabeam", purpose: "UEBA and next-gen SIEM analytics" },
      { name: "Tenable / Qualys / Rapid7", purpose: "Vulnerability management" },
      { name: "Wiz / Prisma Cloud", purpose: "CSPM and cloud workload protection" },
      { name: "CyberArk / BeyondTrust", purpose: "Privileged access management" },
    ],
    standards: [
      "NIST Cybersecurity Framework 2.0",
      "NIST SP 800-53 Rev. 5",
      "ISO/IEC 27001:2022 and 27002",
      "CIS Controls v8",
      "MITRE ATT&CK",
      "HIPAA Security Rule",
      "PCI DSS v4.0",
      "SOC 2 Type II",
    ],
  },

  "ai-solutions": {
    whatsIncluded: [
      "AI readiness assessment with 12-month prioritized roadmap",
      "Enterprise AI governance framework aligned to NIST AI RMF and ISO/IEC 42001",
      "MCP (Model Context Protocol) gateway design, deployment, and policy authoring",
      "Retrieval-augmented generation (RAG) platform build on client data",
      "Agentic AI development: single-agent workflows and multi-agent orchestration",
      "LLM fine-tuning, evaluation harness, and red-team testing",
      "PII / PHI guardrails, prompt-injection defense, and DLP integration",
      "MLOps pipelines: model registry, CI/CD, drift and cost monitoring",
      "Human-in-the-loop review workflows and approval routing",
      "Immutable audit logs of prompts, retrieved context, tool calls, and outputs",
    ],
    howWeDeliver: [
      {
        name: "Assess",
        duration: "Weeks 1–3",
        activities: [
          "Use-case discovery workshops with business and IT stakeholders",
          "Data-foundation, identity, and security posture review",
          "Vendor and model inventory including shadow-AI discovery",
          "Total-cost model and success-metric definition",
        ],
      },
      {
        name: "Build",
        duration: "Weeks 4–14",
        activities: [
          "Reference architecture and MCP gateway deployment",
          "First production agent (typically claims, service desk, or SOC assist)",
          "RAG pipeline with vector store, chunking strategy, and eval harness",
          "Guardrails: PII/PHI redaction, prompt-injection filters, RBAC on tools",
        ],
      },
      {
        name: "Scale & Govern",
        duration: "Ongoing",
        activities: [
          "Model registry, evaluation gates, and drift monitoring",
          "Quarterly red-team exercises and policy review",
          "Cost, latency, and quality KPIs published to a governance council",
          "Rollout of additional agents against the roadmap",
        ],
      },
    ],
    whoThisIsFor: {
      size: "Enterprises with $100M+ revenue and a defined data platform",
      industries: "Healthcare, insurance, financial services, manufacturing, professional services",
      situation:
        "Organizations moving from AI pilots to production agents that must pass security, privacy, and audit review — especially in regulated environments where agents will touch PHI, PII, or financial data.",
    },
    tooling: [
      { name: "OpenAI GPT-4 / GPT-4o", purpose: "General-purpose LLM inference" },
      { name: "Anthropic Claude 3.5 / Claude 4", purpose: "Long-context reasoning and tool use" },
      { name: "Azure OpenAI Service", purpose: "Enterprise LLM hosting with data residency" },
      { name: "AWS Bedrock", purpose: "Multi-model foundation-model service" },
      { name: "Google Vertex AI", purpose: "Gemini models and MLOps" },
      { name: "Model Context Protocol (MCP)", purpose: "Standardized agent-to-tool connectivity" },
      { name: "LangChain / LangGraph", purpose: "Agent orchestration and workflow graphs" },
      { name: "LlamaIndex", purpose: "RAG data pipelines and indexing" },
      { name: "Pinecone / Weaviate / pgvector", purpose: "Vector stores for retrieval" },
      { name: "MLflow / Weights & Biases", purpose: "Experiment tracking and model registry" },
      { name: "Presidio / Nightfall", purpose: "PII and PHI detection and redaction" },
    ],
    standards: [
      "NIST AI Risk Management Framework (AI RMF 1.0)",
      "ISO/IEC 42001 AI management systems",
      "ISO/IEC 23894 AI risk guidance",
      "OWASP Top 10 for LLM Applications",
      "EU AI Act (high-risk system classification)",
      "NAIC Model Bulletin on the Use of AI Systems by Insurers",
    ],
  },

  "oracle-cloud-erp": {
    whatsIncluded: [
      "OCI landing zone design and deployment aligned to CIS OCI Benchmark",
      "Oracle Fusion Cloud ERP, HCM, and SCM implementation or extension",
      "On-premises Oracle EBS, PeopleSoft, and JD Edwards migration to OCI",
      "Oracle Database and Exadata on OCI including Data Guard and RAC",
      "Integrations via Oracle Integration Cloud (OIC) and REST/SOAP APIs",
      "OCI security hardening: Cloud Guard, Security Zones, Vault, Data Safe",
      "24×7 managed operations for OCI infrastructure and Fusion applications",
      "Quarterly Fusion release management, regression testing, and adoption support",
      "FinOps: cost visibility, universal credits optimization, right-sizing",
      "Reporting and analytics on Oracle Analytics Cloud (OAC) and Fusion Analytics",
    ],
    howWeDeliver: [
      {
        name: "Assess & Design",
        duration: "Weeks 1–6",
        activities: [
          "Current-state inventory of Oracle applications, databases, and integrations",
          "OCI landing-zone architecture and IAM compartment design",
          "Wave planning for migration or a Fusion module rollout",
          "License mobility analysis (BYOL vs Universal Credits)",
        ],
      },
      {
        name: "Build & Migrate",
        duration: "Months 2–9",
        activities: [
          "Landing zone provisioning, network topology, and hybrid connectivity",
          "Database migration via ZDM, Data Pump, or GoldenGate",
          "Fusion configuration, extensions, and data conversion",
          "System integration testing, UAT, and cutover rehearsals",
        ],
      },
      {
        name: "Operate & Optimize",
        duration: "Ongoing",
        activities: [
          "24×7 monitoring of OCI and Fusion with defined SLAs",
          "Quarterly release management for Fusion Cloud",
          "Continuous FinOps and security-posture reviews",
          "Enhancement backlog delivery through a shared support pod",
        ],
      },
    ],
    whoThisIsFor: {
      size: "Enterprises with $200M+ revenue running Oracle Database or ERP",
      industries: "Healthcare, insurance, financial services, manufacturing, retail, higher education",
      situation:
        "CIOs, CFOs, and enterprise architects modernizing legacy Oracle E-Business Suite or PeopleSoft estates, adopting Fusion Cloud ERP, or consolidating databases onto OCI to reduce license and infrastructure cost.",
    },
    tooling: [
      { name: "Oracle Cloud Infrastructure (OCI)", purpose: "IaaS/PaaS for Oracle and non-Oracle workloads" },
      { name: "Oracle Fusion Cloud ERP", purpose: "SaaS finance, procurement, projects, SCM" },
      { name: "Oracle Cloud HCM", purpose: "SaaS human capital management" },
      { name: "Oracle Integration Cloud (OIC)", purpose: "iPaaS for Fusion and third-party integrations" },
      { name: "Oracle Zero Downtime Migration (ZDM)", purpose: "Database migration to OCI" },
      { name: "Oracle GoldenGate", purpose: "Real-time data replication" },
      { name: "Oracle Data Safe & Cloud Guard", purpose: "Database security and CSPM" },
      { name: "Oracle Analytics Cloud (OAC)", purpose: "Reporting and analytics" },
    ],
    standards: [
      "CIS Oracle Cloud Infrastructure Foundations Benchmark",
      "Oracle Cloud Adoption Framework (CAF)",
      "ISO/IEC 27001:2022",
      "SOC 1 / SOC 2",
      "HIPAA (for regulated workloads)",
      "PCI DSS v4.0 (for payment workloads)",
    ],
  },

  "ot-security": {
    whatsIncluded: [
      "Passive OT asset discovery and protocol-aware inventory",
      "OT SOC monitoring with 24×7 analyst coverage",
      "ICS/SCADA-specific detection content and threat intelligence",
      "Network segmentation aligned to Purdue Model levels 0–5",
      "IEC 62443 zone-and-conduit design and security-level target definition",
      "Secure remote access for OEM vendors and engineers via jump hosts",
      "OT incident response playbooks and tabletop exercises with plant operations",
      "OT risk assessments mapped to IEC 62443, NIST 800-82, and NERC CIP",
      "Virtual patching and compensating controls for unpatchable legacy assets",
      "Bridging with the IT SOC for unified incident handling",
    ],
    howWeDeliver: [
      {
        name: "Assess",
        duration: "Weeks 1–4",
        activities: [
          "Site walkdowns and network architecture review with plant engineering",
          "Passive sensor pilot on one production line or substation",
          "Asset inventory and communication baseline",
          "IEC 62443 gap analysis and risk register",
        ],
      },
      {
        name: "Segment & Deploy",
        duration: "Months 2–6",
        activities: [
          "Zone-and-conduit design and firewall / DMZ rollout",
          "Sensor deployment across sites (Nozomi, Claroty, or Dragos)",
          "Secure remote access architecture and vendor onboarding",
          "IR playbooks integrated with plant safety procedures",
        ],
      },
      {
        name: "Operate",
        duration: "Ongoing",
        activities: [
          "24×7 OT SOC monitoring with cyber-physical severity model",
          "Continuous asset discovery and change monitoring",
          "Annual purple-team exercises coordinated with plant windows",
          "Compliance evidence for NERC CIP, TSA pipeline directives, or NIS2",
        ],
      },
    ],
    whoThisIsFor: {
      size: "Multi-site operators with 3+ plants, refineries, substations, or facilities",
      industries: "Manufacturing, pharma manufacturing, energy and utilities, oil and gas, water, transportation",
      situation:
        "Operations and security leaders who need OT visibility and incident response without disrupting production, especially where legacy Windows XP / Server 2003 HMIs and unpatchable PLCs coexist with modern MES and cloud analytics.",
    },
    tooling: [
      { name: "Nozomi Networks Guardian", purpose: "Passive OT asset discovery and threat detection" },
      { name: "Claroty xDome / CTD", purpose: "OT/IoT/IoMT visibility and vulnerability management" },
      { name: "Dragos Platform", purpose: "ICS-specific threat detection and hunting" },
      { name: "Cisco Cyber Vision", purpose: "OT visibility integrated with IE switches" },
      { name: "Xage / BeyondTrust", purpose: "Zero-trust OT remote access" },
      { name: "Palo Alto IoT Security", purpose: "Device profiling and segmentation" },
      { name: "Wireshark / Zeek", purpose: "OT protocol inspection (Modbus, DNP3, S7, OPC UA)" },
    ],
    standards: [
      "IEC 62443-2-1, 62443-3-2, 62443-3-3",
      "NIST SP 800-82 Rev. 3",
      "NERC CIP-002 through CIP-014",
      "TSA Pipeline Security Directives",
      "EU NIS2 Directive",
      "ISA/IEC Purdue Reference Model",
    ],
  },

  "healthcare-pharmacy": {
    whatsIncluded: [
      "EHR integration and workflow modernization (Epic, Cerner/Oracle Health, Meditech, Allscripts)",
      "HL7 v2, HL7 v3/CDA, and FHIR R4 API design and operation",
      "Pharmacy management and PBM integrations, including eRx and NCPDP SCRIPT",
      "Claims workflow automation, prior authorization, and 837/835 EDI",
      "HIPAA Security Rule program build with policies, evidence, and training",
      "HITRUST CSF readiness and certification support",
      "GxP-ready system validation for pharma manufacturing and labs",
      "Medical device inventory, MDS2 review, and network micro-segmentation",
      "PHI-safe AI copilots for clinical documentation, coding, and pharmacist workflows",
      "24×7 healthcare-aware SOC monitoring and incident response",
    ],
    howWeDeliver: [
      {
        name: "Assess",
        duration: "Weeks 1–4",
        activities: [
          "HIPAA risk analysis and data-flow mapping across clinical and pharmacy systems",
          "Integration inventory: HL7 v2 feeds, FHIR APIs, EDI trading partners",
          "Medical-device inventory and MDS2 review with biomed engineering",
          "Roadmap with prioritized security, integration, and AI initiatives",
        ],
      },
      {
        name: "Build",
        duration: "Months 2–9",
        activities: [
          "FHIR API layer over legacy HL7 v2 feeds",
          "Claims and prior-auth automation with tracking dashboards",
          "PHI-safe AI copilot deployment behind MCP gateway with DLP",
          "HITRUST or HIPAA control implementation and evidence collection",
        ],
      },
      {
        name: "Operate",
        duration: "Ongoing",
        activities: [
          "Managed integration engine and API platform",
          "24×7 SOC with medical-device and clinical-system alerting",
          "Quarterly risk analyses and business associate audits",
          "AI model monitoring for drift, bias, and PHI leakage",
        ],
      },
    ],
    whoThisIsFor: {
      size: "Hospitals and health systems (200 beds+), PBMs, health plans, and pharma manufacturers",
      industries: "Providers, payers, PBMs, pharmacies, pharma, med-device",
      situation:
        "Healthcare technology leaders modernizing EHR-adjacent workflows, integrating clinical and pharmacy data, or deploying AI copilots that must satisfy HIPAA, HITECH, HITRUST, and FDA cybersecurity expectations.",
    },
    tooling: [
      { name: "Epic / Oracle Health (Cerner) / Meditech", purpose: "EHR platforms integrated via HL7 and FHIR" },
      { name: "Mirth Connect / Rhapsody / InterSystems", purpose: "Integration engines for HL7 v2 and FHIR" },
      { name: "Redox", purpose: "Cloud-native healthcare interoperability" },
      { name: "AWS HealthLake / Azure Health Data Services", purpose: "FHIR-native cloud data platforms" },
      { name: "Claroty Medigate / Armis", purpose: "Medical-device discovery and security" },
      { name: "Presidio / Nightfall", purpose: "PHI detection and redaction for AI" },
      { name: "Nuance DAX / Suki / Abridge", purpose: "Clinical documentation AI (integration partners)" },
    ],
    standards: [
      "HIPAA Privacy and Security Rules",
      "HITECH Act breach notification",
      "HITRUST CSF v11",
      "21 CFR Part 11 electronic records and signatures",
      "FDA pre-market and post-market cybersecurity guidance",
      "HL7 v2.x, HL7 FHIR R4 (US Core)",
      "NCPDP SCRIPT for eRx",
      "CMS Interoperability and Patient Access Final Rule",
    ],
  },

  "insurance-pc": {
    whatsIncluded: [
      "Guidewire, Duck Creek, Insurity, and Majesco implementation and extension",
      "Legacy core wrap: API and event layer around mainframe or homegrown cores",
      "Claims automation: FNOL, triage, document intelligence, and settlement support",
      "AI-driven underwriting, pricing, and fraud detection",
      "Third-party data enrichment (LexisNexis, Verisk, telematics, IoT)",
      "Agent, broker, and policyholder digital portals",
      "Data platforms for actuarial, regulatory, and executive reporting",
      "NAIC-aligned model governance, documentation, and validation",
      "Statutory reporting (Yellow Book, Schedule P, market-conduct filings)",
      "Cloud migration and cybersecurity for insurance data estates",
    ],
    howWeDeliver: [
      {
        name: "Discover",
        duration: "Weeks 1–4",
        activities: [
          "Line-of-business, core-platform, and integration inventory",
          "Value-stream analysis across policy, billing, claims, underwriting",
          "Modernization path selection (replatform, wrap, or SaaS core)",
          "Data governance and model-risk baseline",
        ],
      },
      {
        name: "Deliver",
        duration: "Months 2–12",
        activities: [
          "Core system configuration, extensions, and integrations",
          "Claims and underwriting AI models with human-in-the-loop review",
          "API and event layer for straight-through processing",
          "Data lakehouse for actuarial and regulatory reporting",
        ],
      },
      {
        name: "Operate",
        duration: "Ongoing",
        activities: [
          "Managed support for core platforms and integrations",
          "Model monitoring for drift, bias, and adverse selection",
          "Quarterly regulatory review and control attestation",
          "Enhancement backlog against combined-ratio and NPS targets",
        ],
      },
    ],
    whoThisIsFor: {
      size: "P&C carriers, reinsurers, and MGAs with $100M+ direct written premium",
      industries: "Personal lines, commercial lines, specialty, workers' compensation, reinsurance",
      situation:
        "CIOs and COOs at P&C carriers modernizing legacy cores, launching new lines on cloud-native platforms, or layering AI onto existing policy administration systems to improve combined ratio and cycle time.",
    },
    tooling: [
      { name: "Guidewire InsuranceSuite (PolicyCenter, BillingCenter, ClaimCenter)", purpose: "P&C core platform" },
      { name: "Duck Creek Policy / Billing / Claims", purpose: "P&C core platform" },
      { name: "Insurity, Majesco, EIS", purpose: "Alternative core platforms" },
      { name: "MuleSoft / Boomi / Kafka", purpose: "API and event integration" },
      { name: "Databricks / Snowflake", purpose: "Insurance data lakehouse and analytics" },
      { name: "LexisNexis / Verisk / TransUnion", purpose: "Third-party risk data enrichment" },
      { name: "Shift Technology / FRISS", purpose: "Fraud detection AI (integration partners)" },
      { name: "H2O.ai / DataRobot", purpose: "Actuarial and underwriting modeling" },
    ],
    standards: [
      "NAIC Model Bulletin on the Use of AI Systems by Insurers",
      "NAIC Model Law #668 Insurance Data Security",
      "NAIC ORSA guidance",
      "SOC 1 / SOC 2",
      "ISO/IEC 27001:2022",
      "GDPR and state privacy laws (CCPA/CPRA, VCDPA)",
      "ACORD data standards",
    ],
  },

  "workforce-enablement": {
    whatsIncluded: [
      "Named-skill staff augmentation for cybersecurity, cloud, Oracle, AI/ML, data, and OT",
      "Managed pods delivering ongoing capacity against a defined backlog",
      "Outcome-based delivery with SLAs and fixed-fee milestones",
      "Security-cleared resources for regulated and government-adjacent engagements",
      "Onshore, nearshore (LatAm), and offshore (India) delivery blends",
      "Vendor management, timesheet governance, and consolidated invoicing",
      "Role-based training programs for SOC, cloud, Oracle, and AI teams",
      "Certification preparation (CISSP, CCSP, OSCP, Oracle Cloud, AWS/Azure, ISC2 CC)",
      "Interview panels and vetting for hard-to-hire senior roles",
      "Transition planning for backfill and knowledge transfer",
    ],
    howWeDeliver: [
      {
        name: "Intake",
        duration: "Week 1",
        activities: [
          "Requirement clarification with hiring manager and technical panel",
          "Rate card, contract vehicle, and background-check profile alignment",
          "Sourcing plan across bench, network, and targeted market",
        ],
      },
      {
        name: "Shortlist",
        duration: "Weeks 1–3",
        activities: [
          "Technical vetting including practical assessment where relevant",
          "Reference checks and clearance verification",
          "Client interview loops with same-day feedback capture",
        ],
      },
      {
        name: "Deliver & Retain",
        duration: "Ongoing",
        activities: [
          "Onboarding, security clearance handling, and equipment provisioning",
          "Performance check-ins at 30 / 60 / 90 days",
          "Backup coverage and transition planning if a resource rolls off",
          "Quarterly business review with fill rates, retention, and satisfaction metrics",
        ],
      },
    ],
    whoThisIsFor: {
      size: "Enterprises and government-adjacent programs, typically 500 – 100,000 employees",
      industries: "Cybersecurity, healthcare, insurance, financial services, defense supply chain, energy",
      situation:
        "Technology and security leaders scaling programs faster than internal recruiting can deliver — especially for senior SOC, AI/ML, Oracle Fusion, OCI, and OT roles that hiring markets underserve.",
    },
    tooling: [
      { name: "SmartRecruiters / Greenhouse", purpose: "ATS integration for client hiring workflows" },
      { name: "HackerRank / CoderPad", purpose: "Technical assessment" },
      { name: "Fieldglass / Beeline", purpose: "VMS integration for enterprise programs" },
      { name: "LinkedIn Recruiter / Hired", purpose: "Sourcing" },
      { name: "Sterling / Checkr", purpose: "Background checks and clearance workflows" },
    ],
    standards: [
      "US Department of Labor and state contractor classification",
      "GDPR for EU-based resources",
      "SOC 2 for candidate data handling",
      "US Public Trust and Secret / Top Secret clearance frameworks (as required)",
    ],
  },
};

export const getServiceExtras = (slug: string) => serviceExtras[slug];