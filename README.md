

## Run Locally

**Prerequisites:**  Node.js


# Apex Care Pro - System Architecture & Developer Documentation

Apex Care Pro is a high-performance web platform designed for professional air duct cleaning and HVAC restoration services across the USA. This document outlines the application's architecture, data workflow, marketing pixel tracking, and setup guidelines for developers.

---

## 🏗 System Architecture Overview

```text
[ Client Browser ]
       │
       ├───► [ Frontend Layer: React + TypeScript + Vite + Tailwind CSS ]
       │          │
       │          ├───► [ Meta Ads Layer: Facebook Pixel Event Tracking ]
       │          │
       │          └───► [ Database Layer: Firebase Firestore (Leads & Bookings) ]
       │
       └───► [ Backend Layer: Netlify Functions (Serverless APIs & Mailers) ]
1. Frontend Architecture
Framework: React.js with TypeScript for strict type checking and scalable component structure.

Build System: Vite for fast module bundling and Hot Module Replacement (HMR).

Styling & UI: Tailwind CSS for responsive utility-first styling and Lucide Icons for iconography.

2. Backend & Serverless API Layer
Execution Environment: Netlify Serverless Functions (/netlify/functions).

Functionality: Handles server-side business logic, email routing, form processing, and API integrations securely without maintaining a dedicated web server.

3. Database Layer (Firebase Firestore)
Database Engine: Google Firebase Firestore (NoSQL Document Database).

Client Configuration: Managed via client initialization (src/lib/firebase.ts / Environment variables).

Key Collections:

leads: Stores quote requests, contact form submissions, and customer inquiries.

bookings: Manages appointment bookings and service consultation records.

4. Meta Ads & Pixel Analytics Integration
Pixel Tracking: Integrated directly in the <head> of index.html and triggered via custom React event handlers.

Tracked Conversion Events:

PageView: Automated tracking across route navigation.

Lead: Triggered upon successful quote or contact form submission.

Contact: Triggered when users click phone dialers, email links, or social channels.

**### Local Setup & Installation

1. **Install dependencies:**
   ```bash
   npm install
2.Configure Environment Variables:
Create a .env.local file in the root directory and add your Firebase credentials:
      VITE_FIREBASE_API_KEY=your_firebase_api_key
      VITE_FIREBASE_PROJECT_ID=your_project_id
3. npm run dev

`Copyright (c) 2026 Muhammad Muneeb.`
All Rights Reserved. Private repository / No code reuse allowed.
