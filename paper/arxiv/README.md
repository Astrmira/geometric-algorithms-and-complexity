# 三维球和轴平行椭圆的强网论文

[具名 PDF](preview.pdf) 和[匿名 PDF](../focs26_3d_balls_eps_nets.pdf) 共用[论文源码](../focs26_3d_balls_eps_nets.tex)。两份稿件的摘要、正文、附录与参考文献相同。具名版保留三位作者、单位与邮箱，匿名版单独编排标题页。

## 构建

在总仓根目录运行下列命令，需要 Python 3.10 或以上版本，编译 PDF 时还需要能在 PATH 中找到 pdfLaTeX。

```powershell
python paper/arxiv/prepare.py --worktree --compile
```

脚本将分篇入口、[公理清单](../../publications/strong-epsilon-nets-3d-balls/v2/Axioms.lean)、必要的证明模块和[有限实例验证器](../../publications/strong-epsilon-nets-3d-balls/v2/verify_grid.py)写入本地文件 `3d-balls-epsilon-nets-arxiv.zip`，再从解开的 ZIP 编译具名版。匿名稿由总仓源码生成。两个 PDF 各自的摘要值和包内文件的联合摘要记录在 [build.json](build.json)。[可粘贴到 arXiv 的分段摘要](abstract-arxiv.txt)、[表单字段](submission-fields.txt)、[结构化元数据](metadata.json)和[纯文本摘要](abstract-plain.txt)单独生成，均不放入 ZIP。以上四处摘要共用纯英文文本，不包含 TeX 记号。论文源码中的公式照常排版。元数据中的邮箱仅供核对署名。

`--worktree` 包含本地尚未提交的本篇文件。可用 `--revision <提交或标签>` 代替它来固定源版本。两者均省略时读取 HEAD。只生成源码包时可去掉 `--compile`，此时不会更新两个 PDF 及其构建记录。

## 分仓核验

先指定一个总仓外的空目录。以下命令生成分仓快照并复核 Lean 证明和有限实例。

```powershell
$target = Join-Path $env:TEMP ("ball-nets-" + [guid]::NewGuid().ToString("N"))
python publications/strong-epsilon-nets-3d-balls/export.py --worktree $target
python "$target/code/verify_grid.py"
& "$target/lean/check.ps1"
```

投稿包只保留在本地。导出时，若指定来源已有 ZIP，脚本会逐项对照论文、代码和证明。若没有 ZIP，脚本会在内存中从该来源重新打包。两种方式都核对包内文件及两份 PDF 的摘要与 `build.json` 是否一致。分仓的 `SOURCE_REVISION` 保存提交号，使用工作区时保存内容摘要。

正式发布使用具名版。任何导出操作都只在本地写文件。
