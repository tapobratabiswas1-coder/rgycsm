# RGYCSM Computer Education Centre Website

Official static website for **Rajeev Gandhi Youth Computer Saksharta Mission (RGYCSM)** — Karkaria More & Gopalpur More, Birbhum, West Bengal.

Built with pure **HTML5**, **CSS3** (with CSS custom properties for independent Light/Dark themes and 4 accent palettes), and **Vanilla JavaScript** — lightweight, accessible, fast on low-end Android phones, and ready for Netlify.

---

## Project Structure

```text
.
├── index.html                  # Semantic HTML5 entry point, SEO, Open Graph & JSON-LD
├── css/
│   └── style.css               # Complete design system, Light/Dark modes & 4 accent palettes
├── js/
│   ├── site-data.js            # CENTRAL CONFIGURATION: teachers, courses, gallery, contacts, socials
│   ├── utils.js                # Pure validation, WhatsApp formatting, theme & filter helpers
│   ├── script.js               # Interactive UI renderer, lightbox, navigation & enquiry form
│   └── utils.test.ts           # Unit tests for core logic (run via npx tsx --test js/utils.test.ts)
├── public/
│   ├── assets/
│   │   ├── icons/
│   │   │   └── rgycsm-emblem.svg
│   │   └── aistudio/           # Uploaded teacher photographs
│   ├── robots.txt              # Search engine crawl rules
│   └── sitemap.xml             # Sitemap template (update domain before deploying)
├── netlify.toml                # Netlify build & security header configuration
└── README.md                   # Editing & Netlify deployment instructions
```

---

## How to Update Content (No Coding Required)

All editable institute data lives inside **`js/site-data.js`**.

### 1. Updating Teacher Photographs & Biographies
Open `js/site-data.js` and edit the `teachers` array:
- Place new photographs (optimised `.webp` or `.jpg`) inside `public/assets/images/` (create the folder if needed).
- Update `name`, `role`, `experienceHighlight`, `photo` (e.g. `"/assets/images/teacher-2.webp"`), `photoAlt`, and `bio` paragraphs for the two female teachers or Tanmoy Mondal.

### 2. Updating Courses & Programs
Open `js/site-data.js` and edit the `courses` array:
- Update `title`, `summary`, `focusAreas`, `feeNote`, and `durationNote` with your exact syllabus, duration, fees, and eligibility once finalised.
- If you add a new course category, also add the matching `<option>` in `#course-interest` inside `index.html`.

### 3. Adding Real Classroom, Student & Event Photographs to Gallery
Open `js/site-data.js` and edit the `gallery` array:
- Save your genuine `.webp` or `.jpg` photos inside `public/assets/images/gallery/`.
- Set the `image` field on any gallery entry (for example: `image: "/assets/images/gallery/classroom-1.webp"`).
- Any entry with `image: ""` automatically displays a clean architectural illustration plate rather than fake stock imagery.

### 4. Adding Social Media Links
Open `js/site-data.js` and edit the `socialLinks` array:
```js
socialLinks: [
  { id: "instagram", name: "Instagram", url: "https://instagram.com/yourhandle" },
  { id: "facebook", name: "Facebook", url: "https://facebook.com/yourpage" },
  { id: "x", name: "X", url: "" },
  { id: "linkedin", name: "LinkedIn", url: "" }
]
```
Any link with an empty `url: ""` stays automatically hidden in the footer.

### 5. Updating Your Live Domain for SEO
Before going live, replace `https://your-domain.example` with your real domain in:
1. `index.html` (`<link rel="canonical" ...>`)
2. `public/robots.txt`
3. `public/sitemap.xml`

---

## Deploying to Netlify

### Option A: Connect via Git (Recommended)
1. Push this project to GitHub, GitLab, or Bitbucket.
2. Log in to [Netlify](https://app.netlify.com/) and click **Add new site → Import an existing project**.
3. Select your repository — Netlify will automatically read `netlify.toml` (`npm run build` → publishes `dist`).
4. Click **Deploy site**.

### Option B: Manual Drag-and-Drop
1. Run `npm run build` locally to generate the `dist/` folder.
2. Drag and drop the `dist/` folder onto **Netlify Drop** in your Netlify dashboard.
