// id 对应 learn-<id> 目录，也是专题的永久链接。
const topics = [
  ['Java', 'Java 基础', '面向对象 · 集合框架 · 异常处理', 'coffee', '#c56643'],
  ['JUC', 'Java 并发', '线程池 · 并发容器 · 锁机制', 'threads', '#607e98'],
  ['JVM', 'JVM', '内存模型 · 垃圾回收 · 类加载', 'chip', '#80749b'],
  ['MySQL', 'MySQL', '索引 · 事务 · 锁与 MVCC', 'database', '#497f83'],
  ['Redis', 'Redis', '数据结构 · 持久化 · 缓存策略', 'layers', '#bf5b4a'],
  ['Spring', 'Spring', 'IoC · AOP · 自动配置', 'leaf', '#648051'],
  ['Network', '计算机网络', 'HTTP · TCP/IP · 网络分层', 'globe', '#55789d'],
  ['OS', '操作系统', '进程与线程 · 内存管理 · 文件系统', 'terminal', '#a17a46']
].map(([id, title, summary, icon, color]) => ({id, title, summary, icon, color}));
