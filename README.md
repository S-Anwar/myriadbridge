# MyriadBridge Website

A professional, fully responsive static website for **MyriadBridge** — an identity security and IAM consulting company. Built with plain HTML, CSS, and JavaScript; no build tools or server runtime required. Deployable directly to AWS S3 static hosting.

---

## Project Structure

```
myriad/
├── index.html                  # Home page
├── about.html                  # About Us
├── company.html                # Company overview
├── solutions.html              # Identity security solutions
├── expertise.html              # Technical expertise
├── services.html               # Service offerings
├── partners.html               # Partners
├── resources.html              # Resources
├── contact.html                # Contact form + info
├── privacy.html                # Privacy Policy
├── terms.html                  # Terms & Conditions
├── 404.html                    # Custom error page
│
├── styles.css                  # Single global stylesheet (Bootstrap + custom)
├── components.js               # Shared navbar + footer (single source of truth)
├── script.js                   # Navigation, contact form, scroll animations
├── site-data.js                # Inline site metadata (window.siteData)
├── shared-data.js              # Applies site metadata to DOM elements
├── site-data.json              # Site metadata fallback (fetched by shared-data.js)
│
├── Logo.jpg                    # Company logo
├── robots.txt                  # Search engine crawl rules
├── sitemap.xml                 # XML sitemap
│
├── deploy-to-s3.sh             # AWS S3 deployment script (bash + AWS CLI)
├── s3-bucket-policy.json       # S3 bucket public-read policy template
└── S3-DEPLOYMENT.md            # Detailed S3 deployment guide
```

---

## Architecture

### No duplication — shared components in one place
- **`components.js`** is the single source for navbar and footer HTML. Every page uses two lightweight placeholder divs which `components.js` replaces at runtime:
  ```html
  <div id="site-nav"></div>
  ...page content...
  <div id="site-footer"></div>
  ```
- To update the nav links or footer, edit **`components.js`** only — all pages update automatically.

### Script loading order (bottom of every `<body>`)
```html
<script src="bootstrap.bundle.min.js"></script>  <!-- Bootstrap JS (CDN) -->
<script src="components.js"></script>             <!-- Inject nav + footer -->
<script src="site-data.js"></script>              <!-- Site metadata -->
<script src="shared-data.js"></script>            <!-- Apply metadata to DOM -->
<script src="script.js"></script>                 <!-- Nav active state, form, animations -->
```

### CSS structure (`styles.css`)
1. CSS custom properties (`:root`)
2. Reset and base styles
3. Navbar (base styles, desktop layout)
4. Hero, sections, cards, buttons, footer — all in a single file
5. Global nav/footer overrides (Bootstrap compatibility layer)
6. Responsive breakpoints: `≤760px`, `≤980px`, `≤991.98px`, `≥992px`
7. Mobile full-screen nav overlay (`#primaryNav.show / .collapsing`)

---

## Pages

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Hero, solution cards, CTA |
| Company | `company.html` | Company overview |
| Solutions | `solutions.html` | IGA, CIAM, PAM, AM |
| Expertise | `expertise.html` | Technical expertise areas |
| Services | `services.html` | Advisory, Implementation, Managed |
| Partners | `partners.html` | Partner ecosystem |
| Resources | `resources.html` | Articles, guides |
| Contact | `contact.html` | Form + office info |
| Privacy | `privacy.html` | Privacy Policy |
| Terms | `terms.html` | Terms & Conditions |
| 404 | `404.html` | Custom not-found page |

---

## Local Development

No build step needed. Open `index.html` directly in any browser to view the site.

---

## Customisation

### Update shared site content
Edit **`site-data.js`** (or `site-data.json` as fallback):
- `siteName` — company name rendered everywhere via `.site-logo-text`
- `companyEmail`, `companyPhone`, `companyAddress`
- `formspreeEndpoint` — Formspree URL for contact form

### Update navigation or footer
Edit **`components.js`** — changes apply to all pages automatically.

### Update colours
Edit the CSS custom properties in **`styles.css`**:
```css
:root {
    --primary:        #0f4c81;   /* Navy blue */
    --secondary:      #ff7a1a;   /* Orange */
    --accent:         #3cb8ff;   /* Sky blue */
    --primary-dark:   #0a2f4d;
    --ink:            #0d1b2a;   /* Body text */
}
```

### Replace the logo
Swap `Logo.jpg` with your image (keep the same filename, or update references in `components.js`).

---

## Responsive Behaviour

| Breakpoint | Layout |
|---|---|
| `≥ 992px` | Full horizontal nav, multi-column grids |
| `≤ 991px` | Hamburger toggle; full-screen mobile nav overlay |
| `≤ 980px` | Two-column grids, single-column hero |
| `≤ 760px` | Single-column layout throughout |

---

## Contact Form

- Client-side validation (required fields, email format)
- Submits to **Formspree** endpoint configured in `site-data.json`
- Shows success/error notification toast
- No server-side code required

---

## AWS S3 Deployment

The site is a fully static build — no Node.js or Python needed at runtime.

### Quick deploy
```bash
# Set your bucket name and region
export BUCKET_NAME=your-bucket-name
export REGION=us-east-1

chmod +x deploy-to-s3.sh
./deploy-to-s3.sh
```

The script:
1. Syncs all web assets (excludes `.git`, `*.sh`, `*.md`, `package.json`, `CHANGELOG`)
2. Sets `max-age=300` cache on HTML files
3. Sets `max-age=3600` with correct MIME types on JS and CSS files

See **`S3-DEPLOYMENT.md`** for full setup including bucket policy, CloudFront, and HTTPS.

---

## Versioning

Uses [semantic versioning](https://semver.org/) and [conventional commits](https://www.conventionalcommits.org/).

```bash
npm run release        # bump version, update CHANGELOG, create git tag
git push --follow-tags origin main
```

Commit types: `feat`, `fix`, `docs`, `style`, `refactor`, `chore`


## 📁 Project Structure

```
MyriadBridge Website/
├── index.html           # Home page - Landing page with hero section
├── about.html           # About page - Company story, mission, values, and team
├── services.html        # Services page - Detailed service offerings
├── contact.html         # Contact page - Contact form and information
├── company-details.html # Admin editor for shared site data
├── privacy.html         # Privacy policy page
├── terms.html           # Terms of service page
├── 404.html             # Custom 404 error page
├── robots.txt           # Search engine rules
├── sitemap.xml          # Site map for search engines
├── styles.css           # Main stylesheet - Responsive design
├── script.js            # JavaScript - Form handling and interactivity
├── shared-data.js       # Loads shared content from site-data.json
├── site-data.json       # Shared company metadata and form config
├── deploy-to-s3.sh      # AWS S3 deployment script
└── Logo.jpg             # Company logo
```

## 🎨 Features

### Pages
- **Home (index.html)** - Landing page with hero section, features showcase, and call-to-action
- **About (about.html)** - Company story, mission, values, team members, and statistics
- **Services (services.html)** - Six service offerings with detailed descriptions and process workflow
- **Contact (contact.html)** - Contact information and functional contact form

### Design Features
- ✨ Modern, professional design with gradient accents
- 📱 Fully responsive layout (desktop, tablet, mobile)
- 🎯 Consistent color scheme and typography
- 🌐 Smooth scroll behavior and animations
- ♿ Semantic HTML for accessibility
- 🚀 Fast loading static pages

### Color Scheme
- **Primary:** #001f3f (Dark Navy Blue)
- **Secondary:** #ff6b35 (Orange-Red)
- **Accent:** #00a8e8 (Sky Blue)
- **Success:** #06a77d (Green)

### Interactive Features
- Active navigation highlighting
- Contact form validation
- Notification system for form submissions
- Scroll animations for cards and sections
- Formspree integration for contact form submissions

## � Versioning and Changelog

This project uses [semantic versioning](https://semver.org/) and [conventional commits](https://conventionalcommits.org/) for versioning and changelog generation.

### Releasing a New Version
When ready to release a new version to the main branch:

1. Ensure all changes are committed and follow conventional commit format (e.g., `feat: add new feature`, `fix: resolve bug`).
2. Run the release command:
   ```bash
   npm run release
   ```
3. Push the changes and tags:
   ```bash
   git push --follow-tags origin main
   ```

This will:
- Bump the version in `package.json` based on commit types
- Generate/update the `CHANGELOG` file
- Create a git tag for the release
- Commit the changes

### Commit Types
- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

## �🚀 Getting Started

### 1. Basic Usage
Simply open `index.html` in a web browser to view the website.

### 2. Local Development
- Use any local server to serve the files:
  ```bash
  # Using Python 3
  python -m http.server 8000
  
  # Using Python 2
  python -m SimpleHTTPServer 8000
  
  # Using Node.js (http-server)
  npx http-server
  ```
- Open `http://localhost:8000` in your browser

### 3. Customization

#### Update Company Info
- **Contact Email:** Update `companyEmail` in `site-data.json`
- **Phone Number:** Update `companyPhone` in `site-data.json`
- **Address:** Update `companyAddress` in `site-data.json`
- **Social Links:** Update `socialLinks` in `site-data.json`
- **Formspree Endpoint:** Update `formspreeEndpoint` in `site-data.json`

#### Customize Colors
Edit the CSS variables at the top of `styles.css`:
```css
:root {
    --primary-color: #001f3f;      /* Change primary color */
    --secondary-color: #ff6b35;    /* Change accent color */
    --accent-color: #00a8e8;       /* Change accent color */
    /* ... more colors ... */
}
```

#### Update Logo
Replace `Logo.jpg` with your company logo and ensure the filename matches in HTML files.

#### Modify Content
- Home page: Edit hero section text in `index.html`
- Features: Update feature cards in `index.html`
- About page: Edit company story, mission, and team info in `about.html`
- Services: Customize service descriptions in `services.html`

## 📝 Form Handling

The contact form includes:
- ✅ Form validation
- ✅ Email format validation
- ✅ Success/error notifications
- ✅ Formspree integration for real contact submissions

**Note:** The form uses the Formspree endpoint configured in `site-data.json`.
In production you can also extend this with a custom backend API or additional spam protection.

### Example Backend Integration (JavaScript)
```javascript
// Modify script.js handleContactFormSubmit function to:
const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(messageData)
});
```

## 📱 Responsive Breakpoints

- **Desktop:** 1200px and above
- **Tablet:** 769px to 1199px
- **Mobile:** 481px to 768px
- **Small Mobile:** Below 480px

## 🎯 SEO Tips

- Page titles are descriptive and include company name
- Semantic HTML structure
- Meta viewport for mobile optimization
- Consider adding:
  - Meta descriptions
  - Open Graph tags
  - Schema.org structured data
  - Sitemap.xml
  - robots.txt

## 🔒 Security Notes

- Contact form submissions are stored locally (browser storage)
- Consider adding CSRF protection if adding backend
- Validate user inputs on backend as well
- Use HTTPS in production
- Sanitize user inputs

## ⚡ Performance Optimization

To further optimize:
- Compress images (Logo.jpg)
- Minify CSS and JavaScript
- Use a CDN for faster delivery
- Add lazy loading for images
- Implement caching headers

## 📄 License

This website template is created for MyriadBridge.

## 🤝 Support

For questions or customization needs, consult with your development team or web designer.

---

**Last Updated:** May 2026
**Version:** 1.0
