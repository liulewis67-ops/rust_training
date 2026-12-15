# M07-L10 练习：静态分发、impl Trait 与生命周期捕获

## 练习一：先预测

比较 fn f(a: impl Display, b: impl Display) 与共享 T 的版本。

## 练习二：实现

实现返回 impl Display 的函数，再用 use<> 表达不借用输入的 usize 结果。

## 练习三：边界

故意返回两种具体类型，或在 Edition 2024 默认捕获后释放输入，观察 E0308 与 E0597。

## 参考答案

两个 APIT 参数独立，共享 T 约束两者同类型。RPIT 必须有统一隐藏类型；use<> 可排除不需要的捕获，但不能隐藏真实借用。

## 自查清单

- 分开记录正确行为与预期编译错误。

## 来源

- [配套验证](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m07_dispatch.rs)
