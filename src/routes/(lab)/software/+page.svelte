<script>
    import LabPage from '$components/lab_page.svelte'
    import Seo from '$components/seo.svelte'
    import Software from '$components/software.svelte'
    import { akita, akitaSimulators, slaim, botCompany } from '$lib/data/akita'
    import '$src/app.css'
</script>

<Seo
    title="HUSCARL | Software"
    description="Explore HUSCARL software for computer architecture simulation, cluster job scheduling, and AI-assisted software development."
    path="/software"
/>

<LabPage title="Software" sidebar>
    <Software {...akita} titleLink="/akita" subprojects={akitaSimulators}>
        Akita is an event-driven simulation framework for computer architecture
        research. It provides models for caches, TLBs, and memory controllers,
        with tools to monitor and visualize simulations as they run.
    </Software>

    <Software {...slaim}>
        Slaim schedules jobs across shared machines and Slurm clusters. Teams
        describe priorities and deadlines in plain language, and AI agents
        submit and monitor jobs.
    </Software>

    <Software {...botCompany}>
        TheBotCompany coordinates teams of AI agents that plan, implement, and
        verify software projects. It supports human oversight, budget controls,
        and a shared dashboard for monitoring progress.
    </Software>
</LabPage>
