<script setup lang="ts">
    import MarkdownRenderer from '@/components/MarkdownRenderer.vue';
    import HomeMarkdown from '@/assets/markdown/home/home.md?raw';
</script>

<template>
  <main>
    <MarkdownRenderer :content="HomeMarkdown" />
  </main>
</template>
