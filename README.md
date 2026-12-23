# thrustMIT website

React 18 site built with Vite. The home page and most informational pages run locally without credentials. Blog content uses Supabase, and the contact form sends email through a Vercel serverless function and Brevo.

## Run locally

Requirements: Node.js 18 or newer and npm.

```sh
npm install
npm run dev
```

Open the URL printed by Vite (usually <http://localhost:5173>). Vite's development server handles the React site and client-side page routes. It does not run `api/send-email.js`, so contact form submissions need Vercel's local runtime to work.

Useful commands:

```sh
npm run build   # create production assets in dist/
npm run preview # serve the production build locally
npm run lint    # run ESLint
```

## Optional services

Create a local `.env.local` file for the Blog page:

```dotenv
VITE_DATABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
VITE_ADMIN_PASSWORD=your-local-admin-password
```

The Supabase project needs an `articles` table and public `blog-images` and `blog-content-images` storage buckets for the current blog features. Vite variables are included in browser code; do not put private service-role keys in `VITE_*` variables. The admin password is also exposed to the browser and is not suitable for production access control.

The contact API needs a server-side `BREVO_API_KEY`. On Vercel, configure it as an environment variable. To run the API locally, use the Vercel CLI (`npx vercel dev`) after configuring the same variable in the local environment. Do not commit secrets or `.env.local`.

## Routes

- `/` — home page
- `/team`, `/alumni`, `/join`, `/blog`, `/gallery`, `/rocket-wiki`
- `/projects/<project-id>` — project detail pages

Vercel rewrites these paths to the React app. Rocket Wiki currently displays a coming-soon page. Some imagery, videos, and fonts are loaded from external hosts and require internet access.

## Project structure

- `src/App.jsx` — page switching and browser history
- `src/components/` — page sections and views
- `src/index.css`, `src/App.css` — global and app styles
- `api/send-email.js` — Vercel contact-form endpoint
- `vite.config.js`, `vercel.json` — development and deployment routing
