# ReUI 组件使用规范库

第1步读[项目基线](foundations/baseline.md)。第2步按任务选下表一行或多行，沿链接只读涉及的组合和控件。第3步仅给首页出图。第5步复用选型，遇到新控件再补查。第6、7步用[组件审计](component-audit.md)验证实际结果。以下为本工作流的设计建议，用户明确选择优先。当前项目源码决定可调用的 API，官方预览用于对照。

| 任务 | 页面场景 | 组合 | 关键控件 |
|---|---|---|---|
| 查询、筛选、批量处理 | [列表](pages/list.md) | [筛选栏](patterns/filter-bar.md)、[表格](patterns/grid.md) | [下拉](components/select.md)、[日期](components/date-picker.md)、[翻页与选择](components/selection.md) |
| 阅读、比较、核阅 | [详情与审核](pages/review.md) | [抽屉与弹窗](patterns/overlay.md)、[操作栏](patterns/actions.md) | [按钮](components/button.md) |
| 新建、编辑、退回原因 | [编辑](pages/edit.md) | [表单](patterns/form.md)、[操作栏](patterns/actions.md) | [输入](components/input.md)、[下拉](components/select.md) |
| 监控、待办、下钻 | [工作台](pages/dashboard.md) | [表格](patterns/grid.md)、[筛选栏](patterns/filter-bar.md) | [日期](components/date-picker.md) |

未覆盖的任务按[选用优先级](component-policy.md)和[控件映射](component-mapping.md)检索，记录缺口。避免把示例的业务文案、尺寸或权限直接推广到其他项目。

## 维护

第7步将有复现证据的问题记入项目记录。个别业务偏好只留在项目内。用户要求更新技能时，将可复用问题归入最小对应层，写明触发条件、做法、例外和复测方式，复用已有规则并更新本索引。不要在日常项目交付时自动改写技能。
