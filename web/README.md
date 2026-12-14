# Web Frontend Monorepo

Frontend workspace built with Vite 5.2, React 18, Tailwind CSS v3.4, Axios, and Zustand.

## Apps & Packages

| Directory | Description | Dev Port | Start Command |
| --- | --- | --- | --- |
| `public-website/` | Public-facing Vite + React client app | `5173` | `cd web/public-website && npm run dev` |
| `user-panel/` | Authenticated user panel Vite + React client app | `5174` | `cd web/user-panel && npm run dev` |
| `web-admin/` | Admin dashboard Vite + React client app | `5175` | `cd web/web-admin && npm run dev` |
| `shared-ui/` | Shared React component library (`file:../shared-ui`) | — | Consumed directly by the three apps |

## Usage

### Run a client app

```bash
# Public Website (http://localhost:5173)
cd web/public-website
npm run dev

# User Panel (http://localhost:5174)
cd web/user-panel
npm run dev

# Web Admin (http://localhost:5175)
cd web/web-admin
npm run dev
```

*(In Windows PowerShell 5.1, run `cd` and `npm run dev` on separate lines or join with `;` instead of `&&`.)*

### Build for production

Run `npm run build` inside any of the three app directories (`public-website`, `user-panel`, or `web-admin`).

### Shared UI

Each app lists `"shared-ui": "file:../shared-ui"` in `dependencies` and includes `../shared-ui/src/**/*.{js,jsx,ts,tsx}` in its `tailwind.config.js` `content` array. Import components like:

```jsx
import { Button } from 'shared-ui'
```
