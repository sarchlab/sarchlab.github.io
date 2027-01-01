<script>
    import { page } from '$app/stores'
    import { FileText, Mail, MapPin } from 'lucide-svelte'

    const profiles = [
        {
            label: 'Google Scholar',
            short: 'Scholar',
            icon: '/googlescholar.png',
            href: 'https://scholar.google.com/citations?user=LZg-kGAAAAAJ&hl=en',
        },
        {
            label: 'GitHub',
            icon: '/github.svg',
            href: 'https://github.com/syifan',
        },
        {
            label: '小红书',
            icon: '/xiaohongshu.png',
            href: 'https://www.xiaohongshu.com/user/profile/61da3d750000000010004c3e',
        },
        {
            label: '哔哩哔哩',
            icon: '/bilibili.svg',
            href: 'https://space.bilibili.com/1914889792',
        },
    ]
</script>

<header>
    <div class="identity">
        <a class="portrait" href="/syifan" aria-label="Yifan Sun home">
            <img
                src="/people/yifan_profile-240.webp"
                srcset="/people/yifan_profile-160.webp 160w, /people/yifan_profile-240.webp 240w"
                sizes="(max-width:767px) 96px, 128px"
                alt="Yifan Sun"
            />
        </a>
        <div class="bio">
            <svelte:element
                this={$page.url.pathname === '/syifan' ? 'h1' : 'h2'}
            >
                Yifan Sun <span lang="zh">孙轶凡</span>
            </svelte:element>
            <div>Class of 1953 Associate Professor</div>
            <div>
                Computer Science <span class="school">William &amp; Mary</span>
            </div>
        </div>
        <div class="contact-info">
            <div class="entry address">
                <img class="small-icon" src="/location.svg" alt="Office" />
                <span class="mobile"
                    ><MapPin size={17} aria-label="Office" /></span
                >
                <div>
                    <span>ISC 4<span class="mobile">, Room</span> 1383</span>
                    <span>540 Landrum Drive</span>
                    <span>Williamsburg, VA&nbsp;23185</span>
                </div>
            </div>
            <div class="entry cv">
                <img class="small-icon" src="/file.svg" alt="" />
                <a
                    href="/syifan/cv"
                    aria-current={$page.url.pathname === '/syifan/cv'
                        ? 'page'
                        : undefined}
                    ><span class="mobile"
                        ><FileText size={16} aria-hidden="true" /></span
                    >CV</a
                >
            </div>
            <div class="entry email">
                <img class="small-icon" src="/email.svg" alt="" />
                <a href="mailto:profyifansun@gmail.com"
                    ><span class="mobile"
                        ><Mail size={17} aria-hidden="true" /></span
                    >profyifansun@gmail.com</a
                >
            </div>
            <div class="profiles">
                {#each profiles as profile}
                    <div class="entry">
                        <img class="small-icon" src={profile.icon} alt="" />
                        <a
                            href={profile.href}
                            aria-label={profile.label}
                            style:--icon={'url(' + profile.icon + ')'}
                        >
                            {#if profile.short}
                                <span class="desktop">{profile.label}</span>
                                <span class="mobile">{profile.short}</span>
                            {:else}
                                {profile.label}
                            {/if}
                        </a>
                    </div>
                {/each}
            </div>
        </div>
    </div>
</header>

<style>
    @media screen and (min-width: 768px) {
        header {
            position: sticky;
            top: 1.5rem;
            align-self: start;
            max-height: calc(100dvh - 3rem);
            overflow-y: auto;
            scrollbar-width: thin;
        }
    }
    .identity {
        display: grid;
        gap: 1.25rem;
        color: var(--copy);
    }
    .portrait {
        justify-self: start;
    }
    .portrait img {
        width: 8rem;
        aspect-ratio: 1;
        object-fit: cover;
        border-radius: 50%;
    }
    .bio :global(h1),
    .bio :global(h2) {
        font-size: clamp(1.65rem, 2.3vw, 2rem);
        font-weight: 720;
        line-height: 1.12;
        margin: 0 0 0.75rem;
        color: var(--primary);
        letter-spacing: -0.035em;
    }
    .bio [lang='zh'] {
        font-weight: 400;
        font-size: 0.52em;
        white-space: nowrap;
        letter-spacing: 0;
    }
    .bio {
        font-size: 0.9375rem;
        line-height: 1.55;
        text-wrap: pretty;
    }
    .school {
        display: block;
    }
    .contact-info {
        display: grid;
        gap: 0.7rem;
        border-top: 1px solid var(--rule);
        padding-top: 1.25rem;
        font-size: 0.9rem;
    }
    .entry {
        display: flex;
        align-items: center;
        gap: 0.6rem;
    }
    .address {
        align-items: flex-start;
        margin-bottom: 0.35rem;
    }
    .address img {
        margin-top: 0.2rem;
    }
    .profiles {
        display: contents;
    }
    .mobile {
        display: none;
    }
    .address > div > span {
        display: block;
    }
    .entry a {
        color: var(--primary);
        text-decoration-color: var(--brand);
        text-underline-offset: 0.2em;
        overflow-wrap: anywhere;
    }
    .entry a:hover,
    .entry a[aria-current] {
        text-decoration-thickness: 2px;
    }
    .entry a[aria-current] {
        text-decoration-color: var(--amber);
    }
    .small-icon {
        width: 1rem;
        height: 1rem;
        flex-shrink: 0;
        object-fit: contain;
    }
    :global(.dark) .small-icon {
        filter: invert(1);
    }
    @media screen and (min-width: 768px) and (max-height: 650px) {
        .identity {
            gap: 0.8rem;
        }
        .portrait img {
            width: 5rem;
        }
        .contact-info {
            gap: 0.5rem;
            padding-top: 0.8rem;
        }
    }
    @media (max-width: 767px) {
        header {
            --ink: color-mix(in srgb, var(--primary) 56%, var(--brand));
            background: var(--wash);
            border-bottom: 1px solid var(--rule);
        }
        .identity {
            width: var(--measure);
            margin: auto;
            padding-block: 1.35rem 0.75rem;
            grid-template-columns: auto minmax(0, 1fr);
            gap: 0.75rem clamp(0.75rem, 4vw, 1.2rem);
        }
        .portrait {
            align-self: start;
            width: clamp(68px, 18.5vw, 76px);
            aspect-ratio: 1;
            border-radius: 50%;
            overflow: hidden;
            box-shadow:
                0 0 0 2px var(--wash),
                -2px 2px 0 2px var(--amber);
        }
        .portrait img {
            width: 100%;
            transform: scale(1.32);
            transform-origin: 40% top;
        }
        .bio {
            container-type: inline-size;
            font-size: clamp(0.8125rem, 3.5vw, 0.875rem);
            line-height: 1.45;
            text-wrap: balance;
        }
        .bio :global(h1),
        .bio :global(h2) {
            padding-right: 44px;
            margin-bottom: 0.35rem;
            font-size: clamp(1.375rem, 6.5vw, 1.65rem);
        }
        .bio [lang='zh'] {
            font-size: 0.9rem;
            color: var(--ink);
        }
        @container (min-width: 18em) {
            .school {
                display: inline;
                white-space: nowrap;
            }
            .school::before {
                content: '· ';
            }
        }
        .mobile {
            display: inline;
        }
        .desktop,
        .small-icon {
            display: none;
        }
        .contact-info {
            grid-column: 1/-1;
            grid-template-columns: minmax(0, 1fr) auto;
            gap: 0.4rem 0.5rem;
            border: none;
            padding: 0;
            font-size: 0.875rem;
        }
        .entry a {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            min-height: 44px;
            color: var(--ink);
            font-weight: 550;
            text-decoration: none;
        }
        .entry a:hover {
            text-decoration: underline;
        }
        .email {
            grid-area: 1 / 1;
        }
        .cv {
            grid-area: 1 / 2;
        }
        .cv a {
            gap: 0.3rem;
            padding-inline: 0.7rem;
            border: 1px solid color-mix(in srgb, var(--ink) 35%, transparent);
            border-radius: 0.5rem;
        }
        .cv a[aria-current] {
            border-color: var(--brand);
        }
        .address {
            grid-column: 1/-1;
            gap: 0.5rem;
            margin: 0;
            font-size: 0.84375rem;
        }
        .address .mobile {
            margin-top: 0.1rem;
            color: var(--ink);
        }
        .address > div > span:not(:last-child) {
            display: inline-block;
        }
        .address > div > span:first-child::after {
            content: ' ·';
        }
        .profiles {
            grid-column: 1/-1;
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            border-top: 1px solid var(--rule);
            margin-top: 0.6rem;
            padding-top: 0.55rem;
        }
        .profiles a {
            width: 100%;
            flex-direction: column;
            justify-content: center;
            gap: 0.35rem;
            padding-block: 0.4rem;
            font-size: 0.8125rem;
            color: var(--primary);
        }
        .profiles a::before {
            content: '';
            width: 1.35rem;
            height: 1.35rem;
            background-color: var(--ink);
            mask: var(--icon) center/contain no-repeat;
        }
    }
</style>
