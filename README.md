# Interactive Wall Calendar Component

A highly interactive, beautifully crafted, and production-ready Wall Calendar component built as part of a Frontend Engineering Challenge. This project faithfully replicates the provided reference design while introducing significant UX enhancements, advanced browser APIs, and clean component-driven React architecture.

## 🚀 Live Overview

This application manages complex calendar logic elegantly, offering cross-month date range selections, integrated persistent notes, dynamic theming, and an uncompromising responsive design constructed using React, TypeScript, and Tailwind CSS.

### Core Features fulfilling the Assignment Scope:
- **Flawless Design Recreation**: Accurately mimics the premium "wall calendar" layout, including the sweeping geometric hero layout, exact typography, and the spiral-bound aesthetic.
- **Data Persistence**: Uses a custom React hook mapped natively to `localStorage` to seamlessly persist month-specific notes and date-range annotations across page reloads.
- **Complex Range Tracking**: Full cross-month and intra-month date selection logic, supporting edge cases like selecting backwards, visually displaying active highlights, and rendering US Holiday tooltips on specific dates.
- **Tabbed Notes Layout**: Users can switch seamlessly between standard monthly Scratchpad notes and specific granular Range notes attached to custom intervals.

---

## 🌟 Advanced "Standout" Features
Beyond the baseline requirements, I have implemented several advanced features to demonstrate senior-level product development intuition and engineering depth:

1. **Dynamic Image-based Theme Extraction (`fast-average-color`)**
   - The application leverages a background extraction algorithm to asynchronously parse pixel data from the current monthly cover photograph. It extracts the dominant color hue and dynamically overwrites CSS Variables to ensure the calendar's highlight/accent colors organically match the active photography.
2. **Snapshot Image Export (`html2canvas`)**
   - Implemented an export tool hidden beneath a glassmorphic UI hover-state on the calendar. Clicking the "Download" icon dynamically serializes the active DOM node, parses it into a high-resolution PNG snapshot, and triggers a browser download. Users can "save" their annotated calendar month!
3. **Pro-Level Keyboard Accessibility**
   - Integrated global `keydown` event lifecycle hooks safely into the `useCalendar` state:
     - `ArrowLeft` / `ArrowRight` to quickly paginate months.
     - `T` key to jump back to today's local date.
     - `Escape` key to rapidly clear any pending or active user date-range selection.
4. **Premium Glassmorphism Aesthetic**
   - Refined the "flat" design elements with iOS-inspired heavily blurred frosted-glass aesthetics (`backdrop-blur-3xl`, `bg-white/40`) to make the interface feel deeply layered, modern, and engaging.

---

## 📦 Tech Stack & Architecture Choices

- **Vite + React + TypeScript**: Chosen for uncompromised developer speed, strict type-safety across complex date-range boundaries, and optimized fast-HMR building.
- **Tailwind CSS**: Utilized for extremely rapid UI styling, avoiding CSS-in-JS runtime overhead. Responsive breakpoints (`md:`) dictate seamless vertical vs horizontal stacking between mobile and desktop setups.
- **Lucide React**: Minimal SVG icon library to reduce heavy bundle sizes while providing beautifully consistent UI iconography.
- **Shadcn / Radix Primitives**: Integrated accessible base level components via headless Radix tools (tooltips, toasts, etc.).

---

## 💻 Running the Project Locally

To test this application on your local machine, follow these steps:

### Prerequisites
Make sure you have Node.js and npm installed on your system.

### Installation
1. Clone this repository to your local machine.
2. Open your terminal and navigate to the root directory of the project.
3. Install the required dependencies:
   ```bash
   npm install
   ```

### Starting the Development Server
Run the following command to boot up the Vite development server:
```bash
npm run dev
```

1. Open your browser and navigate to `http://localhost:8080/` (or the specific port provided in your terminal).
2. Enjoy interacting with the dynamic calendar, exporting a snapshot, navigating via the keyboard, and typing persistent notes!
