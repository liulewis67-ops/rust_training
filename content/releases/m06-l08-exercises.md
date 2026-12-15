# M06-L08 练习：生命周期子类型与 Variance

## 练习一：先预测

判断 &'a T、&'a mut T 对生命周期和 T 的 variance。

## 练习二：实现

定义共享引用视图，并用较长来源满足较短需求。

## 练习三：边界

尝试将局部引用存入静态引用槽，记录 E0597 后改为 String。

## 参考答案

两种引用对外层生命周期协变；共享引用对 T 协变，独占引用对 T 不变。拥有型 String 不携带对局部文本的借用。

## 自查清单

- 分开记录正确行为和预期编译失败。

## 来源

- [配套证据](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m06.rs)
