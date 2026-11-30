# Deploy PharmaEvolution on Cloudflare Pages

The website is configured for Cloudflare Pages. Lovable publishing continues to work separately. No Lovable Pro subscription is required for hosting on Cloudflare with your own domain.

## 1. Create the Pages project

1. Make sure the latest Lovable changes have synced to the connected GitHub repository.
2. Sign in to the **client's Cloudflare account** so the client owns the hosting.
3. Open **Workers & Pages**, choose **Create application**, then choose **Pages** and **Connect to Git** (not a Workers project).
4. Authorize GitHub access to this website's repository and select it.
5. Select the branch containing the website's latest changes as the production branch.
6. Use these build settings:

| Setting | Value |
| --- | --- |
| Framework preset | None |
| Build command | `bun install --frozen-lockfile && bun run build` |
| Build output directory | `dist` |
| Root directory | Leave blank if `package.json` is at the repository root |
| Environment variable | `NODE_VERSION` = `22` |
| Environment variable | `BUN_VERSION` = `1.4.4` |

Use the current v3 build image if a build-image choice appears. The repository uses `bun.lock`; do not use `npm ci`, which requires a separate npm lockfile.

7. Save and deploy. Cloudflare builds the website and gives it a `pages.dev` address.
8. Open that address and check Home, About, Services, Products, Partners, Training, and Contact. Refresh a page such as `/products` directly to confirm deep links work. Confirm that product pictures, phone links, and the `info@pharmaevolution.net` email link work.

The contact page intentionally has **no message form**. Email is handled by Zoho, not Cloudflare.

### What the build produces

The explicit `cloudflare-pages` preset generates `dist`, including a `_worker.js` server entry, static files, routing configuration, and Cloudflare deployment configuration with `nodejs_compat`. Uploading the raw repository or only the client files will not serve the complete app.

Do not add a single-page-app catch-all redirect. TanStack Start handles page requests through the generated Pages worker.

If Cloudflare reports a Node compatibility error, check the generated configuration and enable `nodejs_compat` for both production and preview in the project's compatibility settings, then redeploy. If the build fails, inspect the first error in the deployment log before changing settings.

## 2. Connect the client's domain safely

First save a copy of **all existing DNS records**, particularly Zoho's MX, SPF, DKIM, DMARC, and verification records. Domain registration and email subscriptions can stay with their existing providers.

Cloudflare Pages treats these two options differently:

### Option A: Use `www` and keep existing DNS management

1. In the Pages project's **Custom domains**, choose **Set up a custom domain** and enter the client's `www` address.
2. At the client's current DNS provider, add the CNAME record Cloudflare displays, pointing `www` to the project's `pages.dev` address.
3. If `www` already has a conflicting record, replace only that website record.
4. Leave every email record unchanged.
5. Wait until Cloudflare marks the domain active and HTTPS is ready.

Adding the domain in Pages is required; a CNAME alone is not enough. The bare domain will not automatically redirect to `www`; that needs a separate supported redirect at the existing provider, or Option B.

### Option B: Use the bare domain, such as `pharmaevolution.net`

Cloudflare Pages requires the bare domain to be a Cloudflare DNS zone. This normally means changing the domain's nameservers to Cloudflare, **not transferring domain registration**.

1. Add the client's domain to Cloudflare on the Free plan.
2. Review the imported DNS records against the saved copy. Automatic scanning can miss records.
3. Recreate any missing records, especially **all Zoho Mail records**, before changing nameservers. Mail-related host records must be DNS-only, not proxied.
4. At the domain registrar, replace the existing nameservers with the two Cloudflare supplies. If DNSSEC is enabled, follow Cloudflare's DNSSEC migration instructions before switching.
5. Once the zone is active, add the bare domain under the Pages project's **Custom domains** and follow Cloudflare's instructions.
6. Add `www` too if required, then use a Cloudflare redirect rule to send one address to the preferred address.
7. Test the website and both incoming and outgoing Zoho email.

Do not change nameservers until the email records have been checked. Incorrect or missing DNS records can interrupt email.

## 3. Future updates and costs

- Changes synced to the selected GitHub production branch trigger a new Pages deployment automatically.
- Publishing in Lovable updates the Lovable-hosted copy; it is not the Cloudflare deployment button.
- Cloudflare Pages Free supports custom domains and HTTPS without a monthly hosting subscription, within its free limits.
- This app uses a Pages worker for server-rendered requests, so the Workers/Pages Functions free request limits apply; it is not unlimited dynamic hosting. Static asset requests follow Pages' static hosting allowance.
- Zoho's domain and email fees remain separate. No payment details or paid Cloudflare plan should be needed for the initial deployment.
- Keep the GitHub repository, Cloudflare project, domain, and Zoho account under the client's ownership where possible.

## Official references

- [Git integration](https://developers.cloudflare.com/pages/configuration/git-integration/)
- [Build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/)
- [Custom domains and external DNS](https://developers.cloudflare.com/pages/configuration/custom-domains/)
- [Pages Functions pricing and limits](https://developers.cloudflare.com/pages/functions/pricing/)
- [Cloudflare DNS setup](https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/)