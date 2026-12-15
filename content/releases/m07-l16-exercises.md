# M07-L16 练习：拥有型转换：ToOwned、Clone 与 Cow

## 练习一：先预测

`Clone::clone(&view)` 与 `ToOwned::to_owned(view)` 的 Self 与返回类型有何差异？

## 练习二：实现

实现只在包含 ASCII 空格时产生 Owned 的函数，测试借用分支及 to_mut/into_owned。

## 练习三：边界

验证空串、Unicode、局部借用逃逸；说明外层拥有为何不使内部引用变成 'static。

## 参考答案

Clone 在 Self 为 &str 时返回 &str；ToOwned 以 str 为 Self 得到 String。to_mut 必要时转换为 Owned；into_owned 直接移动 Owned 或转换 Borrowed。

## 自查清单

- 验证关系法律与边界，不仅检查编译通过。

## 来源

- [配套验证](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m07_value_traits.rs)
