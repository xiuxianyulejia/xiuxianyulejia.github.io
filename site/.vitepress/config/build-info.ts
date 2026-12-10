import { execSync } from 'node:child_process'

function commit(): string {
  try {
    return execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] })
      .toString()
      .trim()
      .slice(0, 7)
  } catch {
    return 'nogit'
  }
}

const version = 'v0.4.0'

/** 页脚构建印记：作者 + 版本 + 提交号 + 生成时间 */
export const buildInfo = `BUILT BY XIUXIANYULEJIA / ${version} / ${commit()} / ${new Date()
  .toISOString()
  .slice(0, 16)
  .replace('T', '-')}`
