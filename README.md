# 👋 Laura's Portfolio
 
My personal portfolio: who I am as a software developer, the projects I've built, and the design system behind the site.
 
🌐 **Live site:** ([laurastreb.dev](https://www.laurastreb.dev/))
 
## 📄 Pages
 
| Page | What it shows |
| --- | --- |
| 🏠 **Home** | Introduction, About me, Experience & work, Education & honours, Toolbox, and a résumé download |
| 💼 **Projects** | Academic and personal projects, filterable by category |
| 🔍 **Project detail** | Problem, solution, technical decisions, implementation and outcomes |
| 🎨 **System** | The site's live design system: color tokens with contrast ratios, a contrast pair checker, typography and components in each state |
 
## 🛠️ Built with
 
- 🚀 **[Astro](https://astro.build):** static pages with zero JavaScript by default
- **TypeScript:** typed data files and components
- **Content collections:** projects written in Markdown and validated with Zod
- **Plain CSS:** design tokens as CSS variables and scoped component styles, no UI framework
- **Small vanilla scripts:** only where the page is interactive: mobile menu, project filters and the System tools

## 🎨 Design
 
The visual identity mixes editorial typography with bold color blocks:
 
- **Main palette:** Cherry Rose `#982649`, Rose Wine `#BD4F6C`, Stormy Teal `#096B72`, Powder Blue `#93B5C6` and Black `#08090A`, on a warm paper background
- **Type:** Geist for structure, Instrument Serif italic for accents, Geist Mono for labels and metadata
- **Details:** 2px black outlines, hard offset shadows and alternating light and colored sections
Every color, type style and component is documented on the System page.
 
## 📁 Project structure
 
```
src/
  components/        Header, footer, icons and page components
  content/projects/  One Markdown file per project
  data/              Site details, experience, education, skills and color tokens
  layouts/           Base layout (head, header, footer)
  lib/               Contrast helpers used on the System page
  pages/             Routes: /, /projects, /projects/[slug], /system, 404
  styles/            Design tokens and global styles
public/              Favicon, robots.txt and résumé PDF
```
 
## ✏️ Updating content
 
All content lives in data files, so updating the site doesn't touch the layouts:
 
| Content | File |
| --- | --- |
| Name, links, intro and About me | `src/data/site.ts` |
| Experience | `src/data/experience.ts` |
| Education | `src/data/education.ts` |
| Skills | `src/data/skills.ts` |
| Projects | `src/content/projects/*.md` |
| Résumé | `public/resume.pdf` |
 
