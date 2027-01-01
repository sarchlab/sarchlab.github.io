<script lang="ts">
    import LabPage from '$components/lab_page.svelte'
    import Seo from '$components/seo.svelte'
    import Member from '$src/lib/components/member.svelte'
    import '$src/app.css'
    import { ArrowUp, ArrowUpRight } from 'lucide-svelte'
    import { pastGroups } from './past-members'

    const monthFormat = new Intl.DateTimeFormat('en-US', {
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
    })
    const monthYear = (date: string) => monthFormat.format(new Date(date))
</script>

<Seo
    title="HUSCARL | People"
    description="Meet the faculty, Ph.D. students, and past researchers of HUSCARL at William & Mary."
    path="/people"
/>

<LabPage title="People" compact sidebar>
    <section class="group" id="faculty" aria-labelledby="faculty-title">
        <h2 id="faculty-title" class="section-heading">Faculty</h2>
        <ul>
            <Member
                name="Yifan Sun"
                profile_img="/yifan_profile.png"
                link="/syifan"
                role="Class of 1953 Associate Professor"
                email="profyifansun@gmail.com"
            >
                <span class="sr-only">Office </span>ISC 4, Room 1383
            </Member>
        </ul>
    </section>

    <section class="group" id="students" aria-labelledby="students-title">
        <h2 id="students-title" class="section-heading">Ph.D. Students</h2>
        <ul>
            <Member
                name="Ying Li"
                profile_img="/yingli_photo.jpg"
                link="https://yingliphd.com/#about_me"
                role="Ph.D. Candidate"
                email="yli81@wm.edu"
            />

            <Member
                name="Chris Thames"
                profile_img="/chris_thames.jpeg"
                role="Part-Time Ph.D. Candidate"
                email="dcthames@wm.edu"
            />

            <Member
                name="Sabila Al Jannat"
                profile_img="/sabila_profile.jpeg"
                link="https://www.linkedin.com/in/sabila-al-jannat-69826718b"
                role="Ph.D. Candidate"
                email="sajannat@wm.edu"
            />

            <Member
                name="Daoxuan Xu"
                profile_img="/daoxuan.jpg"
                link="https://www.linkedin.com/in/%E9%81%93%E7%85%8A-%E5%BE%90-23223323b/"
                role="Ph.D. Candidate"
                email="dxu05@wm.edu"
            >
                Co-advised with <a href="https://jren73.github.io/">Jie Ren</a>
            </Member>

            <Member
                name="Enze Xu"
                profile_img="/enze.jpg"
                link="https://xuenze.com/"
                role="Ph.D. Candidate"
                email="exu03@wm.edu"
            />

            <Member
                name="Yijia Shi"
                role="Ph.D. Candidate"
                email="yshi16@wm.edu"
            />
        </ul>
    </section>

    <section class="group" id="past" aria-labelledby="past-title">
        <h2 id="past-title" class="section-heading">Past Members</h2>
        {#each pastGroups as group}
            <section class="past-group">
                <h3>{group.title}</h3>
                <ul>
                    {#each group.members as person}
                        <li>
                            {#if person.link}
                                <a href={person.link}
                                    >{person.name}
                                    <ArrowUpRight
                                        size={14}
                                        aria-hidden="true"
                                    /></a
                                >
                            {:else}
                                <span>{person.name}</span>
                            {/if}
                            <span class="dates">
                                <time datetime={person.start}
                                    >{monthYear(person.start)}</time
                                >
                                –
                                <time datetime={person.end}
                                    >{monthYear(person.end)}</time
                                >
                            </span>
                        </li>
                    {/each}
                </ul>
            </section>
        {/each}
        <a class="jump" href="#faculty"
            >Current Members <ArrowUp size={15} aria-hidden="true" /></a
        >
    </section>
</LabPage>

<style>
    .group + .group {
        margin-top: clamp(2rem, 3vw, 2.5rem);
    }
    .jump {
        display: inline-flex;
        align-items: center;
        gap: 0.4rem;
        font-size: 0.875rem;
        font-weight: 560;
        line-height: 1.6;
        text-decoration: none;
        margin-top: 1.5rem;
    }
    .past-group + .past-group {
        margin-top: 1.8rem;
    }
    #past h3 {
        font-size: 1rem;
        font-weight: 600;
        line-height: 1.4;
        letter-spacing: -0.012em;
        margin-bottom: 0.45rem;
    }
    li {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: baseline;
        gap: 0.15rem 0.6rem;
        padding-block: 0.5rem;
        font-size: 0.9rem;
        font-weight: 500;
        line-height: 1.45;
    }
    li + li {
        border-top: 1px solid color-mix(in srgb, var(--rule) 60%, transparent);
    }
    .dates {
        font-size: 0.84rem;
        color: var(--copy);
        font-variant-numeric: tabular-nums;
        font-weight: 400;
        white-space: nowrap;
    }
    li a {
        display: inline-flex;
        align-items: center;
        gap: 0.2rem;
        text-decoration: none;
    }
    li a:hover,
    .jump:hover {
        text-decoration: underline var(--brand);
        text-underline-offset: 0.22em;
    }
    li :global(svg),
    .jump :global(svg) {
        color: var(--brand);
    }
</style>
