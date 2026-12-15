# M07-L15 练习：比较与哈希契约：PartialEq、Eq、PartialOrd、Ord、Hash

## 练习一：先预测

为什么 f64 不满足 Ord？为什么哈希碰撞不是错误？

## 练习二：实现

实现 id-only 身份的记录，测试相等、排序及哈希。对比字段声明顺序的派生排序。

## 练习三：边界

仅改变 cmp 的身份投影，确认法律被违反；覆盖 NaN、正负零及缺失键。

## 参考答案

Ord 要求全序并与 Eq/PartialOrd 一致；NaN 破坏自反性。相等值哈希必须相同，不等值允许碰撞。三个实现必须使用一致身份字段。

## 自查清单

- 验证关系法律与边界，不仅检查编译通过。

## 来源

- [配套验证](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m07_value_traits.rs)
