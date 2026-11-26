/*==================== THE BOOK (scenario C) ====================*/
// 1. Cover art: the Congresso Nacional (Brasília) drawn as tones, then turned into ink dots with ordered
//    (Bayer) dithering. A soft light follows the pointer and brightens whatever is under it.
// 2. Running head: once past the cover, a book-style header shows the current chapter.
(function () {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    /*========== 1. COVER ART ==========*/
    const canvas = document.getElementById('cover-art')
    if (canvas && canvas.getContext) {
        const ctx = canvas.getContext('2d')
        const W = canvas.width, H = canvas.height
        const image = ctx.createImageData(W, H)
        const px = image.data

        // 4x4 Bayer matrix, normalised to 0..1 thresholds
        const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + 0.5) / 16)

        const GROUND = 152                       // top of the reflecting pool
        const inRect = (x, y, x0, y0, x1, y1) => x >= x0 && x < x1 && y >= y0 && y < y1

        // Sky and water fade out towards the edges in an oval, like an engraving's vignette
        function vignette(x, y, t) {
            const e = ((x - 182) / 165) ** 2 + ((y - 128) / 70) ** 2
            if (e >= 1) return 1
            const k = Math.max(0, (e - 0.45) / 0.55)
            return t + (1 - t) * k * k * (3 - 2 * k)
        }

        // Base tone of the scene at (x, y): 0 = solid ink, 1 = bare paper
        function tone(x, y) {
            const t = structureTone(x, y)
            return t === null ? vignette(x, y, backgroundTone(x, y)) : t
        }

        function backgroundTone(x, y) {
            // Reflecting pool: horizontal ripples
            if (y >= GROUND) {
                // faint reflection of the towers
                if ((x >= 166 && x < 194) && y < GROUND + 24 && y % 3 === 0) return 0.55
                return (y % 4 === 0) ? 0.62 : 0.9
            }
            // Sky: almost paper, slightly denser near the horizon
            return 0.985 - Math.max(0, (y - 80) / 70) * 0.08
        }

        // Tone of the buildings, or null where there is no building
        function structureTone(x, y) {
            // Twin towers (with the bridge between them)
            if (inRect(x, y, 166, 34, 178, 140) || inRect(x, y, 182, 34, 194, 140)) {
                const face = (x < 172 || (x >= 182 && x < 188)) ? 0.34 : 0.5   // two faces per tower
                return face + ((y % 6 === 0) ? 0.1 : 0)                          // floor lines
            }
            if (inRect(x, y, 178, 84, 182, 90)) return 0.42
            // Senate: convex dome sitting on the platform (left)
            const dx = (x - 118) / 30, dy = (y - 130) / 20
            if (y <= 130 && dx * dx + dy * dy <= 1) return 0.38 + 0.35 * (1 + dx) / 2 * (1 - (130 - y) / 22)
            // Chamber: concave bowl (right), open at the top
            const bx = (x - 250) / 44, by = (y - 108) / 22
            if (y >= 108 && y <= 130 && bx * bx + by * by <= 1) return 0.62 - 0.3 * Math.abs(bx)
            // Platform / esplanade
            if (inRect(x, y, 52, 130, 312, 140)) return 0.3
            if (inRect(x, y, 40, 140, 324, GROUND)) return 0.55
            return null
        }

        let ink = [29, 26, 22]
        function readInk() {
            const value = getComputedStyle(document.documentElement).getPropertyValue('--ink').trim()
            const m = value.match(/^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i)
            if (m) ink = [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)]
        }

        const light = { x: 300, y: 30 }
        const target = { x: 300, y: 30 }

        function draw() {
            for (let y = 0; y < H; y++) {
                for (let x = 0; x < W; x++) {
                    // The light: a soft glow around the pointer brightens the tones beneath it
                    const d2 = ((x - light.x) ** 2 + (y - light.y) ** 2) / (70 * 70)
                    const t = Math.min(1, tone(x, y) + 0.32 * Math.exp(-d2))
                    const on = t < BAYER[(y % 4) * 4 + (x % 4)]
                    const i = (y * W + x) * 4
                    px[i] = ink[0]; px[i + 1] = ink[1]; px[i + 2] = ink[2]
                    px[i + 3] = on ? 255 : 0
                }
            }
            ctx.putImageData(image, 0, 0)
        }

        let raf = 0
        function animate() {
            raf = 0
            light.x += (target.x - light.x) * 0.15
            light.y += (target.y - light.y) * 0.15
            draw()
            if (Math.abs(target.x - light.x) > 0.5 || Math.abs(target.y - light.y) > 0.5) raf = requestAnimationFrame(animate)
        }

        if (!reduceMotion) {
            window.addEventListener('pointermove', e => {
                const r = canvas.getBoundingClientRect()
                if (r.bottom < 0) return // cover scrolled away
                target.x = ((e.clientX - r.left) / r.width) * W
                target.y = ((e.clientY - r.top) / r.height) * H
                if (!raf) raf = requestAnimationFrame(animate)
            }, { passive: true })
        }

        readInk()
        draw()
        new MutationObserver(() => { readInk(); draw() })
            .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    }

    /*========== 2. RUNNING HEAD ==========*/
    const running = document.getElementById('running')
    const runningChapter = document.getElementById('running-chapter')
    const cover = document.getElementById('capa')
    const chapters = Array.from(document.querySelectorAll('.chapter'))

    function updateRunning() {
        const past = cover.getBoundingClientRect().bottom < 0
        running.classList.toggle('is-visible', past)
        if (!past) return
        let current = null
        chapters.forEach(ch => { if (ch.getBoundingClientRect().top <= window.innerHeight * 0.3) current = ch })
        runningChapter.textContent = current ? current.querySelector('.section__title').textContent.trim() : ''
    }

    let ticking = false
    window.addEventListener('scroll', () => {
        if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; updateRunning() }) }
    }, { passive: true })
    new MutationObserver(updateRunning).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] })
    updateRunning()
})()
