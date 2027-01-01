<script>
    import LabPage from '$components/lab_page.svelte'
    import Seo from '$components/seo.svelte'

    const colors = [
        {
            name: 'Deep Space Blue',
            hex: '#023047',
            role: 'Use for the logo, headings, text, links, and buttons on light backgrounds.',
        },
        {
            name: 'Blue Green',
            hex: '#219EBC',
            role: 'Use for borders, dividers, and illustrations. Avoid small text in this color on white.',
        },
        {
            name: 'Sky Blue',
            hex: '#8ECAE6',
            role: 'Use for the logo, headings, and text on dark backgrounds.',
        },
        {
            name: 'Amber Flame',
            hex: '#FFB703',
            role: 'Use for highlights and buttons with Deep Space Blue text, or for accents on dark backgrounds.',
        },
        {
            name: 'Tiger Orange',
            hex: '#FB8500',
            role: 'Energetic accent for large decorative elements only. Never small text on white (2.5:1).',
        },
    ]

    const logos = [
        {
            title: 'Full logo, light backgrounds',
            img: '/branding/huscarl_full_light.svg',
            png: '/branding/huscarl_full_light.png',
            dark: false,
        },
        {
            title: 'Full logo, dark backgrounds',
            img: '/branding/huscarl_full_dark.svg',
            png: '/branding/huscarl_full_dark.png',
            dark: true,
        },
        {
            title: 'Full logo, monochrome reverse',
            img: '/branding/huscarl_full_reverse.svg',
            png: '/branding/huscarl_full_reverse.png',
            dark: true,
        },
        {
            title: 'Lockup, light backgrounds',
            img: '/branding/huscarl_lockup_light.svg',
            png: '/branding/huscarl_lockup_light.png',
            dark: false,
        },
        {
            title: 'Lockup, dark backgrounds',
            img: '/branding/huscarl_lockup_dark.svg',
            png: '/branding/huscarl_lockup_dark.png',
            dark: true,
        },
        {
            title: 'Lockup, monochrome reverse',
            img: '/branding/huscarl_lockup_reverse.svg',
            png: '/branding/huscarl_lockup_reverse.png',
            dark: true,
        },
        {
            title: 'Mark, light backgrounds',
            img: '/branding/huscarl_mark_light.svg',
            png: '/branding/huscarl_mark_light.png',
            dark: false,
            square: true,
        },
        {
            title: 'Mark, dark backgrounds',
            img: '/branding/huscarl_mark_dark.svg',
            png: '/branding/huscarl_mark_dark.png',
            dark: true,
            square: true,
        },
        {
            title: 'Mark, monochrome reverse',
            img: '/branding/huscarl_mark_reverse.svg',
            png: '/branding/huscarl_mark_reverse.png',
            dark: true,
            square: true,
        },
    ]
</script>

<Seo
    title="HUSCARL | Branding"
    description="Download official HUSCARL logos and review the lab's color palette and brand usage guidelines."
    path="/branding"
/>

<LabPage title="Branding">
    <svelte:fragment slot="links">
        <a href="#logos">Logos</a>
        <a href="#colors">Colors</a>
        <a href="#usage">Usage</a>
    </svelte:fragment>
    <p class="mt-2 text-sm">
        Choose the HUSCARL logo that suits your background. Download the SVG
        for a scalable vector or the PNG for a transparent bitmap.
    </p>

    <h2 id="logos" class="section-heading">Logos</h2>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        {#each logos as l}
            <div class="border rounded-lg overflow-hidden">
                <div
                    class="flex items-center justify-center p-6 {l.dark
                        ? 'bg-[#100e1b]'
                        : 'bg-white'}"
                >
                    <img
                        src={l.img}
                        alt={l.title}
                        class={l.square
                            ? 'h-24'
                            : 'h-12 max-w-full object-contain'}
                    />
                </div>
                <div class="px-4 py-2 text-sm bg-muted">
                    <div><b>{l.title}</b></div>
                    <div class="mt-1">
                        <a
                            href={l.img}
                            download
                            aria-label="Download SVG for {l.title}">SVG</a
                        >
                        ·
                        <a
                            href={l.png}
                            download
                            aria-label="Download PNG for {l.title}">PNG</a
                        >
                    </div>
                </div>
            </div>
        {/each}
    </div>

    <h2 id="colors" class="section-heading">
        Colors — the “Ocean &amp; Amber” palette
    </h2>

    <div class="grid grid-cols-2 lg:grid-cols-5 gap-3">
        {#each colors as c}
            <div class="border rounded-lg overflow-hidden">
                <div class="h-14" style="background: {c.hex}"></div>
                <div class="px-2.5 py-2">
                    <div class="text-sm font-bold">{c.name}</div>
                    <div class="text-xs font-mono">{c.hex}</div>
                    <div class="text-xs mt-1">{c.role}</div>
                </div>
            </div>
        {/each}
    </div>

    <p class="mt-3 text-xs">
        White and the dark background <span class="font-mono">#100E1B</span>
        are the two neutral colors in the HUSCARL palette.
    </p>

    <h2 id="usage" class="section-heading">Usage</h2>

    <ul class="text-sm list-disc ml-5 mt-2">
        <li>
            Keep the mark, wordmark, and tagline in one color. Use Deep Space
            Blue (#023047) on light backgrounds and Sky Blue (#8ECAE6) on dark
            backgrounds.
        </li>
        <li>
            Use the monochrome reverse logo only when brand colors are
            unavailable or when a dark or photographic background requires a
            neutral mark.
        </li>
        <li>
            Print materials (posters, slides, signage) use the full logo with
            the tagline.
        </li>
        <li>
            Reserve Blue Green, Amber Flame, and Tiger Orange for accents. Keep
            these colors out of the logo.
        </li>
        <li>
            Use the supplied outlines to preserve the handwritten wordmark.
        </li>
        <li>
            Keep clear space around the logo of at least the height of the “H.”
        </li>
    </ul>
</LabPage>
