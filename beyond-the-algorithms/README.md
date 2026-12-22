# Beyond the Algorithms

## Run locally (Node 18+)
    npm install
    npm run dev       # http://localhost:5173
    npm run build && npm run preview

## Deploy on Vercel
1. Push this folder to a GitHub repository.
2. In Vercel: Add New > Project, import the repository.
3. Preset Vite, build command `npm run build`, output `dist`. Deploy.
Or run `npx vercel` in this folder.

## Before launch
Contact details live in src/data.js.

## Structure
    src/App.jsx              hero, animations, 3D fallback
    src/data.js              text and contact details
    src/components/          Scene, Nav, Services, Work, Sections
