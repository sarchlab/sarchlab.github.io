<script lang="ts">
    import { ArrowUpRight } from 'lucide-svelte'

    import { students, memberId } from '$lib/data/people'
    export let name: string
    export let role: string
    export let email: string
    export let profile_img = ''
    export let link = ''
    $: portrait = '/people/' + profile_img.slice(1).split('.')[0]
    $: work = students[name]
</script>

<li class="member" id={memberId(name)}>
    {#if profile_img}
        <span class="portrait"
            ><img
                src={portrait + '-160.webp'}
                srcset="{portrait}-160.webp 160w, {portrait}-240.webp 240w"
                sizes="clamp(60px, 16.5vw, 80px)"
                loading="lazy"
                alt=""
                width="104"
                height="104"
                decoding="async"
            /></span
        >
    {:else}
        <span class="portrait" aria-hidden="true">
            {name
                .split(' ')
                .map((word) => word[0])
                .join('')}
        </span>
    {/if}
    <div>
        <h3>
            {#if link}
                <a href={link}
                    >{name} <ArrowUpRight size={14} aria-hidden="true" /></a
                >
            {:else}
                {name}
            {/if}
        </h3>
        <div>
            {role}{#if work}
                <span class="work"
                    ><span aria-hidden="true">·</span>
                    <a href="/publication#{work.paper}">{work.label}</a></span
                >{/if}
        </div>
        <div class="contact">
            <a class="email" href="mailto:{email}">{email}</a>
            {#if $$slots.default}
                <div class="extra"><slot /></div>
            {/if}
        </div>
    </div>
</li>

<style>
    .work {
        margin-left: 0.28em;
        white-space: nowrap;
    }
    .member .work a {
        font-weight: 600;
        text-decoration: underline var(--brand);
        text-underline-offset: 3px;
    }
    .member:target h3 {
        text-decoration: underline var(--amber) 3px;
        text-underline-offset: 0.22em;
    }
    .member {
        scroll-margin-top: 5rem;
        --portrait-size: clamp(3.75rem, 16.5vw, 5rem);
        display: grid;
        grid-template-columns: var(--portrait-size) minmax(0, 1fr);
        column-gap: clamp(1rem, 3vw, 1.375rem);
        align-items: center;
        font-size: 0.875rem;
        line-height: 1.5;
    }
    .member:not(:first-child) {
        margin-top: clamp(1.5rem, 2.5vw, 1.875rem);
    }
    .portrait {
        overflow: hidden;
        width: var(--portrait-size);
        height: var(--portrait-size);
        border-radius: 50%;
        object-fit: cover;
        display: grid;
        place-items: center;
        background: var(--wash);
        color: var(--primary);
        font-size: 1.25rem;
        font-weight: 500;
    }
    .portrait img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
    #daoxuan-xu .portrait img {
        transform: scale(1.17);
        transform-origin: 50% 39%;
    }
    #sabila-al-jannat .portrait img {
        transform: scale(1.34);
        transform-origin: 95% 36%;
    }
    .member h3 {
        font-size: clamp(1.0625rem, 1.45vw, 1.125rem);
        font-weight: 600;
        letter-spacing: -0.012em;
        line-height: 1.3;
        margin-bottom: 0.125rem;
    }
    .member h3 a {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
    }
    .member :global(svg) {
        flex-shrink: 0;
        color: var(--brand);
    }
    .member a:not(:hover, :focus-visible) {
        text-decoration: none;
    }
    .member .contact a.email {
        color: color-mix(in srgb, var(--brand) 55%, var(--primary));
    }
    .contact {
        display: flex;
        flex-wrap: wrap;
        column-gap: 1.5rem;
    }
    @media (max-width: 600px) {
        .contact {
            flex-direction: column;
            align-items: flex-start;
        }
    }
</style>
