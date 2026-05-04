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

        let captchaField = contactForm.querySelector('input[name="_captcha"]');
        if (!captchaField) {
            captchaField = document.createElement('input');
            captchaField.type = 'hidden';
            captchaField.name = '_captcha';
            contactForm.appendChild(captchaField);
        }
        captchaField.value = 'false';
    }

    const aboutHeading = document.getElementById('aboutHeading');
    if (aboutHeading && data.aboutHeading) {
        aboutHeading.textContent = data.aboutHeading;
    }

    const aboutStory = document.getElementById('aboutStory');
    if (aboutStory && data.aboutStory) {
        aboutStory.textContent = data.aboutStory;
    }

    const aboutMission = document.getElementById('aboutMission');
    if (aboutMission && data.aboutMission) {
        aboutMission.textContent = data.aboutMission;
    }

    const aboutValues = document.getElementById('aboutValues');
    if (aboutValues && Array.isArray(data.aboutValues)) {
        aboutValues.innerHTML = data.aboutValues.map(value => `<li>${value}</li>`).join('');
    }

    const aboutStats = Array.isArray(data.aboutStats) ? data.aboutStats : [];
    aboutStats.forEach((stat, index) => {
        const numberEl = document.getElementById(`stat${index + 1}Number`);
        const labelEl = document.getElementById(`stat${index + 1}Label`);
        if (numberEl) numberEl.textContent = stat.number || numberEl.textContent;
        if (labelEl) labelEl.textContent = stat.label || labelEl.textContent;
    });

    const teamMembers = Array.isArray(data.teamMembers) ? data.teamMembers : [];
    teamMembers.forEach((member, index) => {
        const nameEl = document.getElementById(`team${index + 1}Name`);
        const roleEl = document.getElementById(`team${index + 1}Role`);
        const bioEl = document.getElementById(`team${index + 1}Bio`);
        if (nameEl) nameEl.textContent = member.name || nameEl.textContent;
        if (roleEl) roleEl.textContent = member.role || roleEl.textContent;
        if (bioEl) bioEl.textContent = member.bio || bioEl.textContent;
    });

    const servicesHeading = document.getElementById('servicesHeading');
    if (servicesHeading && data.servicesHeading) {
        servicesHeading.textContent = data.servicesHeading;
    }

    const servicesIntro = document.getElementById('servicesIntro');
    if (servicesIntro && data.servicesIntro) {
        servicesIntro.textContent = data.servicesIntro;
    }

    const serviceCards = Array.isArray(data.serviceCards) ? data.serviceCards : [];
    serviceCards.forEach((card, index) => {
        const titleEl = document.getElementById(`service${index + 1}Title`);
        const descEl = document.getElementById(`service${index + 1}Description`);
        if (titleEl) titleEl.textContent = card.title || titleEl.textContent;
        if (descEl) descEl.textContent = card.description || descEl.textContent;
    });
}
