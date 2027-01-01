<script>
    import Nav from './nav.svelte'
    import Footer from './footer.svelte'
    import '$lib/lab.css'
</script>

<div class="lab-site">
    <slot name="navigation">
        <Nav
            hasNews
            logoLink="/"
            logoAlt="HUSCARL home"
            logoImg="/branding/huscarl_lockup_light.svg"
            logoImgDark="/branding/huscarl_lockup_dark.svg"
            navItems={[
                {
                    name: 'People',
                    link: '/people',
                },
                {
                    name: 'Publications',
                    link: '/publication',
                },
                {
                    name: 'Software',
                    link: '/software',
                },
            ]}
        />
    </slot>
    <slot />
    <Footer>
        <div slot="slot1">
            <b>HUSCARL</b>
            <div class="text-xs mt-3">
                Human-Centered System & Computer Architecture Lab <br />
                Formerly the Scalable Architecture Lab
            </div>
        </div>
        <div slot="slot2">
            <b>Location</b>
            <div class="text-xs mt-3">
                ISC 4 1365 <br />
                540 Landrum Drive <br />
                Williamsburg, VA 23185
            </div>
        </div>
        <div slot="slot3">
            <b>Resources</b>
            <div class="text-xs mt-3">
                <a href="https://github.com/sarchlab">Lab GitHub</a><br />

                <a href="/branding">Branding</a>
            </div>
        </div>

        <div slot="slot4">
            <b>Website Designer</b>
            <div class="text-xs mt-3">Yifan Sun</div>
        </div>

        <section slot="below" class="name-story" aria-labelledby="huscarl">
            <img
                src="/research/huscarl-guard.webp"
                alt="An illustrated huscarl with a round shield and a long-handled axe"
                width="384"
                height="576"
                loading="lazy"
            />
            <div>
                <h2 id="huscarl">What’s a huscarl?</h2>
                <p>
                    In eleventh-century England, a
                    <a href="https://en.wikipedia.org/wiki/Housecarl"
                        >huscarl</a
                    >
                    served in the household guard of a king or noble. The word comes
                    from Old Norse
                    <i lang="non">húskarl</i>, literally “house man.”
                </p>
            </div>
        </section>
    </Footer>
</div>
