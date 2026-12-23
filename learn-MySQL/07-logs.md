# 日志与两阶段提交

## binlog、redo log 和 undo log 的区别

- binlog 位于 Server 层，用于数据复制、配合全量备份做时间点恢复等操作。
- redo log 位于 InnoDB 层，用于保证事务的持久性，提供崩溃恢复能力
- undo log 位于 InnoDB 层，用于提供事务回滚，多版本并发控制(MVCC)能力

binlog 是位于 MySQL Server 层的二进制文件。binlog 属于逻辑日志，用于存储 MySQL 的 DDL 和 DML 操作，可用于数据备份，数据复制。binlog 的格式分为 STATEMENT、ROW 和 MIXED。

redo log 属于物理日志，主要记录的是某个页的修改，用于实现崩溃恢复和数据持久性，当系统发生崩溃时，通过 redo log 记录信息来进行恢复操作。

写 redo log 的时候先写在 log buffer 中，再写入磁盘上的 redo 日志文件。日志空间循环使用。

undo log 用于事务回滚或者系统崩溃时撤销未提交事务所做的更改，且支持 MVCC 机制，用于并发事务执行时提供一定的隔离性。

## 什么是 binlog？

binlog 是位于**MySQL 服务层**的日志，适用于所有存储引擎。

开启 binlog 后，InnoDB 事务中的更新会生成相应的 binlog 事件。事务提交的时候，会把这些产生的 binlog 日志统一写入 binlog 文件。

主要用来做主从复制，也可以配合备份恢复数据。

## binlog 日志是什么结构的？

通过追加写的方式写入

## binlog 日志记录了什么？

binlog 主要记录表结构修改和数据变更。

对于不修改数据的普通查询，不会记录。

日志文件达到大小限制后，会切换到新文件继续写。旧文件可以按保留策略清理。 [MySQL 手册 · 二进制日志](https://dev.mysql.com/doc/refman/8.0/en/binary-log.html)

## InnoDB 一次更新事务的过程

![一条 UPDATE 语句的执行过程与两阶段提交](images/update.png)

首先，先去 Buffer Pool 读取数据，没有的话把数据读取到 Buffer Pool 中。

然后，生成一条 undo log 日志，记录这次修改的反向操作。

> 记录 undo log 日志的作用: 用于保证事务的原子性，用于事务回滚。

然后更新 Buffer Pool 中的数据行。

**具体更新了什么？**

行里的隐藏字段 `DB_ROLL_PTR` 指向相应的 undo log 记录，沿着它可以找到上一个版本，形成版本链。

同时把 `DB_TRX_ID` 更新为当前事务 ID。

数据页的修改也会产生 redo log，先写入 log buffer。

同时也会把事务提交信息记录到 binlog 日志中。

## 为什么要用 redo log？

redo log 日志是用来保证持久性的。

> 能不能举例解释一下为什么 redo log 日志能够保证持久性：

- 通过 redo log 日志，可以把磁盘的随机 IO 变为顺序 IO
- 事务提交时，不需要把脏页同步刷回磁盘，后台线程可以异步刷回。
- 如果宕机时脏页还没有落盘，可以通过已经持久化的 redo log 来回放修改，从而保证持久性。

## 为什么要把事务提交信息记录到 binlog 中？

binlog 是服务层的日志。 用于实现 MySQL 数据备份，数据复制等操作。

## 事务的两阶段提交

两阶段提交是为了让 redo log 和 binlog 的状态保持逻辑上的一致。

如果采用先写 redo log 再写 binlog 中途重启，可能导致数据持久化了，但是 binlog 没有这条数据，基于 binlog 做同步或者备份的时候，就会发生问题。

如果先写 binlog 再写 redo log 也是同样的道理。binlog 会多记录出一条日志，后续备份等情况会导致和原库不一致。

开启 binlog 时，可以把提交过程概括成三步：InnoDB 进入 prepare 阶段，Server 写入 binlog，最后 InnoDB 完成 commit。
