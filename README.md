# Gulab Textile

Premium B2B textile catalogue foundation built with Next.js, TypeScript and CSS design tokens.

## Start locally

```powershell
npm install
npm run dev
```

## Before production

1. Replace every labelled image placeholder with authorised original product/factory photography.
2. Connect Supabase for product, enquiry, catalogue, storage and administrator data.
3. Configure an email provider and the environment values in `.env.example`.
4. Add only verified company information, product specifications, registrations and policies.
5. Configure WhatsApp Business API separately if automated notifications are needed.

The current enquiry form gives a clear development confirmation only; it deliberately does not claim delivery until a backend and email provider are configured.

## GitHub Pages

Push to the `main` branch of a repository named `gulab-textile`. GitHub Actions will publish the static website at `https://<github-username>.github.io/gulab-textile/`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

