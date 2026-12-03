/*==================== THEME ====================*/
// The initial theme is applied in <head> (saved choice, otherwise the system preference)
const root = document.documentElement
const themeButtons = document.querySelectorAll('[data-theme-set]')

const themeColor = document.querySelector('meta[name="theme-color"]')

function setTheme(theme) {
    root.dataset.theme = theme
    themeColor.content = theme === 'light' ? '#f3ede1' : '#1a1714'
    themeButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.themeSet === theme)))
    try { localStorage.setItem('selected-theme', theme) } catch (e) {}
}

themeButtons.forEach(button => button.addEventListener('click', () => setTheme(button.dataset.themeSet)))
themeButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.themeSet === root.dataset.theme)))

/*==================== LANGUAGE ====================*/
// Each language is its own page (/ and /en/); the pt/en switch is a pair of links.
// The choice is remembered, and the script in <head> opens the right page on the next visit.
const isEnglish = () => root.lang === 'en'

document.querySelectorAll('[data-lang-set]').forEach(link => {
    if (link.dataset.langSet === (isEnglish() ? 'en' : 'pt')) link.setAttribute('aria-current', 'page')
    link.addEventListener('click', () => {
        try { localStorage.setItem('selected-lang', link.dataset.langSet) } catch (e) {}
    })
})

/*==================== SECTION NAV: mark the section on screen ====================*/
const tocLinks = Array.from(document.querySelectorAll('.toc a'))
const sections = tocLinks.map(link => document.querySelector(link.hash)).filter(Boolean)

// The current section is the last one whose top has passed 30% of the screen height
// (the first one at the very top of the page, the last one once scrolled to the bottom)
let ticking = false

function markCurrentSection() {
    ticking = false
    const line = window.innerHeight * 0.3
    const atTop = window.scrollY < 8
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
    let current = sections[0]
    sections.forEach(section => { if (section.getBoundingClientRect().top <= line) current = section })
    if (atTop) current = sections[0]
    if (atBottom) current = sections[sections.length - 1]
    tocLinks.forEach(link => link.setAttribute('aria-current', String(link.hash === '#' + current.id)))
}

window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(markCurrentSection) }
}, { passive: true })
window.addEventListener('resize', markCurrentSection)
markCurrentSection()

/*==================== COPY E-MAIL ====================*/
const EMAIL = 'rafael@toccolini.com.br'
const copyButton = document.getElementById('copy-email')
const status = document.getElementById('status')

// Screen readers hear the confirmation through the role="status" region
function announce(message) {
    status.textContent = ''
    setTimeout(() => { status.textContent = message }, 50)
}

async function copyEmail() {
    try {
        await navigator.clipboard.writeText(EMAIL)
        announce(isEnglish() ? 'E-mail copied' : 'E-mail copiado')
        return true
    } catch (e) {
        window.location.href = 'mailto:' + EMAIL
        return false
    }
}

copyButton.addEventListener('click', async () => {
    const label = copyButton.textContent
    if (await copyEmail()) {
        copyButton.textContent = isEnglish() ? 'copied' : 'copiado'
        setTimeout(() => { copyButton.textContent = label }, 1800)
    }
})

/*==================== COMMAND PALETTE (Ctrl/⌘ + K, or "/") ====================*/
const palette = document.getElementById('palette')
const paletteInput = document.getElementById('palette-input')
const paletteList = document.getElementById('palette-list')
const paletteOpen = document.getElementById('palette-open')
const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)

document.querySelectorAll('[data-kbd-mod]').forEach(kbd => { kbd.textContent = isMac ? '⌘' : 'Ctrl' })

const openUrl = url => window.open(url, '_blank', 'noopener')

function paletteActions() {
    const en = isEnglish()
    const sectionItems = tocLinks.map(link => ({
        group: en ? 'Sections' : 'Seções',
        label: link.textContent.trim(),
        hint: link.hash,
        run: () => {
            const target = document.querySelector(link.hash)
            history.pushState(null, '', link.hash)
            target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
            target.querySelector('.section__title')?.setAttribute('tabindex', '-1')
            target.querySelector('.section__title')?.focus({ preventScroll: true })
        },
    }))
    const group = en ? 'Actions' : 'Ações'
    const otherTheme = root.dataset.theme === 'dark' ? 'light' : 'dark'
    return sectionItems.concat([
        { group, label: en ? 'Copy e-mail' : 'Copiar e-mail', hint: EMAIL, run: copyEmail },
        { group, label: en ? 'Download résumé (PDF)' : 'Baixar currículo (PDF)', hint: 'pdf', run: () => document.querySelector('.links [download]').click() },
        { group, label: 'LinkedIn', hint: 'linkedin.com/in/rafaeltoccolini', run: () => openUrl('https://www.linkedin.com/in/rafaeltoccolini/') },
        { group, label: 'GitHub', hint: 'github.com/RafaelGuido', run: () => openUrl('https://github.com/RafaelGuido') },
        { group, label: 'Lattes', hint: 'lattes.cnpq.br', run: () => openUrl('http://lattes.cnpq.br/9135730193185014') },
        {
            group,
            label: en ? (otherTheme === 'light' ? 'Switch to light theme' : 'Switch to dark theme')
                      : (otherTheme === 'light' ? 'Mudar para o tema claro' : 'Mudar para o tema escuro'),
            hint: en ? 'theme' : 'tema',
            run: () => setTheme(otherTheme),
        },
        {
            group,
            label: en ? 'Ver em português' : 'View in English',
            hint: en ? 'pt' : 'en',
            run: () => document.querySelector(`[data-lang-set="${en ? 'pt' : 'en'}"]`).click(),
        },
    ])
}

const normalize = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
let shown = []
let selected = 0

function renderPalette() {
    const query = normalize(paletteInput.value.trim())
    shown = paletteActions().filter(a => !query || normalize(`${a.label} ${a.hint} ${a.group}`).includes(query))
    selected = Math.min(selected, Math.max(0, shown.length - 1))
    paletteList.textContent = ''

    if (!shown.length) {
        const empty = document.createElement('li')
        empty.className = 'palette__empty'
        empty.setAttribute('role', 'presentation')
        empty.textContent = isEnglish() ? 'Nothing found.' : 'Nada encontrado.'
        paletteList.appendChild(empty)
        paletteInput.removeAttribute('aria-activedescendant')
        return
    }

    let lastGroup = null
    shown.forEach((action, i) => {
        if (action.group !== lastGroup) {
            const heading = document.createElement('li')
            heading.className = 'palette__group'
            heading.setAttribute('role', 'presentation')
            heading.textContent = action.group
            paletteList.appendChild(heading)
            lastGroup = action.group
        }
        const item = document.createElement('li')
        item.className = 'palette__item'
        item.id = 'palette-item-' + i
        item.setAttribute('role', 'option')
        item.setAttribute('aria-selected', String(i === selected))
        item.innerHTML = '<span></span><small></small>'
        item.firstChild.textContent = action.label
        item.lastChild.textContent = action.hint
        item.addEventListener('mousemove', () => { if (selected !== i) { selected = i; markSelected() } })
        item.addEventListener('click', () => runAction(i))
        paletteList.appendChild(item)
    })
    markSelected()
}

function markSelected() {
    paletteList.querySelectorAll('.palette__item').forEach((item, i) => item.setAttribute('aria-selected', String(i === selected)))
    const current = document.getElementById('palette-item-' + selected)
    if (current) {
        paletteInput.setAttribute('aria-activedescendant', current.id)
        current.scrollIntoView({ block: 'nearest' })
    }
}

function runAction(i) {
    const action = shown[i]
    if (!action) return
    palette.close()
    action.run()
}

function openPalette() {
    if (palette.open) return
    paletteInput.value = ''
    selected = 0
    renderPalette()
    palette.showModal()
    paletteInput.focus()
}

paletteInput.addEventListener('input', () => { selected = 0; renderPalette() })
paletteInput.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); selected = (selected + 1) % shown.length; markSelected() }
    else if (e.key === 'ArrowUp') { e.preventDefault(); selected = (selected - 1 + shown.length) % shown.length; markSelected() }
    else if (e.key === 'Enter') { e.preventDefault(); runAction(selected) }
})

// Clicking the dimmed backdrop closes the palette
palette.addEventListener('click', e => { if (e.target === palette) palette.close() })
paletteOpen.addEventListener('click', openPalette)

document.addEventListener('keydown', e => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) || document.activeElement.isContentEditable
    if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        palette.open ? palette.close() : openPalette()
    } else if (e.key === '/' && !typing && !palette.open) {
        e.preventDefault()
        openPalette()
    }
})
