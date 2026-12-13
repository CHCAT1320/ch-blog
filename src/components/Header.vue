<script setup lang="ts">
    import HomeIcon from './icon/HomeIcon.vue';
    import PostIcon from './icon/PostIcon.vue';
</script>

<template>
    <header>
        <nav class="header-nav">
            <router-link to="/" class="header-link">
                <span class="link-icon"><HomeIcon /></span>
                主页
            </router-link>
            <router-link to="/posts" class="header-link">
                <span class="link-icon"><PostIcon /></span>
                文章
            </router-link>
        </nav>
    </header>
</template>

<style scoped>
    header {
        background: linear-gradient(to bottom, rgb(203, 203, 203), rgba(255, 255, 255, 0));
        height: 60px;
        display: flex;
        align-items: center;
        padding: 0 24px;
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
</style>