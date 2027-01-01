<script>
    import { ArrowDown, ArrowDownRight } from 'lucide-svelte'
</script>

<header>
    <div class="intro">
        <div>
            <div class="affiliation">
                William &amp; Mary · Computer Science
            </div>
            <h1>
                HUSCARL
                <span
                    >Human-Centered System <br />&amp; Computer Architecture
                    Lab</span
                >
            </h1>
            <p>
                We believe computer systems and chips are designed
                <strong>by humans and for humans</strong>. Led by Dr.&nbsp;<a
                    href="/syifan">Yifan&nbsp;Sun</a
                >, we bring human-computer interaction and data visualization
                to chip design through open-source simulators, visualization
                tools, and AI agents.
            </p>
            <div class="actions">
                <a href="#research">Explore research <ArrowDown size={18} /></a
                >
                <a href="#join">Join HUSCARL <ArrowDownRight size={18} /></a>
            </div>
        </div>
        <img
            src="/research/huscarl-autumn.webp"
            width="1536"
            height="1024"
            alt="A researcher walks toward the Wren Building under a sketched roof that extends over the glass atrium of ISC 4 and two server racks."
            fetchpriority="high"
        />
    </div>
</header>

<style>
    header {
        background: var(--wash);
        border-block: 1px solid var(--rule);
    }

    .intro {
        width: var(--measure);
        margin: auto;
        display: grid;
        grid-template-columns: 51% 47%;
        justify-content: space-between;
        align-items: center;
        padding-block: clamp(2.5rem, 3.6vw, 4rem);
    }

    /* Keep the fine roof lines visible against the dark background. */
    :global(.dark) .intro img {
        filter: drop-shadow(0 0 0 #8ecae6);
    }

    .affiliation {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        color: var(--primary);
        text-transform: uppercase;
        font-size: clamp(0.7rem, 1vw, 0.82rem);
        letter-spacing: 0.12em;
        font-weight: 650;
    }

    .affiliation::before {
        content: '';
        width: 2rem;
        height: 3px;
        background: var(--amber);
    }

    h1 {
        margin-block: 1rem 1.1rem;
        font-size: clamp(3.5rem, 6.4vw, 5.75rem);
        line-height: 1;
        letter-spacing: -0.045em;
        font-weight: 760;
    }

    h1 span {
        display: block;
        margin-top: 0.7rem;
        font-size: clamp(1.38rem, 2.1vw, 1.875rem);
        font-weight: 550;
        letter-spacing: -0.02em;
        line-height: 1.2;
    }

    p {
        max-width: 57ch;
        text-wrap: pretty;
        font-size: clamp(1rem, 1.27vw, 1.125rem);
        line-height: 1.6;
        color: var(--copy);
    }

    strong {
        color: var(--primary);
        font-weight: 650;
    }

    .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 0.875rem;
        margin-top: 1.75rem;
    }

    .actions a {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.75rem;
        padding: 0.8rem 1.25rem;
        border-radius: 0.5rem;
        background: var(--primary);
        color: var(--primary-foreground);
        text-decoration: none;
        font-size: 0.96rem;
        font-weight: 620;
        transition:
            transform 150ms,
            box-shadow 150ms;
    }

    .actions a[href='#join'] {
        background: var(--amber);
        color: var(--ocean);
    }

    .actions a:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 0 rgb(33 158 188 / 30%);
    }

    @media (max-width: 900px) {
        .intro {
            grid-template-columns: 1fr;
            row-gap: clamp(2rem, 11vw - 1rem, 5rem);
        }

        h1 {
            font-size: clamp(3rem, 14vw, 4.6rem);
        }

        img {
            width: min(100%, 26rem);
            justify-self: start;
        }
    }

    @media (max-width: 560px) {
        h1 span {
            font-size: clamp(1.125rem, 5vw, 1.38rem);
        }

        .actions {
            gap: 0.55rem;
        }

        .actions a {
            flex: auto;
            font-size: 0.875rem;
            padding-inline: 0.65rem;
            gap: 0.35rem;
        }

        .affiliation {
            letter-spacing: 0.08em;
            gap: 0.5rem;
        }

        .affiliation::before {
            width: 1.2rem;
        }
    }
</style>
