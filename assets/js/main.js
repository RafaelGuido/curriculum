/*==================== THEME ====================*/
// The initial theme is applied in <head> (saved choice, otherwise the system preference)
const themeButtons = document.querySelectorAll('[data-theme-set]')

function setTheme(theme) {
    document.documentElement.dataset.theme = theme
    themeButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.themeSet === theme)))
}

themeButtons.forEach(button => {
    button.addEventListener('click', () => {
        setTheme(button.dataset.themeSet)
        try { localStorage.setItem('selected-theme', button.dataset.themeSet) } catch (e) {}
    })
})

setTheme(document.documentElement.dataset.theme)

/*==================== PANELS (one per section, routed by the URL hash) ====================*/
// "#trabalho" opens that panel, an empty hash shows the home screen. The browser's back button,
// direct links and Esc all work. The tree (tree.js) listens to the "panelchange" event.
const root = document.documentElement
const panels = Array.from(document.querySelectorAll('.panel'))
const menuItems = Array.from(document.querySelectorAll('.menu__item'))
let openId = null

function showPanel(id, moveFocus) {
    const panel = panels.find(p => p.id === id) || null
    const previous = openId
    openId = panel ? panel.id : null

    panels.forEach(p => {
        const isOpen = p === panel
        p.classList.toggle('is-open', isOpen)
        p.inert = !isOpen
    })
    root.classList.toggle('has-panel', Boolean(panel))
    menuItems.forEach(item => item.setAttribute('aria-current', String(item.hash === '#' + openId)))

    if (panel) {
        if (previous !== openId) panel.scrollTop = 0
        if (moveFocus) panel.querySelector('.section__title').focus({ preventScroll: true })
    } else if (moveFocus && previous) {
        const item = menuItems.find(i => i.hash === '#' + previous)
        if (item) item.focus({ preventScroll: true })
    }

    document.dispatchEvent(new CustomEvent('panelchange', { detail: openId }))
}

function goHome() {
    if (!openId) return
    history.pushState(null, '', location.pathname + location.search)
    showPanel(null, true)
}
window.goHome = goHome // used by tree.js (clicking the open branch again)

window.addEventListener('hashchange', () => showPanel(location.hash.slice(1), true))

document.querySelectorAll('[data-home]').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault()
        goHome()
    })
})

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') goHome()
})

showPanel(location.hash.slice(1), false)

/*==================== COPY E-MAIL ====================*/
const copyButton = document.getElementById('copy-email')

copyButton.addEventListener('click', async () => {
    const label = copyButton.textContent
    try {
        await navigator.clipboard.writeText(copyButton.dataset.email)
        copyButton.textContent = document.documentElement.lang === 'en' ? 'copied' : 'copiado'
        setTimeout(() => { copyButton.textContent = label }, 1800)
    } catch (e) {
        window.location.href = 'mailto:' + copyButton.dataset.email
    }
})
