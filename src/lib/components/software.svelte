<script lang="ts">
    import SoftwareLinks from './software_links.svelte'

    export let paper = ''
    export let img: string
    export let title: string
    export let github: string
    export let website = ''
    export let titleLink = ''
    export let subprojects: {
        title: string
        img: string
        github: string
        website?: string
        paper: string
        description: string
    }[] = []
</script>

<section class="software" id={paper || title.toLowerCase()}>
    <div class="summary">
        <img src={img} alt="" />
        <header>
            <h2><a href={titleLink || website || github}>{title}</a></h2>
            <SoftwareLinks {paper} {title} {website} {github} />
        </header>
        <p><slot /></p>
    </div>
    {#if subprojects.length}
        <section
            class="subprojects"
            aria-label={$$slots.heading ? undefined : 'Built with ' + title}
        >
            <div class="label">
                <slot name="heading"><span>Built with {title}</span></slot>
            </div>
            {#each subprojects as project}
                <article id={project.paper}>
                    <span
                        class="project-icon"
                        aria-hidden="true"
                        style:--icon={'url("' + project.img + '")'}
                    ></span>
                    <header>
                        <h3>
                            <a href={project.website || project.github}
                                >{project.title}</a
                            >
                        </h3>
                        <SoftwareLinks
                            paper={project.paper}
                            title={project.title}
                            website={project.website}
                            github={project.github}
                        />
                    </header>
                    <p>{project.description}</p>
                </article>
            {/each}
        </section>
    {/if}
</section>

<style>
    .software,
    article {
        scroll-margin-top: 6rem;
    }
    .software {
        --logo: clamp(5rem, 7vw, 6rem);
        --gap: 1.375rem;
        --child-logo: 3.5rem;
        --indent: calc(var(--logo) / 2 + var(--gap));
        --line: 1.5px solid color-mix(in srgb, var(--brand) 36%, var(--paper));
    }

    :global(.software) + .software {
        border-top: 1px solid var(--rule);
        margin-top: 2.25rem;
        padding-top: 2rem;
    }

    .summary,
    article {
        display: grid;
        grid-template-columns: var(--logo) minmax(0, 1fr);
        gap: 0.5rem var(--gap);
        position: relative;
    }

    header {
        display: flex;
        align-items: baseline;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 0.2rem 0.75rem;
    }

    .software h2 {
        font-size: 1.45rem;
        letter-spacing: -0.025em;
        line-height: 1.2;
    }

    article h3 {
        font-size: 1.18rem;
        line-height: 1.3;
        font-weight: 660;
    }

    h2 a,
    h3 a {
        text-decoration: none;
    }

    h2 a:hover,
    h3 a:hover {
        text-decoration: underline var(--brand);
    }

    img,
    .project-icon {
        grid-row: span 2;
        width: 100%;
        aspect-ratio: 1;
        object-fit: contain;
        border-radius: 0.55rem;
        padding: 0.78rem;
        background: var(--wash);
    }

    :global(.dark) img,
    :global(.dark) .project-icon {
        background: #eff8fc;
    }

    p {
        grid-column: 2;
        margin: 0;
        font-size: 0.97rem;
        line-height: 1.55;
    }

    .subprojects {
        margin-left: calc(var(--logo) + var(--gap));
    }

    .label {
        position: relative;
        padding-top: 1.5rem;
    }

    .label span {
        display: block;
        font-size: 0.74rem;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: color-mix(in srgb, var(--brand) 50%, var(--primary));
        font-weight: 700;
    }

    article {
        --space: 1.1rem;
        grid-template-columns: var(--child-logo) minmax(0, 1fr);
        gap: 0.3rem 1.05rem;
        padding-top: var(--space);
    }

    article + article {
        --space: 1.7rem;
    }

    .project-icon {
        display: grid;
        padding: 0.55rem;
    }

    /* Use the original transparent marks in the lab's shared teal. */
    .project-icon::before {
        content: '';
        background-color: #219ebc;
        -webkit-mask: var(--icon) center / contain no-repeat;
        mask: var(--icon) center / contain no-repeat;
    }

    /* Draw the trunk from the main logo, ending at the last branch. */
    .summary:not(:last-child)::after,
    .label::before,
    article:not(:last-child)::after,
    article::before {
        content: '';
        position: absolute;
        left: calc(-1 * var(--indent));
        inset-block: 0;
        border-left: var(--line);
    }

    .summary:not(:last-child)::after {
        left: calc(var(--logo) / 2);
        top: calc(var(--logo) + 0.625rem);
    }

    article::before {
        width: calc(var(--indent) - 1rem);
        bottom: auto;
        height: calc(var(--space) + var(--child-logo) / 2);
        border-bottom: var(--line);
        border-bottom-left-radius: 0.85rem;
    }

    @media (max-width: 690px) {
        .software {
            --logo: 3.6rem;
            --gap: 0.9rem;
            --child-logo: 2.7rem;
            --indent: 1.55rem;
        }

        :global(.software) + .software {
            margin-top: 1.6rem;
            padding-top: 1.45rem;
        }

        .summary,
        article {
            align-items: center;
        }

        .software h2 {
            font-size: 1.25rem;
        }

        article h3 {
            font-size: 1.125rem;
        }

        img,
        .project-icon {
            grid-row: auto;
        }

        p {
            grid-column: 1 / -1;
        }

        .subprojects {
            margin-left: calc(0.25rem + var(--indent));
        }

        .summary:not(:last-child)::after {
            display: none;
        }

        .label::before {
            top: 2.05rem;
        }

        article {
            --space: 1rem;
            gap: 0.55rem 0.85rem;
        }

        article::before {
            width: calc(var(--indent) - 0.4rem);
        }
    }

    @media (max-width: 480px) {
        header {
            flex-direction: column;
        }
    }
</style>
