# MM. Portfolio

Marcella Moussa's creative developer portfolio. It features an interactive homepage, an about story, selected projects, skills, contact information, and dedicated pages for Kira, Femi, Rong Xing, and Rushd.

## Run locally

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build and check

```bash
npm run lint
npm run build
```

Both production sites should deploy the same commit from `main` using Node 24, `npm ci`, and `npm run build`. The build checks the exported URLs in `out/` before deployment.

- GitHub Pages sets `NEXT_PUBLIC_BASE_PATH=/MM.` in the Pages workflow.
- Vercel uses the repository root and the Next.js preset. Keep the production branch on `main` and leave `NEXT_PUBLIC_BASE_PATH` unset. Preview branches can still build.

Import images from `@/public/assets/...` and use the import's `.src` for image elements and CSS URLs. Next.js adds the deployment prefix and a content hash. Do not prepend the base path again. Replace the original file and include it in the commit to update both sites. The audio player uses `assetPath` for its public audio URL.

## Where to edit

| Area | File |
| --- | --- |
| Homepage sections and order | `src/app/page.tsx` |
| About story and chapter content | `src/components/AboutSection.tsx` |
| Projects | `src/components/ProjectsSection.tsx` and `src/app/projects/` |
| Global styles | `src/app/globals.css` |
| Images and audio | `public/assets/` and `public/audio/` |

Built with Next.js, React, TypeScript, Tailwind CSS, and Framer Motion. The site includes optional background audio and respects reduced motion preferences.
