# M07-L14 练习：Deref、DerefMut、强制转换与方法查找

## 练习一：先预测

推导 `let x = &s` 与 `let x: &str = &s` 的类型，s 为 String；说明包装和目标同名方法的选择。

## 练习二：实现

实现 Target = [u8] 的包装，先提供 Deref，再独立加入 DerefMut，测试修改。

## 练习三：边界

移除 DerefMut，记录经 * 写入被拒绝；尝试把仅实现 Deref 的包装传给 AsRef 约束。

## 参考答案

Deref 选择一个透明目标，DerefMut 提供独占目标访问。*、coercion 与方法查找是不同机制，不改变来源拥有关系，也不自动生成其他 Trait 实现。 带类型标注的绑定提供 coercion 位置；包装方法可能优先匹配。绑定可变不等于实现 DerefMut。

## 自查清单

- 先预测再运行；保留行为断言和预期编译错误。

## 来源

- [配套验证](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m07_borrow_traits.rs)
