# M07-L13 练习：借用转换契约：AsRef、AsMut、Borrow 与 BorrowMut

## 练习一：先预测

为什么 `AsRef<str>` 不保证 `Borrow<str>`？按值接受 String 后谁拥有它？

## 练习二：实现

实现泛型文本字节计数与首字节清零。

## 练习三：边界

测试空数组、Unicode、缺失 Borrow 实现与局部引用逃逸。解释大小写不敏感键不能使用原始 str 的原因。

## 参考答案

AsRef/AsMut 表达视图，Borrow/BorrowMut 额外表达等价性；是否移动由参数形状决定，借用不能延长来源生命周期。 测试空输入和 UTF-8 字节长度；身份语义不一致时不得添加 Borrow。

## 自查清单

- 先预测再运行；保留行为断言和预期编译错误。

## 来源

- [配套验证](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m07_borrow_traits.rs)
