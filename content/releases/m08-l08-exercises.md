# M08-L08 练习：映射与集合：借用查询、Entry 与有序访问

## 练习一：先预测

比较 get、insert、remove_entry 的输入与输出所有权；为什么 or_insert 和 or_insert_with 不等价？

## 练习二：实现

实现借用键查询和 Entry 初始化，验证重复键、缺失键和延迟初始化。再用 BTreeMap 做闭区间查询。

## 练习三：边界

检查仍活跃的 get 借用与 insert 冲突，验证集合重复成员、空集合和有序交集；不得依赖 HashMap 遍历顺序。

## 参考答案

get 借用键和集合、返回值借自集合；insert 取得拥有型键值并返回旧值；remove_entry 转移存储键值。Entry 的 or_insert_with 仅空缺调用初始化函数。BTreeMap/BTreeSet 有序，HashMap/HashSet 不保证遍历顺序。

## 自查清单

- 分别验证所有权、顺序及失败，不断言实现相关的容量或哈希遍历顺序。

## 来源

- [配套验证](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m08_collection_contracts.rs)
