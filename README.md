# Portfolio

A multi-page developer portfolio built with [Astro](https://astro.build): Home, Projects (with case-study pages), System and Books.

## Run it

You need [Node.js](https://nodejs.org) 18.20 or newer (20+ recommended).

```bash
npm install
npm run dev
```

Open http://localhost:4321.

Other commands:

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run build`   | Builds the static site into `dist/`           |
| `npm run preview` | Serves the built site locally to check it      |
| `npm run check`   | Type-checks the project (installs a helper the first time) |

## Make it yours

All your content lives in data files. You don't need to touch the page layouts.

| What                         | Where                                     |
| ---------------------------- | ----------------------------------------- |
| Name, links, hero text, About me | `src/data/site.ts`                    |
| Experience & work            | `src/data/experience.ts`                  |
| Education & honours          | `src/data/education.ts`                   |
| Toolbox (skills)             | `src/data/skills.ts`                      |
| Books                        | `src/data/books.ts`                       |
| Projects                     | `src/content/projects/*.md` (one file per project) |
| Colors on the System page    | `src/data/tokens.ts` + `src/styles/tokens.css` |

### Résumé

Put your PDF at `public/resume.pdf`. The download button on Home turns on automatically the next time the site builds. Until then it shows "PDF not added yet".

### Projects

Each project is a Markdown file in `src/content/projects/`. The file name becomes the URL (`my-app.md` → `/projects/my-app`).

- `tone` picks the card color: `rose`, `powder`, `ink`, `pink`, `paper` or `teal`.
- `featured: true` makes the card span two columns.
- `caseStudy: true` creates a detail page from the file's body. Each `##` heading becomes a numbered section.
- Leave out `live` or `repo` if you don't have them; set `private: true` to show "Private repository".
- Screenshot: put the image in `public/projects/` and set `cover: '/projects/your-image.png'`.

### Experience

A company can have several roles. List them newest first inside `roles`. Mark your current company with `current: true`. Leave out `end` for a role you still hold.

### Books

Edit the list in `src/data/books.ts`. Status is `reading`, `read` or `want`. Covers are optional. Without one, a cover is generated in the site palette.

### Favicon

`public/favicon.svg` is the "period" mark. Replace it with your own if you prefer the monogram.

## Deploy

The site is fully static. Push the project to GitHub and import it on [Vercel](https://vercel.com) or [Netlify](https://netlify.com). Both detect Astro automatically. Before deploying, set your domain in `astro.config.mjs` (`site`).

## Project structure

```
src/
  components/        Shared and page-specific components
  content/projects/  One Markdown file per project
  data/              Your content (site, experience, education, skills, books, tokens)
  layouts/           BaseLayout (head, header, footer)
  lib/contrast.ts    Contrast helpers used on the System page
  pages/             Routes: /, /projects, /projects/[slug], /system, /books, 404
  styles/            tokens.css (design tokens) and global.css
public/              Favicon, robots.txt, and your résumé PDF
```
