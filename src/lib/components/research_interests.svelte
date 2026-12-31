<script>
    import ResearchTopic from './research_topic.svelte'
    import { researchTopics } from '$lib/data/research_topics'
</script>

<section id="research">
    <h2 class="section-heading">Research Topics</h2>
    {#each researchTopics as topic}
        <ResearchTopic {topic} />
    {/each}
</section>
