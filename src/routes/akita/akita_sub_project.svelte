<script lang="ts">
    import Software from '$components/software.svelte'
    import { akita, akitaSimulators } from '$lib/data/akita'
</script>

<Software
    {...akita}
    title="Akita Simulator Engine"
    subprojects={akitaSimulators}
>
    Akita is an event-driven framework for building computer architecture
    simulators. Developers can combine models of caches, TLBs, and memory
    controllers, monitor simulations as they run, and visualize performance
    bottlenecks.
    <h2 slot="heading" id="sub-projects" class="section-heading">
        Sub-Projects
    </h2>
</Software>

<style>
    #sub-projects {
        margin-block: 0.5rem 0;
        font-size: 1.3rem;
    }
</style>
