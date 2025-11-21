/**
 * 从 lodash-es 导出的类型判断工具函数
 * 包括：参数、数组缓冲区、类数组、布尔值、日期、元素、空值、相等性、错误、函数、
 * 有限数、长度、Map、匹配、原生函数、null/undefined、数字、对象、正则、安全整数、
 * Set、字符串、符号、类型化数组、WeakMap、WeakSet 等类型判断
 */
export {
  isArguments,
  isArrayBuffer,
  isArrayLike,
  isArrayLikeObject,
  isBuffer,
  isBoolean,
  isDate,
  isElement,
  isEmpty,
  isEqual,
  isEqualWith,
  isError,
  isFunction,
  isFinite,
  isLength,
  isMap,
  isMatch,
  isMatchWith,
  isNative,
  isNil,
  isNumber,
  isNull,
  isObjectLike,
  isPlainObject,
  isRegExp,
  isSafeInteger,
  isSet,
  isString,
  isSymbol,
  isTypedArray,
  isUndefined,
  isWeakMap,
  isWeakSet,
} from 'lodash-es'

const toString = Object.prototype.toString

/**
 * 使用 Object.prototype.toString 判断值的类型
 * @param val - 要判断的值
 * @param type - 类型字符串，如 'Object'、'Array'、'Date' 等
 * @returns 如果值的类型匹配则返回 true
 */
export function is(val: unknown, type: string) {
  return toString.call(val) === `[object ${type}]`
}

/**
 * 判断值是否已定义（不是 undefined）
 * @param val - 要判断的值
 * @returns 如果值已定义则返回 true
 */
export function isDef<T = unknown>(val?: T): val is T {
  return typeof val !== 'undefined'
}

/**
 * 判断值是否为对象（非 null 的对象类型）
 * TODO 此处 isObject 存在歧义
 * @param val - 要判断的值
 * @returns 如果值是对象则返回 true
 */
export function isObject(val: any): val is Record<any, any> {
  return val !== null && is(val, 'Object')
}

/**
 * 判断值是否为数组
 * TODO 此处 isArray 存在歧义
 * @param val - 要判断的值
 * @returns 如果值是数组则返回 true
 */
export function isArray(val: any): val is Array<any> {
  return val && Array.isArray(val)
}

/**
 * 判断值是否为 Window 对象
 * @param val - 要判断的值
 * @returns 如果值是 Window 对象则返回 true
 */
export function isWindow(val: any): val is Window {
  return typeof window !== 'undefined' && is(val, 'Window')
}

/**
 * 判断当前环境是否为服务器端（Node.js 环境）
 */
export const isServer = typeof window === 'undefined'

/** 判断当前环境是否为客户端（浏览器环境）*/
export const isClient = !isServer

/**
 * 判断字符串是否为有效的 HTTP/HTTPS URL
 * @param path - 要判断的字符串
 * @returns 如果是有效的 HTTP/HTTPS URL 则返回 true
 */
export function isHttpUrl(path: string): boolean {
  const reg = /^http(s)?:\/\/([\w-]+\.)+[\w-]+(\/[\w- ./?%&=]*)?/
  return reg.test(path)
}

/**
 * 判断字符串是否符合帕斯卡命名法（PascalCase）
 * 帕斯卡命名法：首字母大写，后续字母可以大小写混合，如：MyVariable、UserInfo
 * @param str - 要判断的字符串
 * @returns 如果符合帕斯卡命名法则返回 true
 */
export function isPascalCase(str: string): boolean {
  const regex = /^[A-Z][A-Za-z]*$/
  return regex.test(str)
}
