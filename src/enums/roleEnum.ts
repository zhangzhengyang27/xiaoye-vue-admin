/**
 * 角色枚举常量，仅在编译期保留类型信息，避免运行时枚举代码
 */
export const RoleEnum = {
  /** 超级管理员 */
  SUPER: 'super',
  /** 测试账号 */
  TEST: 'test',
} as const

/** 角色类型联合 */
export type RoleEnum = (typeof RoleEnum)[keyof typeof RoleEnum]
