# M05-L07 练习：重借用、引用传递与两阶段借用

## 练习一：先预测

判断 increment(parent)、identity(parent)、identity(&mut *parent) 是否移动引用。

## 练习二：实现

实现两个连续重借用，再从同一 parent 派生共享引用并在最后读取之后修改。

## 练习三：边界

制造重叠子借用及显式 &mut 后读取的反例，记录 E0499、E0502。

## 参考答案

明确 &mut 形参可重借用；泛型按值参数可能移动原引用；显式 &mut *parent 可重借用。子借用最后使用结束后才允许冲突访问。

## 自查清单

- 先预测再运行，分别保存行为断言与预期编译错误。

## 来源

- [配套证据](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m05.rs)
