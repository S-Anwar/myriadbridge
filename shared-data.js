async function loadSiteData() {
    if (window.siteData && typeof window.siteData === 'object') {
        applySiteData(window.siteData);
        return;
    }

    try {
        const response = await fetch('site-data.json');
        if (!response.ok) throw new Error('Could not load site metadata');
        const data = await response.json();
        applySiteData(data);
        return;
    } catch (error) {
        console.warn('Site data load failed:', error);
    }

    if (window.siteData && typeof window.siteData === 'object') {
        applySiteData(window.siteData);
    }
}

function applySiteData(data) {
    if (!data) return;

    document.querySelectorAll('.site-logo-text').forEach(el => el.textContent = data.siteName || el.textContent);

    const emailEls = document.querySelectorAll('.company-email');
    emailEls.forEach(el => { if (data.companyEmail) el.textContent = data.companyEmail; });

    const addressEls = document.querySelectorAll('.company-address');
    addressEls.forEach(el => {
        if (data.companyAddress) {
            el.innerHTML = data.companyAddress.replace(/\n/g, '<br>');
        }
    });

    const contactForm = document.getElementById('contactForm');
    if (contactForm && data.formspreeEndpoint) {
        contactForm.action = data.formspreeEndpoint;
        let subjectField = contactForm.querySelector('input[name="_subject"]');
        if (!subjectField) {
            subjectField = document.createElement('input');
            subjectField.type = 'hidden';
            subjectField.name = '_subject';
            contactForm.appendChild(subjectField);
        }
        subjectField.value = data.formSubject || '';
    }

    const aboutHeading = document.getElementById('aboutHeading');
    if (aboutHeading && data.aboutHeading) {
        aboutHeading.textContent = data.aboutHeading;
    }
}
