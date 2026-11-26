/*==================== THE TREE (site navigation) ====================*/
// A hand-drawn-looking tree, rendered as SVG in .grove:
//   - a trunk grows from the ground and splits into one branch per section (taken from the .menu links);
//   - each branch tip is a link that opens that section's panel (#trabalho, #projetos...);
//   - when a section is open (wide screens), new branches sprout from its tip, one per [data-leaf]
//     element in the panel; clicking a sprout scrolls the panel to that item.
// The shape is random but seeded, so it is organic and identical on every visit. It is laid out in
// the grove's pixel size and re-laid out whenever the grove resizes (also during the open/close slide).
(function () {
    const grove = document.getElementById('grove')
    const menuLinks = Array.from(document.querySelectorAll('.menu__item'))
    if (!grove || !menuLinks.length) return

    const NS = 'http://www.w3.org/2000/svg'
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const wideQuery = window.matchMedia('(min-width: 1000px)')

    function el(tag, attrs, parent) {
        const node = document.createElementNS(NS, tag)
        for (const k in attrs) node.setAttribute(k, attrs[k])
        if (parent) parent.appendChild(node)
        return node
    }

    // Small seeded PRNG, so the "random" tree is the same on every load
    function seeded(seed) {
        let s = seed >>> 0
        return () => {
            s = (Math.imul(s, 1664525) + 1013904223) >>> 0
            return s / 4294967296
        }
    }

    /*========== GEOMETRY HELPERS ==========*/
    const bez = (p0, p1, p2, p3, t) => {
        const u = 1 - t
        return {
            x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
            y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
        }
    }
    const bezTangent = (p0, p1, p2, p3, t) => {
        const u = 1 - t
        const x = 3 * u * u * (p1.x - p0.x) + 6 * u * t * (p2.x - p1.x) + 3 * t * t * (p3.x - p2.x)
        const y = 3 * u * u * (p1.y - p0.y) + 6 * u * t * (p2.y - p1.y) + 3 * t * t * (p3.y - p2.y)
        const len = Math.hypot(x, y) || 1
        return { x: x / len, y: y / len }
    }
    const curve = (p0, p1, p2, p3) =>
        `M${p0.x.toFixed(1)} ${p0.y.toFixed(1)}C${p1.x.toFixed(1)} ${p1.y.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)} ${p3.x.toFixed(1)} ${p3.y.toFixed(1)}`
    const rotate = (v, a) => ({ x: v.x * Math.cos(a) - v.y * Math.sin(a), y: v.x * Math.sin(a) + v.y * Math.cos(a) })
    // A leaf: almond shape from the origin along +x, positioned with a transform
    const leafPath = (len, wid) => `M0 0Q${len * 0.5} ${-wid} ${len} 0Q${len * 0.5} ${wid} 0 0Z`

    /*========== LAYOUT ==========*/
    // Where each section's tip sits, as fractions of the drawing area, plus where its branch leaves the
    // trunk (0 = ground, 1 = top). One set for landscape areas, one for portrait (phones).
    const SPOTS = {
        landscape: {
            freelance:     { u: 0.52, v: 0.06, on: 1 },
            projetos:      { u: 0.22, v: 0.22, on: 0.74 },
            formacao:      { u: 0.81, v: 0.20, on: 0.80 },
            trabalho:      { u: 0.08, v: 0.52, on: 0.52 },
            recomendacoes: { u: 0.92, v: 0.48, on: 0.58 },
            contato:       { u: 0.27, v: 0.76, on: 0.22 },
            stack:         { u: 0.76, v: 0.74, on: 0.30 },
        },
        portrait: {
            freelance:     { u: 0.52, v: 0.05, on: 1 },
            projetos:      { u: 0.17, v: 0.20, on: 0.74 },
            formacao:      { u: 0.84, v: 0.24, on: 0.80 },
            trabalho:      { u: 0.13, v: 0.47, on: 0.50 },
            recomendacoes: { u: 0.86, v: 0.50, on: 0.58 },
            contato:       { u: 0.20, v: 0.74, on: 0.22 },
            stack:         { u: 0.80, v: 0.77, on: 0.30 },
        },
    }

    const sections = menuLinks.map(link => ({
        id: link.hash.slice(1),
        link,
        name: () => link.querySelector('.menu__name').textContent.trim(),
        hint: () => link.querySelector('.menu__hint').textContent.trim(),
    }))

    /*========== BUILD THE SVG (once) ==========*/
    const svg = el('svg', { class: 'tree' }, grove)
    const world = el('g', { class: 'tree__world' }, svg)
    const ground = el('path', { class: 'tree__ground', pathLength: 1 }, world)
    const trunk = el('path', { class: 'tree__wood tree__trunk', pathLength: 1 }, world)
    const trunkTwigs = Array.from({ length: 3 }, () => ({
        path: el('path', { class: 'tree__wood tree__twig', pathLength: 1 }, world),
        leaf: el('path', { class: 'tree__leaf' }, world),
    }))

    sections.forEach((s, i) => {
        s.g = el('g', { class: 'branch', 'data-id': s.id }, world)
        s.path = el('path', { class: 'tree__wood', pathLength: 1 }, s.g)
        s.twigs = Array.from({ length: 2 }, () => ({
            path: el('path', { class: 'tree__wood tree__twig', pathLength: 1 }, s.g),
            leaf: el('path', { class: 'tree__leaf' }, s.g),
        }))
        s.sprouts = el('g', { class: 'sprouts' }, s.g)
        s.node = el('a', { class: 'node', href: '#' + s.id }, s.g)
        s.dot = el('circle', { class: 'node__dot', r: 5 }, s.node)
        s.label = el('text', { class: 'node__label', 'text-anchor': 'middle' }, s.node)
        s.hintText = el('text', { class: 'node__hint', 'text-anchor': 'middle' }, s.node)
        s.rand = seeded(97 + i * 131)
        s.jitter = Array.from({ length: 12 }, s.rand)

        // Clicking the open section's tip again goes back home
        s.node.addEventListener('click', e => {
            if (document.documentElement.classList.contains('has-panel') && location.hash === '#' + s.id) {
                e.preventDefault()
                if (window.goHome) window.goHome()
            }
        })
        s.node.addEventListener('mouseenter', () => s.g.classList.add('is-hot'))
        s.node.addEventListener('mouseleave', () => s.g.classList.remove('is-hot'))
        s.node.addEventListener('focus', () => s.g.classList.add('is-hot'))
        s.node.addEventListener('blur', () => s.g.classList.remove('is-hot'))
    })
    const treeRand = seeded(7)
    const trunkJitter = Array.from({ length: 12 }, treeRand)

    function setLabels() {
        sections.forEach(s => {
            s.label.textContent = s.name()
            s.hintText.textContent = s.hint()
        })
    }
    setLabels()

    /*========== LAYOUT (every resize, also while the grove slides) ==========*/
    let layout = null

    function draw() {
        const W = grove.clientWidth, H = grove.clientHeight
        if (!W || !H) return
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`)

        const portrait = W / H < 0.95
        const spots = SPOTS[portrait ? 'portrait' : 'landscape']
        const k = Math.max(0.6, Math.min(1.4, Math.min(W, H) / 720)) // size factor for twigs and leaves
        const pad = { top: 44, side: Math.min(70, W * 0.09), bottom: 26 }
        const area = { x: pad.side, y: pad.top, w: W - pad.side * 2, h: H - pad.top - pad.bottom }
        const at = (u, v) => ({ x: area.x + u * area.w, y: area.y + v * area.h })

        // Trunk: from the ground (centre) up to the top tip, gently curved
        const root = { x: area.x + area.w * 0.5, y: H - pad.bottom }
        const top = at(spots.freelance.u - 0.03, spots.freelance.v + 0.17)
        const t1 = { x: root.x + (trunkJitter[0] - 0.5) * 40 * k, y: root.y - (root.y - top.y) * 0.38 }
        const t2 = { x: top.x + (trunkJitter[1] - 0.5) * 60 * k, y: top.y + (root.y - top.y) * 0.4 }
        trunk.setAttribute('d', curve(root, t1, t2, top))
        ground.setAttribute('d', `M${root.x - 90 * k} ${root.y}L${root.x + 90 * k} ${root.y}`)
        world.style.transformOrigin = `${root.x}px ${root.y}px`

        // A few twigs on the trunk
        trunkTwigs.forEach((tw, i) => {
            const t = 0.32 + i * 0.2
            const p = bez(root, t1, t2, top, t)
            const tan = bezTangent(root, t1, t2, top, t)
            drawTwig(tw, p, rotate(tan, (i % 2 ? 1 : -1) * (0.7 + trunkJitter[2 + i] * 0.3)), (16 + trunkJitter[5 + i] * 14) * k, k)
        })

        layout = { W, H, k, area, root, nodes: {} }

        sections.forEach(s => {
            const spot = spots[s.id] || { u: 0.5, v: 0.5, on: 0.5 }
            const tip = at(spot.u, spot.v)
            const from = spot.on >= 1 ? top : bez(root, t1, t2, top, spot.on)
            const j = s.jitter
            const dy = from.y - tip.y
            const c1 = { x: from.x + (tip.x - from.x) * (0.12 + j[0] * 0.1), y: from.y - dy * (0.45 + j[1] * 0.15) }
            const c2 = { x: from.x + (tip.x - from.x) * (0.62 + j[2] * 0.15), y: tip.y + dy * (0.12 + j[3] * 0.1) + (j[4] - 0.5) * 20 * k }
            s.path.setAttribute('d', curve(from, c1, c2, tip))

            s.twigs.forEach((tw, i) => {
                const t = 0.38 + i * 0.3 + (j[5 + i] - 0.5) * 0.1
                const p = bez(from, c1, c2, tip, t)
                const tan = bezTangent(from, c1, c2, tip, t)
                const side = (i + Math.round(j[7])) % 2 ? 1 : -1
                drawTwig(tw, p, rotate(tan, side * (0.6 + j[8 + i] * 0.4)), (14 + j[10 + i] * 16) * k, k)
            })

            s.node.setAttribute('transform', `translate(${tip.x.toFixed(1)} ${tip.y.toFixed(1)})`)
            // Name and hint sit above the tip, where no branch passes
            s.label.setAttribute('y', -25)
            s.hintText.setAttribute('y', -11)
            layout.nodes[s.id] = { tip, from }
        })

        drawSprouts()
    }

    function drawTwig(tw, p, dir, len, k) {
        const end = { x: p.x + dir.x * len, y: p.y + dir.y * len }
        const mid = { x: p.x + dir.x * len * 0.5 - dir.y * 4 * k, y: p.y + dir.y * len * 0.5 + dir.x * 4 * k }
        tw.path.setAttribute('d', `M${p.x.toFixed(1)} ${p.y.toFixed(1)}Q${mid.x.toFixed(1)} ${mid.y.toFixed(1)} ${end.x.toFixed(1)} ${end.y.toFixed(1)}`)
        const angle = Math.atan2(dir.y, dir.x) * 180 / Math.PI
        tw.leaf.setAttribute('d', leafPath(9 * k, 3.4 * k))
        tw.leaf.setAttribute('transform', `translate(${end.x.toFixed(1)} ${end.y.toFixed(1)}) rotate(${angle.toFixed(1)})`)
    }

    /*========== SPROUTS (children of the open section) ==========*/
    let openId = null

    function leafLabel(node) {
        return (document.documentElement.lang === 'en' && node.dataset.leafEn) || node.dataset.leaf
    }

    function buildSprouts(s) {
        s.sprouts.textContent = ''
        s.sproutItems = []
        const panel = document.getElementById(s.id)
        if (!panel) return
        Array.from(panel.querySelectorAll('[data-leaf]')).forEach((target, i) => {
            const href = target.dataset.leafHref
            const a = el('a', { class: 'sprout', href: href || '#' + s.id }, s.sprouts)
            if (href && !href.startsWith('mailto:')) { a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener noreferrer') }
            const path = el('path', { class: 'tree__wood sprout__wood', pathLength: 1 }, s.sprouts)
            s.sprouts.insertBefore(path, a) // wood under the dots and labels
            const dot = el('circle', { class: 'sprout__dot', r: 3.5 }, a)
            const text = el('text', { class: 'sprout__label' }, a)
            text.textContent = leafLabel(target)
            path.style.transitionDelay = (0.08 * i) + 's'
            a.style.transitionDelay = (0.35 + 0.08 * i) + 's'

            if (!href) {
                a.addEventListener('click', e => {
                    e.preventDefault()
                    revealInPanel(panel, target)
                })
            }
            s.sproutItems.push({ a, path, dot, text, target })
        })
    }

    function drawSprouts() {
        if (!layout) return
        sections.forEach(s => {
            if (!s.sproutItems || s.id !== openId) return
            const { tip, from } = layout.nodes[s.id]
            const n = s.sproutItems.length
            const k = layout.k
            // The sprouts grow sideways as a spray of curved twigs ending one under the other, so every
            // label stays readable. They go away from the branch they grow on (so they never cross it),
            // unless that side has no room for the twigs and their labels.
            let reach = Math.max(80, Math.min(120, layout.W * 0.18)) * k
            const needed = reach + 14 * k + 95
            let side = from.x > tip.x + 1 ? -1 : 1
            let towardsBranch = false
            if ((side < 0 && tip.x - needed < 0) || (side > 0 && tip.x + needed > layout.W)) {
                side = -side
                towardsBranch = true
                reach *= 1.2
            }
            const gap = Math.max(24, Math.min(32, 28 * k))
            // Away from the branch: a column hanging from just above the tip. Towards it: a column that
            // rises above the tip instead, since the branch always arrives from below.
            let top = towardsBranch ? tip.y - gap * (n - 0.6) : tip.y - gap * 0.75
            top = Math.max(22, Math.min(layout.H - 30 - (n - 1) * gap, top))
            s.sproutItems.forEach((it, i) => {
                const end = {
                    x: tip.x + side * (reach + (i % 2) * 14 * k),
                    y: top + i * gap,
                }
                // Rising twigs run flat for longer, so they clear the tip's name before turning up
                const c1 = { x: tip.x + side * reach * (towardsBranch ? 0.55 : 0.35), y: tip.y }
                const c2 = { x: tip.x + side * reach * (towardsBranch ? 0.9 : 0.6), y: end.y }
                it.path.setAttribute('d', curve(tip, c1, c2, end))
                it.a.setAttribute('transform', `translate(${end.x.toFixed(1)} ${end.y.toFixed(1)})`)
                it.text.setAttribute('text-anchor', side > 0 ? 'start' : 'end')
                it.text.setAttribute('x', side * 9)
                it.text.setAttribute('y', 4)
            })
        })
    }

    function revealInPanel(panel, target) {
        const item = target.closest('.entry, li, figure, p') || target
        const head = panel.querySelector('.panel__head')
        const offset = item.getBoundingClientRect().top - panel.getBoundingClientRect().top + panel.scrollTop - (head ? head.offsetHeight : 0) - 16
        panel.scrollTo({ top: offset, behavior: reduceMotion ? 'auto' : 'smooth' })
        item.classList.remove('is-flash')
        void item.offsetWidth // restart the highlight animation
        item.classList.add('is-flash')
    }

    /*========== OPEN / CLOSE ==========*/
    function setOpen(id) {
        const previous = openId
        openId = sections.some(s => s.id === id) ? id : null
        svg.classList.toggle('has-open', Boolean(openId))
        sections.forEach(s => {
            const isOpen = s.id === openId
            s.g.classList.toggle('is-open', isOpen)
            if (isOpen && (previous !== openId || !s.sproutItems) && wideQuery.matches) {
                buildSprouts(s)
                s.sprouts.classList.remove('is-grown')
                drawSprouts()
                requestAnimationFrame(() => requestAnimationFrame(() => s.sprouts.classList.add('is-grown')))
            }
            if (!isOpen) { s.sprouts.textContent = ''; s.sproutItems = null }
        })
    }

    document.addEventListener('panelchange', e => setOpen(e.detail))
    new MutationObserver(() => {
        setLabels()
        sections.forEach(s => s.sproutItems && s.sproutItems.forEach(it => { it.text.textContent = leafLabel(it.target) }))
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] })

    /*========== GROW ==========*/
    // Stagger the drawing: trunk first, then each branch as the trunk reaches it, then twigs, leaves and tips
    trunk.style.transitionDelay = '0s'
    trunkTwigs.forEach((tw, i) => {
        tw.path.style.transitionDelay = (0.7 + i * 0.15) + 's'
        tw.leaf.style.transitionDelay = (1.1 + i * 0.15) + 's'
    })
    const spotsForDelay = SPOTS.landscape
    sections.forEach(s => {
        const on = (spotsForDelay[s.id] || { on: 0.5 }).on
        const start = 0.25 + on * 0.85
        s.path.style.transitionDelay = start + 's'
        s.twigs.forEach((tw, i) => {
            tw.path.style.transitionDelay = (start + 0.45 + i * 0.12) + 's'
            tw.leaf.style.transitionDelay = (start + 0.75 + i * 0.12) + 's'
        })
        s.node.style.transitionDelay = (start + 0.7) + 's'
    })

    new ResizeObserver(draw).observe(grove)
    draw()
    const current = document.querySelector('.panel.is-open')
    setOpen(current ? current.id : null)
    document.documentElement.classList.add('has-tree')

    if (reduceMotion) {
        svg.classList.add('is-grown')
    } else {
        requestAnimationFrame(() => requestAnimationFrame(() => svg.classList.add('is-grown')))
    }
})()
