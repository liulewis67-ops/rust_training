# M03-L07 练习：模式语法、解构与绑定

## 练习一：先预测

判断 (x,y)、Some(x)、[first,..,last] 在二元组、Option 和切片上的可反驳性。

## 练习二：实现

解构命名字段和数组剩余元素，使用 n @ 0..=9 与两个具有相同绑定的或模式。

## 练习三：边界

尝试普通 let 匹配 Some，以及 Edition 2024 的 let [ref name] = &values，记录拒绝原因。

## 参考答案

二元组解构不可反驳；Some 和切片首尾模式可反驳。普通 let 需 E0005；隐式引用匹配后不能显式 ref。改用 let [name] = &values。

## 自查清单

- 先预测再执行，分别保留正例断言和编译失败诊断。

## 来源

- [配套证据](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m03.rs)
