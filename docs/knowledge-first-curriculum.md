# Knowledge-first curriculum / 知识优先课程体系

## 教材目标

rust.path 是系统化 Rust 教材，而不是按交付物推进的工程训练营。知识本身决定阅读顺序、章节数量、讲解深度。正文要能够独立充当查询资料；示例用于证实定义、规则与边界，练习用于检查理解，项目用于综合应用。

## 目标知识架构（后续分阶段迁移，不等于已经发布）

| 篇 | 主要章节与顺序 |
| --- | --- |
| 语言基础 | Rust 定位与工具链 → 程序结构 → 绑定与类型 → 运算/转换 → 表达式 → 函数 → 控制流 → 元组/数组 |
| 所有权与内存 | 内存与资源管理 → 归属/析构 → Move → Copy/Clone → 引用/借用/NLL → 切片与字符串 → 生命周期 |
| 数据与状态 | 结构体/方法 → 枚举/模式 → Option/Result 基础 → 模块与可见性 |
| 类型系统 | 泛型 → Trait/关联类型 → impl Trait → dyn Trait/分发 → From/TryFrom 与领域约束 |
| 标准库 | 集合 → 闭包 → Iterator → 字符串处理 → 错误传播与错误类型 |
| 高级资源管理 | Box → Rc/Arc → Cell/RefCell → Weak → Cow、Deref 与资源模式 |
| 并发与异步 | 线程 → Send/Sync → 锁与通道 → Future → Pin → Tokio → 取消与关闭 |
| 高级语言 | 宏 → 高级 Trait/生命周期 → Unsafe → FFI |
| 工程化 | Cargo workspace → 测试 → 日志诊断 → 性能 → 安全 → 发布 |
| 专业方向 | CLI、Web、数据、桌面、网络、Agent 基础设施；以独立项目验证 |

上述篇章不是硬性线性表：结构体、Option、简单 Box 等可在依赖它们的章节前先讲必要基础，深入内容再归入主章节。不能为保持目录整齐而隐瞒前置知识。Result 基础必须早于 TryFrom，闭包和迭代器应先于依赖它们的动态分发例子。按知识节点进行实际排序。

## 正文编辑准则（覆盖旧的场景优先约定）

- 标题描述明确的语言知识，开篇直接说明定义、问题或机制，不要求虚构产品故事。知识前置关系不等于上一课交付物。
- 每个知识点只设一个主讲位置：概念 → 规则和语义 → 必要的正例/反例 → 边界 → 应用取舍。顺序可随主题调整；不要求每节同样数量的标题或例子。
- 每段代码说明要证明的单一事实。使用最小示例；编译失败必须明确标注，不能伪装成可运行代码。避免罗列 Example 1/2/3。未讲解的语法必须有必要性和明确的预告或链接。
- Java/Go 对比只在确实存在认知差异时出现。图示必须区分抽象语义与物理实现，不能推断未测量的性能。
- 练习、实验、独立检查和完整验收证据放在正文之后或独立资源中；保留既有可验证的代码围栏、样例、测试、ZIP 和练习契约。
- 双语正文拥有相同的知识解释深度和代码证据；不把英文变成示例目录或中文的摘要。保留课程 ID、既有发布清单和学习进度键。
- 不再通过固定标题、段落长度或工程交付物来判定已迁移理论章的质量。改用知识主线、必要前置、语义精确性、正反例、可验证证据和双语完整性；旧课程仍使用旧门禁直至逐章迁移。

## 机器可读知识图

[knowledge-map.json](../content/curriculum/knowledge-map.json) 将已发布的 63 节理论课映射到主知识节点，将 18 节实践课单独建模。依赖边是知识依赖，不是强制相邻。topologicalOrder 采用通过直接依赖验证的教学顺序，并与发布清单中的理论课程顺序一致；稳定 ID 不再代表排序。knownGaps 保存已识别的有限预览及可选进阶主题；reviewAfter 是后续已发布节点，plannedTopics 记录仍需深入的内容，不能据此断言全部前置问题已解决。未来每章可继续细分知识点并添加深度等级、稳定链接和独立校验。

## 全局依赖审计与阅读导航

首轮理论正文迁移完成后，按实际主讲内容校准直接先修边；原有理论顺序满足当时的依赖边。首轮的 15 条已知前置事项区分有限预览和可选进阶，reviewAfter 指向已发布深入阅读，plannedTopics 标记尚待深入的知识，不伪造链接。阅读页面按图显示先修、后续依赖和实践。参见[知识覆盖审计](./knowledge-coverage-audit.md)。目录按知识图分类理论与实践，已审计模块的课节 ID 由发布清单生成，不再依赖固定六节；未审计模块保留规划占位。现有路由与进度不变。实际拆章已发布 M02-L07、M02-L08 和 M02-L09，按 L01 → L07 → L08 → L02 → L09 的顺序阅读。L02 聚焦表达式、块与作用域，L09 独立讲解函数接口、调用、返回和递归边界。保留 L01 原标题与两处小节入口，两个原有转换代码块移入 L08 并同步验证；旧实践记录保持。M03-L07、L08 置于枚举和 Option/Result 之间，分别建立模式语法与匹配控制流；原枚举课的最小示例保留。其余章节和历史锚点仍需逐批审计。

## 迁移与验收

1. 第一批：M04-L01—L04 中英文正文按知识重写，L05/L06 仍是独立实验与检查。保留原代码块、可执行证据及练习契约。现有路由与进度不变。
2. 第二批（已完成）：M05-L01—L04 重写共享/独占访问、NLL、切片/UTF-8 与 API 设计。
3. 第三批（已完成）：M06-L01—L04 重写引用有效性、函数生命周期参数、省略、借用结构体、拥有型返回与 'static 类型约束，形成 M04→M05→M06 的语言机制主线。后续处理基础/数据类型、类型系统与错误基础，优先解决 Result、TryFrom、Box、集合/迭代器的依赖错序。
4. 第四批（已完成）：M01-L01—L04 重写语言模型、工具链与 Edition、构建诊断、工程质量基础；M02-L01—L04 重写绑定与标量类型、运算/溢出、表达式与函数、控制流、元组/数组及模式匹配。
5. 第五批（已完成）：M03-L01—L04 重写结构体、枚举、模式、Option/Result 基础与模块可见性。M03-L03 先建立 Result 及 ? 的最小语义，TryFrom 不再依赖完整 M09 错误传播章节；M09 仍保留系统讲解。
6. 第六批（已完成）：M07-L01—L04 重写类型参数与约束、Trait 与关联类型、静态/动态分发、dyn compatibility 及转换契约。动态分发先用 &dyn Trait 与直接调用讲清机制，原有 Box/Vec/闭包/迭代器和 async 反例改为明确可跳过的进阶预览；From/TryFrom 衔接 M03 的 Result 基础。
7. 第七批（已完成）：M08-L01—L04 重写集合表示与访问、闭包捕获与 Fn 能力、Iterator/IntoIterator 协议和所有权、适配器/消费者及惰性；M09-L01—L04 在 Option/Result 基础上重写错误传播、转换、结构化错误与来源链、库/应用边界、panic 与恢复策略。36 节双语理论正文全部完成首轮迁移，18 节实践保持独立。
8. 第八批（已完成）：校准知识依赖，提供关联导航，解除目录层固定六节限制。
9. 第九批 A：将 M02 运算、溢出和数值转换独立拆章，发布清单决定阅读顺序；发布总数为 56（38 理论、18 实践），自动化检查依照清单覆盖新旧课节，保留原始工程连续性数据供实践使用。
10. 第九批 B：将 M02-L02 中函数接口独立为 L09；保留原小节入口，迁移原函数围栏并增加块作用域和函数返回边界验证。现有 57 节（39 理论、18 实践）。
11. 第九批 C：M03-L07 独立讲解模式语法、解构、可反驳性与绑定；M03-L08 独立讲解匹配控制流、守卫、穷尽性与 Edition 2024 let chains。原枚举课保留最小匹配示例及旧小节入口，所有权相关规则作为有边界的预览。现有 59 节（41 理论、18 实践）。
12. 第九批 D：新增 M05-L07 重借用和两阶段借用、M05-L08 不相交借用和模式所有权，置于 NLL 和字符串切片之间；补充安全拆分、替换与取值契约及双语正反例。现有 61 节（43 理论、18 实践）。
13. 第九批 E：M05-L03 精确化 String/str/&str 表示，M05-L09 独立讲解长度、容量、Unicode、切片边界、文本查询编辑与编码验证；将 L03 原三段 tilde Rust 围栏改为同内容 backtick 围栏并纳入编译/预期失败门禁。Trait 转换和 Cow 作为有明确后续位置的预览。现有 62 节（44 理论、18 实践）。
14. 第九批 F：M06-L07 outlives 及类型生命周期约束、M06-L08 子类型及 variance，位于函数生命周期与借用结构体之间，关联重借用与后续 Trait 主题。现有 64 节（46 理论、18 实践）。
15. 第九批 G：M07-L07 泛型参数、const 泛型与 Sized；M07-L08 关联类型、关联常量与 GAT。保留基础 Trait 示例，明确关联类型投影与借出视图约束。现有 66 节（48 理论、18 实践）。
16. 第九批 H：M07-L09 Trait 一致性、孤儿规则、父 Trait 与 blanket impl；M07-L10 静态分发、APIT/RPIT 与 Edition 2024 精确捕获。保留 L03 的动态分发对照与锚点，回归测试支持 L10 及后续双位数章节。现有 68 节（50 理论、18 实践）。
17. 第九批 I：M07-L11 动态对象、兼容性与向上转换；M07-L12 对象生命周期与 HRTB。保留 L03 原示例，补充关联项限制和借用对象/高阶调用的编译边界。现有 70 节（52 理论、18 实践）。
18. 第九批 J：M07-L13 借用转换与等价键契约，M07-L14 Deref/DerefMut、强制转换与方法查找。保留 L04 及 M05、M08 原示例，补充双语练习、正反例和知识依赖。现有 72 节（54 理论、18 实践）。
19. 第九批 K：M07-L15 比较、排序与哈希契约，M07-L16 ToOwned、Clone 与 Cow；保留 M06 原实践，补充双语练习、法律测试与编译反例。现有 74 节（56 理论、18 实践）。
20. 第九批 L：M07-L17 Default、Debug、Display、ToString 及 derive 边界；L04 深化转换方向、blanket impl、Infallible、FromStr 与借用解析。现有 75 节（57 理论、18 实践）。
21. 第十批 A：M08-L07 序列集合容量与所有权、VecDeque；L08 映射与集合的借用查询、Entry 和有序访问。保留 L01 及原实践，现有 77 节（59 理论、18 实践）。
22. 第十批 B：M08-L09 精确捕获、返回闭包和回调表示；L10 自定义迭代器、状态推进及耗尽契约。保留 L02/L03 原始证据，现有 79 节（61 理论、18 实践）。
23. 第十批 C：M08-L11 适配器组合、短路消费与可失败迭代；保留 L04 原始证据，现有 80 节（62 理论、18 实践）。
24. 第十一批 A：M09-L07 独立讲解 Option/Result 转换、组合、求值和借用，置于 L01 之前；现有 81 节（63 理论、18 实践）。L01 深化返回边界与残差，L02 深化多层来源链与对象生命周期，L03 深化公开错误 API 及重试边界，L04 增加 unwind/abort 独立进程验证。现有实验及旧课节 ID 保持不变。
19. 逐章核验：前置知识可解释、标题语义明确、例子服务知识、正反例正确、原有验证不丢失、双语同等完整。运行 pnpm test、pnpm build、pnpm content:validate-public、node scripts/verify-lesson-drills.mjs 以及既有代码围栏/实验验证。

## English editorial contract

The language knowledge is the spine; examples are supporting evidence, practice verifies understanding, and projects integrate skills. Organize by semantic prerequisites rather than artifacts from the previous lesson. Definitions, rules, mechanisms, boundary cases and trade-offs determine the headings. Do not require a fictional scenario, fixed paragraph count, or fixed lesson count. Explicitly identify necessary previews. Preserve published IDs, local exercises, runnable and compile-fail samples, source links, and equivalent bilingual teaching depth. The release manifest defines teaching order independently of stable IDs; the knowledge graph validates its theoretical prerequisites.
