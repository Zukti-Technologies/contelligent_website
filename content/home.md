---
# ─────────────────────────────────────────────────────────────
# HOME PAGE (/)
# Source: contelligent-website 1.html (Nov 2026).
# Sections in order: hero + product tour player, customer logos, what we do (journey),
# services in detail (tabs; the content comes from each service page's `detail`),
# our product, who we serve, vision, trust.
# ─────────────────────────────────────────────────────────────
seoTitle: "Contelligent | Caliper and financial services for growing businesses"
seoDescription: "Contelligent brings together Caliper, our financial intelligence platform for your accounting data, and the people who make it count: data associates, planners and advisors."

hero:
  titleAccent: "Stop reporting the past."      # first line, in the green gradient
  title: "Start shaping the future."
  lede: "Contelligent brings together Caliper, our financial intelligence platform for your accounting data, and the people who make it count: data associates, planners and advisors."
  primaryCta: { label: "Book a Demo", href: "/contact/" }
  secondaryCta: { label: "Caliper Product Tour", href: "/products/caliper/#caliper-tour" }
  reassure: "Works with your existing accounting software"
  reassureAccent: "Reads. Never writes."

# Product video in the hero. Plays only when the visitor clicks play; nothing downloads before that.
# Video: /public/videos/. Poster (the still shown before play): /public/images/caliper/.
video:
  src: "/videos/caliper-demo.mp4"
  poster: "/images/caliper/video-poster.webp"
  label: "Caliper product walkthrough (2 min)"

# Logos come from each company's own website or official page. Files in /public/images/customers/.
# height: logo height in pixels. background: tile colour for logos made for a dark background.
customers:
  title: "Already running on real books"
  logos:
    - { name: "Zeliot", logo: "/images/customers/zeliot.svg", height: 30 }
    - { name: "iTriangle", logo: "/images/customers/itriangle.png", height: 42 }
    - { name: "Jewel Sizzle", logo: "/images/customers/jewel-sizzle.png", height: 52, background: "#000000" }
    - { name: "The Golden Circle Brewing Co.", logo: "/images/customers/golden-circle-brewing.png", height: 62, background: "#0e3b36" }

whatWeDo:
  eyebrow: "What we do"
  title: "One partner, from data to decisions"
  intro: "Every offering fits one journey. Start with the platform, add the services you need, and shape it all around how your business works."
  # Three columns. `product: true` draws the green card with the Caliper logo.
  journey:
    - { step: "Get the data right", title: "Financial Data Associate", body: "Works alongside your team to keep your books clean and analysis-ready.", cta: "Learn more", href: "/services/financial-data-associate/" }
    - { step: "Know what it means", title: "platform", product: true, body: "Connects to your accounting software and turns your books into always-current dashboards.", cta: "Explore Caliper", href: "/products/caliper/" }
    - { step: "Know what to do next", title: "Advisory", body: "Experts who interpret the numbers and recommend actions.", cta: "Learn more", href: "/services/advisory/" }
  bands:
    - { title: "Business Plan as a Service", body: "A plan, budget and projections built on your real numbers.", cta: "Learn more", href: "/services/business-plan/" }
    - { title: "Customisation services", body: "Dashboards, reports and data connections tailored to your business.", cta: "Learn more", href: "/services/customisation/" }

servicesDetail:
  eyebrow: "Services in detail"
  title: "See exactly what each service includes"
  intro: "Choose a service, then open any area to drill down."
  # Tabs, in order. Each shows the "In detail" list from that service's content file.
  services:
    - { label: "Financial Data Associate", file: "services/financial-data-associate", href: "/services/financial-data-associate/" }
    - { label: "Business Plan as a Service", file: "services/business-plan", href: "/services/business-plan/" }
    - { label: "Advisory", file: "services/advisory", href: "/services/advisory/" }
    - { label: "Customisation services", file: "services/customisation", href: "/services/customisation/" }
  fullPageLabel: "Read more about {service} Service"

product:
  eyebrow: "Our product"
  title: "Your financial command centre."
  body: "Built on your existing accounting data. Liquidity, revenue, expenses, profitability and ratios, updated with every sync."
  ticks:
    - "No new accounting system"
    - "No migration"
    - "No disruption"
  cta: { label: "See how Caliper works", href: "/products/caliper/" }
  image: "/images/caliper/tour/liquidity-tracker.webp"
  imageAlt: "Caliper Liquidity Tracker"

whoWeServe:
  eyebrow: "Who we serve"
  title: "Built for the people who run on numbers"
  items:
    - { title: "Chartered Accountants", tagline: "From compliance to strategic advisory.", body: "Help clients understand performance and risks. We handle the data; you lead the advice." }
    - { title: "Finance Teams", tagline: "Less reporting. More analysis.", body: "Reduce manual reporting effort and focus on insights that improve performance." }
    - { title: "Business Owners", tagline: "Run your business with financial clarity.", body: "See revenue, profitability and cash without waiting for monthly reports." }
    - { title: "Investors & Lenders", tagline: "Visibility that builds confidence.", body: "Analyse your portfolio companies under one umbrella." }

vision:
  eyebrow: "Our vision"
  quote: "Make intelligent decision-making accessible to every business."
  sub: "From data to decisions: Reliable Data, Intelligent Insights, Better Decisions."
  cta: { label: "Our vision and mission", href: "/about/#about-vision" }

trust:
  eyebrow: "Trust"
  title: "Your data, handled with care"
  items:
    - { title: "Read-only connector", body: "Caliper only reads your accounting data. It never writes entries back to your books." }
    - { title: "Controlled access", body: "Access is granted user by user and role by role." }
    - { title: "People access", body: "Team members who work with your data, including your FDA and advisor, are bound by confidentiality." }
    - { title: "Security transparency", body: "Encryption, hosting, retention and backup details are available for your security review." }
---
