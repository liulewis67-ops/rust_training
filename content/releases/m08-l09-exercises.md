# M08-L09 练习：闭包捕获精度、返回值与回调表示

## 练习一：先预测

move 捕获 &str 与 move 捕获 String 有何不同？同签名的不同闭包是否同类型？

## 练习二：实现

分别写无捕获 fn 指针、借用返回的 impl Fn 和借用 dyn Fn 回调，并验证行为。

## 练习三：边界

验证不相交字段捕获、E0373 局部借用逃逸及 E0308 不同匿名类型。

## 参考答案

精确捕获允许未捕获字段继续使用；move 引用仍受借用生命周期约束。fn 指针仅支持可转换的无捕获闭包；匿名类型不同，可用合适的显式表示统一。

## 自查清单

- 解释接收者、生命周期及可观察行为；区分编译诊断与运行断言。

## 来源

- [配套验证](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m08_protocols.rs)
