/** @type {import('cz-git').UserConfig} */
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // 提交类型枚举
    'type-enum': [
      2,
      'always',
      [
        'feat', // 新功能
        'fix', // 修复 bug
        'docs', // 文档变更
        'style', // 代码格式（不影响代码运行）
        'refactor', // 重构（既不是新增功能，也不是修复 bug）
        'perf', // 性能优化
        'test', // 增加测试
        'build', // 构建系统或外部依赖变更
        'ci', // CI 配置文件和脚本变更
        'chore', // 其他变更（不修改 src 或 test 文件）
        'revert', // 回退提交
      ],
    ],
    // subject 不能为空
    'subject-empty': [2, 'never'],
    // subject 大小写
    'subject-case': [2, 'never', ['upper-case', 'pascal-case', 'start-case']],
    // subject 最大长度
    'subject-max-length': [2, 'always', 72],
    // type 不能为空
    'type-empty': [2, 'never'],
    // type 大小写
    'type-case': [2, 'always', 'lower-case'],
  },
  prompt: {
    // 不使用 emoji
    useEmoji: false,
    // 预设 scope 选项（支持自定义输入）
    scopes: [
      { value: 'auth', name: 'auth: 认证相关' },
      { value: 'router', name: 'router: 路由相关' },
      { value: 'ui', name: 'ui: UI 组件' },
      { value: 'api', name: 'api: API 接口' },
      { value: 'utils', name: 'utils: 工具函数' },
      { value: 'config', name: 'config: 配置相关' },
      { value: 'deps', name: 'deps: 依赖更新' },
    ],
    // 允许自定义 scope
    enableMultipleScopes: true,
    scopeEnumSeparator: ',',
    // 自定义类型提示
    types: [
      { value: 'feat', name: 'feat:     新功能', emoji: '✨' },
      { value: 'fix', name: 'fix:      修复 bug', emoji: '🐛' },
      { value: 'docs', name: 'docs:     文档变更', emoji: '📝' },
      { value: 'style', name: 'style:    代码格式（不影响代码运行）', emoji: '💄' },
      { value: 'refactor', name: 'refactor: 重构（既不是新增功能，也不是修复 bug）', emoji: '♻️' },
      { value: 'perf', name: 'perf:     性能优化', emoji: '⚡️' },
      { value: 'test', name: 'test:     增加测试', emoji: '✅' },
      { value: 'build', name: 'build:    构建系统或外部依赖变更', emoji: '📦' },
      { value: 'ci', name: 'ci:       CI 配置文件和脚本变更', emoji: '👷' },
      { value: 'chore', name: 'chore:    其他变更（不修改 src 或 test 文件）', emoji: '🔧' },
      { value: 'revert', name: 'revert:   回退提交', emoji: '⏪' },
    ],
    // 跳过的问题
    skipQuestions: [],
    // 主题配置
    messages: {
      type: '选择提交类型:',
      scope: '选择影响范围（可选）:',
      customScope: '请输入自定义的 scope:',
      subject: '请输入提交说明（必填）:',
      body: '请输入详细描述（可选，使用 "|" 换行）:',
      breaking: '列出破坏性变更（可选）:',
      footerPrefixesSelect: '选择关联的 issue（可选）:',
      customFooterPrefix: '输入自定义的 footer 前缀:',
      footer: '请输入 footer 信息（可选）:',
      generatingByAI: '正在通过 AI 生成你的提交简短描述...',
      generatedSelectByAI: '选择一个 AI 生成的简短描述:',
      confirmCommit: '确认提交?',
    },
    // 主题设置
    themeColorCode: '',
    // 确认提交时显示完整信息
    confirmColorize: true,
    // 最大 header 长度
    maxHeaderLength: 72,
    // 最大 subject 长度
    maxSubjectLength: 72,
    // 最小 subject 长度
    minSubjectLength: 0,
    // 默认 scope
    defaultScope: '',
    // 默认 subject
    defaultSubject: '',
    // 默认 body
    defaultBody: '',
    // 默认 issues
    defaultIssues: '',
  },
}
