# M02-L08：练习：数值转换、类型转换与字符串解析

## 练习一：先预测

预测 300u16 as u8、u8::try_from(300u16) 和负数转换。

## 练习二：实现

写出检查 u8 值域的函数，保留失败结果。

## 练习三：边界

测试非法文本、超范围文本、NaN、无穷大和 f32 精度损失。

## 参考答案

as 得到 44，TryFrom 返回 Err；负数转无符号值需要明确契约。文本语法及范围错误应保留区分。

## 自查清单

- 先预测后执行，并保留通过与失败的独立断言。

## 来源

- [配套可执行证据](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m02_bindings.rs)
