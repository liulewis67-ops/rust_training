# M03-L08 练习：模式匹配控制流、守卫与穷尽性

## 练习一：先预测

预测守卫失败、宽泛分支优先及 let chains 的短路行为。

## 练习二：实现

为 Option<i32> 写 if let、let-else 和 while let chains，断言零、正数、负数及 None。

## 练习三：边界

故意省去无守卫的覆盖分支，观察 E0004，再恢复完整覆盖。

## 参考答案

第一个模式及守卫均成功的分支执行；失败继续尝试。let-else 失败必须发散，let chains 中前一条件失败则不求值后续条件。

## 自查清单

- 先预测再执行，分别保留正例断言和编译失败诊断。

## 来源

- [配套证据](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m03.rs)
