# M07-L09 练习：Trait 实现、一致性与孤儿规则

## 练习一：先预测

判断本地 Trait 与外部类型、外部 Trait 与本地类型、外部 Trait 与外部类型三种关系。

## 练习二：实现

定义带 Display 父 Trait 的本地 Trait，提供默认方法，再为本地包装类型实现。

## 练习三：边界

添加覆盖 u32 的 blanket impl 和具体 impl，记录 E0119；解释 E0210 的未覆盖参数。

## 参考答案

前两种通常允许，第三种通常拒绝；仍要检查重叠和完整孤儿规则。默认方法不自动建立父 Trait 实现，重叠不能靠声明顺序解决。

## 自查清单

- 分开记录正确行为与预期编译错误。

## 来源

- [配套验证](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m07.rs)
