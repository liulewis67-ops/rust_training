# M07-L12 练习：对象生命周期与高阶 Trait 约束

## 练习一：先预测

展开 &'a dyn Text、Box<dyn Text>、&'a Box<dyn Text> 的默认界限。

## 练习二：实现

实现返回 Box<dyn Text + 'a> 的借用视图，并用 for<'a> 约束接受局部输入。

## 练习三：边界

省略对象界限或将高阶约束变成普通外层生命周期参数，记录诊断。

## 参考答案

直接引用通常给出 'a，Box 类型位置默认 'static，外层引用不改变内层 Box 默认值。HRTB 对每个绑定生命周期成立。

## 自查清单

- 分开记录正确行为与预期编译错误。

## 来源

- [配套验证](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m07_dispatch.rs)
