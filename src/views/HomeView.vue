<script setup lang="ts">
    import MarkdownRenderer from '@/components/MarkdownRenderer.vue';
</script>

<template>
  <main>
    <MarkdownRenderer :content="`# Hello World\n\nThis is a sample markdown content.`" />
  </main>
</template>
