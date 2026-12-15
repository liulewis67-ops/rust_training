# M07-L11 练习：Trait 对象、动态兼容性与向上转换

## 练习一：先预测

判断泛型方法、关联常量、普通关联类型和 GAT 的动态兼容性。

## 练习二：实现

实现父子 Trait，使用 &dyn 和 Box<dyn> 分别向上转换。

## 练习三：边界

删除 helper 的 Self: Sized，尝试创建对象并记录 E0038。

## 参考答案

普通关联类型可指定；关联常量和 GAT 不兼容。泛型 helper 若明确排除在对象调用外，Trait 可保持兼容。向上转换缩窄接口。

## 自查清单

- 分开记录正确行为与预期编译错误。

## 来源

- [配套验证](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m07_dispatch.rs)
