<script>
    import News from '$components/news.svelte'
    import LabPage from '$components/lab_page.svelte'
    import Seo from '$components/seo.svelte'
    import '$src/app.css'
</script>

<Seo
    title="HUSCARL | News"
    description="Read the latest HUSCARL news about publications, student achievements, software releases, and research activities."
    path="/news"
/>

<LabPage title="News" narrow>
    <News archive />
</LabPage>
