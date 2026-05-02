async function loadSiteData() {
    try {
        const response = await fetch('site-data.json');
        if (!response.ok) throw new Error('Could not load site metadata');
        const data = await response.json();
        applySiteData(data);
    } catch (error) {
        console.warn('Site data load failed:', error);
    }
}

function applySiteData(data) {
    if (!data) return;

    document.querySelectorAll('.site-logo-text').forEach(el => el.textContent = data.siteName || el.textContent);
    document.querySelectorAll('.site-name').forEach(el => el.textContent = data.siteName || el.textContent);

    document.querySelectorAll('.site-description').forEach(el => {
        if (data.companyDescription) {
            el.textContent = data.companyDescription;
        }
    });

    const footerCopy = document.getElementById('footerCopyright');
    if (footerCopy) {
        footerCopy.textContent = `© ${data.copyrightYear || new Date().getFullYear()} ${data.siteName}. All rights reserved.`;
    }

    const emailEls = document.querySelectorAll('.company-email');
    emailEls.forEach(el => { if (data.companyEmail) el.textContent = data.companyEmail; });

    const phoneEls = document.querySelectorAll('.company-phone');
    phoneEls.forEach(el => { if (data.companyPhone) el.textContent = data.companyPhone; });

    const addressEls = document.querySelectorAll('.company-address');
    addressEls.forEach(el => {
        if (data.companyAddress) {
            el.innerHTML = data.companyAddress.replace(/\n/g, '<br>');
        }
    });

    const socialList = document.getElementById('socialLinks');
    if (socialList && Array.isArray(data.socialLinks)) {
        socialList.innerHTML = '';
        data.socialLinks.forEach(link => {
            const anchor = document.createElement('a');
            anchor.href = link.url || '#';
            anchor.className = 'social-link';
            anchor.textContent = link.name;
            anchor.target = '_blank';
            anchor.rel = 'noopener noreferrer';
            socialList.appendChild(anchor);
        });
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm && data.formSubmitEmail) {
        contactForm.action = `https://formsubmit.co/${encodeURIComponent(data.formSubmitEmail)}`;
        let subjectField = contactForm.querySelector('input[name="_subject"]');
        if (!subjectField) {
            subjectField = document.createElement('input');
            subjectField.type = 'hidden';
            subjectField.name = '_subject';
            contactForm.appendChild(subjectField);
        }
        subjectField.value = data.formSubject || '';

        let captchaField = contactForm.querySelector('input[name="_captcha"]');
        if (!captchaField) {
            captchaField = document.createElement('input');
            captchaField.type = 'hidden';
            captchaField.name = '_captcha';
            contactForm.appendChild(captchaField);
        }
        captchaField.value = 'false';
    }
}
