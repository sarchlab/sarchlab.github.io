<script>
    import { page } from '$app/stores'
</script>

<header>
    <div class="identity">
        <a class="portrait" href="/syifan">
            <img
                src="/people/yifan_profile-240.webp"
                srcset="/people/yifan_profile-160.webp 160w, /people/yifan_profile-240.webp 240w"
                sizes="(max-width:560px) 72px, (max-width:767px) 96px, 128px"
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
                <div>
                    <span>ISC 4 1383</span>
                    <span>540 Landrum Drive</span>
                    Williamsburg, VA&nbsp;23185
                </div>
            </div>
            <div class="entry">
                <img class="small-icon" src="/file.svg" alt="file" />
                <a
                    href="/syifan/cv"
                    aria-current={$page.url.pathname === '/syifan/cv'
                        ? 'page'
                        : undefined}>CV</a
                >
            </div>
            <div class="entry">
                <img class="small-icon" src="/email.svg" alt="email" />
                <a href="mailto:profyifansun@gmail.com"
                    >profyifansun@gmail.com</a
                >
            </div>
            <div class="entry">
                <img
                    class="small-icon"
                    src="/googlescholar.png"
                    alt="google scholar"
                />
                <a
                    href="https://scholar.google.com/citations?user=LZg-kGAAAAAJ&hl=en"
                    >Google Scholar</a
                >
            </div>
            <div class="entry">
                <img class="small-icon" src="/github.svg" alt="github" />
                <a href="https://github.com/syifan">GitHub</a>
            </div>
            <div class="entry">
                <img
                    class="small-icon"
                    src="/xiaohongshu.png"
                    alt="xiaohongshu"
                />
                <a
                    href="https://www.xiaohongshu.com/user/profile/61da3d750000000010004c3e"
                >
                    小红书
                </a>
            </div>
            <div class="entry">
                <img class="small-icon" src="/bilibili.svg" alt="bilibili" />
                <a href="https://space.bilibili.com/1914889792"> 哔哩哔哩 </a>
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
    .address span {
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
            background: var(--wash);
            border-block: 1px solid var(--rule);
        }
        .identity {
            width: var(--measure);
            grid-template-columns: auto 1fr;
            margin: auto;
            align-items: center;
            gap: 1rem;
            padding-block: 1.5rem;
        }
        .portrait img {
            width: 6rem;
        }
        .bio :global(h1),
        .bio :global(h2) {
            font-size: 1.9rem;
        }
        .bio {
            container-type: inline-size;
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
        .contact-info {
            grid-template-columns: 1fr minmax(min(14em, 65%), 1fr);
            grid-column: 1/-1;
            border: none;
            padding: 0;
            gap: 0.6rem 1rem;
        }
        .entry {
            gap: 0.4rem;
        }
        .address {
            grid-column: 1/-1;
            margin-bottom: 0;
        }
        .address span {
            display: inline;
        }
        .address span:first-child::after {
            content: ',';
        }
        .address span:last-child::after {
            content: '\A';
            white-space: pre;
        }
    }
    @media (max-width: 560px) {
        .portrait img {
            width: 4.5rem;
        }
        .bio,
        .contact-info {
            font-size: 0.83rem;
        }
        .bio :global(h1),
        .bio :global(h2) {
            font-size: 1.7rem;
            margin-bottom: 0.3rem;
        }
    }
</style>
