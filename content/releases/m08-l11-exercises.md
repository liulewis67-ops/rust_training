# M08-L11 练习：迭代适配器组合、短路消费与可失败迭代

## 练习一：先预测

对 [1, 2, 0, 3] 执行 take_while 后再次读取上游，说明为什么得到 3 而不是 0。

## 练习二：实现

分别实现忽略非法文本的 filter_map 与返回首个解析错误的 Result collect，记录实际访问项。

## 练习三：边界

使用 try_fold 对非负 i32 进行受检查求和；验证空输入、负值和溢出，失败后读取剩余项。

## 参考答案

take_while 已读取失败项；Result collect 在第一个 Err 停止但不会回滚副作用；try_fold 的失败项已消费，空输入返回成功的初始值。checked_add 将溢出显式映射为错误。

## 自查清单

- 区分失败、缺失、丢弃与剩余状态。

## 来源

- [配套验证](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m08_adapters.rs)
