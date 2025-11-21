import { v4 as uuidv4 } from 'uuid'

/**
 * 生成一个不带连字符的 UUID
 * @returns 32位十六进制字符串
 */
export function buildUUID(): string {
  // 使用 uuid 库生成标准 UUID，然后移除所有连字符
  return uuidv4().replace(/-/g, '')
}

let unique = 0

/**
 * 生成一个简短的唯一标识符
 * @param prefix 可选前缀
 * @returns 带前缀的唯一标识符
 */
export function buildShortUUID(prefix = ''): string {
  const time = Date.now()
  const random = Math.floor(Math.random() * 1000000000)
  unique++
  return prefix + '_' + random + unique + String(time)
}
