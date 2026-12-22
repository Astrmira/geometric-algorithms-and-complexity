# Geometric Transversals across Scales · Zenodo v3

[Zenodo v3 · 2026-12-15](https://doi.org/10.5281/zenodo.25242533) · [主版 291 页](https://zenodo.org/records/25242533/files/Geometric-Transversals-v3.pdf?download=1) · [完整版 440 页](https://zenodo.org/records/25242533/files/Geometric-Transversals-v3-Expanded.pdf?download=1) · [引用说明](../../../docs/citation.md) · [历史版本构建](../README.md)

本版固定于 [d43c0e7](https://github.com/Astrmira/geometric-algorithms-and-complexity/tree/d43c0e72af850f99b67537f8270d08b9c2b48e9f22c6330d644d3c8df3c07e2e)，沿用 Xu Cao、Wenxuan Xiao、Wenrui Zhao 的署名顺序。两份 PDF 单独提供。资料包保留复核需要的全部源码与证书。两版均含 19 章、附录 A–D 和参考文献。

| 文件 | 内容 | SHA-256 |
|---|---|---|
| [Geometric-Transversals-v3.pdf](https://zenodo.org/records/25242533/files/Geometric-Transversals-v3.pdf?download=1) | 主版，291 页。Zenodo 默认预览 | `31ea5573f737d7b3c002456a86259abd945bcc4370f8d6d31171ba7f6c84027d` |
| [Geometric-Transversals-v3-Expanded.pdf](https://zenodo.org/records/25242533/files/Geometric-Transversals-v3-Expanded.pdf?download=1) | 完整版，440 页，长推导在各章原位展开 | `545156e26c0fd5d0216ffa090066cee254614c170872876e2484526c44e61cc8` |
| [Geometric-Transversals-v3-Materials.tar.xz](https://zenodo.org/records/25242533/files/Geometric-Transversals-v3-Materials.tar.xz?download=1) | 中英文导读、TeX、Lean、证书及复核程序 | `2b4dc7dc9728d44bdb10b653b0e329ede64dcdf5da26a5d51d5640c218fada09` |

## 阅读与复核

将资料包解压到一个新目录，打开其中的 `index.html`。以下载目录下运行的 PowerShell 为例，建议将资料包放在短路径下。

~~~powershell
New-Item -ItemType Directory -Path gt-v3 -ErrorAction Stop
tar -xf Geometric-Transversals-v3-Materials.tar.xz -C gt-v3
Set-Location -LiteralPath gt-v3
~~~

根目录导读直接链接 Zenodo 的两版 PDF、86 条声明及 46 个复核入口。只核对资料包时，在解包目录执行 `python -X utf8 -B assemble.py` 即可。

要离线阅读，请另行下载上表两份 PDF，保留原文件名。以下假设两份 PDF 和资料包下载在同一目录，如另存请将 `..` 换成实际路径。辅助程序先核对两份文件的 SHA-256，再补入 `offline/`，全程无需联网。也可以按包内说明手动放置。

~~~powershell
python -X utf8 -B assemble.py --pdf-dir ".."
Set-Location -LiteralPath offline
python -X utf8 -B reproduce.py --hashes
~~~

还原后的 `offline/` 共含 2,842 个文件，含清单自身。打开其中的 `index.html` 即可离线阅读。按[复核说明](../../../docs/verification.md)执行命令时，以这个目录为起点。

## 版本范围

[声明表](../../../docs/results.md)区分定理、界、实例、计算机辅助证明和条件推论。[印刷页和 PDF 页](pages.tsv)分别从两个编译入口的标签与 PDF 目标取值，页码指向声明起始处。第 19 章定理 19.5 在主版印刷第 232 页和完整版印刷第 381 页，文件页码分别为 237 和 386。第 11 章有些定理的编号在两个版本中不同。

[输入清单](inputs.tsv)列明本版选用的 2,784 份输入及摘要。资料包另从[历史来源表](../sources.tsv)取回 45 个复算程序及辅助文件。28 点数据按原有抽取方式处理。复算清单保留原始摘要，部分程序统一 LF 后与历史清单核对。为便于离线阅读，Markdown 中缺少本地副本的相对路径改为指向锁定提交。两份原始证据档案按原字节保留。历史笔记由首版定位表标识。本版另附定理 19.5 的[中文证明](../../../notes/137_planar_undirected_half_charges.md)。分篇投稿材料、内部评阅、研究计划和构建缓存不入包。

## 从总仓构建

需 Python 3.11 或更高版本、PyMuPDF、Git 及取材提交的本地对象。输出路径须位于总仓外且尚不存在。构建过程读取锁定提交中的 PDF，不会覆盖原件。

~~~powershell
python -X utf8 -B publications/zenodo/v3/build.py --out ../geometric-transversals-v3-offline
python -X utf8 -B publications/zenodo/v3/companion.py --original ../geometric-transversals-v3-offline --out ../geometric-transversals-v3
~~~

第一步生成一份内含两份 PDF 的本地离线归档。第二步生成与 Zenodo 对应的 `geometric-transversals-v3/upload/`，包含表中三个文件。第二步保留离线归档内其余 2,840 个文件的原始字节，另附在线导读、引用信息、校验清单与[离线还原程序](assemble.py)。相邻的 `Description.txt`、`Zenodo-fields.txt` 和 `SHA256SUMS` 供核对记录使用。不同版本的压缩库可能改变压缩后的字节，必要时可逐项对照包内清单。

第三版 DOI 为 [10.5281/zenodo.25242533](https://doi.org/10.5281/zenodo.25242533)。[系列 DOI](https://doi.org/10.5281/zenodo.25147505) 用于介绍整个研究系列。作者的原始材料采用 CC BY 4.0，第三方工程保留原许可。
