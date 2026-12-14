<script setup lang="ts">
    import { ref, watch } from 'vue';
    import HomeIcon from './icon/HomeIcon.vue';
    import ArticleIcon from './icon/ArticleIcon.vue';
    import LightIcon from './icon/LightIcon.vue';
    import DarkIcon from './icon/DarkIcon.vue';

    type Theme = 'light' | 'dark';

    const root = document.documentElement;
    const stored = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    const theme = ref<Theme>(
        stored === 'light' || stored === 'dark' ? stored : prefersDark ? 'dark' : 'light',
    );

    root.dataset.theme = theme.value;

    watch(theme, (value) => {
        root.dataset.theme = value;
        localStorage.setItem('theme', value);
        console.log('Current theme:', value);
    });

    function toggleTheme() {
        theme.value = theme.value === 'dark' ? 'light' : 'dark';
    }
</script>

<template>
    <header>
        <div class="header-contect">
            <nav class="header-nav">
                <router-link to="/" class="header-link">
                    <span class="link-icon"><HomeIcon /></span>
                    主页
                </router-link>
                <router-link to="/articles" class="header-link">
                    <span class="link-icon"><ArticleIcon /></span>
                    文章
                </router-link>
            </nav>
            <div class="top-bar-actions" @click="toggleTheme" title="切换主题">
                <span class="light-icon"><LightIcon /></span>
                <span class="dark-icon"><DarkIcon /></span>
            </div>
        </div>
    </header>
</template>

<style scoped>
    header {
        position: sticky;
        top: 0;
        z-index: 10;
        height: 60px;
        display: flex;
        align-items: center;
        padding: 0 24px;
    }
    header::before,
    header::after {
        content: '';
        position: absolute;
        inset: 0 0 -28px;
        z-index: -1;
        pointer-events: none;
    }
    header::before {
        -webkit-backdrop-filter: blur(10px);
        backdrop-filter: blur(10px);
        -webkit-mask-image: linear-gradient(to bottom, #000 50%, transparent);
        mask-image: linear-gradient(to bottom, #000 50%, transparent);
    }
    header::after {
        background: linear-gradient(
            to bottom,
            var(--color-header-fade) 45%,
            color-mix(in srgb, var(--color-header-fade) 75%, transparent) 62%,
            color-mix(in srgb, var(--color-header-fade) 35%, transparent) 80%,
            transparent
        );
    }
    .header-nav {
        display: flex;
        align-items: center;
        height: 100%;
        gap: 16px;
    }
    .header-link {
        display: inline-flex;
        align-items: center;
        height: 100%;
        padding: 0 8px;
        color: color-mix(in srgb, var(--color-text) 62%, transparent);
        transition: color 0.3s cubic-bezier(0.2, 0, 0, 1);
    }
    .header-link:hover,
    .header-link.router-link-exact-active {
        color: var(--color-text);
    }
    .header-contect {
        display: flex;
        align-items: center;
        width: 100%;
        padding: 0 24px;
    }
    .link-icon {
        flex: none;
        display: inline-flex;
        align-items: center;
        width: 0;
        margin-right: 0;
        opacity: 0;
        overflow: hidden;
        transition: width 0.3s ease, margin-right 0.3s ease, opacity 0.3s ease;
    }
    .header-link.router-link-exact-active .link-icon {
        width: 24px;
        margin-right: 4px;
        opacity: 1;
    }
    .link-icon svg {
        flex: none;
        width: 24px;
        height: 24px;
        transform: rotate(-45deg) scale(0.4);
        transition: transform 0.3s ease;
    }
    .header-link.router-link-exact-active .link-icon svg {
        transform: rotate(0deg) scale(1);
    }
    .top-bar-actions {
        margin-left: auto;
        display: flex;
        align-items: center;
        gap: 8px;
        margin-right: 8px;
        cursor: pointer;
    }
    .light-icon,
    .dark-icon {
        display: inline-flex;
        align-items: center;
        width: 24px;
        height: 24px;
    }
    .dark-icon {
        display: none;
    }
    [data-theme="dark"] .light-icon {
        display: none;
    }
    [data-theme="dark"] .dark-icon {
        display: inline-flex;
    }
    [data-theme="light"] .light-icon {
        display: inline-flex;
    }
    [data-theme="light"] .dark-icon {
        display: none;
    }
    
</style>