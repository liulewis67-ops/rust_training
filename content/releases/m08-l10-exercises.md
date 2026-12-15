# M08-L10 练习：Iterator 实现、状态推进与耗尽契约

## 练习一：先预测

next 返回 None 后能否再返回 Some？size_hint 与 len 有何区别？

## 练习二：实现

实现从 3 到 1 的倒计时，使用 next、by_ref、take 和 collect 验证剩余状态。

## 练习三：边界

验证零项、非融合迭代器、双端交替推进及消费后的 E0382。

## 参考答案

一般 Iterator 可恢复 Some；fuse 保证永久 None。size_hint 是上下界，ExactSizeIterator 的 len 是确切剩余长度；by_ref 保留底层迭代器但不会重置状态。

## 自查清单

- 解释接收者、生命周期及可观察行为；区分编译诊断与运行断言。

## 来源

- [配套验证](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m08_protocols.rs)
