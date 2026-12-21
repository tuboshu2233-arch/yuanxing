# ReUI 页面制作流程

`reui-page-workflow` 是一套用 AI 和 ReUI 制作网页的中文工作流程。你可以和 AI 分七步完成需求梳理、组件选型、首页方案、素材确认、页面制作、交互和验收。

## 如何使用

**无需指定 AI 平台，也没有统一的安装路径。** 只要 AI 能读取 [SKILL.md](reui-page-workflow/SKILL.md) 和当前步骤引用的资料，就可以开始。

[下载 Skill 压缩包](./reui-page-workflow.zip?raw=true)，解压后保留文件夹结构。根据你的工具选择一种方式即可。

| 你的工具支持什么 | 怎么开始 |
| --- | --- |
| 聊天或上传文件 | 上传或粘贴 `SKILL.md`，按需补充它引用的资料。无需安装。 |
| 读取项目文件 | 把 `reui-page-workflow` 放在 AI 能访问的位置，告诉它 `SKILL.md` 的实际路径。 |
| 自动加载 Skill | 按工具的要求导入整个文件夹。例如，使用 Codex 时可以放在 `~/.codex/skills/` 下。 |

### 示例指令

把“订单管理后台”换成你的项目名称，附上已有的功能清单和参考图。

> 请先阅读 `SKILL.md`，并按需查看它引用的资料。我要制作一个订单管理后台。请从第 1 步开始，每一步等我确认后再继续。如果有文件读不到，请告诉我需要补充哪些文件。

### 只有聊天功能也能用吗？

可以先梳理需求、规划操作流程、讨论设计方案。制作可运行的网页、执行检查脚本和验证浏览器交互，还需要相应的开发和预览环境。环境指南中的 `codex mcp` 命令仅适用于 Codex，使用其他工具时请按该工具的方式配置。

## 文件说明

- [SKILL.md](reui-page-workflow/SKILL.md) 说明七步流程和每一步的确认要求。
- [环境与组件操作指南](reui-page-workflow/references/setup.md) 说明如何检查项目环境和获取 ReUI 组件。
- [组件规范库](reui-page-workflow/references/component-library.md) 按页面、组合和控件整理设计规范。
- [检查脚本](reui-page-workflow/scripts/) 用于检查环境和页面控件，运行需要 Node.js。

压缩包只包含 Skill 本身。制作网页时，按项目需要另行准备 ReUI 组件、字体和图片素材。
