import { HeartPulse, Shield, Landmark, Factory, type LucideIcon } from "lucide-react";

export type Industry = {
  slug: "healthcare" | "insurance" | "financial-services" | "manufacturing";
  name: string;
  short: string;
  tagline: string;
  intro: string;
  icon: LucideIcon;
  focus: string[];
  outcomes: { label: string; text: string }[];
  relatedServices: string[]; // service slugs
};

export const industries: Industry[] = [
  {
    slug: "healthcare",
    name: "Healthcare & Pharma",
    short: "Healthcare",
    tagline: "AI-driven, HIPAA-aligned care and pharmacy modernization.",
    intro:
      "We modernize clinical, pharmacy, and payer platforms with AI — engineered for HIPAA, GxP, and the operational realities of regulated healthcare environments.",
    icon: HeartPulse,
    focus: [
      "Clinical workflow modernization",
      "Pharmacy operations & GxP",
      "Payer data platforms",
      "HIPAA-aligned AI copilots",
      "Medical-device security",
    ],
    outcomes: [
      { label: "Faster care ops", text: "Reduce documentation burden with clinical copilots that stay compliant by design." },
      { label: "Trusted AI", text: "PHI-aware guardrails, evaluation, and governance across every model." },
      { label: "Resilient uptime", text: "24×7 monitoring for connected devices, EHR integrations, and pharmacy systems." },
    ],
    relatedServices: ["healthcare-pharmacy", "ai-solutions", "cybersecurity"],
  },
  {
    slug: "insurance",
    name: "Insurance (P&C)",
    short: "Insurance",
    tagline: "Modernized underwriting, claims, and core platforms.",
    intro:
      "Data-driven underwriting, optimized claims, and modernized core platforms for Property & Casualty carriers — designed to lift combined ratio and customer experience together.",
    icon: Shield,
    focus: [
      "Core platform modernization",
      "Claims automation",
      "Underwriting analytics",
      "Fraud & risk AI",
      "Regulated data platforms",
    ],
    outcomes: [
      { label: "Straight-through claims", text: "AI-assisted intake, triage, and settlement across P&C lines." },
      { label: "Better risk selection", text: "Signals from telematics, IoT, and third-party data enriched in real time." },
      { label: "Compliant velocity", text: "Model governance and audit trails aligned to NAIC guidance." },
    ],
    relatedServices: ["insurance-pc", "ai-solutions", "cybersecurity"],
  },
  {
    slug: "financial-services",
    name: "Financial Services",
    short: "Financial Services",
    tagline: "Secure, compliant modernization for banking and capital markets.",
    intro:
      "Cloud, ERP, and AI programs for banks, lenders, and capital-markets firms — built to meet the security, resilience, and audit expectations of financial regulators.",
    icon: Landmark,
    focus: [
      "Core banking modernization",
      "Fraud & AML AI",
      "Cloud & Oracle ERP",
      "SOC & threat detection",
      "Regulatory reporting",
    ],
    outcomes: [
      { label: "Lower fraud loss", text: "Behavioral analytics and real-time detection across payment rails." },
      { label: "Audit-ready cloud", text: "Landing zones with segregation of duties, encryption, and access review." },
      { label: "Faster close", text: "Oracle Cloud ERP programs that shorten the financial close." },
    ],
    relatedServices: ["cybersecurity", "oracle-cloud-erp", "ai-solutions"],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    short: "Manufacturing",
    tagline: "OT security and connected-operations modernization.",
    intro:
      "OT SOC, ICS/SCADA security, and connected-operations programs that secure and modernize production environments — without disrupting the plant floor.",
    icon: Factory,
    focus: [
      "OT / ICS security",
      "SCADA monitoring",
      "Connected-operations analytics",
      "Supply-chain resilience",
      "Oracle Cloud ERP",
    ],
    outcomes: [
      { label: "Safer plants", text: "Continuous OT visibility, threat detection, and response playbooks." },
      { label: "Predictive uptime", text: "AI-driven anomaly detection across production lines." },
      { label: "Unified core", text: "Oracle ERP and analytics that connect operations to finance." },
    ],
    relatedServices: ["ot-security", "cybersecurity", "oracle-cloud-erp"],
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);