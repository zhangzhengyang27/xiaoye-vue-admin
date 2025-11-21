// 通用类型定义：Recordable<T> 表示一个以字符串为键，值为 T 的对象字典，T 默认为 any
declare type Recordable<T = any> = Record<string, T>

// Nullable<T> 表示类型 T 或 null，用于明确一个值可能为空的情形
declare type Nullable<T> = T | null
