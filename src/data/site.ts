export const SITE = {
  name: "Your Consultancy",
  tagline: "Practical strategy • Delivery support • Senior expertise",
  phoneDisplay: "+1 (555) 123-4567",
  phoneHref: "tel:+15551234567",
  email: "hello@yourconsultancy.com",
  whatsappHref: "https://wa.me/15551234567",
  locations: [
    {
      title: "USA Office",
      lines: ["2311 N Tracy Blvd Ste A", "Tracy, CA 95376"],
    },
    {
      title: "India Office",
      lines: ["Ameerpet, Hyderabad", "Telangana 500038"],
    },
  ],
};

export const NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Strategy & Advisory", href: "/services/strategy" },
      { label: "Delivery Acceleration", href: "/services/delivery" },
      { label: "Engineering Enablement", href: "/services/enablement" },
      { label: "Cloud & DevOps", href: "/services/cloud-devops" },
      { label: "Security Reviews", href: "/services/security" },
      { label: "AI Product Support", href: "/services/ai" },
    ],
  },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Contact", href: "/contact" },
];

export const HOME = {
  heroSlides: [
    {
      eyebrow: "Practical outcomes • Senior partner",
      title: "Consulting that ships results.",
      body: "Clear plans, hands-on execution, and measurable impact — without the fluff.",
      primary: { label: "Book Free Intro Call", href: "/contact" },
      secondary: { label: "Explore Services", href: "/services" },
    },
    {
      eyebrow: "Strategy • Delivery • Enablement",
      title: "Unblock your roadmap fast.",
      body: "Architecture decisions, delivery acceleration, and engineering leadership when it matters.",
      primary: { label: "Get a Proposal", href: "/contact" },
      secondary: { label: "View Case Studies", href: "/case-studies" },
    },
    {
      eyebrow: "Fractional leadership",
      title: "A senior partner for critical moments.",
      body: "From audits to execution — we help your team move with confidence.",
      primary: { label: "Start Here", href: "/contact" },
      secondary: { label: "About Us", href: "/about" },
    },
  ],
  popular: {
    title: "Popular Services",
    subtitle:
      "Pick a starting point — we tailor the engagement to your goals and timeline.",
    cards: [
      {
        title: "Strategy & Advisory",
        body: "Roadmaps, architecture direction, and decision support for leadership teams.",
        href: "/services/strategy",
      },
      {
        title: "Delivery Acceleration",
        body: "Plan, execute, and ship — tighten scope, reduce risk, increase throughput.",
        href: "/services/delivery",
      },
      {
        title: "Engineering Enablement",
        body: "Improve DX, CI/CD, observability, and reliability to scale sustainably.",
        href: "/services/enablement",
      },
      {
        title: "Cloud & DevOps",
        body: "Cloud architecture, cost optimization, and automation for modern teams.",
        href: "/services/cloud-devops",
      },
      {
        title: "Security Reviews",
        body: "Threat modeling, secure design reviews, and practical remediation plans.",
        href: "/services/security",
      },
      {
        title: "AI Product Support",
        body: "LLM evaluation, architecture patterns, and shipping AI features safely.",
        href: "/services/ai",
      },
    ],
  },
  featuresBand: {
    kicker: "Live, hands-on support",
    title: "Practical delivery. Real outcomes.",
    body:
      "We work with your team to design a plan, build momentum, and deliver measurable improvements.",
    bullets: [
      "Real-world deliverables (not just slides)",
      "Senior guidance + hands-on support",
      "Fast feedback loops and clear milestones",
      "Documentation your team can keep using",
      "Cost/quality tradeoffs made explicit",
      "Ongoing coaching for long-term success",
    ],
    ctas: [
      { label: "Book Free Intro Call", href: "/contact" },
      { label: "Chat on WhatsApp", href: "https://wa.me/15551234567" },
    ],
  },
  reviews: {
    title: "Client feedback speaks for itself",
    subtitle: "A few highlights from recent engagements.",
    items: [
      {
        name: "Asha D.",
        text:
          "Clear recommendations, fast turnaround, and real impact. The plan was practical and immediately actionable.",
      },
      {
        name: "Ganesh A.",
        text:
          "Great hands-on support. Our deployment pipeline and release process improved within weeks.",
      },
      {
        name: "Niranjan I.",
        text:
          "They simplified complex architecture decisions and helped the team execute confidently.",
      },
      {
        name: "Pavan R.",
        text:
          "Strong real-world guidance and excellent communication with stakeholders. Highly recommend.",
      },
    ],
  },
  whyChoose: {
    title: "Why teams choose us",
    subtitle: "The same “feel” as Sirius Lync’s benefits section — adapted for consulting.",
    items: [
      { title: "Senior Expertise", body: "Work with experienced practitioners, not juniors." },
      { title: "Hands-on Delivery", body: "We build, ship, and document — not just advise." },
      { title: "Flexible Engagements", body: "Audits, retainers, sprints, or fractional leadership." },
      { title: "Outcome Focused", body: "Metrics-driven improvements you can measure." },
      { title: "Clear Communication", body: "Weekly updates, crisp scope, and transparent tradeoffs." },
      { title: "Enable Your Team", body: "We level up the team so improvements stick." },
    ],
    cta: { label: "Get 1:1 Guidance", href: "/contact" },
  },
  faq: [
    {
      q: "What services do you provide?",
      a: "Strategy & advisory, delivery acceleration, engineering enablement, cloud/DevOps, security reviews, and AI product support.",
    },
    {
      q: "Do you work remotely?",
      a: "Yes — most engagements are remote-first with optional on-site workshops if needed.",
    },
    {
      q: "How do engagements usually work?",
      a: "We typically start with a short discovery call, then propose a fixed-scope audit or a delivery sprint with clear milestones.",
    },
    {
      q: "What timelines should we expect?",
      a: "Audits are commonly 1–2 weeks; delivery sprints are 2–6 weeks; retainers are monthly.",
    },
    {
      q: "Can you help with hiring / interviews?",
      a: "Yes — we can support interview loops, technical screens, and onboarding plans.",
    },
  ],
};
