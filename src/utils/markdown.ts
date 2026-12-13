import MarkdownIt from 'markdown-it'
import type { MarkdownIt as MarkdownItInstance } from 'markdown-it'
import Shiki from '@shikijs/markdown-it'

let mdInstance: MarkdownItInstance | null = null
let mdInitPromise: Promise<MarkdownItInstance> | null = null

async function _createRenderer(): Promise<MarkdownItInstance> {
  return new MarkdownIt({ html: true, linkify: true })
    .use(
      await Shiki({
        themes: { light: 'github-light', dark: 'github-dark' },
        langs: ['javascript', 'typescript', 'vue', 'html', 'css', 'bash', 'json', 'markdown', 'python'],
      })
    )
}

// 获取实例的唯一入口
export function getMarkdownRenderer(): Promise<MarkdownItInstance> {
  if (mdInstance) return Promise.resolve(mdInstance)

  if (!mdInitPromise) {
    // 关键：缓存 Promise，而不是实例本身
    mdInitPromise = _createRenderer()
      .then((instance) => {
        mdInstance = instance
        return instance
      })
      .catch((err) => {
        mdInitPromise = null // 失败时重置，允许重试
        console.error('Markdown 渲染器初始化失败', err)
        throw err
      })
  }

  return mdInitPromise
}