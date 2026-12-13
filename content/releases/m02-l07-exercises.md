# M02-L07：练习：运算符、数值计算与溢出策略

## 练习一：先预测

预测 255u8 加一的四种显式结果；说明普通运算与检查配置的关系。

## 练习二：实现

实现受检查和饱和两种加法，断言 0、254、255。

## 练习三：边界

解释 checked_shl(8) 与丢失高位的区别，并验证除零和 NaN。

## 参考答案

None、255、0、(0, true)；普通加法行为取决于检查设置。checked_shl 检查移位量，浮点 NaN 应用 is_nan 判断。

## 自查清单

- 先预测后执行，并保留通过与失败的独立断言。

## 来源

- [配套可执行证据](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m02_bindings.rs)
