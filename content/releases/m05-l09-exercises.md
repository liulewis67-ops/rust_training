# M05-L09 练习：字符串与切片的常用 API、编码与边界

## 练习一：先预测

预测 "a中é" 的字节长度、标量数量、每个标量起始字节位置；比较 "é" 与 "e\u{301}" 的长度和相等结果。

## 练习二：实现

实现 `fn pair(input: &str) -> Option<(&str, &str)>`，在首次冒号处分隔经 trim 的文本。验证 "a:b:c"、":"、"" 和 "abc"。

## 练习三：边界

检查 get(6..6)、get(7..7)、get(2..4)、get(4..1) 在 "a中é" 上的结果。对无效 UTF-8 字节比较 from_utf8、String::from_utf8 和 from_utf8_lossy；解释何时允许丢失原始字节。

## 参考答案

"a中é" 为六字节、三个标量值，起始位置为 0、1、4；预组合 é 为两字节一个标量，组合形式三字节两个标量，不自动相等。pair 可直接返回 input.trim().split_once(':')，依次得到 Some(("a","b:c"))、Some(("",""))、None、None。末尾空切片合法，其余三个范围非法；严格 UTF-8 验证失败，lossy 产生替代字符。

## 自查清单

- 区分返回借用与分配拥有型值。
- 保留无效范围与编码错误的独立断言。

## 来源

- [可执行验证](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m05_utf8.rs)
