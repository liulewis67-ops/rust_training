# M05-L08 练习：不相交借用、切片拆分与模式所有权

## 练习一：先预测

比较借用两个字段与两个索引的编译结果，解释 split_at_mut(0) 和 split_at_mut(len)。

## 练习二：实现

用 split_at_mut 修改左右两部分；用 replace 取出 String。

## 练习三：边界

检查空切片与超界 checked 拆分，并验证混合移动和 ref 模式的字段可用性。

## 参考答案

不同字段可证明不相交，普通索引不一般地证明；checked 超界返回 None。replace 保持原位置初始化；部分移动后不能使用整个值。

## 自查清单

- 先预测再运行，分别保存行为断言与预期编译错误。

## 来源

- [配套证据](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m05.rs)
