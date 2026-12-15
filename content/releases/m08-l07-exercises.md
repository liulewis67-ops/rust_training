# M08-L07 练习：序列集合：Vec 的容量、所有权与 VecDeque

## 练习一：先预测

为什么 with_capacity(10) 不允许直接访问下标 0？swap_remove 何时可替代 remove？

## 练习二：实现

验证 reserve 的额外容量契约、clear 的容量行为及双端队列的逻辑顺序。

## 练习三：边界

测试空序列、容量溢出、无须重新分配时仍冲突的借用，以及删除是否保留顺序。

## 参考答案

容量不是长度；reserve 以 len + additional 为目标；clear 不自动缩容。remove 保序，swap_remove 不保序。借用冲突来自权限而非本次是否重新分配。VecDeque 的逻辑顺序可以跨两个物理切片。

## 自查清单

- 分别验证所有权、顺序及失败，不断言实现相关的容量或哈希遍历顺序。

## 来源

- [配套验证](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m08_collection_contracts.rs)
