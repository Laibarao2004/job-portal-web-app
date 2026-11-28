# 💼 NextCareer - Job Portal Web Application

A modern, responsive, client-side Job Portal web application built from scratch with **React.js**, **Vite**, **React Router**, and **vanilla CSS**. Users can browse tech opportunities, search and filter listings with instant debounce and multi-faceted criteria, view comprehensive job details, submit applications with resume validation, and manage application statuses in real-time.

---

## 🚀 Live Demo & Repository
- **Repository URL**: [https://github.com/Laibarao2004/job-portal-web-app.git](https://github.com/Laibarao2004/job-portal-web-app.git)
- **Built with**: React 19, Vite 8, React Router 7, Vanilla CSS

---

## 🌟 Key Features

### 1. 🔍 Job Listings & Real-time Discovery
- **Comprehensive Listings**: 26 realistic, diverse tech positions across Frontend, Backend, Full Stack, Mobile, AI/ML, DevOps, Cloud Security, QA, and Product Management.
- **Job Cards**: Displays job title, company avatar & name, location, work type badge (Remote, Hybrid, On-site), salary range (`$X,XXX - $Y,YYY /mo`), experience level badge (Entry, Mid, Senior), category, key skills, and posted date.
- **Dynamic Sort**: Sort listings by *Newest First*, *Salary: High to Low*, *Salary: Low to High*, or *Title: A to Z*.
- **Empty State**: Friendly illustration and "Reset All Filters" CTA when no jobs match the selected criteria.

### 2. ⚡ Real-Time Debounced Search
- Search across **job titles**, **company names**, and **skills / technologies** simultaneously.
- Debounced input (200ms) prevents unnecessary re-renders during fast typing.
- Quick-filter recommendation tags (e.g., *React*, *Python*, *AWS*, *TypeScript*, *Remote*, *Kubernetes*) for 1-click searches.
- Instant clear button (`×`) to reset the search term.

### 3. 🎯 Faceted Multi-Criteria Filters
- **Work Type**: Remote, Hybrid, and On-site checkboxes with real-time job counts.
- **Experience Level**: Entry, Mid, and Senior checkboxes with counts.
- **Salary Range Slider**: Interactive range slider to filter positions offering up to $20,000/month, accompanied by quick preset buttons ($3k+, $6k+, $9k+, $12k+).
- **Search & Filter Co-existence**: Search terms, work types, experience levels, and salary ranges work cooperatively.
- **Responsive Drawer**: Desktop sticky sidebar converts into a collapsible slide-over drawer on mobile devices with an active filters count pill.
- **Clear All Filters**: One-click reset to restore all default settings.

### 4. 📄 In-Depth Job Detail Page (`/jobs/:id`)
- Dedicated dynamic route displaying full job descriptions, bulleted requirements, skills chips, and company overview.
- Prominent **"Apply Now"** button (or **"Application Submitted"** badge if already applied).
- "Back to listings" breadcrumb button for smooth navigation.
- **Graceful 404 Handling**: Informative error page if a job ID does not exist, with an instant redirect back to listings.
- **Similar Opportunities**: Contextual recommendations based on category and work type.

### 5. 📝 Resume Submission Modal
- Accessible modal dialog equipped with focus management, backdrop dismissal, and `Escape` key listeners.
- **Strict Validation**:
  - Full Name: Required, minimum 2 characters.
  - Email: Required, verified against standard email format regex.
  - Phone Number: Required, validated for valid international/domestic digit count.
  - Resume Upload: Drag-and-drop zone and file picker accepting only `.pdf`, `.doc`, or `.docx` files under 2 MB with real-time size computation.
  - Cover Letter: Optional notes field.
- **Duplicate Prevention**: Disallows multiple submissions to the same role.
- **Immediate Feedback**: Animated submit state followed by success toast notifications.

### 6. 📊 Application Status Tracker (`/applications`)
- Real-time dashboard powered by synchronized `localStorage`.
- **KPI Metrics Cards**: Total applications, Under Review, Interviews, and Accepted offers.
- **Interactive Simulation**: Built-in dropdown per job to simulate recruiter status transitions (*Applied*, *Under Review*, *Interview*, *Accepted*, *Rejected*) with color-coded badges.
- **Withdrawal**: Safely remove an application with a confirmation modal.
- **Persistent Storage**: Data stays saved across browser refreshes and sessions.

### 7. 🧭 Responsive Header & Navigation
- Interactive navbar featuring active route styling.
- Live reactive application count badge on "My Applications".
- Mobile hamburger menu drawer with smooth toggle animation.

---

## 🛠️ Tech Stack

| Technology | Purpose |
| :--- | :--- |
| **React 19** | Modern UI library with Hooks & Context API |
| **Vite 8** | High-speed frontend build tool & dev server |
| **React Router 7** | Client-side routing with dynamic parameters |
| **Vanilla CSS** | Custom design system using CSS variables, Flexbox & Grid (no heavy UI frameworks) |
| **localStorage API** | Persistent local data store for user applications |
| **Custom SVG Icons** | Clean, lightweight inline vector icons |

---

## 📂 Folder Structure

```
job-portal/
├── index.html                  # HTML entry point with meta tags
├── package.json                # Project dependencies and npm scripts
├── vite.config.js              # Vite configuration
└── src/
    ├── main.jsx                # Application entry point
    ├── App.jsx                 # App shell, routing layout, and footer
    ├── App.css                 # Comprehensive custom stylesheet & media queries
    ├── index.css               # Design tokens, CSS variables, and global resets
    ├── data/
    │   └── jobs.json           # Mock dataset (26 tech listings)
    ├── context/
    │   └── ApplicationContext.jsx # Global application & toast state provider
    ├── hooks/
    │   ├── useLocalStorage.js  # Reactive localStorage hook
    │   └── useDebounce.js      # Debounce hook for real-time search
    ├── components/
    │   ├── Navbar.jsx          # Header with navigation & live application badge
    │   ├── SearchBar.jsx       # Real-time search with tags and clear button
    │   ├── FilterPanel.jsx     # Sidebar & mobile faceted filters
    │   ├── JobList.jsx         # Grid container with sorting & empty state
    │   ├── JobCard.jsx         # Individual job preview card
    │   ├── ApplyModal.jsx      # Resume submission dialog with file validation
    │   ├── StatusBadge.jsx     # Color-coded badge for status stages
    │   ├── Toast.jsx           # Global animated notification stack
    │   └── Icons.jsx           # Crisp inline SVG icons
    └── pages/
        ├── HomePage.jsx        # Landing page with hero, search, filters & grid
        ├── JobDetailPage.jsx   # Detailed job view with Apply Now CTA
        ├── ApplicationsPage.jsx # Application status tracker & simulator
        └── NotFoundPage.jsx    # 404 fallback page
```

---

## ⚙️ Installation & Running Locally

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/)

### 1. Clone the repository
```bash
git clone https://github.com/Laibarao2004/job-portal-web-app.git
cd job-portal-web-app
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start development server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### 4. Build for production
```bash
npm run build
```
Production assets are generated in the `dist/` directory.

### 5. Preview production build
```bash
npm run preview
```

---

## 💡 How It Works Under The Hood

### 1. Faceted Filters & Search Coordination
`HomePage.jsx` combines multiple state slices (`searchTerm`, `selectedWorkTypes`, `selectedExperienceLevels`, `salaryFilter`, and `sortBy`). Through a single memoized filter pipeline, listings are matched simultaneously across:
- Case-insensitive substring matching against Title, Company, or Skills array.
- Multi-select Work Type inclusion (`Remote`, `Hybrid`, `On-site`).
- Multi-select Experience Level inclusion (`Entry`, `Mid`, `Senior`).
- Minimum salary threshold validation against `job.salaryMax`.

### 2. Resume Submission & Validation Modal
`ApplyModal.jsx` enforces client-side validation rules:
- Verifies full name length, email format via regex, and numeric phone requirements.
- Inspects uploaded file extensions (`.pdf`, `.doc`, `.docx`) and checks binary byte length against the 2 MB threshold (`2 * 1024 * 1024 bytes`).
- Automatically locks background scrolling, focuses the first input field on open, and traps keyboard dismissal via `Escape`.
- Upon submission, commits the record to `ApplicationContext` and triggers a toast notification.

### 3. Application Tracker & Status Simulator
`ApplicationsPage.jsx` retrieves applications saved under the `job_portal_applications` key in `localStorage`. Users can select any application row and trigger the simulated status dropdown (*Applied* ➔ *Under Review* ➔ *Interview* ➔ *Accepted* ➔ *Rejected*), immediately updating both the UI badge and persistent storage.

---

## 📄 License
This project is open source and available under the [MIT License](LICENSE).
