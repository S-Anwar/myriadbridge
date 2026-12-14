# MyriadBridge Website

A responsive static website for MyriadBridge, an identity security and IAM consulting company. The project is built with HTML, CSS, JavaScript, and Bootstrap and can be deployed directly to AWS S3 with optional CloudFront delivery.

## Project Structure

```text
myriad/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── website-content/
│   ├── Final-Website Layout_Pages_And_Contents (2).xlsx
│   ├── Website Content-Company Page.docx
│   └── Website Layout_Pages_And_Contents.xlsx
├── index.html
├── solutions.html
├── services.html
├── expertise.html
├── company.html
├── about.html
├── contact.html
├── privacy.html
├── terms.html
├── thanks.html
├── 404.html
├── partners.html
├── resources.html
├── styles.css
├── components.js
├── script.js
├── site-data.js
├── site-data.json
├── shared-data.js
├── Logo.jpg
├── robots.txt
├── sitemap.xml
├── CNAME
├── CHANGELOG
├── COST-ANALYSIS.md
├── S3-DEPLOYMENT.md
├── deploy-to-s3.sh
└── LICENSE
```

## Website Pages

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Company introduction, identity security benefits, and solution overview |
| Solutions | `solutions.html` | IAM, IGA, CIAM, AM, PAM, and SSO detail |
| Services | `services.html` | Advisory, implementation, operations/support, and managed services |
| Expertise | `expertise.html` | Discover, Design, and Deliver approach |
| Company | `company.html` | Mission, vision, values, and service differentiation |
| About Us | `about.html` | Company objective, leadership, mission, vision, values, and team profiles |
| Contact | `contact.html` | Contact information and Formspree-backed contact form |
| Privacy Policy | `privacy.html` | Complete website privacy statement |
| Terms of Use | `terms.html` | Complete website terms |
| Thank You | `thanks.html` | Post-submission confirmation page |
| 404 | `404.html` | Custom page-not-found response |

`partners.html` and `resources.html` are retained in the project for future content. They are currently excluded from the main navigation and sitemap.

## Content Sources

The current website content is based on:

- `website-content/Final-Website Layout_Pages_And_Contents (2).xlsx`
- `website-content/Website Content-Company Page.docx`
- `website-content/Website Layout_Pages_And_Contents.xlsx`

The primary workbook contains the layout and approved copy for the banner, homepage, expertise, solutions, services, company, contact, privacy, and terms sections.

## Architecture

The site has no framework build step and does not require a server-side runtime.

### Shared components

`components.js` is the single source for the website navigation and footer. Every visible page includes:

```html
<div id="site-nav"></div>
<!-- Page content -->
<div id="site-footer"></div>
```

The script replaces these placeholders when the page loads.

The current primary navigation includes:

- Home
- Solutions
- Services
- Expertise
- Company
- About Us
- Contact

Partners and Resources are not currently exposed in the navigation or sitemap.

### Shared metadata

The shared company information is defined in:

- `site-data.js` for inline browser use
- `site-data.json` as the JSON fallback
- `shared-data.js` for applying the metadata to matching elements

Current shared values include:

- Company: MyriadBridge
- Email: `team@myriadbridge.com`
- Address: AKR Park-B, 7 Mile Hosur Road, Krishna Reddy Industrial Area, Bommanahalli, Bengaluru, Karnataka 560068, India
- Formspree endpoint: `https://formspree.io/f/xljrgnon`

### Script loading order

Every page loads scripts in this order:

```html
<script src="bootstrap.bundle.min.js"></script>
<script src="components.js"></script>
<script src="site-data.js"></script>
<script src="shared-data.js"></script>
<script src="script.js"></script>
```

The live Bootstrap JavaScript is loaded from the CDN.

## Styling

All layout and component styles are maintained in `styles.css`.

The stylesheet provides:

- Shared CSS variables for the MyriadBridge color system
- Responsive navigation and full-screen mobile menu
- Reusable hero, card, grid, CTA, form, footer, and legal-document patterns
- Page-specific classes for consistent but context-aware layout:
  - `page-home`
  - `page-solutions`
  - `page-services`
  - `page-expertise`
  - `page-company`
  - `page-about`
  - `page-contact`
  - `page-legal`
  - `page-404`
- Desktop, tablet, and mobile layouts
- Reduced-motion support

The primary color variables are defined in `:root`.

## Contact Form

The form in `contact.html` uses Formspree for submission handling.

- Required fields are validated by the browser and JavaScript
- Email format is validated
- The Formspree endpoint is synchronized between `contact.html`, `site-data.js`, and `site-data.json`
- Successful submissions redirect to `thanks.html` through the Formspree `_next` field

To change the endpoint, update the configured value in:

- `contact.html`
- `site-data.js`
- `site-data.json`

## Local Development

No build process is required. Serve the project with any static web server:

```powershell
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

Opening `index.html` directly also works for basic browsing, but a local server is recommended because it correctly validates relative paths and form/metadata behavior.

## Customization

### Update shared company data

Edit `site-data.js` and `site-data.json`, and keep `contact.html` synchronized for form behavior.

### Update navigation or footer

Edit `components.js`. The change will apply to every page that includes the shared placeholders.

### Update page content

Edit the relevant HTML file:

- `index.html` for the homepage
- `solutions.html` for solution detail
- `services.html` for service detail
- `expertise.html` for the three-stage approach
- `company.html` for company overview
- `about.html` for leadership and company detail
- `contact.html` for contact details
- `privacy.html` and `terms.html` for legal content

### Update colors

Edit the custom properties at the top of `styles.css`.

### Replace the logo

Replace `Logo.jpg` and preserve the existing references in `components.js` and page metadata.

## SEO and Indexing

The project includes:

- `robots.txt`
- `sitemap.xml`
- Per-page title and meta description tags
- Semantic page headings
- Canonical domain configuration through `CNAME`

The sitemap contains only pages intended for public discovery. Hidden future pages must remain out of the sitemap until they are ready for publication.

## Deployment

### GitHub Actions

Pushes or merges to `main` trigger `.github/workflows/deploy.yml`, subject to the configured AWS repository secrets.

### AWS S3 and CloudFront

See `S3-DEPLOYMENT.md` for:

- Automated deployment
- Manual S3 setup
- Static website hosting
- CloudFront configuration
- HTTPS setup
- Cache and MIME configuration

The manual deployment script is `deploy-to-s3.sh`.

## Validation

Before deploying:

1. Verify all HTML pages locally.
2. Check desktop and mobile navigation.
3. Confirm every internal link and solution anchor resolves.
4. Confirm the Formspree endpoint and redirect URL.
5. Verify Privacy Policy and Terms of Use content.
6. Confirm hidden Partners and Resources pages are not linked or indexed.
7. Update `sitemap.xml` when a hidden page is intentionally published.

## Versioning

Releases and notable updates are recorded in `CHANGELOG`.

## License

See `LICENSE` for project license terms.
