flowchart TD
  %% Xeniq Prospecting Lifecycle - Funnel View

  classDef stage fill:#ffffff,stroke:#111827,stroke-width:1px,rx:6,ry:6,color:#111827;
  classDef tool fill:#f9fafb,stroke:#d1d5db,stroke-width:1px,rx:4,ry:4,color:#374151,font-size:11px;

  %% Funnel stages
  AWARENESS["Awareness
  ─────────────
  Meta (Facebook, Instagram, WhatsApp)
  Paid & organic reach"]:::stage

  INTEREST["Interest
  ─────────────
  Post engagement, clicks
  Traffic to landing pages"]:::stage

  CAPTURE["Capture
  ─────────────
  WordPress + Elementor forms
  Meta Lead Ads"]:::stage

  SYNC["Sync & Storage
  ─────────────
  Zapier routing
  Google Sheets as CRM"]:::stage

  NURTURE["Nurture
  ─────────────
  Mailchimp email sequences
  WhatsApp follow-ups (where applicable)"]:::stage

  QUALIFY["Qualification
  ─────────────
  Lead scoring & tagging
  Manual review & handoff"]:::stage

  %% Primary flow
  AWARENESS --> INTEREST --> CAPTURE --> SYNC --> NURTURE --> QUALIFY

  %% Tool mapping (side nodes for clarity)
  META[["Meta Suite
  (FB / IG / WhatsApp Ads & Posts)"]]:::tool
  WP[["WordPress + Elementor
  (Landing pages & forms)"]]:::tool
  ZAPIER[["Zapier
  (Automation middleware)"]]:::tool
  SHEETS[["Google Sheets
  (Lead repository)"]]:::tool
  MC[["Mailchimp
  (Email & tagging)"]]:::tool

  %% Connections to funnel
  META --> AWARENESS
  META --> CAPTURE
  WP --> CAPTURE
  CAPTURE --> ZAPIER
  ZAPIER --> SHEETS
  ZAPIER --> MC
  SHEETS --> QUALIFY
  MC --> NURTURE
