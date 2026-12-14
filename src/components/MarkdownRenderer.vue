<template>
    <div class="markdown-body" v-html="renderedHtml"></div>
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
    .markdown-body {
        line-height: 1.6;
        color: var(--color-text);
        padding: 0.5em 5em;
        overflow-wrap: break-word;
    }
    .markdown-body :deep(h1),
    .markdown-body :deep(h2),
    .markdown-body :deep(h3),
    .markdown-body :deep(h4),
    .markdown-body :deep(h5),
    .markdown-body :deep(h6) {
        margin-top: 1em;
        margin-bottom: 0.5em;
    }
    .markdown-body :deep(p) {
        margin-bottom: 1em;
    }
    .markdown-body :deep(a) {
        color: var(--color-link);
        text-decoration: none;
        overflow-wrap: anywhere;
    }
    .markdown-body :deep(pre) {
        background-color: var(--color-code-bg);
        padding: 1em;
        margin-bottom: 1em;
        border-radius: 6px;
        overflow-x: auto;
        font-family: 'JetBrains Mono Variable', 'Noto Sans SC Variable', 'Source Han Sans SC',
            '思源黑体', monospace;
    }
    .markdown-body :deep(pre code) {
        background: none;
        padding: 0;
        border-radius: 0;
        font-size: inherit;
    }
    .markdown-body :deep(pre.shiki code) {
        display: block;
        counter-reset: line;
    }
    .markdown-body :deep(pre.shiki .line) {
        display: block;
        counter-increment: line;
        position: relative;
        min-height: 1.55em;
        padding-left: 2.5em;
    }
    .markdown-body :deep(pre.shiki .line)::before {
        content: counter(line);
        position: absolute;
        left: 0;
        width: 1.8em;
        text-align: right;
        color: color-mix(in srgb, var(--color-text) 40%, transparent);
        user-select: none;
        pointer-events: none;
    }
    .markdown-body :deep(code) {
        background-color: var(--color-code-bg);
        padding: 0.2em 0.4em;
        border-radius: 4px;
        font-size: 0.9em;
        font-family: 'JetBrains Mono Variable', 'Noto Sans SC Variable', 'Source Han Sans SC',
            '思源黑体', monospace;
    }
</style>