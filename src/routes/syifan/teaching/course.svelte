<script>
    export let year = ''
    export let title = ''
    export let description = ''
    export let link = ''
</script>

<div class="course">
    <div class="course-year">{year}</div>
    <div class="course-title">
        {title}
    </div>
    {#if description}
        <div class="course-description">
            {description}
        </div>
    {/if}
    {#if link}
        <a href={link}>Website</a>
    {/if}
</div>

<style>
    .course {
        border-left: 3px solid var(--brand);
        padding-left: 1rem;
    }
    .course-year {
        font-weight: 600;
        font-size: 0.87rem;
    }
    .course-title {
        font-size: 1.1rem;
        font-weight: 650;
        color: var(--primary);
    }
    a {
        font-size: 0.9rem;
    }
</style>
