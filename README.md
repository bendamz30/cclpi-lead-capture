# CCLPI Angelica Life Plan — Lead Capture Landing Page

A high-conversion landing page built for **Cosmopolitan CLIMBS Life Plan Inc. (CCLPI)**, the first pre-need life insurance company in Mindanao, Philippines. Designed to convert Facebook/Instagram ad traffic into qualified leads for the Angelica Life Plan.

![Tech Stack](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)

## 🔗 Live Demo

[View Live Site](#) <!-- update this once deployed -->

## 📋 Overview

This project was built to solve a real business problem: convert paid social media traffic into leads for a pre-need life insurance product, then hand off qualified leads to CCLPI's existing quotation system for detailed processing.

**Funnel logic:**
1. Visitor arrives from a Facebook/Instagram ad
2. Sees a focused, single-purpose landing page (no navigation, no distractions)
3. Fills out a short lead form (name, mobile number, preferred plan)
4. Gets redirected to CCLPI's quotation system (`cclpiquotation.app`) to complete a detailed quote

## ✨ Features

- **Conversion-focused design** — single-page funnel structure with no navigation, following paid-traffic landing page best practices
- **Two-step opt-in flow** — short lead capture form here, detailed quotation handled by the existing system
- **Custom scroll-to-form CTA** — secondary "Get My Free Quote" button smoothly scrolls back to the form and auto-focuses the first field
- **Scroll-triggered animations** — lightweight, dependency-free reveal animations built with the Intersection Observer API
- **Fully responsive** — mobile-first, since the majority of paid social traffic is mobile
- **Real brand data** — company statistics, benefits, and contact details sourced directly from CCLPI's official materials

## 🛠️ Built With

- **React 18** + **TypeScript**
- **Vite** — build tooling
- **Tailwind CSS v4** — styling, with a custom brand token configuration (colors, fonts, animations)
- **Lucide React** — icon library

## 📁 Project Structure

src/
components/
Hero.tsx        # Hero section with embedded lead form
TrustStats.tsx   # Company trust statistics bar
Benefits.tsx      # Memorial service benefits grid
Footer.tsx        # Footer with contact info & data privacy notice
Reveal.tsx         # Reusable scroll-triggered animation wrapper
assets/            # Brand logo, banner images
App.tsx
main.tsx

## 🚀 Getting Started

```bash
# Clone the repo
git clone https://github.com/bendamz30/cclpi-lead-capture.git
cd cclpi-lead-capture

# Install dependencies
npm install

# Run the dev server
npm run dev
```

## 📦 Deployment

Deployed via GitHub Actions CI/CD to Namecheap shared hosting on a dedicated subdomain, with automatic build and FTP deployment on every push to `main`.

## 🔒 Data Privacy

This form collects only the minimum information needed for initial contact (name, mobile number, plan preference). All data handling complies with the Philippine Data Privacy Act of 2012 (RA 10173), as disclosed in the page footer.

## 👤 Author

**Alvin J. Damasco**
IT Developer — Cosmopolitan CLIMBS Life Plan Inc. (CCLPI)
📧 damascoalvinj@gmail.com

---

*This project was built as part of ongoing web development work for CCLPI. Company branding, statistics, and product information belong to Cosmopolitan CLIMBS Life Plan Inc.*