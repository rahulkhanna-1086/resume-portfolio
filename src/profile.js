export const profile = {
  name: "Your Name",
  initials: "YN",
  role: "Cloud & DevOps Engineer",
  location: "Johannesburg, South Africa",
  email: "hello@yourname.com",
  availability: "Open to meaningful opportunities",
  intro:
    "I build reliable cloud platforms and thoughtful developer experiences. My work turns complex infrastructure into systems teams can trust, understand, and scale.",
  summary:
    "A hands-on technology professional focused on cloud infrastructure, automation, and continuous learning. I care about resilient systems, clear documentation, and leaving every platform better than I found it.",
  links: {
    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/in/rahulkhanna1086",
    credly: "https://www.credly.com/users/rahulkhanna",
  },
  stats: [
    { value: "8+", label: "Projects shipped" },
    { value: "4", label: "Certifications" },
    { value: "5+", label: "Years learning" },
  ],
  skills: ["AWS", "Azure", "Terraform", "Docker", "Kubernetes", "CI/CD", "Python", "Linux"],
  experience: [
    {
      period: "2024 — Present",
      role: "Cloud & DevOps Engineer",
      company: "Your current company",
      description:
        "Designing automated cloud infrastructure, improving deployment reliability, and enabling engineering teams with reusable platform tooling.",
      highlights: ["Infrastructure as code", "Release automation", "Cloud governance"],
    },
    {
      period: "2022 — 2024",
      role: "Systems Engineer",
      company: "Previous company",
      description:
        "Maintained production systems, automated operational workflows, and helped modernise monitoring and incident response practices.",
      highlights: ["Linux administration", "Observability", "Process automation"],
    },
    {
      period: "2020 — 2022",
      role: "IT Support Specialist",
      company: "Earlier company",
      description:
        "Built a strong foundation in troubleshooting, customer support, networking, and dependable day-to-day technology operations.",
      highlights: ["Technical support", "Networking", "Documentation"],
    },
  ],
  projects: [
    {
      number: "01",
      title: "Cloud Landing Zone",
      description:
        "A secure, repeatable cloud foundation with account structure, identity controls, logging, and guardrails defined as code.",
      stack: ["Terraform", "AWS", "GitHub Actions"],
      href: "https://github.com/",
    },
    {
      number: "02",
      title: "Kubernetes Delivery Platform",
      description:
        "GitOps-based application delivery with automated promotion, observability, and safe rollback workflows.",
      stack: ["Kubernetes", "Argo CD", "Helm"],
      href: "https://github.com/",
    },
    {
      number: "03",
      title: "Operations Toolkit",
      description:
        "A collection of practical scripts that removes repetitive support work and improves consistency across environments.",
      stack: ["Python", "Bash", "Linux"],
      href: "https://github.com/",
    },
  ],
  certifications: [
    { title: "AWS Certified Solutions Architect", issuer: "Amazon Web Services", year: "2025", code: "AWS" },
    { title: "Microsoft Certified: Azure Administrator", issuer: "Microsoft", year: "2024", code: "AZ" },
    { title: "Terraform Associate", issuer: "HashiCorp", year: "2024", code: "TF" },
    { title: "Certified Kubernetes Administrator", issuer: "The Linux Foundation", year: "2023", code: "K8" },
  ],
  learning: [
    { topic: "Platform Engineering", source: "Ongoing study", progress: 82 },
    { topic: "Cloud Security", source: "Labs & practical projects", progress: 70 },
    { topic: "Technical Leadership", source: "Books, courses & mentorship", progress: 58 },
  ],
};
