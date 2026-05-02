# MyriadBridge Website

A professional, fully responsive static website for MyriadBridge company.

## 📁 Project Structure

```
MyriadBridge Website/
├── index.html           # Home page - Landing page with hero section
├── about.html           # About page - Company story, mission, values, and team
├── services.html        # Services page - Detailed service offerings
├── contact.html         # Contact page - Contact form and information
├── styles.css           # Main stylesheet - Responsive design
├── script.js            # JavaScript - Form handling and interactivity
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
- Contact messages saved to browser localStorage

## 🚀 Getting Started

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
- **Contact Email:** Edit `contact.html` - Update `info@myriadbridge.com`
- **Phone Number:** Edit `contact.html` - Update `+1 (234) 567-8900`
- **Address:** Edit `contact.html` - Update address details
- **Social Links:** Update all social links in footer and contact page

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
- ✅ Local storage of messages

**Note:** In production, you'll want to:
1. Set up a backend server to handle form submissions
2. Send validation emails to users
3. Store messages in a database
4. Implement anti-spam measures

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
