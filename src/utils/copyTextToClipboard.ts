import { message } from 'ant-design-vue'

/**
 * 复制文本到剪贴板
 * 优先使用现代浏览器的 Clipboard API，如果不支持则降级使用 execCommand API
 *
 * @param text - 要复制到剪贴板的文本内容
 * @param prompt - 复制成功后的提示信息，默认为 '已成功复制到剪切板!'，传入 null 则不显示提示
 * @returns 返回一个 Promise，成功时 resolve，失败时 reject 或返回错误对象
 *
 * @example
 * ```typescript
 * // 使用默认提示
 * copyText('Hello World')
 *
 * // 自定义提示
 * copyText('Hello World', '复制成功！')
 *
 * // 不显示提示
 * copyText('Hello World', null)
 * ```
 */
export function copyText(text: string, prompt: string | null = '已成功复制到剪切板!') {
  // 优先使用现代浏览器的 Clipboard API
  if (navigator.clipboard) {
    return navigator.clipboard
      .writeText(text)
      .then(() => {
        prompt && message.success(prompt)
      })
      .catch((error) => {
        message.error('复制失败!' + error.message)
        return error
      })
  }

  // 降级方案：使用 execCommand API（兼容旧浏览器）
  if (Reflect.has(document, 'execCommand')) {
    return new Promise<void>((resolve, reject) => {
      try {
        // 创建一个隐藏的 textarea 元素
        const textArea = document.createElement('textarea')
        textArea.value = text

        // 设置样式使其不可见，避免在手机 Safari 浏览器中点击复制按钮时页面跳动
        textArea.style.width = '0'
        textArea.style.position = 'fixed'
        textArea.style.left = '-999px'
        textArea.style.top = '10px'
        textArea.setAttribute('readonly', 'readonly')

        // 将元素添加到 DOM，选中文本并执行复制命令
        document.body.appendChild(textArea)
        textArea.select()
        document.execCommand('copy')
        document.body.removeChild(textArea)

        prompt && message.success(prompt)
        resolve()
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error)
        message.error('复制失败!' + errorMessage)
        reject(error)
      }
    })
  }

  // 如果两种方法都不可用，返回拒绝的 Promise
  return Promise.reject(`"navigator.clipboard" 或 "document.execCommand" 中存在API错误, 拷贝失败!`)
}
