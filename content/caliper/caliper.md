---
# ─────────────────────────────────────────────────────────────
# CALIPER PRODUCT PAGE (/products/caliper)
# Source: contelligent-website 1.html (Nov 2026).
# Sections in order: hero, how it works, product tour (#caliper-tour), why Caliper,
# integrations (#caliper-integrations).
# ─────────────────────────────────────────────────────────────
seoTitle: "Caliper | Your financial command centre on your accounting data"
seoDescription: "Caliper reads your accounting data and turns it into liquidity, revenue, expense, profitability and ratio analysis. Read-only. No migration. No change to your books."

hero:
  crumb: "Product"
  title: "Your financial command centre"     # shown under the Caliper logo
  lede: "Built on your existing accounting data. Stop reporting the past. Start shaping the future."
  primaryCta: { label: "Book a Demo", href: "/contact/" }
  secondaryCta: { label: "Product Tour", href: "#caliper-tour" }
  reassure: ["No new accounting system", "No migration", "No disruption"]   # the last one is shown in green
  glance:
    - { label: "Connects to", value: "Your accounting software (read-only)" }
    - { label: "Updated", value: "With every sync" }
    - { label: "Modules", value: "Liquidity, revenue, expense, profitability, ratios" }
    - { label: "Your books", value: "Never changed" }

howItWorks:
  eyebrow: "How it works"
  title: "Connect your books. Unlock possibilities."
  intro: "No change to your accounting process. No new system for your team."
  steps:
    - { title: "Your accounting software", body: "Your books, unchanged." }
    - { title: "Caliper Connector", body: "Reads. Never writes." }
    - { title: "Caliper", body: "Your command centre." }

tour:
  eyebrow: "Product tour"
  title: "From financial data to decisions that matter"
  intro: "Your books. Your numbers, always current."
  # Auto-playing product tour. Each slide shows for 4.5 seconds.
  # `chapter` groups slides; the buttons above the screenshot jump to the first slide of each chapter.
  # Screenshots: /public/images/caliper/tour/ (demo company data).
  player:
    title: "Meet Caliper: your financial command centre"
    subtitle: "Demo company data, synced from the books"
    badge: "Demo company"
    chapters: ["Liquidity", "Revenue", "Expenses", "Profitability", "Ratios"]
    slides:
      - { chapter: "Liquidity", title: "Liquidity Tracker", sub: "Cash, receivables, payables, collections vs payments", image: "/images/caliper/tour/liquidity-tracker.webp" }
      - { chapter: "Revenue", title: "Revenue Analysis", sub: "Revenue, receivables and customer mix", image: "/images/caliper/tour/revenue-analysis.webp" }
      - { chapter: "Revenue", title: "Revenue Breakdown", sub: "Contribution by customer", image: "/images/caliper/tour/revenue-breakdown.webp" }
      - { chapter: "Revenue", title: "Customer-wise Receivables", sub: "Ageing at a glance", image: "/images/caliper/tour/customer-receivables.webp" }
      - { chapter: "Revenue", title: "MRR and Month-on-Month Revenue", sub: "Recurring revenue trend", image: "/images/caliper/tour/mrr-month-on-month.webp" }
      - { chapter: "Revenue", title: "MRR – ARR", sub: "Drill-down by revenue stream", image: "/images/caliper/tour/mrr-arr.webp" }
      - { chapter: "Revenue", title: "Month on Month Revenue", sub: "Detailed breakdown", image: "/images/caliper/tour/month-on-month-revenue.webp" }
      - { chapter: "Expenses", title: "Expense Analysis", sub: "Expense and payable breakup", image: "/images/caliper/tour/expense-analysis.webp" }
      - { chapter: "Expenses", title: "Expenses and Payments", sub: "Month-on-month comparison", image: "/images/caliper/tour/expenses-and-payments.webp" }
      - { chapter: "Expenses", title: "Expense Breakdown", sub: "By cost centre and month", image: "/images/caliper/tour/expense-breakdown.webp" }
      - { chapter: "Expenses", title: "Vendor-wise Payables", sub: "Ageing at a glance", image: "/images/caliper/tour/vendor-payables.webp" }
      - { chapter: "Profitability", title: "Profitability Analysis", sub: "Summary and G/P analysis", image: "/images/caliper/tour/profitability-analysis.webp" }
      - { chapter: "Profitability", title: "Profit & Loss", sub: "From sales to net profit", image: "/images/caliper/tour/profit-and-loss-flow.webp" }
      - { chapter: "Profitability", title: "Profit & Loss", sub: "Month-by-month table", image: "/images/caliper/tour/profit-and-loss-table.webp" }
      - { chapter: "Ratios", title: "Ratio Analysis", sub: "Liquidity, efficiency, working capital", image: "/images/caliper/tour/ratio-liquidity-efficiency.webp" }
      - { chapter: "Ratios", title: "Ratio Analysis", sub: "Solvency, leverage and returns", image: "/images/caliper/tour/ratio-solvency-returns.webp" }
      - { chapter: "Ratios", title: "Current Ratio", sub: "Trend and benchmarks", image: "/images/caliper/tour/current-ratio.webp" }
  # Module list under the tour. badge: "beta" (green) or "soon" (amber).
  modules:
    - { name: "Liquidity Tracker" }
    - { name: "Revenue Analysis" }
    - { name: "Expense Analysis" }
    - { name: "Profitability Analysis" }
    - { name: "Ratio Analysis" }
    - { name: "Build Your Own Report", badge: "beta", badgeLabel: "Beta" }
    - { name: "Planned vs Actuals", badge: "soon", badgeLabel: "Coming soon" }

compare:
  eyebrow: "Why Caliper"
  title: "Your books record the business. Caliper explains it."
  columns: { label: "Area", before: "Accounting reports + Excel", after: "Caliper" }
  rows:
    - { label: "Time to insight", before: "Days of exports and rebuilding after month end", after: "Updated with every sync" }
    - { label: "Drill-downs", before: "Manual pivots for every new question", after: "Customer, product and unit views built in" }
    - { label: "Recurring reports", before: "Rebuilt from scratch every month", after: "Build once, reuse every month" }
    - { label: "Multiple companies", before: "Separate files, separate logins", after: "One view across companies" }
    - { label: "Risk to your books", before: "Copy-paste errors in exported data", after: "Read-only. Nothing is ever written back" }

integrations:
  eyebrow: "Integrations"
  title: "More ways to connect. One financial view."
  intro: "Tally is supported today. Additional data sources are planned for future releases."
  available:
    label: "Available today"
    name: "Tally"
    points: ["Read-only data connection", "Connected to your existing books"]
  planned:
    - { name: "Zoho", type: "Accounting | Planned" }
    - { name: "QuickBooks", type: "Accounting | Planned" }
    - { name: "Sage", type: "Accounting | Planned" }
    - { name: "Excel", type: "Template upload | Planned" }
  disclaimer: "Roadmap only. Integration scope, sequence and release dates are subject to development priorities."
---
