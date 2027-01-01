<header>
    <h1>Project Akita</h1>
    <nav aria-label="Project Akita sections">
        <a href="#sub-projects">Sub-Projects</a>
        <a href="#events">Events</a>
        <a href="#research">Enabled Research</a>
    </nav>
</header>

<style>
    header {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: baseline;
        gap: 0.75rem 1.5rem;
        margin-bottom: clamp(1.5rem, 2.5vw, 2rem);
    }
    h1 {
        margin: 0;
        font-size: clamp(1.75rem, 2.5vw, 2.125rem);
        line-height: 1.2;
        font-weight: 700;
        letter-spacing: -0.035em;
    }
    nav {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem clamp(0.75rem, 2vw, 1.25rem);
        font-size: 0.9rem;
        font-weight: 550;
    }
    nav a {
        text-decoration: none;
        border-bottom: 1px solid var(--brand);
    }
    nav a:hover {
        border-color: var(--amber);
    }
</style>
