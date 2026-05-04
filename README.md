# MyriadBridge Website

A professional, fully responsive static website for MyriadBridge company.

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
