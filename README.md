# ResumeOS — Free Online Resume Builder

Build a professional resume with 23 customizable templates, real-time preview, automatic draft saving, and PDF export. ResumeOS is a lightweight, responsive, browser-based application built with HTML, CSS, and JavaScript.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Netlify](https://img.shields.io/badge/Hosted_on-Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white)

**[Launch ResumeOS](https://cvos.netlify.app/) · [Try the Demo](https://cvos.netlify.app/about.html?demo=1) · [Resume Writing Guide](https://cvos.netlify.app/resume-writing-guide.html)**

## About the Project

ResumeOS simplifies the process of creating a professional resume for students, fresh graduates, job seekers, and working professionals. The goal is to provide a clean, intuitive resume-building experience without requiring an account, backend, or complicated setup.

## Key Features

- **23 resume templates** — Explore professional, minimal, modern, and creative designs.
- **Real-time preview** — See your resume update as you edit your information.
- **Automatic draft saving** — Continue editing on the same browser and device using local storage.
- **Resume editor** — Manage personal details, summary, work experience, education, skills, and projects.
- **Photo upload** — Add an optional profile picture with image validation and compression.
- **PDF export** — Save your resume using the browser's print-to-PDF functionality.
- **Responsive interface** — A workspace designed for desktop and mobile screens.
- **Content checklist** — Track resume completeness as you fill in your details.
- **Interactive demo** — Explore the builder with sample content without replacing your personal draft.
- **Privacy-focused** — No registration or cloud database required.
- **SEO-ready landing page** — Includes structured data, social sharing metadata, canonical URLs, sitemap, and robots.txt.

## How It Works

1. Open [ResumeOS](https://cvos.netlify.app/).
2. Choose a resume template.
3. Enter your professional and personal information.
4. Review the live preview and customize the layout by selecting a template.
5. Select the PDF export option and choose **Save as PDF** in the browser print dialog.

For best results, select A4 paper, disable browser headers and footers, and enable background graphics if available. Review page breaks before saving.

## Technology Stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Page structure and resume editor |
| CSS3 | Responsive UI and resume template designs |
| Vanilla JavaScript | Live rendering and application functionality |
| Browser Local Storage | Automatic draft persistence |
| Browser Print API | PDF export |
| Netlify | Static website hosting |

## Getting Started

Download or clone this repository and open the project directory. No npm install, API keys, or build process is required.

For local development, run the following command from the project directory (requires Python 3):

```bash
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000/) in your browser.

## Project Structure

```text
ResumeOS/
├── assets/
├── index.html                 # Landing page and template gallery
├── about.html                 # Resume builder workspace
├── landing.css                # Landing page styles
├── landing.js                 # Landing page interactions
├── builder-base.css           # Base builder styles
├── builder-ui.css             # Workspace design
├── builder.js                 # Resume editor and renderer
├── workspace.js               # Draft saving and workspace controls
├── template-preview.css       # Resume template designs
├── resume-writing-guide.html  # Resume writing guide
├── configure-seo.py           # Domain configuration utility
├── robots.txt                 # Search engine crawl rules
├── sitemap.xml                # Sitemap
├── SEO-SETUP.md               # SEO setup instructions
└── README.md                  # Project documentation
```

## Privacy & Limitations

Resume content is stored locally in your browser, not in a cloud database. Local drafts are not encrypted and may be lost if browser data is cleared. Avoid saving sensitive information on shared devices. Google Fonts may be loaded externally.

PDF export uses the browser print dialog. Review the output, especially long resumes and multi-column templates. ATS compatibility is not independently certified. AI writing, resume file importing, and cross-device synchronization are not included in this version.

## Deployment

ResumeOS can be deployed as a static website on Netlify or any compatible static hosting service. Publish the project directory with `index.html` at its root. The SEO configuration is set to `https://cvos.netlify.app/`. If the production domain changes, follow `SEO-SETUP.md` and run `configure-seo.py` as instructed there.

## Developer

Developed by **Yash Makani**.

If you find ResumeOS useful, consider giving this repository a star or sharing your feedback through GitHub Issues.
