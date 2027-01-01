<script lang="ts">
    import feather from 'feather-icons'
    import { onMount, tick } from 'svelte'
    import { page } from '$app/stores'
    import '$src/app.css'
    import { afterNavigate } from '$app/navigation'

    export let logoLink = ''
    export let logoAlt = 'Home'
    export let logoImg = ''
    // Optional dark-mode variant of the logo image. Shown instead of
    // logoImg when the dark theme is active.
    export let logoImgDark = ''
    export let logoText = ''
    export let hasNews = false
    export let navItems = Array<{
        name: string
        link: string
    }>()

    let menuOpen = false
    let themeOpen = false

    let menuButton: HTMLButtonElement
    let themeButton: HTMLButtonElement
    let firstThemeOption: HTMLButtonElement

    async function setThemeOpen(open: boolean) {
        themeOpen = open
        await tick()
        const target = open ? firstThemeOption : themeButton
        target.focus()
    }

    async function closeOnEscape(event: KeyboardEvent) {
        if (event.key !== 'Escape' || (!menuOpen && !themeOpen)) return
        event.preventDefault()
        if (themeOpen) return setThemeOpen(false)
        closeMenus()
        await tick()
        menuButton.focus()
    }

    function closeMenus() {
        menuOpen = false
        themeOpen = false
    }

    function toggleMenu() {
        if (menuOpen) closeMenus()
        else menuOpen = true
    }

    // Same-page fragments skip afterNavigate. Leave scrolling to the browser.
    function closeOnHashClick(event: MouseEvent) {
        if (
            event.defaultPrevented ||
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.altKey ||
            event.shiftKey
        )
            return
        if ((event.currentTarget as HTMLAnchorElement).hash) closeMenus()
    }

    afterNavigate(closeMenus)

    onMount(() => {
        const system = window.matchMedia('(prefers-color-scheme: dark)')
        system.addEventListener('change', changeTheme)
        changeTheme()
        return () => system.removeEventListener('change', changeTheme)
    })

    function changeTheme() {
        const userPref = localStorage.getItem('theme')
        if (userPref === 'dark') {
            document.documentElement.classList.add('dark')
            return
        }

        if (userPref === 'light') {
            document.documentElement.classList.remove('dark')
            return
        }

        const systemTheme = window.matchMedia('(prefers-color-scheme: dark)')
        if (systemTheme.matches) {
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
        }
    }

    function selectTheme(theme: string) {
        switch (theme) {
            case 'Light':
                localStorage.setItem('theme', 'light')
                changeTheme()
                break
            case 'Dark':
                localStorage.setItem('theme', 'dark')
                changeTheme()
                break
            case 'System':
                localStorage.removeItem('theme')
                changeTheme()
                break
            default:
                console.error('Unknown theme: ' + theme)
        }

        setThemeOpen(false)
    }
</script>

<svelte:window on:keydown={closeOnEscape} />
<nav>
    <div class="nav-container">
        {#if logoImg != ''}
            <a href={logoLink}>
                <img
                    src={logoImg}
                    alt={logoAlt}
                    class="logo {logoImgDark != '' ? 'dark:hidden' : ''}"
                />
                {#if logoImgDark != ''}
                    <img
                        src={logoImgDark}
                        alt={logoAlt}
                        class="logo hidden dark:block"
                    />
                {/if}
            </a>
        {:else if logoText != ''}
            <a href={logoLink} class="logo">{logoText}</a>
        {/if}

        <button
            bind:this={menuButton}
            id="menu-toggle-btn"
            class=" justify-end md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="nav-fold"
            on:click={toggleMenu}
        >
            {@html feather.icons['menu'].toSvg()}
        </button>

        <div
            id="nav-fold"
            class="nav-fold items-center text-foreground"
            class:hidden={!menuOpen}
            class:flex={menuOpen}
        >
            <div id="nav-menu-list">
                {#each navItems as item}
                    <div
                        id="nav-{item.name.toLowerCase()}"
                        class="nav-item"
                        class:highlight={$page.url.pathname === item.link}
                    >
                        <a
                            href={item.link}
                            on:click={closeOnHashClick}
                            aria-current={$page.url.pathname === item.link
                                ? 'page'
                                : undefined}>{item.name}</a
                        >
                    </div>
                {/each}
                {#if hasNews}
                    <div class="nav-item news-nav">
                        <a
                            href="/news"
                            aria-current={$page.url.pathname === '/news'
                                ? 'page'
                                : undefined}>News</a
                        >
                    </div>
                {/if}
            </div>

            <button
                bind:this={themeButton}
                aria-expanded={themeOpen}
                aria-controls="theme-options"
                id="theme-option-btn"
                aria-label="Choose color theme"
                class:hidden={themeOpen}
                on:click={() => setThemeOpen(true)}
            >
                {@html feather.icons['sun'].toSvg({
                    width: 18,
                    height: 18,
                })}
            </button>
            <div
                id="theme-options"
                class:hidden={!themeOpen}
                class:flex={themeOpen}
            >
                <button
                    bind:this={firstThemeOption}
                    class="theme-option"
                    on:click={() => selectTheme('Light')}
                >
                    {@html feather.icons['sun'].toSvg({
                        width: 18,
                        height: 18,
                    })} Light
                </button>
                <button
                    class="theme-option"
                    on:click={() => selectTheme('Dark')}
                >
                    {@html feather.icons['moon'].toSvg({
                        width: 18,
                        height: 18,
                    })} Dark
                </button>
                <button
                    class="theme-option"
                    on:click={() => selectTheme('System')}
                >
                    {@html feather.icons['monitor'].toSvg({
                        width: 18,
                        height: 18,
                    })} System
                </button>
            </div>
        </div>
    </div>
</nav>

<style lang="postcss">
    nav {
        @apply items-center mb-3 py-4 px-2;
        @apply bg-background;
        @apply w-full max-w-screen-2xl;
        @apply mx-auto;
    }

    .logo {
        @apply h-6;
    }

    .nav-container {
        @apply flex flex-wrap justify-between;
        @apply items-center;
        @apply mx-auto;
        @apply px-6 md:px-6;
        @apply max-w-screen-2xl;
    }

    #nav-menu-list {
        @apply w-full flex-col gap-1;
        @apply md:mt-0 md:w-auto md:basis-0 md:flex md:flex-row md:gap-4;
    }

    .nav-item {
        @apply text-muted-foreground text-lg;
        @apply hover:text-foreground;
        @apply cursor-pointer;
    }

    .nav-item.highlight {
        @apply text-foreground;
    }

    .logo {
        @apply text-2xl  font-bold;
        @apply no-underline;
        @apply md:mr-12;
        @apply text-foreground;
    }

    #menu-toggle-btn {
        @apply text-muted-foreground;
    }

    .nav-fold {
        @apply flex-col items-center basis-full mt-4 gap-1;
        @apply md:flex md:flex-row md:basis-0 md:mt-0 md:gap-4;
    }

    #theme-option-btn {
        @apply w-full;
        @apply text-muted-foreground;
    }

    #theme-options {
        @apply items-center justify-start gap-3 w-full;
    }

    .theme-option {
        @apply cursor-pointer;
        @apply text-muted-foreground;
        @apply hover:text-foreground;
        @apply flex items-center gap-1;
    }
</style>
