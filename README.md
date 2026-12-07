# Coding United Website

The official web application for the **Coding United** student tech club. Built with Next.js, Chakra UI v3, and Tailwind CSS, this site serves as the central hub for club offerings, officer profiles, sessions, FAQs, and student inquiries.

**Live Site:** [https://codingunited.vercel.app](https://codingunited.vercel.app)

## Tech Stack

* **Framework:** [Next.js](https://nextjs.org/) (App Router, TypeScript)
* **UI Components:** [Chakra UI v3](https://chakra-ui.com/)
* **Styling:** [Tailwind CSS](https://tailwindcss.com/)
* **Theming:** `next-themes` (Dark / Light mode support)
* **Forms:** Embedded Microsoft Forms
* **Deployment:** [Vercel](https://vercel.com/)

## Key Features

* **Modular Routing:** Dedicated routes for `about`, `contact`, `faq` (with dynamic `[categories]`), and `session` (with dynamic `[year]/[month]` routes), tied together by a shared `Navbar`, `Footer`, and `page-builder` templates.
* **Data-Driven Content:** Officer profiles, FAQs, sessions, and the 8 core club feature cards (*Club Projects, Open Office Hours, Coding Challenges, Coding Education and Guidance, Book Club, Fostering Leadership, Mentorship Program,* and *Ambassador Program*) are driven by external data files for easy updates.
* **Interactive UI:** Includes interactive officer bio drawers, mobile navigation drawers, FAQ accordions, and a dark/light mode toggle.
* **Zero-Backend Contact Flow:** Uses an embedded Microsoft Forms iframe so club officers can manage inquiries without maintaining a backend server.

## Project Structure

The Next.js application lives inside the `Application/` directory. Here are the key folders and files you'll work with:

```text
clubwebsite/
└── Application/
    ├── app/                        # Next.js App Router pages & layouts
    │   ├── about/page.tsx          # About & Officer profiles page
    │   ├── contact/page.tsx        # Contact page (embedded Microsoft Form)
    │   ├── faq/                    # FAQ pages & dynamic [categories] route
    │   ├── session/                # Club sessions & dynamic [year]/[month] routes
    │   ├── data.ts                 # App-level content & feature card data
    │   ├── globals.css             # Global styles
    │   ├── layout.tsx              # Root layout (Navbar, Footer, Providers)
    │   └── page.tsx                # Home page
    ├── components/                 # Reusable UI components
    │   ├── cards/feature-card.tsx  # Club offering feature cards
    │   ├── ui/                     # Theme providers, color-mode, & page-builder
    │   ├── footer.tsx              # Site footer
    │   └── navbar.tsx              # Site navigation bar
    ├── data/                       # JSON data files for club content
    │   ├── faqs/                   # FAQ JSON data
    │   ├── sessions/               # Session JSON data
    │   └── board-members.json      # Officer / board member profiles
    └── public/
        └── images/                 # Static images and club assets
```

## Getting Started (For Student Contributors)

Follow these steps to set up the project on your local machine and start contributing.

### Prerequisites

Before you begin, make sure you have the following installed:

* **Node.js** (LTS version recommended) – [Download here](https://nodejs.org/)
* **Git** – [Download here](https://git-scm.com/)

### 1. Clone the Repository

Open your terminal, navigate to the folder where you want to store the project, and run:

```bash
git clone https://github.com/codingUnited/clubwebsite.git
cd clubwebsite
```

### 2. Create Your Own Branch

**Never commit directly to `main`.** Before making any edits, create a new branch for your feature or bug fix:

```bash
git checkout -b your-name/feature-description
```

*Example:* `git checkout -b alex/update-officer-bios`

### 3. Navigate to the App & Install Dependencies

Move into the `Application` directory and install the required Node packages:

```bash
cd Application
npm install
```

### 4. Run the Development Server

Start the local Next.js development server from inside `Application/`:

```bash
npm run dev
```

Once the server is running, open your browser and go to [**http://localhost:3000**](http://localhost:3000). The page will automatically reload as you edit and save files.

## Submitting Your Changes

When you are ready to share your work with the team:

1. **Check your modified files:**
   ```bash
   git status
   ```
2. **Stage your changes:**
   ```bash
   git add .
   ```
3. **Commit your changes with a clear message:**
   ```bash
   git commit -m "Describe the changes you made"
   ```
4. **Push your branch to GitHub:**
   ```bash
   git push -u origin your-name/feature-description
   ```
5. Go to the repository on GitHub and open a **Pull Request (PR)** to merge your branch into `main` for review.

## Quick Tips for Updating Content

* **Updating Officers, FAQs, or Sessions:** Edit the JSON files in `Application/data/` (such as `board-members.json`) or `Application/app/data.ts` without needing to rewrite UI components.
* **Adding Images:** Place new club or officer images inside `Application/public/images/`.
* **Styling Note:** This project uses both Chakra UI v3 and Tailwind CSS. When adding new components, be sure to test your changes in both **Light Mode** and **Dark Mode** to catch any contrast or theme conflicts early.
* **Deployment:** Changes merged into the `main` branch are automatically deployed to [codingunited.vercel.app](https://codingunited.vercel.app) via Vercel.
