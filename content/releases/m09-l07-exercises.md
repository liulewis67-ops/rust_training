# M09-L07 练习：Option 与 Result 组合

## 练习一：先预测

说明 None、Some(Ok(5))、Some(Err("bad")) 各自 transpose 后的值。

## 练习二：实现

编写返回 Result<Option<u32>, ParseIntError> 的可选数字解析函数，保留非法输入原因。

## 练习三：边界

用 Cell 记录默认值构造次数，比较 unwrap_or 和 unwrap_or_else；再用 as_ref 保留 String 的所有权。

## 参考答案

三种结果依次为 Ok(None)、Ok(Some(5))、Err("bad")。使用 raw.map(str::parse::<u32>).transpose()。unwrap_or 的实参总会求值，unwrap_or_else 只在 None 时运行闭包体。as_ref 产生 Option<&String>，不消费拥有者。

## 自查清单

- 能区分缺失、失败、信息丢弃与恢复。

## 来源

- [Option](https://doc.rust-lang.org/std/option/enum.Option.html)
- [Result](https://doc.rust-lang.org/std/result/enum.Result.html)
- [Executable contracts](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m09_composition.rs)
