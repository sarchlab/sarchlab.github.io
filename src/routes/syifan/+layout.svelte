<script>
    import '$lib/lab.css'
    import Nav from '$components/nav.svelte'
    import News from '$src/lib/components/news.svelte'
    import YifanSidebar from './YifanSidebar.svelte'
    import { page } from '$app/stores'

    $: isCvRoute = $page.url.pathname.startsWith('/syifan/cv')
</script>

<div class="lab-site personal" class:cv={isCvRoute}>
    <Nav
        hasNews
        logoAlt="Yifan Sun home"
        logoImg="/yifan_sun.svg"
        logoImgDark="/yifan_sun_dark.svg"
        logoLink="/syifan"
        navItems={[
            {
                name: 'HUSCARL',
                link: '/',
            },
            {
                name: 'Publications',
                link: '/syifan/publication',
            },
            {
                name: 'Teaching',
                link: '/syifan/teaching',
            },
        ]}
    />

    <div class="profile-content with-news">
        <YifanSidebar />
        <main class:page-content={!isCvRoute}>
            <slot />
        </main>
        {#if !isCvRoute}
            <News />
        {/if}
    </div>
</div>

<style>
    .profile-content.with-news {
        width: var(--measure);
        margin-inline: auto;
        padding-block: 2.5rem;
        grid-template-columns:
            minmax(12.5rem, 0.92fr) minmax(0, 2.08fr)
            minmax(13rem, 1fr);
        column-gap: clamp(1.5rem, 3.2vw, 3rem);
    }
    main {
        min-width: 0;
    }
    .cv main {
        grid-column: 2 / -1;
    }
    .page-content :global(h1) {
        font-size: clamp(2rem, 3.3vw, 2.8rem);
        color: var(--primary);
        font-weight: 720;
        letter-spacing: -0.035em;
        margin: 0 0 1.25rem;
    }
    .personal :global(#research) {
        margin-top: 2.5rem;
    }
    .personal :global(#research h2) {
        margin-bottom: 0;
    }
    @media (min-width: 768px) {
        .personal > :global(nav) {
            border-bottom: 1px solid var(--rule);
        }
        .personal :global(#research) {
            container: profile-topics / inline-size;
        }
    }
    @container profile-topics (max-width: 32rem) {
        .personal :global(.topic img) {
            grid-row: 1;
            align-self: center;
        }
        .personal :global(.topic h3) {
            align-self: center;
            text-wrap: balance;
        }
        .personal :global(.topic p) {
            grid-column: 1 / -1;
            margin-top: 0;
        }
    }
    @media (min-width: 768px) and (max-width: 900px) {
        .profile-content.with-news {
            display: grid;
            align-items: start;
            grid-template-columns: 12.5rem minmax(0, 1fr);
        }
    }
    @media (max-width: 767px) {
        .profile-content.with-news {
            width: 100%;
            padding: 0;
        }
        .page-content {
            width: var(--measure);
            margin-inline: auto;
            padding-block: 2rem;
        }
    }
    @media print {
        .cv > :global(nav),
        .cv .profile-content > :global(header) {
            display: none;
        }
        .personal.cv,
        .cv .profile-content {
            display: block;
            width: 100%;
            margin: 0;
            padding: 0;
            background: white;
        }
    }
</style>
