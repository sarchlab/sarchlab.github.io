<script lang="ts">
    import '$lib/lab.css'
    import Nav from '$components/nav.svelte'
    import YifanSidebar from './YifanSidebar.svelte'
    import { page } from '$app/stores'
    import type { LayoutData } from './$types'

    export let data: LayoutData

    $: isCvRoute = $page.url.pathname.startsWith('/syifan/cv')
</script>

<div id="top" class="lab-site personal" class:cv={isCvRoute}>
    <Nav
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
            {
                name: 'Updates',
                link: '/syifan#updates',
            },
        ]}
    />

    <div class="profile-content with-news">
        <YifanSidebar />
        <main class:page-content={!isCvRoute}>
            <slot />
        </main>
        {#if !isCvRoute}
            <aside
                class="news-feed"
                class:home={$page.url.pathname === '/syifan'}
                id="updates"
                aria-labelledby="updates-title"
            >
                <h2 id="updates-title">Recent Updates</h2>
                <ul>
                    {#each data.updates as item}
                        <li>
                            <time datetime={item.date}>{item.label}</time>
                            {#if 'href' in item}
                                {item.lead}
                                <a href={item.href}>{item.text}</a>{item.tail}
                            {:else}
                                {item.text}
                            {/if}
                        </li>
                    {/each}
                </ul>
            </aside>
        {/if}
    </div>

    <footer>
        <span>© {data.year} Yifan Sun</span>
        <nav aria-label="Footer">
            <a href="/">HUSCARL</a>
            <a href="/syifan/cv">CV</a>
            <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </nav>
    </footer>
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
    footer,
    footer nav {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.5rem 1.4rem;
    }
    footer {
        width: var(--measure);
        margin: auto auto 0;
        border-top: 1px solid var(--rule);
        padding-block: 1.25rem 1.75rem;
        color: var(--copy);
        font-size: 0.875rem;
        justify-content: space-between;
    }
    footer a {
        color: var(--primary);
        padding-block: 0.35rem;
        text-decoration-color: var(--brand);
        text-underline-offset: 0.2em;
    }
    footer a:not(:hover, :focus-visible) {
        text-decoration: none;
    }
    @media (min-width: 901px) {
        .personal :global(#nav-updates) {
            display: none;
        }
    }
    @media (max-width: 900px) {
        .profile-content.with-news > aside.news-feed.home {
            display: block;
            grid-column: 2;
            margin-top: 2.5rem;
        }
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
        .personal :global(.nav-container) {
            position: relative;
            padding: 0;
        }
        .personal :global(.nav-container > a) {
            display: none;
        }
        .personal :global(#menu-toggle-btn) {
            position: absolute;
            top: 0.875rem;
            right: -10px;
            z-index: 1;
            display: grid;
            place-items: center;
            width: 44px;
            height: 44px;
        }
        .personal :global(#nav-fold) {
            margin: 0;
            padding-block: 0.875rem;
        }
        .personal :global(#nav-menu-list) {
            padding-right: 44px;
        }
        .profile-content.with-news > aside.news-feed.home {
            margin: 0 auto 1.25rem;
            width: var(--measure);
        }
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
        footer,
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
