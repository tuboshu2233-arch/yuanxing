# 业务控件检索表

以下是检索关键词。实际组件名、导入路径、属性、许可和可用性按当前项目或注册表核实。

| 业务任务 | 优先查找 | 需要避免的直接替代 |
|---|---|---|
| 固定选项、可搜索选项 | Select、Combobox | 裸 select、自绘列表 |
| 日期、区间、时间 | Date Picker、Range Calendar、Time Picker | 浏览器默认日期时间面板 |
| 单选、多选、开关 | Radio Group、Checkbox、Switch | 未经设计的原生外观 |
| 上传 | File Upload | 默认文件按钮 |
| 确认、提示、反馈 | Alert Dialog、Toast、Tooltip | 浏览器 alert、confirm、prompt |
| 详情、核阅、编辑 | Sheet、Dialog、Drawer 及带页脚示例 | 自写遮罩与定位 |
| 行操作、筛选浮层 | Dropdown Menu、Popover | 模拟菜单的普通容器 |
| 复杂表格、翻页 | Data Grid、Pagination | 重写排序、分页与选中逻辑 |

允许库内部原生语义、隐藏文件输入、表单提交辅助节点及用户明确选择的系统控件。按实际可见界面判断。原生文件选择窗口可正常保留。
