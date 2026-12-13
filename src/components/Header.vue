<script setup>
    import HomeIcon from './icon/HomeIcon.vue';
    import PostIcon from './icon/PostIcon.vue';
</script>

<template>
    <header>
        <nav class="header-nav">
            <router-link to="/" class="header-link">
                <HomeIcon />
                主页
            </router-link>
            <router-link to="/posts" class="header-link">
                <PostIcon />
                文章
            </router-link>
        </nav>
    </header>
</template>

<style scoped>
    header {
        background-color: #f5f5f5;
        height: 60px;
        display: flex;
        align-items: center;
        padding: 0 24px;
    }
    .header-link {
        margin-right: 16px;
        padding: 0 8px;
    }
</style>