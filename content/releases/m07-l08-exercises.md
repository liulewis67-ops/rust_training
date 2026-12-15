# M07-L08 练习：关联类型、关联常量与泛型关联类型

## 练习一：先预测

比较 Convert<T> 与带关联 Output 的 Trait 的实现关系。

## 练习二：实现

定义关联常量与关联类型，并实现返回借用视图的 GAT。

## 练习三：边界

省略必要 Self: 'a 界限，或让第一次 lend 的借用跨过第二次调用仍被使用。

## 参考答案

泛型 Trait 实参参与选择实现；关联类型由完整实现确定。借出视图约束由每次借用决定，不能同时重叠独占访问。

## 自查清单

- 分开记录正确行为与预期编译失败。

## 来源

- [配套验证](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m07.rs)
