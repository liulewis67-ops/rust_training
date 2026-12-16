# 知识覆盖矩阵与可执行证据 / Curriculum coverage and evidence

## 数据权威与边界

- 发布清单决定已发布课程与阅读顺序；knowledge-map.json 决定主知识节点、课节依赖、实践和预览，不复制这些关系。
- lesson-evidence.json 是逐课配套源码与测试过滤器的唯一映射，由现有双语链接测试和报告共同使用。源码链接存在并不等于每个知识点都被独立测试。
- topic-index.json 首批对 M09 的五节理论课做细粒度索引，使用稳定 topic ID、双语章节标题、教学深度类别和相关围栏序号。其他模块的逐课主知识节点及双语标题清单自动提取，标记为 lesson-indexed；未做语义审计的标题不是已审核知识点。
- foundation / mechanism / boundary 是教学目的分类，不是学生能力等级，也不是知识正确性或完整性的自动证明。围栏引用只说明相关可执行证据；空围栏列表代表该点未登记直接证据。进阶缺口和预览保留在 knowledge-map.json。
- 课程、配套 Rust 测试、Markdown 围栏、starter/reference、变异测试是不同统计口径，禁止相加为一个“覆盖率”。预期失败、运行 panic、空白断言模板与真正成功执行分别记录。

## 生成与验收

本地查看静态知识清单（不执行验证）：

```sh
python3 scripts/curriculum-evidence.py inventory
python3 scripts/test-curriculum-evidence.py
```

Quality 使用同一批原有检查命令，由记录器同步运行并保留原始输出和退出状态；最终报告必须拥有本次 checkout 和 CI run/attempt 的全部成功记录，否则拒绝生成成功报告。没有重新执行一遍耗时测试。报告使用现有测试输出及已验证的 mutation summary.json，而非硬编码通过数量。报告生成后在 GitHub Actions 的 curriculum-evidence artifact 查看：

| 文件 | 用途 |
| --- | --- |
| inventory.json | 发布顺序、课节主知识、先修、双语标题、配套源码、预览与 M09 细粒度索引 |
| coverage.md | 逐课 Markdown 矩阵及 M09 主题索引 |
| summary.json | 当前提交、运行 ID/attempt、实际计数、按课节的正文围栏与步骤状态 |
| summary.md | 人类可读的实际质量统计 |
| checks/ | 各命令的实际输出、退出状态和来源标识 |

正文解析同时识别 backtick 和 tilde Rust 围栏，并检查中英内容一致；报告按课节比对原有两套编译脚本的实测计数。M05-L04、M08-L01～L04 的原 tilde Rust 代码改用 backtick，保留代码内容及预期失败，避免无声遗漏。若新围栏遗漏在验证器之外，报告会失败。代码围栏序号仍受正文顺序影响；新增或重排时需重新审核细粒度映射。历史审计文档只记录当时的结论，当前数字以具体提交的 CI 产物为准。

## 后续治理

按 M07 → M08 → M01–M06 扩充真正经过审阅的细粒度知识条目；待知识节点具有足够明确的语义边界后再增加 topic 级依赖。学习进度保持现有 ID，阅读完成与实验/知识掌握不混淆，不在本阶段重写网站 UI。

## English summary

The manifest and graph are authoritative for released lessons and lesson-level dependencies. The evidence map is shared by link tests and generated reports. M09 is the first editorial topic-index pilot, not a claim of exhaustive Rust coverage. CI executes the existing checks once, records actual outputs and exit codes, and requires complete same-run evidence before publishing a success summary. Rust fence inventory handles both delimiter styles and must match measured per-lesson counts. Distinguish companion tests, inline cases, intentional failures and selected mutations; no single combined mastery percentage is implied.
