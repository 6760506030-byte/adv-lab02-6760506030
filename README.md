# 05-104-221 Lab 02 - Project Showcase (6760506030)
- **ผู้จัดทำ:** ซีฟาน บาโอะ (`6760506030`)
- **อีเมล:** `6760506030@pnu.ac.th`

```text
src/
├── components/
│   ├── Footer.jsx
│   ├── Navbar.jsx
│   ├── ProjectCard.jsx
│   ├── ProjectForm.jsx
│   └── StatusBanner.jsx
├── context/
│   └── ProjectContext.jsx
├── hooks/
│   └── useProjects.js
├── pages/
│   ├── AboutPage.jsx
│   ├── HomePage.jsx
│   └── ItemsPage.jsx
├── tests/
│   ├── App.test.jsx
│   └── setup.js
├── utils/
│   └── validation.js
├── App.jsx
├── index.css
└── main.jsx
```

## Component Hierarchy

```text
App (BrowserRouter + ProjectProvider)
├── Navbar (useProjects -> stats.totalCount)
├── Routes
│   ├── / & /home -> HomePage (useProjects)
│   │                 └── ProjectCard (Props: project)
│   ├── /items    -> ItemsPage (useProjects + useState)
│   │                 ├── StatusBanner (Loading / Error / Empty)
│   │                 ├── ProjectCard (Props: project, onDelete, onToggleFeatured)
│   │                 └── ProjectForm (useProjects + useState + validateProjectForm)
│   │                       └── StatusBanner (Loading / Validation Error)
│   └── /about    -> AboutPage (useProjects)
└── Footer
```

## คำสั่งใช้งาน (Scripts)

```bash
npm install
npm run dev
npm test
npm run build
```
