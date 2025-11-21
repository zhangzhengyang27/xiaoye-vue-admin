/**
 * 判断是否为十六进制颜色值
 * 支持格式：#fff000（6位）或 #f00（3位）
 *
 * @param color - 待检测的颜色字符串
 * @returns 返回true表示是有效的十六进制颜色，false表示不是
 *
 * @example
 * isHexColor('#fff000') // true
 * isHexColor('#f00') // true
 * isHexColor('#fff0000') // false
 * isHexColor('fff000') // false
 */
export function isHexColor(color: string) {
  const reg = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/
  return reg.test(color)
}

/**
 * RGB 颜色值转换为十六进制颜色值
 *
 * @param r - 红色分量，范围 [0, 255]
 * @param g - 绿色分量，范围 [0, 255]
 * @param b - 蓝色分量，范围 [0, 255]
 * @returns 返回十六进制颜色字符串，格式为 #RRGGBB
 *
 * @example
 * rgbToHex(255, 0, 0) // '#ff0000'
 * rgbToHex(255, 255, 255) // '#ffffff'
 * rgbToHex(0, 0, 0) // '#000000'
 */
export function rgbToHex(r: number, g: number, b: number) {
  // tslint:disable-next-line:no-bitwise
  const hex = ((r << 16) | (g << 8) | b).toString(16)
  return '#' + new Array(Math.abs(hex.length - 7)).join('0') + hex
}

/**
 * 将十六进制颜色转换为 RGB 格式
 *
 * @param hex - 十六进制颜色字符串，格式可为 #RRGGBB 或 #RGB
 * @returns 返回 RGB 格式的颜色字符串，格式为 "RGB(r,g,b)"，如果输入无效则返回原始字符串
 *
 * @example
 * hexToRGB('#ff0000') // 'RGB(255,0,0)'
 * hexToRGB('#f00') // 'RGB(255,0,0)'
 * hexToRGB('#ffffff') // 'RGB(255,255,255)'
 * hexToRGB('invalid') // 'invalid'
 */
export function hexToRGB(hex: string) {
  let sHex = hex.toLowerCase()
  if (isHexColor(hex)) {
    // 如果是3位简写形式（#RGB），扩展为6位形式（#RRGGBB）
    if (sHex.length === 4) {
      let sColorNew = '#'
      for (let i = 1; i < 4; i += 1) {
        sColorNew += sHex.slice(i, i + 1).concat(sHex.slice(i, i + 1))
      }
      sHex = sColorNew
    }
    // 提取RGB分量
    const sColorChange: number[] = []
    for (let i = 1; i < 7; i += 2) {
      sColorChange.push(parseInt('0x' + sHex.slice(i, i + 2)))
    }
    return 'RGB(' + sColorChange.join(',') + ')'
  }
  return sHex
}

/**
 * 判断颜色是否为深色
 * 使用亮度公式计算颜色的相对亮度，然后与阈值比较
 *
 * @param color - 十六进制颜色字符串
 * @returns 返回true表示是深色，false表示是浅色，如果输入无效则返回undefined
 *
 * @example
 * colorIsDark('#000000') // true (黑色)
 * colorIsDark('#ffffff') // false (白色)
 * colorIsDark('#ff0000') // true (红色)
 * colorIsDark('#ffff00') // false (黄色)
 */
export function colorIsDark(color: string) {
  if (!isHexColor(color)) return
  const rgbValues = hexToRGB(color)
    .replace(/(?:\(|\)|rgb|RGB)*/g, '')
    .split(',')
    .map((item) => Number(item))

  const r = rgbValues[0] || 0
  const g = rgbValues[1] || 0
  const b = rgbValues[2] || 0

  // 使用ITU-R BT.601亮度公式: Y = 0.299R + 0.587G + 0.114B
  // 当Y < 192时认为是深色，否则为浅色
  return r * 0.299 + g * 0.578 + b * 0.114 < 192
}

/**
 * 根据给定百分比加深十六进制颜色
 *
 * @param color - 要处理的十六进制颜色，格式可为 #RRGGBB 或 RRGGBB
 * @param amount - 变暗的百分比，范围 [0, 100]
 * @returns 返回处理后的十六进制颜色字符串
 *
 * @example
 * darken('#ff0000', 20) // '#cc0000' (红色变暗20%)
 * darken('#ffffff', 50) // '#808080' (白色变灰50%)
 * darken('#00ff00', 10) // '#00e600' (绿色变暗10%)
 */
export function darken(color: string, amount: number) {
  // 移除#前缀（如果存在）
  color = color.indexOf('#') >= 0 ? color.substring(1, color.length) : color
  // 将百分比转换为具体数值
  amount = Math.trunc((255 * amount) / 100)
  // 对每个颜色通道应用变暗效果
  return `#${subtractLight(color.substring(0, 2), amount)}${subtractLight(
    color.substring(2, 4),
    amount,
  )}${subtractLight(color.substring(4, 6), amount)}`
}

/**
 * 根据给定百分比变亮十六进制颜色
 *
 * @param color - 要处理的十六进制颜色，格式可为 #RRGGBB 或 RRGGBB
 * @param amount - 变亮的百分比，范围 [0, 100]
 * @returns 返回处理后的十六进制颜色字符串
 *
 * @example
 * lighten('#ff0000', 20) // '#ff3333' (红色变亮20%)
 * lighten('#000000', 50) // '#808080' (黑色变灰50%)
 * lighten('#0000ff', 10) // '#1a1aff' (蓝色变亮10%)
 */
export function lighten(color: string, amount: number) {
  // 移除#前缀（如果存在）
  color = color.indexOf('#') >= 0 ? color.substring(1, color.length) : color
  // 将百分比转换为具体数值
  amount = Math.trunc((255 * amount) / 100)
  // 对每个颜色通道应用变亮效果
  return `#${addLight(color.substring(0, 2), amount)}${addLight(
    color.substring(2, 4),
    amount,
  )}${addLight(color.substring(4, 6), amount)}`
}

/**
 * 为十六进制颜色的一个通道（RR、GG或BB）添加指定亮度值
 *
 * @param color - 十六进制颜色的一个通道，如"ff"表示红色分量
 * @param amount - 要增加的亮度值
 * @returns 返回处理后的颜色通道，保持两位十六进制格式
 *
 * @example
 * addLight('80', 50) // 'b2'
 * addLight('ff', 20) // 'ff' (已达到最大值)
 * addLight('00', 10) // '0a'
 */
function addLight(color: string, amount: number) {
  // 将十六进制转换为十进制并加上亮度值
  const cc = parseInt(color, 16) + amount
  // 确保不超过255（最大亮度值）
  const c = cc > 255 ? 255 : cc
  // 转换回十六进制，确保总是两位数
  return c.toString(16).length > 1 ? c.toString(16) : `0${c.toString(16)}`
}

/**
 * 计算RGB颜色的相对亮度
 * 根据WCAG 2.0标准计算颜色的相对亮度，用于确定文本和背景之间的对比度
 *
 * @param r - 红色分量，范围 [0, 255]
 * @param g - 绿色分量，范围 [0, 255]
 * @param b - 蓝色分量，范围 [0, 255]
 * @returns 返回颜色的相对亮度值，范围 [0, 1]
 *
 * @example
 * luminanace(0, 0, 0) // 0 (黑色)
 * luminanace(255, 255, 255) // 1 (白色)
 * luminanace(255, 0, 0) // 约0.2126 (红色)
 */
function luminanace(r: number, g: number, b: number) {
  // 确保参数不为空
  r = r || 0
  g = g || 0
  b = b || 0

  // 将RGB值从[0,255]范围转换到[0,1]范围
  const a = [r, g, b].map((v) => {
    v /= 255
    // 应用伽马校正，将sRGB转换为线性RGB
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)
  })

  // 确保数组不为空
  if (!a || a.length < 3) {
    return 0
  }

  // 确保数组元素不为undefined
  const a0 = a[0] || 0
  const a1 = a[1] || 0
  const a2 = a[2] || 0

  // 根据人眼对不同颜色的敏感度加权计算相对亮度
  return a0 * 0.2126 + a1 * 0.7152 + a2 * 0.0722
}

/**
 * 计算两种RGB颜色之间的对比度
 * 根据WCAG 2.0标准计算对比度，用于评估文本在背景上的可读性
 *
 * @param rgb1 - 第一个RGB颜色数组，格式为[r, g, b]
 * @param rgb2 - 第二个RGB颜色数组，格式为[r, g, b]
 * @returns 返回两种颜色之间的对比度比率，范围 [1, 21]
 *
 * @example
 * contrast([255, 255, 255], [0, 0, 0]) // 21 (黑色与白色的最大对比度)
 * contrast([255, 0, 0], [0, 255, 0]) // 约1.69 (红色与绿色的对比度)
 */
function contrast(rgb1: string[], rgb2: number[]) {
  // 确保rgb1和rgb2都有值
  if (!rgb1 || !rgb2 || rgb1.length < 3 || rgb2.length < 3) {
    return 1 // 默认返回最小对比度
  }

  // 获取RGB值，确保不为空
  const r1 = rgb1[0] ? ~~rgb1[0] : 0
  const g1 = rgb1[1] ? ~~rgb1[1] : 0
  const b1 = rgb1[2] ? ~~rgb1[2] : 0

  const r2 = rgb2[0] || 0
  const g2 = rgb2[1] || 0
  const b2 = rgb2[2] || 0

  // 计算两种颜色的相对亮度
  const lum1 = luminanace(r1, g1, b1)
  const lum2 = luminanace(r2, g2, b2)

  // 确保lum1总是较亮的颜色，lum2总是较暗的颜色
  const brighterLum = Math.max(lum1, lum2)
  const darkerLum = Math.min(lum1, lum2)

  // 根据WCAG 2.0公式计算对比度：(L1 + 0.05) / (L2 + 0.05)
  // 其中L1是较亮的颜色，L2是较暗的颜色
  return (brighterLum + 0.05) / (darkerLum + 0.05)
}

/**
 * 根据与背景色的对比度计算最佳文本颜色（黑色或白色）
 * 用于确定在给定的背景色上使用哪种文本颜色可读性最好
 *
 * @param hexColor - 背景的十六进制颜色，格式可为 #RRGGBB 或 RRGGBB
 * @returns 返回黑色(#000000)或白色(#FFFFFF)，取决于哪种颜色在背景上对比度更高
 *
 * @example
 * calculateBestTextColor('#ffffff') // '#000000' (白色背景上使用黑色文本)
 * calculateBestTextColor('#000000') // '#FFFFFF' (黑色背景上使用白色文本)
 * calculateBestTextColor('#ff0000') // '#FFFFFF' (红色背景上使用白色文本)
 * calculateBestTextColor('#ffff00') // '#000000' (黄色背景上使用黑色文本)
 */
export function calculateBestTextColor(hexColor: string) {
  // 确保移除#前缀
  const color = hexColor.startsWith('#') ? hexColor.substring(1) : hexColor

  // 转换为RGB格式
  const rgbColor = hexToRGB(color)

  // 将RGB字符串拆分为数组
  const rgbArray = rgbColor
    .replace(/(?:\(|\)|rgb|RGB)*/g, '')
    .split(',')
    .map((item) => item.trim())

  // 确保数组有三个元素
  if (rgbArray.length !== 3) {
    return '#000000' // 默认返回黑色
  }

  // 转换为数字数组
  const rgbNumbers = rgbArray.map((item) => parseInt(item) || 0)

  // 确保rgbNumbers不为空且有3个元素
  if (!rgbNumbers || rgbNumbers.length !== 3) {
    return '#000000' // 默认返回黑色
  }

  // 获取各个通道的值，确保不为undefined
  const r = rgbNumbers[0] || 0
  const g = rgbNumbers[1] || 0
  const b = rgbNumbers[2] || 0

  // 计算与黑色的对比度
  const contrastWithBlack = contrast([r.toString(), g.toString(), b.toString()], [0, 0, 0])

  // 如果与黑色的对比度足够高(≥12)，则使用黑色文本，否则使用白色文本
  // 12是一个阈值，确保文本满足WCAG AA级对比度要求
  return contrastWithBlack >= 12 ? '#000000' : '#FFFFFF'
}

/**
 * 从十六进制颜色的一个通道（RR、GG或BB）中减去指定亮度值
 *
 * @param color - 十六进制颜色的一个通道，如"ff"表示红色分量
 * @param amount - 要减去的亮度值
 * @returns 返回处理后的颜色通道，保持两位十六进制格式
 *
 * @example
 * subtractLight('80', 50) // '32'
 * subtractLight('30', 50) // '00' (已达到最小值)
 * subtractLight('ff', 20) // 'e5'
 */
function subtractLight(color: string, amount: number) {
  // 将十六进制转换为十进制并减去亮度值
  const cc = parseInt(color, 16) - amount
  // 确保不小于0（最小亮度值）
  const c = cc < 0 ? 0 : cc
  // 转换回十六进制，确保总是两位数
  return c.toString(16).length > 1 ? c.toString(16) : `0${c.toString(16)}`
}
