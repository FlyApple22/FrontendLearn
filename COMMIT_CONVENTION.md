<!-- commit-pack:begin -->
# 提交消息规范

由当前 `.cz-config.cjs` 与 `.commitlintrc.json` 生成。修改配置后重新运行初始化即可更新此区块。
生成提交消息前请读取这两个配置；配置（包括 commitlint 继承的规则）与本文冲突时，以实际配置和 commit-msg 校验为准。

## 格式

```text
<type>(<scope>): <subject>

[可选正文]

[可选 footer]
```

type 必须完整保留下面列出的值，包括 emoji 与空格；冒号后保留一个空格。
scope 必填，不要选择 empty 或留空。
预设 scope：`components`、`page`、`css`、`api`、`README.md`。
自定义 scope：允许。
subject 为简短变更描述，交互配置限制为 49 个字符；同时遵守 commitlint 的标题长度、大小写和句末标点规则。
正文和 footer 与前一部分之间空一行。交互工具的 footer 前缀为 "ISSUES CLOSED:"，关闭 issue 的内容可写 `Closes #123`。
交互配置允许填写破坏性变更的类型：✨ feat、🐛 fix。破坏性变更前缀为 "BREAKING CHANGE:"，下一行填写变更说明。

## 可选类型

- `✨ feat`：✨  feat: 新功能
- `🐛 fix`：🐛  fix: 修复bug
- `🎉 init`：🎉  init: 初始化
- `📗 docs`：📗  docs: 文档变更
- `🌈 style`：🌈  style: 更改样式
- `🍀 refactor`：🍀  refactor: 重构
- `🔥 perf`：🔥  perf: 性能优化
- `✅ test`：✅  test: 测试
- `⏪️ revert`：⏪️  revert: 回退
- `📦 build`：📦  build: 打包
- `🚀 chore`：🚀  chore: 构建/工程依赖/工具
- `👷 ci`：👷  ci: CI related changes

## 拼接示例

```text
✨ feat(components): 添加输入校验
```

示例仅展示拼接形式，自定义 scope-enum 等规则仍须满足。

## 当前 commitlint 配置

```json
{
  "extends": [
    "@commitlint/config-conventional"
  ],
  "parserPreset": {
    "parserOpts": {
      "headerPattern": "^(.+?)\\((.+?)\\): (.+)$",
      "headerCorrespondence": [
        "type",
        "scope",
        "subject"
      ]
    }
  },
  "rules": {
    "scope-empty": [
      2,
      "never"
    ],
    "type-enum": [
      2,
      "always",
      [
        "✨ feat",
        "🐛 fix",
        "🎉 init",
        "📗 docs",
        "🌈 style",
        "🍀 refactor",
        "🔥 perf",
        "✅ test",
        "⏪️ revert",
        "📦 build",
        "🚀 chore",
        "👷 ci"
      ]
    ]
  }
}
```

## 当前 Commitizen 配置

```json
{
  "types": [
    {
      "value": "✨ feat",
      "name": "  ✨  feat: 新功能"
    },
    {
      "value": "🐛 fix",
      "name": "  🐛  fix: 修复bug"
    },
    {
      "value": "🎉 init",
      "name": "  🎉  init: 初始化"
    },
    {
      "value": "📗 docs",
      "name": "  📗  docs: 文档变更"
    },
    {
      "value": "🌈 style",
      "name": "  🌈  style: 更改样式"
    },
    {
      "value": "🍀 refactor",
      "name": "  🍀  refactor: 重构"
    },
    {
      "value": "🔥 perf",
      "name": "  🔥  perf: 性能优化"
    },
    {
      "value": "✅ test",
      "name": "  ✅  test: 测试"
    },
    {
      "value": "⏪️ revert",
      "name": "  ⏪️  revert: 回退"
    },
    {
      "value": "📦 build",
      "name": "  📦  build: 打包"
    },
    {
      "value": "🚀 chore",
      "name": "  🚀  chore: 构建/工程依赖/工具"
    },
    {
      "value": "👷 ci",
      "name": "  👷  ci: CI related changes"
    }
  ],
  "scopes": [
    {
      "name": "components"
    },
    {
      "name": "page"
    },
    {
      "name": "css"
    },
    {
      "name": "api"
    },
    {
      "name": "README.md"
    },
    {
      "name": "custom"
    }
  ],
  "messages": {
    "type": "请选择提交类型(必填)",
    "scope": "请选择文件修改范围(必填):",
    "customScope": "请输入自定义文件修改范围(必填)",
    "subject": "请简要描述提交(必填)",
    "body": "请输入详细描述(可选)",
    "breaking": "列出任何破坏性更改(可选)",
    "footer": "请输入要关闭的issue(可选)",
    "confirmCommit": "确定提交吗？"
  },
  "allowCustomScopes": true,
  "allowBreakingChanges": [
    "✨ feat",
    "🐛 fix"
  ],
  "subjectLimit": 49
}
```

提交前通过项目的 commitlint / commit-msg 钩子检查，不要使用 --no-verify 绕过校验。
<!-- commit-pack:end -->
