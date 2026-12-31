<script>
    import '$src/app.css'
    import PublicationList from '$src/lib/components/publication_list.svelte'
    import LabPage from '$components/lab_page.svelte'
    import Seo from '$components/seo.svelte'

    export let data
</script>

<Seo
    title="HUSCARL | Publications"
    description="Publications from HUSCARL on computer architecture, GPU simulation, performance analysis, visualization, and human-AI collaboration."
    path="/publication"
/>

<LabPage title="Publications" sidebar>
    <PublicationList filter="lab" publications={data.publications} />
</LabPage>
