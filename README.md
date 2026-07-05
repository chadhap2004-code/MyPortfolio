# Palak.dev — MyPortfolio 🚀

A multi-page developer portfolio built with React and React Router,
featuring project showcases, a technical blog, skills overview, and a contact form.

**Live Demo:** http://localhost:5173/ 
---
**Live Link:** https://palak-portfolio-five.vercel.app/
 
---

## Features

- Multi-page routing with `createBrowserRouter` + `RouterProvider` (modern React Router v6 API)
- 6 pages — Home, Projects, Project Detail, Blog, Blog Post, About, Contact
- Dynamic routes — `/projects/:id` and `/blog/:slug` with `useParams`
- Active navbar link highlighting with `NavLink`
- Mobile responsive — hamburger menu on small screens
- Scroll to top on every route change
- Filter projects by category on Projects page
- Field-level form validation on Contact page
- `errorElement` catches both 404s and runtime errors
- `useRouteError` for dynamic error messages
- Programmatic navigation with `useNavigate`
- `navigate(-1)` for back button on detail pages
- Shared layout with persistent Navbar and Footer across all pages
- No external UI library — pure CSS

---

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| React Router v6 | Client-side routing |
| Vite | Build tool and dev server |
| CSS | Styling — no external UI library |

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash

# Install dependencies
npm install react-router-dom

# Start the development server
npm run dev
```

Open `http://localhost:5173/` in your browser.

---


## 📁 Project Structure

```text
src/
├── data/
│   └── data.js              # All project and blog post data
├── components/
│   ├── Layout.jsx           # Shared layout — Navbar + Outlet + Footer
│   └── Navbar.jsx           # Sticky navbar with NavLink + mobile menu
├── pages/
│   ├── Home.jsx             # Hero, stats strip, featured projects
│   ├── Projects.jsx         # Full project grid with tag filter
│   ├── ProjectDetail.jsx    # Dynamic project page (/projects/:id)
│   ├── Blog.jsx             # Blog post list
│   ├── BlogPost.jsx         # Dynamic blog page (/blog/:slug)
│   ├── About.jsx            # Bio, skills, currently section
│   ├── Contact.jsx          # Contact form with validation
│   └── NotFound.jsx         # Custom 404 page
└── App.jsx                  # Router configuration using createBrowserRouter
```

## 🛣️ Routing Architecture

```text
/                 → Home
/projects         → Projects Grid
/projects/:id     → Project Detail (Dynamic)
/blog             → Blog List
/blog/:slug       → Blog Post (Dynamic)
/about            → About & Skills
/contact          → Contact Form

* (Unmatched Route) → 404 Not Found
```

All routes share the Layout component (Navbar + Footer).
Unmatched routes AND runtime errors both fall through to NotFound
via `errorElement`.

---


## Pages Overview

### Home
- Hero section with name, bio, and CTA buttons
- Stats strip — projects count, Instagram followers, React days, graduation year
- Featured projects grid (first 3 projects)
- Link to full projects page

### Projects
- Full grid of all 6 projects
- Filter buttons by tag — All, ML/NLP, Computer Vision, React, React + API
- Each card links to its dynamic detail page

### Project Detail `/projects/:id`
- Full project description
- Complete tech stack chips
- GitHub and Live Demo links
- "Other projects" section at the bottom

### Blog
- List of all blog posts with date and read time
- Each post links to its dynamic page

### Blog Post `/blog/:slug`
- Full post body rendered paragraph by paragraph
- Back link to blog list

### About
- Avatar, name, university info
- Bio paragraphs
- Skills grouped by category — Languages, Frontend, Backend, ML/AI, Tools
- Currently working on section

### Contact
- Validated form — name, email, message
- Field-level errors — name required, email must contain @, message min 10 chars
- Success screen on submit with redirect to home

---

## Data Structure

All content lives in `src/data/data.js` — update this file to customize the portfolio:

```js
// Project shape
{
  id: '1',
  title: 'BioBERT Medical Triage',
  tag: 'ML / NLP',
  shortDesc: 'One line description shown on cards',
  longDesc: 'Full description shown on detail page',
  stack: ['Python', 'BioBERT', 'HuggingFace'],
  github: 'https://github.com/...',
  live: 'https://...',
  year: '2024',
}

// Blog post shape
{
  slug: 'post-url-slug',
  title: 'Post Title',
  date: 'June 20, 2025',
  readTime: '4 min read',
  excerpt: 'Short preview shown on blog list',
  body: 'Full post content...',
}
```

---

## Customization

To make this portfolio your own:

1. **`src/data/data.js`** — update all project and blog post content
2. **`src/pages/About.jsx`** — update bio, skills, currently section
3. **`src/pages/Contact.jsx`** — update email and location info
4. **`src/components/Navbar.jsx`** — update brand name
5. **`src/components/Layout.jsx`** — update footer text
6. **`src/index.css`** — change `--purple` CSS variable to your preferred accent color

---

## What I Learned

- Structuring a React app with `createBrowserRouter` and object-based route config
- Using `Outlet` for shared layouts across all routes
- Reading dynamic URL segments with `useParams`
- Difference between `Link`, `NavLink`, and `useNavigate` and when to use each
- Using `errorElement` to handle both 404s and runtime crashes in one place
- Scroll-to-top behavior on route changes via `useLocation`
- Mobile responsive navbar with hamburger menu in React

---

## Future Improvements

- [ ] Connect contact form to EmailJS for real email sending
- [ ] Add animations between route transitions
- [ ] Add dark mode using CSS variables
- [ ] Add project filtering by year
- [ ] Add a Skills progress bar visualization
- [ ] Integrate a real CMS (like Contentful) for blog posts

---

## Author

**Palak Chadha**  
Computer Engineering · Thapar University · Batch 2027  
pchadha_be23@thapar.edu  
