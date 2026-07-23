import svcOracle from "@/assets/svc-oracle.jpg";
import svcCyber from "@/assets/svc-cyber.jpg";
import svcAi from "@/assets/svc-ai.jpg";
import svcOt from "@/assets/svc-ot.jpg";
import svcHealth from "@/assets/svc-health.jpg";
import svcInsurance from "@/assets/svc-insurance.jpg";
import svcWorkforce from "@/assets/svc-workforce.jpg";
import {
  Cloud,
  ShieldCheck,
  Sparkles,
  Factory,
  HeartPulse,
  Building2,
  Users,
  type LucideIcon,
} from "lucide-react";

export type ServiceCapability = {
  title: string;
  summary: string;
  capabilities: string[];
  impact: string;
};

export type ServiceDetail = {
  slug: string;
  num: string;
  name: string;
  short: string;
  tagline: string;
  intro: string;
  context?: string;
  img: string;
  icon: LucideIcon;
  tags: string[];
  capabilities: ServiceCapability[];
  meta: { title: string; description: string };
};

export const services: ServiceDetail[] = [
  {
    slug: "oracle-cloud-erp",
    num: "01",
    name: "Oracle Cloud Infrastructure, Oracle ERP & Cloud ERP",
    short: "Modernize the enterprise core",
    tagline: "Integrated OCI + ERP programs that modernize the enterprise.",
    intro:
      "Integrated Oracle Cloud Infrastructure and ERP solutions designed to modernize enterprise systems, enhance performance, and drive operational efficiency.",
    img: svcOracle,
    icon: Cloud,
    tags: ["Architecture", "Migration", "Security Hardening", "Managed Services"],
    capabilities: [
      {
        title: "Oracle Cloud Infrastructure (OCI) Architecture & Implementation",
        summary:
          "We design, deploy, and optimize Oracle Cloud Infrastructure environments to support scalable, secure, and high-performance enterprise workloads — aligning cloud architecture with business objectives while ensuring resilience and operational efficiency.",
        capabilities: [
          "OCI architecture design and deployment",
          "Migration planning and execution (on-premises to OCI)",
          "High availability and disaster recovery configuration",
          "Network architecture and security design",
          "Performance optimization and workload scaling",
          "Hybrid and multi-cloud integration",
        ],
        impact:
          "Enables organizations to modernize infrastructure, improve scalability, and optimize performance while maintaining strong governance and security controls.",
      },
      {
        title: "Oracle ERP & Cloud ERP Implementation Services",
        summary:
          "End-to-end implementation services for Oracle ERP and Cloud ERP — streamlining operations, enhancing financial visibility, and improving decision-making through modern enterprise systems.",
        capabilities: [
          "Oracle ERP and Cloud ERP deployment and configuration",
          "Financials, procurement, supply chain, and HR module implementation",
          "Business process analysis and optimization",
          "Data migration and system integration",
          "Custom workflow configuration",
          "User training and adoption support",
        ],
        impact:
          "Accelerates digital transformation by aligning enterprise processes with modern ERP capabilities and improving operational efficiency.",
      },
      {
        title: "Oracle Cloud Infrastructure Managed Services",
        summary:
          "Continuous monitoring, administration, and optimization to ensure stable, secure, and high-performing cloud environments.",
        capabilities: [
          "Infrastructure monitoring and performance management",
          "Patch management and system updates",
          "Cost optimization and resource management",
          "Security configuration and compliance monitoring",
          "Backup, recovery, and disaster readiness",
          "Capacity planning and resource scaling",
        ],
        impact:
          "Reduces operational burden while improving reliability, security, and cost efficiency across OCI environments.",
      },
      {
        title: "Oracle ERP & Cloud ERP Managed Support",
        summary:
          "Ongoing support and optimization for Oracle ERP and Cloud ERP platforms — maintaining performance, enhancing functionality, and supporting evolving business needs.",
        capabilities: [
          "Functional and technical ERP support",
          "Release management and updates",
          "Performance tuning and system optimization",
          "Customization and integration support",
          "User access management and security controls",
          "Reporting and analytics enhancement",
        ],
        impact:
          "Ensures continuous system reliability and enables organizations to maximize value from their ERP investments.",
      },
      {
        title: "Oracle Cloud Security & Governance",
        summary:
          "Strengthens governance, identity management, and compliance across OCI and ERP environments through proactive monitoring and best-practice controls.",
        capabilities: [
          "Identity and access management for OCI and ERP",
          "Security architecture and risk assessments",
          "Data protection and encryption strategies",
          "Compliance alignment and audit readiness",
          "Continuous monitoring and threat detection",
          "Security posture optimization",
        ],
        impact:
          "Enhances security resilience and ensures enterprise cloud environments meet regulatory and operational requirements.",
      },
    ],
    meta: {
      title: "Oracle Cloud Infrastructure & ERP Services | Secure Traces",
      description:
        "Architect, migrate, and operate Oracle Cloud (OCI) and Oracle ERP / Cloud ERP — secure by design, managed for resilience.",
    },
  },
  {
    slug: "cybersecurity",
    num: "02",
    name: "Cybersecurity",
    short: "Proactive defense, intelligent detection",
    tagline: "Proactive defense, intelligent detection, resilient protection.",
    intro:
      "End-to-end cybersecurity services delivering proactive defense, intelligent threat detection, and resilient protection for today's digital landscape.",
    img: svcCyber,
    icon: ShieldCheck,
    tags: ["SOC", "SIEM", "XDR / MDR", "Zero Trust", "Pen Testing"],
    capabilities: [
      {
        title: "AI-Driven Security Operations Center (SOC) Services",
        summary:
          "Continuous monitoring, intelligent threat detection, and rapid incident response — combining skilled analysts with automation and machine learning.",
        capabilities: [
          "24/7 security monitoring and incident management",
          "AI-assisted alert analysis and behavioral analytics",
          "Automated response workflows and orchestration (SOAR)",
          "Threat intelligence integration and correlation",
          "Proactive threat hunting and forensic analysis",
          "Monitoring across endpoint, network, identity, and cloud environments",
        ],
        impact:
          "Improves operational efficiency, reduces false positives, and strengthens organizational resilience through intelligent automation and continuous protection.",
      },
      {
        title: "Next-Generation SIEM",
        summary:
          "Centralized visibility and advanced analytics across enterprise environments — detect, investigate, and respond to threats quickly and effectively.",
        capabilities: [
          "Centralized log management and event correlation",
          "AI-driven anomaly detection and risk scoring",
          "Real-time threat intelligence integration",
          "Compliance monitoring and reporting support",
          "Cloud-native and hybrid SIEM deployment and management",
          "Integration with XDR, EDR, and identity security platforms",
        ],
        impact:
          "Transforms large volumes of security data into actionable insights, enhancing threat detection while supporting compliance and governance.",
      },
      {
        title: "Extended Detection & Response (XDR / MDR)",
        summary:
          "Unified threat detection and response across endpoints, networks, cloud, and identities through advanced analytics and automation.",
        capabilities: [
          "Endpoint detection and response (EDR)",
          "Network and cloud activity monitoring",
          "Identity-based threat detection and protection",
          "AI-driven attack path analysis and correlation",
          "Automated containment and remediation workflows",
          "Continuous threat hunting and incident investigation",
        ],
        impact:
          "Provides comprehensive visibility across environments, reducing attacker dwell time and improving incident response effectiveness.",
      },
      {
        title: "Cloud Security & Identity Protection (Zero Trust)",
        summary:
          "Secure modern hybrid and cloud-native environments through Zero Trust principles and continuous monitoring.",
        capabilities: [
          "Cloud Security Posture Management (CSPM)",
          "Identity governance and threat detection",
          "Zero Trust architecture design and implementation",
          "Multi-cloud and SaaS security monitoring",
          "Privileged access management (PAM)",
          "AI-driven behavioral analytics for user access",
        ],
        impact:
          "Reduces risk exposure by strengthening identity controls, enforcing least-privilege access, and providing continuous visibility across cloud platforms.",
      },
      {
        title: "Continuous Security Validation & Exposure Management",
        summary:
          "Ongoing assessment of security controls to identify gaps and prioritize remediation based on real-world risk.",
        capabilities: [
          "Continuous attack surface monitoring",
          "Breach and attack simulation (BAS)",
          "AI-assisted risk prioritization and exposure analysis",
          "Security posture assessment and reporting",
          "Red team and purple team exercises",
        ],
        impact:
          "Enables proactive risk management by identifying weaknesses before they can be exploited and focusing remediation on critical exposures.",
      },
      {
        title: "Penetration Testing Services",
        summary:
          "Simulated real-world cyberattacks to evaluate the effectiveness of security controls and identify exploitable vulnerabilities.",
        capabilities: [
          "Network, web application, and cloud penetration testing",
          "External and internal security testing",
          "Wireless and infrastructure security assessments",
          "Red team simulation and adversary emulation",
          "Manual and automated testing methodologies",
          "Detailed reporting with remediation guidance",
        ],
        impact:
          "Realistic assessment of security posture — identifies weaknesses attackers could exploit and enables targeted remediation.",
      },
      {
        title: "Vulnerability Assessment Services",
        summary:
          "Identify, analyze, and prioritize security weaknesses across infrastructure, applications, and cloud environments.",
        capabilities: [
          "Automated and manual vulnerability scanning",
          "Risk-based prioritization and remediation planning",
          "Continuous vulnerability management programs",
          "Configuration and patch management assessments",
          "Compliance-focused vulnerability reporting",
          "Integration with threat intelligence and asset management",
        ],
        impact:
          "Maintains a strong security baseline by continuously identifying vulnerabilities and enabling efficient remediation aligned with business risk.",
      },
    ],
    meta: {
      title: "Cybersecurity Services | Secure Traces",
      description:
        "SOC, SIEM, XDR/MDR, Zero Trust identity, exposure management, and pen testing — engineered for continuous defense.",
    },
  },
  {
    slug: "ai-solutions",
    num: "03",
    name: "Artificial Intelligence Solutions & Services",
    short: "Adopt AI securely and responsibly",
    tagline: "Strategic AI for innovation, decision-making, and scale.",
    intro:
      "Strategic AI services designed to accelerate innovation, enhance decision-making, and drive scalable digital transformation.",
    img: svcAi,
    icon: Sparkles,
    tags: ["Strategy", "Agentic AI", "AI Security", "Automation", "MLOps"],
    capabilities: [
      {
        title: "AI Strategy, Advisory & Enterprise Roadmap",
        summary:
          "Help organizations define, prioritize, and operationalize AI initiatives aligned with business objectives, regulatory requirements, and technology readiness.",
        capabilities: [
          "AI maturity assessments and readiness evaluations",
          "Enterprise AI roadmap development",
          "Use-case identification and prioritization",
          "AI governance and risk frameworks",
          "Data strategy alignment and architecture planning",
          "Responsible and ethical AI implementation guidance",
        ],
        impact:
          "Transforms AI from experimentation into structured, scalable enterprise capability aligned with measurable business outcomes.",
      },
      {
        title: "Agentic AI & Autonomous Systems Development",
        summary:
          "Design and implement agentic AI systems capable of autonomous decision-making, task execution, and multi-step reasoning across enterprise environments.",
        capabilities: [
          "AI agents for workflow automation and orchestration",
          "Multi-agent systems and coordination frameworks",
          "LLM-powered enterprise assistants",
          "Autonomous decision engines",
          "Integration with ERP, security, and operational platforms",
          "Human-in-the-loop control models",
        ],
        impact:
          "Increases operational efficiency by automating complex, multi-step processes while maintaining oversight and governance.",
      },
      {
        title: "AI-Driven Cybersecurity & Threat Intelligence",
        summary:
          "Advanced AI models to enhance security detection, risk analysis, and automated response across enterprise environments.",
        capabilities: [
          "AI-enhanced threat detection and anomaly identification",
          "Behavioral analytics and insider threat monitoring",
          "AI-assisted SOC automation and alert triage",
          "Predictive threat intelligence modeling",
          "Automated incident response workflows",
          "AI-driven risk prioritization",
        ],
        impact:
          "Reduces response time, minimizes false positives, and strengthens cyber resilience through intelligent automation and predictive defense.",
      },
      {
        title: "Intelligent Automation & Process Optimization",
        summary:
          "AI-powered automation solutions that streamline operations, improve accuracy, and reduce manual effort across business functions.",
        capabilities: [
          "AI-powered workflow automation",
          "Intelligent document processing (IDP)",
          "Robotic process automation (RPA) with AI integration",
          "Predictive analytics and decision support",
          "Process mining and optimization",
          "Integration with ERP and cloud systems",
        ],
        impact:
          "Improves operational efficiency, lowers costs, and enhances decision-making through data-driven automation.",
      },
      {
        title: "AI Engineering, Integration & Managed AI Services",
        summary:
          "End-to-end AI engineering and lifecycle management — scalable deployment, performance monitoring, and continuous optimization.",
        capabilities: [
          "Model development and fine-tuning",
          "LLM integration and prompt engineering",
          "MLOps and AI lifecycle management",
          "Data engineering and pipeline optimization",
          "AI platform deployment (cloud and hybrid)",
          "Continuous monitoring, performance tuning, and governance",
        ],
        impact:
          "Ensures AI systems remain secure, scalable, compliant, and aligned with evolving business requirements.",
      },
    ],
    meta: {
      title: "Artificial Intelligence Solutions & Services | Secure Traces",
      description:
        "AI strategy, agentic systems, AI-driven cybersecurity, intelligent automation, and managed MLOps for the enterprise.",
    },
  },
  {
    slug: "ot-security",
    num: "04",
    name: "OT SOC — Operational Technology Security",
    short: "Protect critical infrastructure",
    tagline: "Defend industrial environments without disrupting operations.",
    intro:
      "Advanced OT cybersecurity solutions that secure industrial environments, minimize operational risk, and ensure resilience across critical systems.",
    context:
      "OT security differs significantly from traditional IT security — it protects physical systems and industrial processes where safety, reliability, and uptime are paramount. Our approach balances strong cybersecurity controls with operational continuity to safeguard critical infrastructure without impacting performance or safety.",
    img: svcOt,
    icon: Factory,
    tags: ["OT SOC", "Segmentation", "IEC 62443", "Zero Trust", "OT IR"],
    capabilities: [
      {
        title: "OT Security Monitoring & Threat Detection (OT SOC)",
        summary:
          "Continuous monitoring and threat detection tailored for industrial environments — deep OT protocol expertise plus advanced analytics, without disrupting operations.",
        capabilities: [
          "24/7 monitoring of ICS/SCADA and industrial networks",
          "OT-specific threat detection and anomaly analysis",
          "Integration with IT SOC for unified visibility",
          "Passive network monitoring (non-intrusive)",
          "Threat intelligence aligned to industrial threats",
          "Incident response tailored to operational environments",
        ],
        impact:
          "Enhances situational awareness across industrial environments while preserving system stability and operational uptime.",
      },
      {
        title: "OT Asset Visibility & Network Segmentation",
        summary:
          "Comprehensive discovery and segmentation to identify all OT assets and establish secure network boundaries aligned with industry frameworks.",
        capabilities: [
          "Passive asset discovery and inventory mapping",
          "Industrial protocol identification and analysis",
          "Network architecture review and segmentation design",
          "Purdue Model and ISA/IEC 62443 alignment",
          "Secure zone and conduit implementation",
          "Microsegmentation for critical assets",
        ],
        impact:
          "Reduces attack surfaces and limits lateral movement while improving visibility into unmanaged or legacy OT devices.",
      },
      {
        title: "OT Risk Assessments & Security Compliance",
        summary:
          "Evaluate vulnerabilities, operational risks, and compliance readiness across industrial environments without disrupting critical processes.",
        capabilities: [
          "OT-focused cybersecurity risk assessments",
          "NIST, IEC 62443, NERC CIP, and industry framework alignment",
          "Security maturity and gap analysis",
          "Architecture and configuration reviews",
          "Safety and operational risk analysis",
          "Remediation roadmaps and prioritization",
        ],
        impact:
          "Provides clear visibility into OT risks and aligns security investments with operational and regulatory requirements.",
      },
      {
        title: "Secure Remote Access & Identity Management for OT",
        summary:
          "Secure access controls for engineers, vendors, and operators requiring remote connectivity to critical industrial systems.",
        capabilities: [
          "Zero Trust remote access for OT environments",
          "Privileged access management (PAM) for operators and vendors",
          "Session monitoring and recording",
          "Multi-factor authentication (MFA) integration",
          "Secure jump hosts and controlled access gateways",
          "Identity-based monitoring for operational systems",
        ],
        impact:
          "Reduces risks from third-party access and credential compromise while maintaining operational efficiency.",
      },
      {
        title: "OT Incident Response & Cyber Resilience",
        summary:
          "Specialized incident response and resilience services designed to minimize downtime and maintain safety during cyber events impacting industrial systems.",
        capabilities: [
          "OT-specific incident response planning",
          "Playbooks aligned to industrial environments",
          "Cyber-physical risk mitigation strategies",
          "Backup, recovery, and resilience planning",
          "Tabletop exercises and simulations",
          "Integration with safety and engineering teams",
        ],
        impact:
          "Strengthens preparedness and enables rapid, coordinated response to minimize operational disruption and safety risks.",
      },
    ],
    meta: {
      title: "OT SOC & Operational Technology Security | Secure Traces",
      description:
        "ICS/SCADA monitoring, asset visibility, segmentation, OT risk, secure remote access, and OT incident response.",
    },
  },
  {
    slug: "healthcare-pharmacy",
    num: "05",
    name: "Healthcare & Pharmacy Technology",
    short: "Compliant, data-driven care systems",
    tagline: "Secure, compliant, data-driven clinical and pharmacy technology.",
    intro:
      "End-to-end healthcare and pharmacy technology services enabling secure, compliant, and data-driven clinical and operational transformation.",
    img: svcHealth,
    icon: HeartPulse,
    tags: ["EHR/EMR", "HL7/FHIR", "Claims", "HIPAA", "Cloud"],
    capabilities: [
      {
        title: "Healthcare & Pharmacy Systems Integration & Digital Modernization",
        summary:
          "Integrated technology that connects healthcare systems, pharmacy platforms, and operational applications to improve interoperability and patient care delivery.",
        capabilities: [
          "Integration with EHR/EMR systems and pharmacy management platforms",
          "Electronic prescribing (eRx) and medication workflow integration",
          "HL7/FHIR interoperability and API development",
          "Legacy system modernization and digital transformation",
          "Patient engagement portals and digital workflow automation",
          "Cloud-based healthcare application deployment",
        ],
        impact:
          "Improves care coordination and operational efficiency by enabling seamless data exchange across healthcare and pharmacy environments.",
      },
      {
        title: "Claims Processing & Revenue Cycle Optimization",
        summary:
          "Enhance claims lifecycle management across providers, pharmacies, payers, and PBMs — improving reimbursement accuracy and operational transparency.",
        capabilities: [
          "Claims workflow automation and adjudication optimization",
          "Integration with PBMs, clearinghouses, and payer systems",
          "Prior authorization automation and tracking",
          "Denial management and reimbursement analytics",
          "Real-time claims monitoring and reporting dashboards",
          "Revenue cycle process optimization",
        ],
        impact:
          "Reduces claim errors and denials while accelerating reimbursement through intelligent automation and data-driven insights.",
      },
      {
        title: "Data Engineering, Analytics & Clinical Intelligence",
        summary:
          "Advanced data platforms unifying clinical, operational, and financial data to support analytics, reporting, and decision-making.",
        capabilities: [
          "Healthcare and pharmacy data architecture design",
          "Data ingestion, transformation, and pipeline development",
          "Clinical and operational analytics solutions",
          "Medication adherence and patient outcome analytics",
          "Regulatory reporting and compliance dashboards",
          "AI-ready data platforms and predictive analytics",
        ],
        impact:
          "Transforms complex healthcare data into actionable intelligence that supports better outcomes and operational efficiency.",
      },
      {
        title: "Cybersecurity & Compliance for Healthcare & Pharmacy",
        summary:
          "Security solutions tailored to healthcare environments — protecting patient data and ensuring compliance while maintaining operational continuity.",
        capabilities: [
          "HIPAA security assessments and compliance alignment",
          "Identity and access management for clinical and pharmacy systems",
          "Security monitoring and threat detection",
          "Endpoint and network security for healthcare environments",
          "Secure remote access for clinicians, pharmacists, and partners",
          "Incident response planning and cyber resilience",
        ],
        impact:
          "Strengthens protection of critical healthcare systems and patient data while supporting regulatory compliance and operational safety.",
      },
      {
        title: "Cloud Infrastructure & Managed Technology Services",
        summary:
          "Scalable cloud infrastructure and managed services designed to support modern healthcare delivery models and pharmacy operations.",
        capabilities: [
          "Cloud migration and architecture design",
          "Secure hosting for healthcare and pharmacy applications",
          "Backup, disaster recovery, and business continuity planning",
          "Infrastructure monitoring and performance optimization",
          "Multi-location network and systems management",
          "Ongoing managed IT and operational support",
        ],
        impact:
          "Enables healthcare and pharmacy organizations to modernize infrastructure, improve scalability, and maintain operational resilience.",
      },
    ],
    meta: {
      title: "Healthcare & Pharmacy Technology Services | Secure Traces",
      description:
        "EHR/EMR integration, HL7/FHIR, claims & revenue cycle, clinical analytics, HIPAA security, and managed cloud for healthcare.",
    },
  },
  {
    slug: "insurance-pc",
    num: "06",
    name: "Insurance (P&C) Technology",
    short: "Underwriting, claims & analytics",
    tagline: "Operational efficiency and data-driven underwriting for P&C.",
    intro:
      "End-to-end P&C technology services enabling operational efficiency, data-driven underwriting, and optimized claims lifecycle management.",
    img: svcInsurance,
    icon: Building2,
    tags: ["Core Modernization", "Data & Analytics", "Claims", "Underwriting", "Cloud"],
    capabilities: [
      {
        title: "Core Systems Modernization & Custom Application Development",
        summary:
          "Tailored technology that modernizes legacy P&C platforms across underwriting, policy administration, claims processing, and customer engagement.",
        capabilities: [
          "Custom application development for policy, billing, and claims systems",
          "Legacy system modernization and re-platforming",
          "API development and system integration",
          "Workflow automation and digital process transformation",
          "Cloud-native application architecture",
          "User experience and customer portal development",
        ],
        impact:
          "Enables insurers to modernize operations, accelerate product innovation, and improve customer experience through scalable platforms.",
      },
      {
        title: "Data Engineering & Advanced Analytics for P&C",
        summary:
          "Unify structured and unstructured data across underwriting, claims, actuarial, and customer systems to enable data-driven decision-making.",
        capabilities: [
          "Data architecture design and implementation",
          "Data ingestion, transformation, and pipeline development",
          "Data lake and warehouse implementation",
          "Claims and risk analytics platforms",
          "Predictive analytics for underwriting and loss modeling",
          "Real-time reporting and business intelligence dashboards",
        ],
        impact:
          "Enhances risk evaluation, operational visibility, and strategic decision-making by transforming fragmented data into actionable insight.",
      },
      {
        title: "Claims Technology Optimization & Automation",
        summary:
          "Streamline claims lifecycle management — reduce processing times and improve accuracy through automation and intelligent workflows.",
        capabilities: [
          "Claims intake and processing automation",
          "Fraud detection analytics and anomaly monitoring",
          "AI-assisted claims triage and decision support",
          "Integration with third-party data providers",
          "Document management and intelligent processing",
          "Customer communication and status tracking systems",
        ],
        impact:
          "Improves operational efficiency and customer satisfaction by accelerating claims while strengthening fraud detection.",
      },
      {
        title: "Digital Underwriting & Risk Assessment Solutions",
        summary:
          "Enhance underwriting through advanced analytics, automation, and integrated risk intelligence tailored to P&C operations.",
        capabilities: [
          "Automated underwriting workflows",
          "Risk scoring and predictive modeling integration",
          "Third-party data enrichment and analytics integration",
          "Policy lifecycle automation",
          "Decision-support tools for underwriters",
          "Regulatory compliance and audit-ready reporting",
        ],
        impact:
          "Improves underwriting accuracy and speed while reducing operational complexity and enhancing risk management outcomes.",
      },
      {
        title: "Cloud Transformation & Platform Integration",
        summary:
          "Modernize infrastructure and integrate core platforms through cloud transformation and secure ecosystem integration.",
        capabilities: [
          "Cloud migration and architecture design",
          "Integration with core insurance platforms and SaaS solutions",
          "API-led connectivity and microservices architecture",
          "Secure data exchange and partner integration",
          "DevOps and continuous delivery pipelines",
          "Performance optimization and scalability planning",
        ],
        impact:
          "Accelerates digital transformation by enabling scalable, secure, and interconnected ecosystems tailored for P&C insurance.",
      },
    ],
    meta: {
      title: "Insurance (P&C) Technology Services | Secure Traces",
      description:
        "Core modernization, data and analytics, claims automation, digital underwriting, and cloud transformation for P&C insurers.",
    },
  },
  {
    slug: "workforce-enablement",
    num: "07",
    name: "Workforce Enablement Services",
    short: "Specialized talent, on demand",
    tagline: "Specialized talent aligned with business and technology demands.",
    intro:
      "Strategic staffing and workforce enablement services designed to align specialized talent with evolving business and technology demands.",
    img: svcWorkforce,
    icon: Users,
    tags: ["Staffing", "Project Teams", "Training", "Managed Workforce"],
    capabilities: [
      {
        title: "IT & Cybersecurity Staffing Solutions",
        summary:
          "Skilled professionals across IT, cybersecurity, and emerging technology domains for short-term projects, long-term engagements, and strategic initiatives.",
        capabilities: [
          "Contract, contract-to-hire, and direct placement staffing",
          "Cybersecurity professionals (SOC analysts, engineers, auditors)",
          "Cloud, infrastructure, and DevOps specialists",
          "Data engineering and analytics professionals",
          "Application development and QA resources",
          "Rapid resource deployment and onboarding support",
        ],
        impact:
          "Flexible access to specialized talent — scale quickly while maintaining high performance and technical quality.",
      },
      {
        title: "Project-Based Workforce Augmentation",
        summary:
          "Targeted staffing support to supplement internal teams during critical projects, system implementations, or transformation initiatives.",
        capabilities: [
          "Program and project managers",
          "Business analysts and technical architects",
          "ERP and cloud implementation specialists",
          "Testing and quality assurance teams",
          "Change management and operational support resources",
          "Agile and hybrid delivery model staffing",
        ],
        impact:
          "Accelerates project delivery timelines while reducing internal resource strain and ensuring access to experienced professionals.",
      },
      {
        title: "Workforce Training & Skills Development",
        summary:
          "Technical training programs to enhance skills in cybersecurity, cloud platforms, enterprise applications, and emerging technologies.",
        capabilities: [
          "Technical training (cybersecurity, cloud, AI, and enterprise systems)",
          "Role-based training for IT and operational teams",
          "Security awareness and compliance training",
          "Hands-on workshops and certification preparation",
          "Customized organizational training programs",
          "On-demand and instructor-led learning models",
        ],
        impact:
          "Improves workforce capability and productivity while reducing skills gaps and enhancing organizational resilience.",
      },
      {
        title: "Managed Workforce & Talent Optimization",
        summary:
          "Ongoing workforce management to optimize staffing models, improve productivity, and maintain operational continuity.",
        capabilities: [
          "Resource planning and workforce strategy",
          "Vendor and contractor management",
          "Performance monitoring and reporting",
          "Workforce scaling and optimization strategies",
          "Governance and compliance oversight",
          "Long-term talent pipeline development",
        ],
        impact:
          "Enhances workforce efficiency and scalability while ensuring the right talent is aligned with evolving business needs.",
      },
    ],
    meta: {
      title: "Workforce Enablement Services | Secure Traces",
      description:
        "Specialized IT and cybersecurity staffing, project augmentation, training, and managed workforce solutions.",
    },
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);