# Geometric Transversals across Scales · Zenodo v3

[主版](../../../paper/geometric-transversals/geometric-transversals.pdf) · [完整版](../../../paper/geometric-transversals/geometric-transversals-expanded.pdf) · [引用说明](../../../docs/citation.md) · [历史版本构建](../README.md)

本版固定于 [d43c0e7](https://github.com/Astrmira/geometric-algorithms-and-complexity/tree/d43c0e72af850f99b67537f8270d08b9c2b48e9f22c6330d644d3c8df3c07e2e)，沿用 Xu Cao、Wenxuan Xiao、Wenrui Zhao 的署名顺序。直接下载的两份 PDF 与资料包内的两份 PDF 分别逐字节相同。两版均含 19 章、附录 A–D 和参考文献。

| 文件 | 内容 | SHA-256 |
|---|---|---|
| Geometric-Transversals-v3.pdf | 主版，291 页。Zenodo 默认预览 | `31ea5573f737d7b3c002456a86259abd945bcc4370f8d6d31171ba7f6c84027d` |
| Geometric-Transversals-v3-Expanded.pdf | 完整版，440 页，长推导在各章原位展开 | `545156e26c0fd5d0216ffa090066cee254614c170872876e2484526c44e61cc8` |
| Geometric-Transversals-v3-Materials.zip | 离线导读、两份 PDF、TeX、Lean、证书及复核程序 | `5ba14851039543f5f3fbbf75f1e19704896d92e44776694de12c3a61ba923e0a` |

## 版本范围

[声明表](../../../docs/results.md)区分定理、界、实例、计算机辅助证明和条件推论。[印刷页和 PDF 页](pages.tsv)分别从两个编译入口的标签与 PDF 目标取值，页码指向声明起始处。第 19 章定理 19.5 在主版印刷第 232 页和完整版印刷第 381 页，文件页码分别为 237 和 386。第 11 章有些定理的编号在两个版本中不同。

[输入清单](inputs.tsv)列明本版选用的 2,784 份输入及摘要。资料包另从[历史来源表](../sources.tsv)取回 45 个复算程序及辅助文件。28 点数据按原有抽取方式处理。复算清单保留原始摘要，部分程序统一 LF 后与历史清单核对。为便于离线阅读，Markdown 中缺少本地副本的相对路径改为指向锁定提交。两份原始证据档案按原字节保留。历史笔记由首版定位表标识。本版另附定理 19.5 的[中文证明](../../../notes/137_planar_undirected_half_charges.md)。分篇投稿材料、内部评阅、研究计划和构建缓存不入包。

## 从总仓构建

需 Python 3.11 或更高版本、PyMuPDF、Git 及取材提交的本地对象。输出路径须位于总仓外且尚不存在。构建过程读取锁定提交中的 PDF，不会覆盖原件。

~~~powershell
python -X utf8 -B publications/zenodo/v3/build.py --out ../geometric-transversals-v3
~~~

上传目录 `upload/` 只有表中三个文件。相邻的 `Description.txt`、`Zenodo-fields.txt` 和 `SHA256SUMS` 供核对记录使用。重新打包时 Python 或压缩库的版本可能改变 ZIP 字节，可进一步核对包内文件清单。解压后从 `index.html` 进入 86 条断言及 46 个复核入口。可先运行 `python -X utf8 -B reproduce.py --hashes`，再按 [复核说明](../../../docs/verification.md) 核验所需命题。

第三版使用[同一系列](https://doi.org/10.5281/zenodo.25147505)的新版本记录。作者的原始材料采用 CC BY 4.0，第三方工程保留原许可。
