# rust.path

面向开发者的免费开源 Rust 技术书。正文在浏览器中阅读，代码练习和项目在你的电脑上完成；网站不要求注册，也不提供在线运行服务。

## 开始学习

```sh
pnpm install
pnpm dev
```

需要 Node.js `22.19.x` 和 `pnpm@11.1.3`。打开终端显示的本地地址就是本书目录，按篇、章、节开始阅读，再按各节说明复制代码或下载项目模板，用本机 Rust 工具链运行和测试。

## 构建

```sh
pnpm build
pnpm preview
```

构建产物输出到 `dist/`。`pnpm build` 默认用于网站根路径；GitHub Pages 项目站构建需要设置 `PAGES_BASE_PATH=/rust_training/`。

## 学习记录

阅读位置、练习和完成标记可保存在当前浏览器的 `localStorage`。这些记录不会上传到服务器，也不会跨设备同步。浏览器禁用本地存储时，正文仍可阅读，但刷新后进度不会保留。

## 本书的知识主线

当前已发布第一卷《Rust 语言基础》，共 3 篇、9 章。正文以 Rust 语言知识及其前置依赖组织，示例用于解释与验证，章末实践用于综合运用，不再要求前一节的工程产物成为下一节的先修条件。M01–M09 的六十二节理论课采用知识优先规范，十八节实践课独立保留；原有课程 ID 不变，已开始全局依赖审计，并在阅读页提供知识关联导航。参见[知识覆盖审计](./docs/knowledge-coverage-audit.md)；已发布模块的目录按真实清单生成，理论与实践分组显示；M02 已独立拆出运算、数值转换及函数接口三节理论；按 L01 → L07 → L08 → L02 → L09 的顺序阅读，原 L01、L02 的相关小节锚点保留。M03 已新增模式语法和匹配控制流两节理论，保留原枚举章节入口。M05 新增重借用、两阶段借用、不相交借用和模式所有权两节理论，衔接 M03–M04 与生命周期。M05-L09 独立讲解字符串与切片 API、编码验证和边界；借用转换与解引用由 M07-L13/L14 主讲，ToOwned 与 Cow 由 M07-L16 主讲。M06 新增 outlives 与 variance 两节理论。M07 新增泛型参数与关联项/GAT 两节理论。M07-L09 深化 Trait 实现一致性，L10 独立讲解静态分发与 RPIT 捕获；课程验证支持两位数课号。M07-L11、L12 独立深化动态兼容性、向上转换、对象生命周期与 HRTB。M07-L13、L14 深化 AsRef/AsMut/Borrow/BorrowMut 与 Deref/DerefMut、coercion、方法查找；M07-L15 深化比较/哈希法律，L16 深化 ToOwned、Clone 与 Cow；L17 深化 Default、Debug、Display、ToString 与 derive 约束，L04 补足 From/Into、TryFrom/TryInto 与 FromStr 契约。M08-L07、L08 独立讲解序列集合容量、所有权、双端队列及映射集合的借用查询、Entry 和有序访问。M08-L09、L10 深入闭包精确捕获、回调表示、自定义迭代器及耗尽契约。M08-L11 讲解适配器组合、短路消费及可失败迭代。其他章节拆分与历史锚点审计继续进行。参见[知识优先课程体系](./docs/knowledge-first-curriculum.md)和[机器可读知识图](./content/curriculum/knowledge-map.json)。M10 仍为未发布规划。

## 已验证的课程示例

为 M01–M09 各选取一节代表性课程，提供可运行的正例测试和独立的预期编译失败案例。可在仓库根目录执行：

```sh
node scripts/verify-lesson-drills.mjs
```

该命令会运行九个模块的 Rust 单元测试，并验证 E0308、E0004、E0382、E0502、E0106、E0053 六种编译器诊断。课程说明和进阶练习见[可验证示例工程](./content/samples/verified-lesson-drills/README.md)。预期编译失败属于教学反例，不是可以直接运行的应用代码。

## 本书与贡献

已发布正文覆盖 Rust 语言基础。后续卷规划包括 CLI、并发与异步、Axum、数据、安全和交付；目录里的规划和草稿不代表这些内容已经写成。遇到术语、示例、命令或环境问题，请通过 GitHub Issues 报告章节、相关文件及复现步骤；欢迎先阅读现有内容，再通过 Pull Request 改进正文。

软件代码使用 [MIT License](./LICENSE)，原创课程与文档内容使用 [CC BY 4.0](./CONTENT-LICENSE.md)。第三方材料保留其原有许可；网站运行时依赖及 Tailwind 预置样式的许可文本见[第三方许可清单](./public/third-party-notices.txt)。请按[贡献指南](./CONTRIBUTING.md)记录来源并提交内容。
