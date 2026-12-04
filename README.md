# Charity Donation Website — South Africa

A responsive static donation website in English, configured for South African Rand (ZAR / R). Built with plain HTML, CSS and JavaScript. No build tools or dependencies are required.

## Customize the project

1. Open `config.js`.
2. Change `siteName`, `contactEmail`, and `paymentUrl`.
3. Edit the mission, impact and story copy in `index.html` so it accurately describes your charity.
4. Replace the sample photos with images you own or are licensed to use.
5. Update the suggested donation amounts in `index.html` if needed.

## Enable donations

Set `paymentUrl` in `config.js` to your official payment checkout URL. The site redirects donors to that external checkout. The `{amount}` and `{frequency}` placeholders work only if your payment provider supports those URL parameters. Configure and test the checkout with your provider before publishing.

This static website does not process card payments, store donor details, or independently create recurring charges. The “Monthly” option is passed as a frequency value; recurring billing must be configured and supported by your payment provider.

## Publish with GitHub Pages

1. Create a GitHub repository.
2. Upload `index.html`, `styles.css`, `config.js`, `script.js`, and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then click **Save**.
6. Wait for GitHub Pages to publish your website.

## Important

The project name, email, stories, images and impact statements are placeholders. Replace them with accurate, verifiable information about your organization. Do not claim registration, tax-deductible status, beneficiaries, or impact figures unless they are true and documented.
