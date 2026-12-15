# M06-L07 练习：生命周期约束、Outlives 与重借用关系

## 练习一：先预测

判断 'a: 'b 的方向，并说明它是否要求严格更长。

## 练习二：实现

实现具有两个生命周期的引用缩短函数，以及独占引用的短期重借用。

## 练习三：边界

删除必要约束并记录诊断；比较 T: 'a 和具体值析构时间。

## 参考答案

'a 必须覆盖 'b，允许相同区域；T: 'a 不阻止提前析构。借用源必须有效，子借用结束后才恢复冲突访问。

## 自查清单

- 分开记录正确行为和预期编译失败。

## 来源

- [配套证据](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m06.rs)
