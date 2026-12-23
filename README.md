# learn-bagu · 八股学习手册

[在线阅读](https://omenkk7.github.io/learn-bagu/) · [MySQL 目录](https://omenkk7.github.io/learn-bagu/#MySQL)

纯静态 HTML 手册。直接打开 `index.html` 即可使用，无需安装依赖。MySQL 专题已整理为 9 章，未回答的问题保留标题，页面自动标出「待补充」。

## MySQL 章节

1. [InnoDB 与 Buffer Pool](learn-MySQL/01-innodb.md)
2. [索引基础与 B+ 树](learn-MySQL/02-index.md)
3. [联合索引与索引设计](learn-MySQL/03-index-design.md)
4. [事务与隔离级别](learn-MySQL/04-transactions.md)
5. [MVCC 与 Read View](learn-MySQL/05-mvcc.md)
6. [锁机制](learn-MySQL/06-locks.md)
7. [日志与两阶段提交](learn-MySQL/07-logs.md)
8. [SQL 执行与优化](learn-MySQL/08-sql.md)
9. [面试场景题](learn-MySQL/09-cases.md)

## 私人笔记

在专题页点「新建笔记」，保存后可编辑、全文搜索、收藏、标记已学习或导出 Markdown。使用 ⌘ K / Ctrl K 快速搜索。

笔记和阅读记录保存在当前浏览器的 localStorage。不同设备、浏览器、离线文件和线上站点不会自动同步。清理浏览器数据前请导出笔记。不要在这里保存密钥等敏感内容。

## 发布章节

1. 将导出的 Markdown 放进相应的专题目录，例如 `learn-MySQL/`。第一行写 `# 章节标题`，文件名用两位数字开头来控制排序。文件名参与生成链接，发布后尽量不要改名。
2. 在本仓库根目录运行 `python3 build.py`。脚本读取所有 `learn-*/*.md`，生成 `chapters.js`。以点开头或以 `.local.md` 结尾的文件不会被收录。**不要把私人笔记放进公开仓库。**
3. 打开 `index.html` 检查排版，只提交需要公开的 Markdown、生成的 `chapters.js` 和相关配置。推送到 `main` 后，GitHub Pages 从仓库根目录更新。

添加专题时在 `catalog.js` 追加一行，建立同名的 `learn-<id>/` 目录。图标名称见 `app.js` 的 `icons`。

## 支持的写法

- `## 小节标题` 自动进入左侧目录
- `- 要点`、`**加粗**`、行内反引号、三反引号代码块、`> 引用`
- 以 `??? 问题` 单独起一行，下一行开始写答案，最后用独立一行 `???` 结束。阅读时点击问题展开答案。

页面设计参考 [learn-juc](https://github.com/erha1499/learn-juc) 的侧栏目录和章节阅读方式。
