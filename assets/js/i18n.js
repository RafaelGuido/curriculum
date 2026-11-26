/*==================== TRANSLATIONS ====================*/
// The Portuguese texts are the page's own HTML (read on load), so only English lives here.
// Each key matches a data-i18n / data-i18n-{alt,content,href,aria-label,placeholder} attribute in index.html
const translations = {
    en: {
        'meta.description': 'Software developer in Brasília, Brazil, with 6+ years building public-sector systems: Java/Spring Boot, Vue, Angular and applied AI. Available for freelance projects.',

        'nav.skip': 'Skip to content',
        'nav.home': 'Rafael Toccolini, home',
        'nav.about': 'About',
        'nav.work': 'Experience',
        'nav.projects': 'Projects',
        'nav.background': 'Education',
        'nav.recs': 'Recommendations',
        'nav.contact': 'Contact',
        'theme.label': 'Theme',
        'theme.light': 'light',
        'theme.dark': 'dark',
        'a11y.tech': 'Technologies',

        'intro.role': 'Software developer, Brasília, Brazil',
        'hero.impact': "For 6 years I've been building and modernizing public-sector systems, from Java back ends to Vue and Angular front ends.",
        'hero.available': 'Available for freelance projects',
        'intro.p1': "I've been working on public-sector systems since 2020. Today I'm on the Core Systems team at CAPES, Brazil's federal agency for graduate education, which builds and maintains systems with Java/Spring Boot, Vue and Angular.",
        'intro.p2': "I hold a bachelor's in Computer Science and a postgraduate degree in AI for Developers. In my spare time, I take on freelance projects.",

        'cv.label': 'resume.pdf',
        'cv.file': 'assets/pdf/Rafael_Toccolini_CV_Ingles.pdf',

        'work.job1.date': '2021 – present',
        'work.job1.role': 'Mid-Level Software Developer',
        'work.job1.org': 'CAPES, Core Systems team',
        'work.job1.desc': 'Maintain and evolve 20 systems built with Java (Spring Boot, Hibernate), Angular, Vue and Oracle, with authentication through Keycloak. Technical reference on the team, helping train colleagues.',
        'work.job1.o1': 'Migrated the systems from SVN to Git and built CI/CD pipelines on GitLab and Jenkins, deploying to OpenShift and Rancher: faster deployments and fewer incidents.',
        'work.job1.o2': 'Modernized legacy systems from JSF to Angular/Vue and upgraded Java versions.',
        'work.job1.o3': 'In the AI Community of Practice, wrote Python services for ANIA, which classifies Brazilian electronic invoices with machine learning.',
        'work.job2.role': 'Junior Software Developer',
        'work.job2.org': 'Stefanini Brazil, for CFM and ANATEL',
        'work.job2.b1': "At CFM (Federal Council of Medicine): SICOM, the councils' integrated system, Electronic Prescription and Security Center, with JHipster, Java, Angular, Keycloak and PostgreSQL.",
        'work.job2.b2': 'At ANATEL (telecom regulator): ARCO, a revenue and billing system, with Java, Angular, Git and Jenkins, in agile teams.',
        'work.job3.role': 'Administrative Assistant',
        'work.job3.text': 'IT support and administrative work.',
        'work.cv': 'See the full résumé',

        'projects.ania': 'Classifies Brazilian electronic invoices (NF-e) with machine learning, built within the AI Community of Practice at CAPES. I wrote Python services for it.',
        'projects.internal': 'internal project, no public code',
        'projects.code': 'code',
        'projects.openApp': 'open the app',
        'projects.tc.org': 'FIAP postgrad Tech Challenge, team project',
        'projects.stride.title': 'AI threat modeling',
        'projects.stride.org': 'FIAP postgrad hackathon, team project',
        'projects.stride.desc': 'Upload an architecture diagram and GPT-4o identifies the components and data flows, applies the STRIDE methodology and produces a report of threats and countermeasures in Markdown and PDF.',
        'projects.pilha.org': 'personal project',
        'projects.pilha.desc': 'An app for reviewing study notes as a queue: every day it shows the next sheets, which then go back to the end of the pile. Runs on Windows and iPad, works offline, no account or server.',
        'projects.ga.title': 'Genetic algorithm for captchas',
        'projects.ga.desc': 'Evolves the image-processing parameters (threshold, blur, dilation and erosion) that make a captcha readable, with the evolution shown in real time.',
        'projects.older.title': 'Earlier projects',
        'projects.older.siscovid': '<a href="https://gitlab.com/rafael.toccolini/siscovid" target="_blank" rel="noopener noreferrer">Siscovid</a>: an AI system that evaluates symptoms and suggests possible diagnoses.',
        'projects.older.m2a': '<a href="https://github.com/RafaelGuido/M2A_front" target="_blank" rel="noopener noreferrer">M2A Consultoria</a>: a management-questionnaire platform for business owners.',
        'projects.older.godofredo': '<a href="https://github.com/RafaelGuido/godofredos-dungeon" target="_blank" rel="noopener noreferrer">Godofredo\'s Dungeon</a>: a game where only the area around the torch is lit.',

        'freelance.p1': 'Outside my day job, I take on freelance projects, from a simple website to a full system. A few examples of what I can do:',
        'freelance.s1': '<strong>Websites and landing pages</strong> that are fast, good-looking and easy to maintain.',
        'freelance.s2': '<strong>Custom web systems</strong>: admin dashboards, records, scheduling, customer portals.',
        'freelance.s3': '<strong>APIs and integrations</strong> between systems, spreadsheets and the services you already use.',
        'freelance.s4': '<strong>Automations</strong> that take repetitive tasks off your team\'s hands.',
        'freelance.s5': '<strong>AI solutions</strong>: chatbots, reading and classifying documents, assistants inside your system.',
        'freelance.s6': '<strong>Maintenance and modernization</strong> of older systems, including hosting and deployment.',
        'freelance.recent': 'Sites I built recently: <a href="https://gabrielanutri.com/" target="_blank" rel="noopener noreferrer">gabrielanutri.com</a>, for a nutrition practice, and <a href="https://www.ceesp.org.br" target="_blank" rel="noopener noreferrer">ceesp.org.br</a>, for a research and studies center.',
        'freelance.p2': 'Your project isn\'t on the list? Write anyway to <a href="mailto:rafael@toccolini.com.br?subject=Freelance%20project">rafael@toccolini.com.br</a> with what you need and your timeline.',

        'background.edu1': 'Postgraduate degree in AI for Developers',
        'background.edu2': "Bachelor's in Computer Science",
        'background.langLabel': 'languages',
        'background.langs': 'Native Portuguese, fluent English (Cultura Inglesa graduate) and good reading and writing in Spanish.',
        'stack.data': 'data',
        'stack.ai': 'ai',
        'stack.aiItems': '<li>Machine Learning</li><li>Generative AI</li><li>Python</li>',
        'stack.process': 'process',

        'recs.role1': 'Full-Stack Developer',
        'recs.role2': 'Front-end Developer',
        'recs.role3': 'Software Developer',
        'recs.text1': "Rafael is an exemplary professional I had the honor of working with. He has a great command of today's web development tools and always solves problems effectively.",
        'recs.text2': 'More than a lifelong friend, an excellent professional. Always helpful, kind and humble, with a patience and knowledge that stand out both personally and professionally. Tech-savvy, quick to learn and build with modern frameworks, and always ready for new challenges along the way.',
        'recs.text3': 'Rafael is a professional with full-stack development skills, familiar with several popular libraries as well as back-end frameworks. Broad front-end knowledge, with skills in HTML5, CSS3, Angular and JavaScript, and hands-on back-end experience with Java using Spring Boot and REST APIs. Solid knowledge of version control and the Agile Scrum methodology. A team player and a very dedicated, reliable and responsible professional.',

        'contact.p1': 'The fastest way to reach me is by e-mail:',
        'contact.copy': 'copy',
        'contact.p2': 'I\'m also on <a href="https://api.whatsapp.com/send/?phone=5561982750493&amp;text=Hi%2C+I+found+your+contact+on+your+website&amp;type=phone_number&amp;app_absent=0" target="_blank" rel="noopener noreferrer">WhatsApp</a> and <a href="https://www.linkedin.com/in/rafaeltoccolini/" target="_blank" rel="noopener noreferrer">LinkedIn</a>.',

        'cover.edition': '2026 edition · Brasília',
        'cover.artAlt': 'Dotted illustration of the National Congress in Brasília',
        'cover.next': 'contents',
        'toc.title': 'Contents',
        'colophon.title': 'Colophon',
        'colophon.text': 'Set in EB Garamond, handwritten in HTML, CSS and JavaScript, and published in Brasília.',
        'colophon.archive': '2026 edition. The previous edition is still <a href="https://github.com/RafaelGuido/curriculum/tree/c06b023" target="_blank" rel="noopener noreferrer">in the archive</a>.',

        'palette.title': 'Navigate the site',
        'palette.placeholder': 'What are you looking for?',
        'palette.results': 'Results',
        'palette.move': 'move',
        'palette.choose': 'choose',

        'footer.updated': 'updated Nov 17, 2026',
    },
}

/*==================== LANGUAGE SWITCH ====================*/
const langButtons = document.querySelectorAll('[data-lang-set]')
const i18nAttrs = ['alt', 'content', 'href', 'aria-label', 'placeholder']
const i18nSelector = ['[data-i18n]', ...i18nAttrs.map(attr => `[data-i18n-${attr}]`)].join(', ')
const i18nElements = document.querySelectorAll(i18nSelector)

// Save the original (Portuguese) texts so we can switch back to them
translations.pt = {}
i18nElements.forEach(el => {
    if (el.dataset.i18n) translations.pt[el.dataset.i18n] = el.innerHTML.trim()
    i18nAttrs.forEach(attr => {
        const key = el.getAttribute(`data-i18n-${attr}`)
        if (key) translations.pt[key] = el.getAttribute(attr)
    })
})

function setLanguage(lang) {
    const texts = translations[lang]

    i18nElements.forEach(el => {
        const key = el.dataset.i18n
        if (key && key in texts) el.innerHTML = texts[key]

        i18nAttrs.forEach(attr => {
            const attrKey = el.getAttribute(`data-i18n-${attr}`)
            if (attrKey && attrKey in texts) el.setAttribute(attr, texts[attrKey])
        })
    })

    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
    langButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.langSet === lang)))
    try { localStorage.setItem('selected-lang', lang) } catch (e) {}
}

// Priority: ?lang= in the URL, then the visitor's previous choice, then the browser language
const urlLang = new URLSearchParams(window.location.search).get('lang')
let savedLang = null
try { savedLang = localStorage.getItem('selected-lang') } catch (e) {}
const browserLang = navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en'

setLanguage([urlLang, savedLang].find(lang => lang === 'pt' || lang === 'en') || browserLang)

langButtons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.langSet)))
