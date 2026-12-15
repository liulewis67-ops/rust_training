# M07-L07 练习：泛型参数、const 泛型与 Sized

## 练习一：先预测

判断 Buffer<u8, 3> 与 Buffer<u8, 4> 是否同一类型；解释 ?Sized。

## 练习二：实现

实现 const 长度容器和条件 Copy 查询；测试 N=0 及 String。

## 练习三：边界

故意传入不匹配的数组长度，并尝试泛型长度 N+1，记录稳定 Rust 诊断。

## 参考答案

两种长度是不同类型；?Sized 放宽默认约束，不排斥 Sized 类型。空数组 first 返回 None；稳定类型级泛型算术有额外限制。

## 自查清单

- 分开记录正确行为与预期编译失败。

## 来源

- [配套验证](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m07_generics.rs)
