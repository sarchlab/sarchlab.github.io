<script lang="ts">
    export let link: string
    export let title: string
    export let text: string
</script>

<a
    href={link}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="{text} for {title}">{text}</a
>
