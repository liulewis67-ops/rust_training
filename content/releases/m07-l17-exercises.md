# M07-L17 练习：常用 Trait 契约：Default、Debug、Display 与 ToString

## 练习一：先预测

判断一个仅允许非零编号的类型是否应有 Default；为什么 Debug 不等于 Display？

## 练习二：实现

为泛型空槽手写无多余约束的 Default，定义一个具有明确文本契约的 Display。

## 练习三：边界

测试无 Default 元素、枚举缺省分支、敏感字段脱敏和 Debug-only 类型不能使用 {} 的 E0277。

## 参考答案

没有合理领域缺省值时不应强行实现 Default。手写泛型 Default 可在不要求 T: Default 时构造 None。实现 Display 即可得到 ToString；仅有 Debug 不够。脱敏应检验标志和秘密不出现，不应依赖派生 Debug 的完整格式。

## 自查清单

- 区分类型检查、领域有效性及格式化行为。

## 来源

- [配套验证](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m07_formatting.rs)
