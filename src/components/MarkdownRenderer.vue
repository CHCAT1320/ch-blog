<template>
    <div v-html="renderedHtml"></div>
</template>

<script setup lang="ts">
    import { ref, watch } from 'vue'
    import DOMPurify from 'dompurify'
    import { getMarkdownRenderer } from '@/utils/markdown'

    const props = defineProps<{ content: string }>()
    const renderedHtml = ref('')

    watch(
    () => props.content,
    async (newContent) => {
        const md = await getMarkdownRenderer()
        const rawHtml = md.render(newContent)
        // 安全底线：消毒后再注入
        renderedHtml.value = DOMPurify.sanitize(rawHtml)
    },
    { immediate: true }
    )
</script>
<style scoped>
    div {
        line-height: 1.6;
        color: var(--color-text);
        padding: 0.5em 5em;
    }
    h1, h2, h3, h4, h5, h6 {
        margin-top: 1em;
        margin-bottom: 0.5em;
    }
    p {
        margin-bottom: 1em;
    }
    a {
        color: var(--color-link);
        text-decoration: underline;
    }
    pre {
        background-color: var(--color-code-bg);
        padding: 1em;
        overflow-x: auto;
    }
    code {
        background-color: var(--color-code-bg);
        padding: 0.2em 0.4em;
        border-radius: 4px;
    }
</style>