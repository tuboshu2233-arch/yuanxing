# ReUI 页面制作流程

`reui-page-workflow` 是一个中文 Codex Skill。它根据功能清单和参考图，分七步完成需求梳理、组件选型、首页方案、素材确认、页面制作、交互和验收。

## 安装与使用

1. [下载 Skill 压缩包](./reui-page-workflow.zip?raw=true)，解压后保留整个 `reui-page-workflow` 文件夹。
2. 将文件夹放入 `~/.codex/skills/`，确认入口文件为 `~/.codex/skills/reui-page-workflow/SKILL.md`。
3. 重新打开 Codex，在项目中输入下面的示例指令，并附上功能清单和参考图。

> 使用 $reui-page-workflow 制作订单管理后台，从第 1 步开始，逐步确认。

## 文件说明

- [SKILL.md](reui-page-workflow/SKILL.md) 说明七步流程和每一步的确认要求。
- [环境与组件操作指南](reui-page-workflow/references/setup.md) 说明如何检查项目环境和获取 ReUI 组件。
- [组件规范库](reui-page-workflow/references/component-library.md) 按页面、组合和控件整理设计规范。
- [检查脚本](reui-page-workflow/scripts/) 用于检查环境和页面控件，运行需要 Node.js。

压缩包只包含 Skill 本身。制作网页时，按项目需要另行准备 ReUI 组件、字体和图片素材。
