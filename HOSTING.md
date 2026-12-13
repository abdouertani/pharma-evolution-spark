# Hosting on Hostinger (Web App)

The site builds as a Node.js server for Hostinger Web Apps.

Build settings in Hostinger:
- Framework preset: Nitro
- Node version: 22.x
- Build command: `npm run build`
- Output directory: `.output`
- Entry file: `server/index.mjs`

Domain: connect the client's domain to the Web App. In the domain's DNS (Zoho), change only the website records (A / CNAME). Keep the Zoho Mail records (MX, SPF, DKIM, DMARC) unchanged so email keeps working.
