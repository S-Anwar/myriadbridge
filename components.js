/**
 * components.js
 * Single source of truth for shared UI components: navbar and footer.
 * Injects HTML into #site-nav and #site-footer placeholders.
 * Must be loaded AFTER bootstrap.bundle.min.js.
 */
(function () {
    'use strict';

    /* ── Shared navbar HTML ── */
    const NAV_HTML = `
    <nav class="navbar navbar-expand-lg">
        <div class="container">
            <div class="nav-wrapper w-100">
                <a class="logo navbar-brand" href="index.html">
                    <img src="Logo.jpg" alt="MyriadBridge Logo">
                    <span class="site-logo-text">MyriadBridge</span>
                </a>
                <button class="hamburger navbar-toggler" type="button"
                        data-bs-toggle="collapse" data-bs-target="#primaryNav"
                        aria-controls="primaryNav" aria-expanded="false"
                        aria-label="Toggle navigation menu">
                    <span class="material-icons">menu</span>
                </button>
                <div class="collapse navbar-collapse" id="primaryNav">
                    <div class="nav-mobile-header d-lg-none">
                        <a class="logo navbar-brand" href="index.html">
                            <img src="Logo.jpg" alt="MyriadBridge Logo">
                            <span class="site-logo-text">MyriadBridge</span>
                        </a>
                        <button class="nav-close-btn" type="button"
                                data-bs-toggle="collapse" data-bs-target="#primaryNav"
                                aria-label="Close navigation">
                            <span class="material-icons">close</span>
                        </button>
                    </div>
                    <ul class="navbar-nav ms-auto nav-menu">
                        <li><a href="index.html">Home</a></li>
                        <li><a href="solutions.html">Solutions</a></li>
                        <li><a href="services.html">Services</a></li>
                        <li><a href="expertise.html">Expertise</a></li>
                        <li><a href="company.html">Company</a></li>
                        <li><a href="about.html">About Us</a></li>
                        <li><a href="contact.html">Contact</a></li>
                    </ul>
                </div>
            </div>
        </div>
    </nav>`;

    /* ── Shared footer HTML ── */
    const FOOTER_HTML = `
    <footer class="footer">
        <div class="container">
            <div class="footer-logo-line">
                <img src="Logo.jpg" alt="MyriadBridge Logo">
                <span>MyriadBridge</span>
            </div>

            <div class="footer-grid footer-grid-4">
                <div>
                    <h3>Solutions</h3>
                    <ul>
                        <li><a href="solutions.html#iam">Identity and Access Management (IAM)</a></li>
                        <li><a href="solutions.html#iga">Identity Governance and Administration (IGA)</a></li>
                        <li><a href="solutions.html#ciam">Customer Identity and Access Management (CIAM)</a></li>
                        <li><a href="solutions.html#am">Access Management (AM)</a></li>
                        <li><a href="solutions.html#pam">Privileged Access Management (PAM)</a></li>
                        <li><a href="solutions.html#sso">Single Sign-On (SSO)</a></li>
                    </ul>
                </div>

                <div>
                    <h3>Services</h3>
                    <ul>
                        <li><a href="services.html#advisory">Advisory Consulting</a></li>
                        <li><a href="services.html#implementation">Implementation Services</a></li>
                        <li><a href="services.html#operations-support">Operations and Support Services</a></li>
                        <li><a href="services.html#managed">Managed Services</a></li>
                    </ul>
                </div>

                <div>
                    <h3>Our Company</h3>
                    <ul>
                        <li><a href="index.html">Home</a></li>
                        <li><a href="about.html">About Us</a></li>
                        <li><a href="expertise.html">Expertise</a></li>
                        <li><a href="company.html">Company</a></li>
                        <li><a href="contact.html">Contact Us</a></li>
                    </ul>
                </div>

                <div class="footer-contact-block">
                    <h3>Registered Office: India</h3>
                    <p>AKR Park-B, 7 Mile Hosur Road, Krishna Reddy Industrial Area, Bommanahalli, Bengaluru, Karnataka 560068, India</p>
                    <p class="footer-email-label">Email us :</p>
                    <p><a href="mailto:team@myriadbridge.com">team@myriadbridge.com</a></p>
                    <p>
                        <a href="https://www.linkedin.com/company/myriadbridge-private-limited/"
                           target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                            <span class="linkedin-symbol" aria-hidden="true">in</span>
                            <span class="visually-hidden">LinkedIn</span>
                        </a>
                    </p>
                </div>
            </div>

            <div class="footer-bottom footer-bottom-extended">
                <span>&copy; 2026 MyriadBridge. All rights reserved.</span>
                <div class="social-links legal-links">
                    <a href="privacy.html">Privacy Policy</a>
                    <a href="terms.html">Terms of Use</a>
                </div>
            </div>
        </div>
    </footer>`;

    /* ── Inject nav ── */
    function injectNav() {
        const el = document.getElementById('site-nav');
        if (el) {
            el.outerHTML = NAV_HTML;
        }
    }

    /* ── Inject footer ── */
    function injectFooter() {
        const el = document.getElementById('site-footer');
        if (el) {
            el.outerHTML = FOOTER_HTML;
        }
    }

    /* ── Mark active nav link based on current URL ── */
    function markActiveLink() {
        const path = window.location.pathname;
        document.querySelectorAll('.nav-menu a').forEach(function (link) {
            const href = link.getAttribute('href');
            if (
                href === path ||
                path.endsWith('/' + href) ||
                (href === 'index.html' && (path === '/' || path.endsWith('/')))
            ) {
                link.classList.add('active');
            }
        });
    }

    /* ── Run synchronously (script is at end of body) ── */
    injectNav();
    injectFooter();
    markActiveLink();
})();
