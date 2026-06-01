# E-Commerce Frontend Assignment

A modern, production-ready e-commerce frontend built to strict assignment specifications.

##  Tech Stack
- **Framework:** React 18 (via Vite for fast, optimized builds)
- **Language:** TypeScript (for strict type safety and cleaner interfaces)
- **Styling:** Tailwind CSS (satisfies the "inline styling/mobile-responsive" requirement cleanly)
- **State Management:** MobX + React Context API
- **Routing:** React Router v6
- **Data Fetching:** Axios (interacting with the Platzi Fake Store API)
- **Testing:** Playwright for robust End-to-End (E2E) UI testing

---

##  Setup and Run Instructions

### 1. Clone the repository
\`\`\`bash
git clone <your-repo-link>
cd ecommerce-app
\`\`\`

### 2. Install dependencies
\`\`\`bash
npm install
\`\`\`

### 3. Run the development server
\`\`\`bash
npm run dev
\`\`\`
*The app will be available at [http://localhost:5173](http://localhost:5173)*

### 4. Run E2E Tests (Playwright)
This project includes an automated test suite that tests the full user flow (Browsing -> Details -> Add to Cart -> Cart View).

If this is your first time using Playwright, install the required browsers:
\`\`\`bash
npx playwright install
\`\`\`

Run the tests in the terminal:
\`\`\`bash
npx playwright test
\`\`\`

*(Optional)* Run tests with a visual UI interface:
\`\`\`bash
npx playwright test --ui
\`\`\`

---
