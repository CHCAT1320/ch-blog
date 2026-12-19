import { readdir } from 'node:fs/promises';
import { simpleGit } from 'simple-git';
import type { SimpleGit } from 'simple-git';
const articlesDir = await readdir("./src");

const git: SimpleGit = simpleGit('./'); // 替换为实际仓库路径

async function getFileHistory(filePath: string) {
  const log = await git.log({ file: filePath });
  return log.all; // 返回所有涉及该文件的提交记录
}

// 使用示例
const history = await getFileHistory('./');
console.log(history);