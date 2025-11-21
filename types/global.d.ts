// 通用类型定义：Recordable<T> 表示一个以字符串为键，值为 T 的对象字典，T 默认为 any
declare type Recordable<T = any> = Record<string, T>
