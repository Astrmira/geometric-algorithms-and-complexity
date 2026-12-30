# Geometric Transversals across Scales

**[v5.5 · Illustrated English edition](v5.5/README.md)** · [Main text](v5.5/geometric-transversals-v5.5.pdf) · [Expanded proofs](v5.5/geometric-transversals-v5.5-expanded.pdf)

**v5** · 2026-12-27 · [Zenodo DOI](https://doi.org/10.5281/zenodo.25692010)

*Strong ε-Nets, Polytope Facets, and Navigable Graphs*

Xu Cao · Wenxuan Xiao · Wenrui Zhao

[第五版归档](../../publications/zenodo/v5/README.md)提供两版 PDF、源码包、双语索引及文件校验值。引用结果请先查[逐项证据](../../docs/results.md)和[量词范围](../../lean/analysis/checks/Transversals.md)。[Zenodo 第四版](https://doi.org/10.5281/zenodo.25499008)的[归档说明](../../publications/zenodo/v4/README.md)列出文件校验值、两版页码和复核步骤。[第三版](https://doi.org/10.5281/zenodo.25242533)对应提交 `d43c0e7`。[历次版本](https://doi.org/10.5281/zenodo.25147505)分别保留当时的原件。引用后续工作区改动时请另附提交号。

本次编译的[主版](geometric-transversals.pdf)为 582 页，[详版](geometric-transversals-expanded.pdf)为 905 页。[双版页码表](../../docs/pages.tsv)从编译结果生成，覆盖 247 项断言。手册第 2 至 9 问见[书首](resolutions.tex)。第 17 章已解决第 7 问的存在性问题。第 2 问的一般紧阶和第 6 问的三维加强版仍开放。

**离线阅读**　详版 PDF 收录长证明，并在附件面板提供以下三个压缩包。正文通过书内章节与定理编号互相引用。

| 附录 | PDF 附件 | 内容 |
| --- | --- | --- |
| [B](chapters/calculations.tex) | `B-Computations.zip` | 原始证书、坐标、实验程序和五份历史归档 |
| [C](chapters/formal.tex) | `C-Lean.zip` | Lean 源码、工具链版本、项目清单与证明范围 |
| [D](chapters/source-register.tex) | `D-Research.zip` | 研究笔记、书稿源码、证据索引与历史版本对照 |

三个包可解压到同一个空目录。按 PDF 页码或链接在 D 包的 `docs/appendix-links.tsv` 中查找本地文件。旧稿和现稿不同的，另存于 `versions/`。离线阅读无需安装证明工具。重放程序或 Lean 时需准备相应环境。

第 6 章从[平面弱网](chapters/06-weak-plane.tex)进入。用[半平面深度](chapters/06-depth-packing.tex)计量一个点能同时刺中多少行，再读[下界构造](chapters/06-recursive-times.tex)、[上界证明](chapters/06-slab-count.tex)和[主幂判据](chapters/06-depth-exponent.tex)。后者给出双向条件，构造与排除会分别推动下界和上界。旧的[点对分解](chapters/06-pair-alternative.tex)作为早期路线保留在源码目录，不参与编译。两版沿用[12 月 26 日书稿](https://github.com/Astrmira/geometric-algorithms-and-complexity/tree/2ee146d9d266d42bb8b0ce74adcb810a9726d1c995e7c6f579e1a4f6d78fe53d/paper/geometric-transversals)的全部证据编号，定理号与页码按本版重排。

[逆定理导读 · 主版第 7 页](geometric-transversals.pdf#page=7) · [详版同页](geometric-transversals-expanded.pdf#page=7)　从[类别配额](chapters/09-quotas.tex)判断是否允许达到首项，再看[有符号估计](chapters/09-signed.tex)的两个分界。对给定的临界近极值输入，[共同分布](chapters/12-common-law.tex)先于样本和统计空间选定，给出[均方根误差](chapters/12-law-prices.tex)与[谱约束](chapters/12-law-spectrum.tex)。[秩一预测](chapters/14-advantage.tex)区分预测优势与精确实现。[全局统计量](chapters/12-transfer.tex)和[共享边](chapters/16-inverse.tex)区分完全清空需求与精确保留统计量。新增结论均为纸面论证。

## 编译

[下载总版 PDF](geometric-transversals.pdf)。从本目录执行 `tectonic geometric-transversals.tex` 即可生成整篇 PDF。Tectonic 第一次运行时需要下载 TeX 资源。依赖已缓存的环境可执行 `tectonic --only-cached geometric-transversals.tex`。排版使用 XeTeX、Linux Libertine、Linux Biolinum 和 Latin Modern Mono。两幅向量图及参考文献已随源码提供，无须单独运行 BibTeX、Lean 或实验脚本。

主文件为 [geometric-transversals.tex](geometric-transversals.tex)。[front.tex](front.tex) 保存作者与摘要。摘要后、目录前的 [What Has Been Resolved?](resolutions.tex) 按原题编号列出答案与证明位置，并说明仍然开放的情形。[introduction.tex](introduction.tex) 是导论，[chapters](chapters/) 按章收录正文与附录，[closing.tex](closing.tex) 汇总开放问题。[abstract.txt](abstract.txt) 另存适合元数据字段的无 TeX 纯文本。

[下载完整证明展开版 PDF](geometric-transversals-expanded.pdf)。展开版与主稿共用 19 章和四个附录，长推导紧跟对应定理。要从[展开版入口](geometric-transversals-expanded.tex)重新编译，在同一目录运行 `tectonic geometric-transversals-expanded.tex`。两个入口的页码和部分后续引理编号会变化，引用时优先用[证据表](../../docs/results.md)中的标签和实际版本。主版给出主要估计、假设和证明思路。想只读一个文件，请选详版。

Tectonic 单独运行时生成无附件的阅读版。安装 PyMuPDF 后，可在本目录用 Python 3.11 或更高版本运行 `python appendices.py check geometric-transversals-expanded.pdf` 检查仓库详版的附件。在有完整 Git 历史的仓库中重新打包时，先把要入书的所有源文件纳入暂存区。在独立的 `build` 目录编译，避免覆盖原件。

```text
mkdir build
tectonic --outdir build geometric-transversals-expanded.tex
python appendices.py collect build/geometric-transversals-expanded.pdf build/attachments
python appendices.py bind build/geometric-transversals-expanded.pdf build/attachments build/offline.pdf
python appendices.py check build/offline.pdf
```

已有同版附件时可直接执行 `bind` 和 `check`。详版的页码与附件索引必须一致。

## 本次核对的定理编号

展开版在部分章节中插入带编号的引理。下表列出两版各自的编号，点击编号可跳到 PDF 页。无单独编号的推导按印刷页标注。左侧编号链接到证据和适用范围。

| 证据 | 内容 | [主稿](geometric-transversals.pdf) | [展开版](geometric-transversals-expanded.pdf) |
|---|---|---|---|
| [R02Q](../../docs/results.md#r02q) | 三维单位球的有限查询预算 | [2.1](geometric-transversals.pdf#page=25) | [2.1](geometric-transversals-expanded.pdf#page=25) |
| [R02M](../../docs/results.md#r02m) | 球的光滑运动与准解析边界 | [2.4](geometric-transversals.pdf#page=28) | [2.4](geometric-transversals-expanded.pdf#page=31) |
| [R03N](../../docs/results.md#r03n) | 手册第 9 问的两种数量假设 | [3.3](geometric-transversals.pdf#page=42) | [3.3](geometric-transversals-expanded.pdf#page=48) |
| [R03I](../../docs/results.md#r03i) | 相对近似的谱判据 | [3.6](geometric-transversals.pdf#page=45) | [3.6](geometric-transversals-expanded.pdf#page=52) |
| [R04P](../../docs/results.md#r04p) | 七对等宽三次窗口 | [4.8](geometric-transversals.pdf#page=63) | [4.8](geometric-transversals-expanded.pdf#page=74) |
| [R04A](../../docs/results.md#r04a) | 三次窗口的渐近配对下界 | [4.9](geometric-transversals.pdf#page=63) | [4.9](geometric-transversals-expanded.pdf#page=74) |
| [R04D](../../docs/results.md#r04d) | 固定平移的数域次数 | [4.10](geometric-transversals.pdf#page=64) | [4.10](geometric-transversals-expanded.pdf#page=76) |
| [R04Y](../../docs/results.md#r04y) | 三次负瓣辨识与四次反例 | [4.12](geometric-transversals.pdf#page=66) | [4.12](geometric-transversals-expanded.pdf#page=78) |
| [R04M](../../docs/results.md#r04m) | 整轴三次词最大长度至 25 个字母 | [4.15](geometric-transversals.pdf#page=69) | [4.15](geometric-transversals-expanded.pdf#page=81) |
| [R05T](../../docs/results.md#r05t) | 二点门槛的双比例临界商及其上下界 | [5.6](geometric-transversals.pdf#page=88) | [5.6](geometric-transversals-expanded.pdf#page=101) |
| [R06B](../../docs/results.md#r06b) | 任意点对密度的矩形选择 | [6.1](geometric-transversals.pdf#page=100) | [6.1](geometric-transversals-expanded.pdf#page=141) |
| [R06S](../../docs/results.md#r06s) | 拐角阶梯的弱网 | [6.2](geometric-transversals.pdf#page=101) | [6.2](geometric-transversals-expanded.pdf#page=142) |
| [R06P](../../docs/results.md#r06p) | 手册第 2 问的平面一般界 | [6.3](geometric-transversals.pdf#page=102) | [6.3](geometric-transversals-expanded.pdf#page=143) |
| [R06DP](../../docs/results.md#r06dp) | 半平面深度装填与刺点数的比较 | [6.4](geometric-transversals.pdf#page=103) | [6.4](geometric-transversals-expanded.pdf#page=144) |
| [R06DX](../../docs/results.md#r06dx) | 主幂与稀疏凹链深度条件的等价性 | [6.8](geometric-transversals.pdf#page=117) | [6.8](geometric-transversals-expanded.pdf#page=178) |
| [R06C](../../docs/results.md#r06c) | 排列耦合的递归分块类 | [6.11](geometric-transversals.pdf#page=119) | [6.11](geometric-transversals-expanded.pdf#page=188) |
| [R06D](../../docs/results.md#r06d) | 方格点数上界与小面积部分 | [6.13](geometric-transversals.pdf#page=121) | [6.13](geometric-transversals-expanded.pdf#page=193) |
| [R06W](../../docs/results.md#r06w) | 三维一般凸集弱网 | [6.15](geometric-transversals.pdf#page=124) | [6.15](geometric-transversals-expanded.pdf#page=197) |
| [R06G](../../docs/results.md#r06g) | 取整行与一般凸集的维数下界 | [6.17](geometric-transversals.pdf#page=129) | [6.17](geometric-transversals-expanded.pdf#page=205) |
| [R06U](../../docs/results.md#r06u) | 六维起的一般上界 | [6.18](geometric-transversals.pdf#page=130) | [6.18](geometric-transversals-expanded.pdf#page=212) |
| [R06A](../../docs/results.md#r06a) | 五维的有条件近三次上界 | [6.19](geometric-transversals.pdf#page=131) | [6.19](geometric-transversals-expanded.pdf#page=232) |
| [R06I](../../docs/results.md#r06i) | 可变三维支撑与原子逆推 | [6.25](geometric-transversals.pdf#page=136) | [6.25](geometric-transversals-expanded.pdf#page=242) |
| [R06E](../../docs/results.md#r06e) | 平面单位距离与五维受限弱网 | [6.29](geometric-transversals.pdf#page=139) | [6.29](geometric-transversals-expanded.pdf#page=247) |
| [R06Z](../../docs/results.md#r06z) | 加权零矩形与逐行覆盖 | [6.32](geometric-transversals.pdf#page=144) | [6.32](geometric-transversals-expanded.pdf#page=252) |
| [R06AC](../../docs/results.md#r06ac) | 同一格点表在二次映射前后 | [6.33](geometric-transversals.pdf#page=146) | [6.33](geometric-transversals-expanded.pdf#page=262) |
| [R07L](../../docs/results.md#r07l) | 五点遗漏的两个锐局部判据 | [7.2](geometric-transversals.pdf#page=156) | [7.11](geometric-transversals-expanded.pdf#page=286) |
| [R07T](../../docs/results.md#r07t) | 十点最多十九条 | [7.5](geometric-transversals.pdf#page=158) | [7.15](geometric-transversals-expanded.pdf#page=290) |
| [R07P](../../docs/results.md#r07p) | 整张切换前缀表 | [7.6](geometric-transversals.pdf#page=162) | [7.16](geometric-transversals-expanded.pdf#page=294) |
| [X135](../../docs/results.md#x135) | 135 点上两种最优值 | [7.9](geometric-transversals.pdf#page=166) | [7.19](geometric-transversals-expanded.pdf#page=298) |
| [R09](../../docs/results.md#r09) | 强网门槛曲线与首项 | [9.1](geometric-transversals.pdf#page=183) | [9.1](geometric-transversals-expanded.pdf#page=323) |
| [R09Q](../../docs/results.md#r09q) | 类别比例约束下的横截极值 | [9.3](geometric-transversals.pdf#page=190) | [9.3](geometric-transversals-expanded.pdf#page=330) |
| [R09P](../../docs/results.md#r09p) | 无约束首项的保留区间 | [9.4](geometric-transversals.pdf#page=191) | [9.4](geometric-transversals-expanded.pdf#page=331) |
| [R09W](../../docs/results.md#r09w) | 有符号估计的一半分界与矩条件 | [9.5](geometric-transversals.pdf#page=192) | [9.5](geometric-transversals-expanded.pdf#page=332) |
| [R10C](../../docs/results.md#r10c) | 列与路径乘积的深度分界 | [10.7](geometric-transversals.pdf#page=205) | [10.9](geometric-transversals-expanded.pdf#page=347) |
| [R10R](../../docs/results.md#r10r) | 半径谱及其端点 | [10.10](geometric-transversals.pdf#page=207) | [10.14](geometric-transversals-expanded.pdf#page=355) |
| [R10P](../../docs/results.md#r10p) | 一条点列的全门槛增长律 | [10.15](geometric-transversals.pdf#page=211) | [10.19](geometric-transversals-expanded.pdf#page=360) |
| [R10E](../../docs/results.md#r10e) | 凸体边界密度与期望代价 | [10.23](geometric-transversals.pdf#page=218) | [10.30](geometric-transversals-expanded.pdf#page=382) |
| [R10G](../../docs/results.md#r10g) | 半径变化时的多面体与光滑凸体 | [10.24](geometric-transversals.pdf#page=218) | [10.31](geometric-transversals-expanded.pdf#page=384) |
| [R10N](../../docs/results.md#r10n) | 高斯样本 | [10.25](geometric-transversals.pdf#page=219) | [10.32](geometric-transversals-expanded.pdf#page=387) |
| [R10K](../../docs/results.md#r10k) | 全格点上的任意半径表 | [10.26](geometric-transversals.pdf#page=219) | [10.33](geometric-transversals-expanded.pdf#page=388) |
| [R10J](../../docs/results.md#r10j) | 格内扰动与确定性实现 | [10.27](geometric-transversals.pdf#page=220) | [10.34](geometric-transversals-expanded.pdf#page=389) |
| [R10B](../../docs/results.md#r10b) | 手册第 8 问的球频率紧阶 | [10.28](geometric-transversals.pdf#page=221) | [10.35](geometric-transversals-expanded.pdf#page=390) |
| [R10F](../../docs/results.md#r10f) | 从近似代价反推支撑平直性 | [10.34](geometric-transversals.pdf#page=227) | [10.41](geometric-transversals-expanded.pdf#page=398) |
| [R11U](../../docs/results.md#r11u) | 直纹面 | [11.7](geometric-transversals.pdf#page=235) | [11.9](geometric-transversals-expanded.pdf#page=416) |
| [R11P](../../docs/results.md#r11p) | 两条移动方程 | [11.11](geometric-transversals.pdf#page=237) | [11.13](geometric-transversals-expanded.pdf#page=421) |
| [R11F](../../docs/results.md#r11f) | 有界片数覆盖 | [11.12](geometric-transversals.pdf#page=237) | [11.14](geometric-transversals-expanded.pdf#page=421) |
| [R11D](../../docs/results.md#r11d) | 2 至 13 条方程逐点分档 | [11.13](geometric-transversals.pdf#page=237) | [11.15](geometric-transversals-expanded.pdf#page=421) |
| [R11L](../../docs/results.md#r11l) | 四管覆盖 | [11.14](geometric-transversals.pdf#page=239) | [11.16](geometric-transversals-expanded.pdf#page=434) |
| [R11N](../../docs/results.md#r11n) | 平均残差与数值秩 | [11.15](geometric-transversals.pdf#page=241) | [11.17](geometric-transversals-expanded.pdf#page=436) |
| [R11J](../../docs/results.md#r11j) | 配对投影与第二奇异值 | [11.16](geometric-transversals.pdf#page=242) | [11.18](geometric-transversals-expanded.pdf#page=437) |
| [R11V](../../docs/results.md#r11v) | 原始三维球的平方距离间隔 | [11.17](geometric-transversals.pdf#page=243) | [11.19](geometric-transversals-expanded.pdf#page=438) |
| [R11G](../../docs/results.md#r11g) | 平均残差下的增长阶 | [11.18](geometric-transversals.pdf#page=244) | [11.20](geometric-transversals-expanded.pdf#page=439) |
| [R11DG](../../docs/results.md#r11dg) | 四面体数位临界底数 | [11.23](geometric-transversals.pdf#page=248) | [11.28](geometric-transversals-expanded.pdf#page=457) |
| [R11PC](../../docs/results.md#r11pc) | 私有块平方净空 | [11.29](geometric-transversals.pdf#page=253) | [11.34](geometric-transversals-expanded.pdf#page=468) |
| [R11K](../../docs/results.md#r11k) | 半径表与双直径 | [11.30](geometric-transversals.pdf#page=254) | [11.35](geometric-transversals-expanded.pdf#page=469) |
| [R11MC](../../docs/results.md#r11mc) | 无净空球冠内的半径窗口 | [11.35](geometric-transversals.pdf#page=258) | [11.40](geometric-transversals-expanded.pdf#page=478) |
| [R12Z](../../docs/results.md#r12z) | 固定样本量与同时损失 | [12.4](geometric-transversals.pdf#page=278) | [12.4](geometric-transversals-expanded.pdf#page=523) |
| [R12GL](../../docs/results.md#r12gl) | 共享标签的全局统计量 | [12.5](geometric-transversals.pdf#page=280) | [12.5](geometric-transversals-expanded.pdf#page=525) |
| [R12O](../../docs/results.md#r12o) | 临界曲线的逆向要求 | [12.7](geometric-transversals.pdf#page=282) | [12.7](geometric-transversals-expanded.pdf#page=527) |
| [R12CL](../../docs/results.md#r12cl) | 先固定查询分布 | [12.8](geometric-transversals.pdf#page=283) | [12.8](geometric-transversals-expanded.pdf#page=528) |
| [R12MS](../../docs/results.md#r12ms) | 给定行分布的均方根误差 | [12.9](geometric-transversals.pdf#page=284) | [12.9](geometric-transversals-expanded.pdf#page=530) |
| [R12RR](../../docs/results.md#r12rr) | 预购后仍未命中的行 | [12.10](geometric-transversals.pdf#page=285) | [12.10](geometric-transversals-expanded.pdf#page=531) |
| [R12SW](../../docs/results.md#r12sw) | 任意实权的共同误差下界 | [12.11](geometric-transversals.pdf#page=285) | [12.11](geometric-transversals-expanded.pdf#page=531) |
| [R12RS](../../docs/results.md#r12rs) | 随机限制后的共同困难分布 | [12.12](geometric-transversals.pdf#page=286) | [12.12](geometric-transversals-expanded.pdf#page=532) |
| [R12SP](../../docs/results.md#r12sp) | 共同分布的谱约束 | [12.13](geometric-transversals.pdf#page=287) | [12.13](geometric-transversals-expanded.pdf#page=532) |
| [R12B2](../../docs/results.md#r12b2) | 分离块与分离前缀 | [12.14](geometric-transversals.pdf#page=287) | [12.14](geometric-transversals-expanded.pdf#page=533) |
| [R12K](../../docs/results.md#r12k) | 球冠指定查询的存储紧阶 | [12.19](geometric-transversals.pdf#page=292) | [12.19](geometric-transversals-expanded.pdf#page=538) |
| [R12J](../../docs/results.md#r12j) | 多主层对齐的临界联合保证 | [12.22](geometric-transversals.pdf#page=294) | [12.22](geometric-transversals-expanded.pdf#page=540) |
| [R12N](../../docs/results.md#r12n) | 共同次序的全整数窗口 | [12.23](geometric-transversals.pdf#page=295) | [12.23](geometric-transversals-expanded.pdf#page=541) |
| [R12Y](../../docs/results.md#r12y) | 双偏移的相位变化 | [12.25](geometric-transversals.pdf#page=296) | [12.25](geometric-transversals-expanded.pdf#page=544) |
| [R12LP](../../docs/results.md#r12lp) | 多项式区间的联合近似 | [12.27](geometric-transversals.pdf#page=298) | [12.27](geometric-transversals-expanded.pdf#page=546) |
| [R13F](../../docs/results.md#r13f) | 同面点对极值的有限修正 | [13.4](geometric-transversals.pdf#page=328) | [13.4](geometric-transversals-expanded.pdf#page=606) |
| [R13I](../../docs/results.md#r13i) | 分叉模型的最优首项 | [13.6](geometric-transversals.pdf#page=333) | [13.7](geometric-transversals-expanded.pdf#page=621) |
| [R14M](../../docs/results.md#r14m) | 模关联预测与算术结构 | [14.11](geometric-transversals.pdf#page=348) | [14.11](geometric-transversals-expanded.pdf#page=640) |
| [R14A](../../docs/results.md#r14a) | 秩一与固定秩的精确比较 | [14.13](geometric-transversals.pdf#page=350) | [14.13](geometric-transversals-expanded.pdf#page=647) |
| [R14G](../../docs/results.md#r14g) | 全竖直标签的预测 | [14.14](geometric-transversals.pdf#page=351) | [14.14](geometric-transversals-expanded.pdf#page=648) |
| [R15F](../../docs/results.md#r15f) | 同一数据库的严格比较频率 | [15.14](geometric-transversals.pdf#page=367) | [15.14](geometric-transversals-expanded.pdf#page=664) |
| [R15H](../../docs/results.md#r15h) | 首次计分的额外存储 | [15.18](geometric-transversals.pdf#page=372) | [15.18](geometric-transversals-expanded.pdf#page=669) |
| [R15D](../../docs/results.md#r15d) | 电导变化下严格可达的参数窗口 | [15.19](geometric-transversals.pdf#page=373) | [15.19](geometric-transversals-expanded.pdf#page=670) |
| [R15B](../../docs/results.md#r15b) | 整数电导的严格下降判定 | [15.20](geometric-transversals.pdf#page=375) | [15.20](geometric-transversals-expanded.pdf#page=672) |
| [R16I](../../docs/results.md#r16i) | 近极值导航间隙 | [16.3](geometric-transversals.pdf#page=396) | [16.3](geometric-transversals-expanded.pdf#page=694) |
| [R16E](../../docs/results.md#r16e) | 精确保矩与原行残量 | [16.4](geometric-transversals.pdf#page=397) | [16.4](geometric-transversals-expanded.pdf#page=695) |
| [R17K](../../docs/results.md#r17k) | 三点帽与加权线段深度 | [17.2](geometric-transversals.pdf#page=406) | [17.2](geometric-transversals-expanded.pdf#page=706) |
| [R17Z](../../docs/results.md#r17z) | 手册第 7 问的任意固定维数切割 | [17.4](geometric-transversals.pdf#page=416) | [17.4](geometric-transversals-expanded.pdf#page=717) |
| [R17A](../../docs/results.md#r17a) | 带权切割与指定标记 | [17.5](geometric-transversals.pdf#page=419) | [17.5](geometric-transversals-expanded.pdf#page=728) |
| [R17P](../../docs/results.md#r17p) | 有序支撑族与保留标记 | [17.6](geometric-transversals.pdf#page=420) | [17.6](geometric-transversals-expanded.pdf#page=730) |
| [R19C](../../docs/results.md#r19c) | 平面无向预算判定的强 NP 完全性 | [19.5](geometric-transversals.pdf#page=433) | [19.5](geometric-transversals-expanded.pdf#page=744) |
| [R19CP](../../docs/results.md#r19cp) | 定理 19.5 的严格一般位置部分 | [印刷页 429](geometric-transversals.pdf#page=437) | [印刷页 740](geometric-transversals-expanded.pdf#page=748) |
| [R19J](../../docs/results.md#r19j) | 欧氏平面联合交换 | [19.12](geometric-transversals.pdf#page=442) | [19.12](geometric-transversals-expanded.pdf#page=753) |
| [R19O](../../docs/results.md#r19o) | 圆周上的两行判据 | [19.15](geometric-transversals.pdf#page=445) | [19.15](geometric-transversals-expanded.pdf#page=757) |
| [R19K](../../docs/results.md#r19k) | 少量内点与带符号费用 | [19.17](geometric-transversals.pdf#page=446) | [19.17](geometric-transversals-expanded.pdf#page=758) |
| [R19Z](../../docs/results.md#r19z) | 无交松弛的价格与强制分母 | [19.19](geometric-transversals.pdf#page=449) | [19.19](geometric-transversals-expanded.pdf#page=761) |
| [R19U](../../docs/results.md#r19u) | 薄环的整数与分数单价 | [19.20](geometric-transversals.pdf#page=451) | [19.20](geometric-transversals-expanded.pdf#page=763) |
| [R19W](../../docs/results.md#r19w) | 任意层的严格增强 | [19.21](geometric-transversals.pdf#page=451) | [19.21](geometric-transversals-expanded.pdf#page=764) |
| [R19CL](../../docs/results.md#r19cl) | 按欧氏总长度计费的无交代价 | [19.22](geometric-transversals.pdf#page=452) | [19.22](geometric-transversals-expanded.pdf#page=765) |
| [R19X](../../docs/results.md#r19x) | 同一分配下的双预算 | [19.28](geometric-transversals.pdf#page=462) | [19.28](geometric-transversals-expanded.pdf#page=777) |
| [R19OV](../../docs/results.md#r19ov) | 按序访问的转向预算 | [19.29](geometric-transversals.pdf#page=463) | [19.29](geometric-transversals-expanded.pdf#page=778) |
| [R19E](../../docs/results.md#r19e) | 高于最小树价格的参数 | [19.30](geometric-transversals.pdf#page=465) | [19.30](geometric-transversals-expanded.pdf#page=781) |
| [R19D](../../docs/results.md#r19d) | 双曲圆盘的直接算法 | [19.32](geometric-transversals.pdf#page=469) | [19.32](geometric-transversals-expanded.pdf#page=788) |
| [R19P](../../docs/results.md#r19p) | 有向预算的维数参数与形式化范围 | [19.34](geometric-transversals.pdf#page=472) | [19.34](geometric-transversals-expanded.pdf#page=791) |
| [R19PD](../../docs/results.md#r19pd) | 三种预算的维数参数与近似间隙 | [19.34](geometric-transversals.pdf#page=472) | [19.34](geometric-transversals-expanded.pdf#page=791) |
| [R19I](../../docs/results.md#r19i) | 单源首步表的实现维数 | [19.35](geometric-transversals.pdf#page=474) | [19.35](geometric-transversals-expanded.pdf#page=794) |
| [R19V](../../docs/results.md#r19v) | 同一输入上的三种预算 | [19.37](geometric-transversals.pdf#page=476) | [19.37](geometric-transversals-expanded.pdf#page=795) |
| [R19Q](../../docs/results.md#r19q) | 平方边价与全异距 | [19.38](geometric-transversals.pdf#page=477) | [19.38](geometric-transversals-expanded.pdf#page=797) |
| [R19N](../../docs/results.md#r19n) | 解数与扩展复杂性 | [19.40](geometric-transversals.pdf#page=479) | [19.40](geometric-transversals-expanded.pdf#page=799) |
| [R19F](../../docs/results.md#r19f) | 匹配面维数的最小下降 | [19.41](geometric-transversals.pdf#page=480) | [19.41](geometric-transversals-expanded.pdf#page=800) |
| [R19Y](../../docs/results.md#r19y) | 匹配扩展与轮缘交替段 | [19.42](geometric-transversals.pdf#page=481) | [19.42](geometric-transversals-expanded.pdf#page=801) |
| [R19YC](../../docs/results.md#r19yc) | 轮图的完美匹配计数 | [19.45](geometric-transversals.pdf#page=483) | [19.45](geometric-transversals-expanded.pdf#page=802) |
| [R19FP](../../docs/results.md#r19fp) | 自由放置的最少新增匹配对数 | [19.47](geometric-transversals.pdf#page=484) | [19.47](geometric-transversals-expanded.pdf#page=804) |
| [R19L](../../docs/results.md#r19l) | 单奇圈与两条三角形割的分母谱 | [19.48](geometric-transversals.pdf#page=485) | [19.48](geometric-transversals-expanded.pdf#page=806) |
| [R19S](../../docs/results.md#r19s) | 所有合法切分的显式代表下界 | [19.49](geometric-transversals.pdf#page=488) | [19.49](geometric-transversals-expanded.pdf#page=809) |
| [RA4](../../docs/results.md#ra4) | 对数围长的零残差判定 | [A.6](geometric-transversals.pdf#page=502) | [A.6](geometric-transversals-expanded.pdf#page=824) |
| [RAL](../../docs/results.md#ral) | 固定重量的连通归约与随机间隙 | [A.7](geometric-transversals.pdf#page=503) | [A.7](geometric-transversals-expanded.pdf#page=825) |
| [RAP](../../docs/results.md#rap) | 全表精准计数的局部延拓 | [A.13](geometric-transversals.pdf#page=510) | [A.13](geometric-transversals-expanded.pdf#page=833) |
| [RAR](../../docs/results.md#rar) | 最小覆盖与两个计数预算 | [A.14](geometric-transversals.pdf#page=511) | [A.14](geometric-transversals-expanded.pdf#page=834) |

定理 19.5 对两种整数输入分别计价。[原装配](../../notes/137_planar_undirected_half_charges.md)允许平局，利用非指定跨界边的半价分摊同时求得整数费用 B₀ − α(G) 与分数费用 B₀ − n/2。[端口构造](chapters/19-distinct.tex)消去平局、三点共线和四点共圆，整数费用变成 I₀ + c_turn + B₀ − α(G)。两者均允许交叉。后一构造保留的距离全序还能转到双曲圆盘与指定球冠。[两种价格能否在同一无平局构造上同时算出](../../notes/132_research_frontiers.md#a2)仍是独立问题。

## 研究资料及核验

[本轮来源与复算](../../experiments/geometry_20261224/README.md)按原章节列出采用的协作成果，配有 7 份证书和 11 个复算程序。[手册专题](../../experiments/handbook_20261223/README.md)保留第 2、7 问的独立推导与复核记录。书面证明、有限数据和 Lean 声明的作用见[证据说明](../../docs/proof-sources.md)。

历史笔记和前期算例见 [Zenodo 首版研究档案](https://doi.org/10.5281/zenodo.25147506)。该记录的首版不包含本部总稿。附录 D 按章提供笔记编号。附录 D 的历史笔记及复算清单对应快照 `63bdad7`。早期材料锁定 `bdcb7db`，五份原始证据包和 785 份研究说明逐一对应[复核清单](../../docs/absorption.tsv)。`python -B -X utf8 checks/verify_inventory.py` 核对归档、摘要和章节，本地含该 Git 对象时可加 `--compare`。12 月 21 日增量按具体定理和证书吸收，未改变历史清单。主文采用复核后的陈述和证明。新增计算及分段重放方法见[推导与复算范围](../../docs/proof-sources.md)。

第 11 章从[直纹面](chapters/11-scroll.tex)进入[移动方程的逐点分档](chapters/11-uniform.tex)。两方程的三个不同幂次分别控制完整对数与逆 Ackermann 档的分界（2）、线性网（3）和有界片数覆盖（4）。[数值秩](chapters/11-moments.tex)、[配对投影与平方距离间隔](chapters/11-paired.tex)、[平均残差](chapters/11-mean-powers.tex)区分逐点、均值与原始三维球的假设。自由三维对数位构造仍开放。

在本目录运行 `python -B -X utf8 checks/verify_darboux.py --replay` 复算 27 组算例。去掉 `--replay` 可只核对 110 份原件。含对应 Git 对象时可加 `--compare`。形式证明入口见 [Staircase](../../lean/analysis/EpsNetsAnalysis/Transversals/Staircase/) 与[逐项说明](../../docs/results.md#r11u)。

第 16 章的[共同首项证明](chapters/16-limit.tex)给出单源、有向全图和无向全图三种覆盖 LP 间隙的双边估计。对应的 Lean 入口为 [common 和 unrestricted](../../lean/analysis/EpsNetsAnalysis/Transversals/Result16/Statement.lean)。[uniform_both](../../lean/analysis/EpsNetsAnalysis/Transversals/Window16/Limit.lean) 在同一组恰好 N 个整数站点上实现三种预算版下界，坐标的绝对值至多 N^285。取 w = κ(d) 得三种无预算下界。

若不指定总点数，[单源精度推论](../../lean/analysis/EpsNetsAnalysis/Transversals/Budget16/Indexed.lean)在固定相对损失 δ 下只需每坐标 O_δ(d) 位。[预算界](../../lean/analysis/EpsNetsAnalysis/Transversals/Budget16/Upper.lean)覆盖所有 d ≥ 1 和实数 w ≥ 2。[固定阶松弛的比较](../../lean/analysis/EpsNetsAnalysis/Transversals/Bernoulli16/Navigation.lean)给出三种模型在同一组站点上的联合数量级。详见[笔记 111](../../notes/111_navigation_leading_terms.md)和[核验索引](../../docs/results.md#r16)。

[复核清单](checks/replay.tsv) 按快照中相对路径记录本次执行的 Python、C++ 程序及其源文件的 SHA-256。C++ 使用 C++20。清单中的核验对象限于给出的算法及证书。附录 B 给出关键数据与复算公式。

第 7 章先给出六点仿射相关证明，结合附录 B 的十点坐标，得到 6 至 10 点时 H(N,3) = N−3。在本目录执行 [`python -B checks/verify_small_traces.py`](checks/verify_small_traces.py)，可直接从[附录 B](chapters/appendix-sites.tex)读取十点与十五点坐标，用整数行列式核验两组下界和十五点分数最优值所用的分划。十点表另有 [54 个球的 Lean 证书](../../lean/critical/HuaKongLean/Campaigns/Ball3DEpsNet/Lemmas/FrontierBreakthroughs.lean)。

[十一点定理](../../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/ElevenTheorem.lean)从四维凸独立出发，证明任意三维实点集上 H(N,3) ≤ N−4（N ≥ 11）及 11 至 15 点的五个等式。七个分支的几何赋值与归结均由 Lean 内核检查。首次构建需要 Python 和 Lean 所带的 CaDiCaL，工作区会生成数 GB 的证明缓存。[复算说明](../../lean/analysis/checks/Eleven.md)列出分支规模、命令和证明范围。

第 17 章的[两轮系数核验](checks/verify_terminal.py)从附录 B 的 TeX 源码读取权重。在本目录运行 `python -B checks/verify_terminal.py --lean` 可用有理插值复算 4.90 和 4.88 两轮的 7,828 个 Bernstein 系数上界，并与 Lean 输入逐项比对。[内核证明](../../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/RecordCatalogue.lean)独立展开两轮多项式，在 232 个闭区间上判号。[覆盖费用证明](../../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/RecordTheorem.lean)已从有限点集接通到 4.88。[单源上确界](../../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/RecordExtremum.lean)给出闭区间 33/14 ≤ g₁(ℝ³) ≤ 122/25。[几何证明](../../lean/analysis/EpsNetsAnalysis/Transversals/Proof17/)包括三维 k-集计数、浅层面上界和至多 13 点的独立集估计，4.88 不依赖外部四色定理。一般半空间的 5.99 与凸位置半空间及圆盘的 5.952 另用[四色定理入口](../../lean/analysis/full/check.py)，在 `lean/analysis` 运行 `python -X utf8 -B full/check.py --jobs 3`。三维接吻数和导航预算 K≤12 见[球面证书](../../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/KissBound.lean)。

第 19 章的[原始公式归约图核验](checks/verify_b1_sat.py)独立于历史清单。从本目录运行 `python -B checks/verify_b1_sat.py`，以 K₄ 为源图检查 1,022 个非平凡变量划分、256 个确定性取样的极大独立集切分及相应单位子矩阵。一般证明见[第 19 章](chapters/19-split.tex)。[形式证明](../../lean/analysis/EpsNetsAnalysis/Transversals/Proof19/)区分了有预算判定与无预算优化。早期有限实例与端口数据可在总仓根目录分别用 `python -X utf8 -B -m experiments.exp11_sos_and_moment_embedding` 和 `python -X utf8 -B -m experiments.exp10b_2d_undirected_np_hardness` 复算。

平面无向归约从 [17 份清单](checks/planar-assembly.tex)复算五个模板。运行 `python -B checks/verify_planar_assembly.py --lean ../../lean/analysis/EpsNetsAnalysis/Transversals/Lattice/Tables.lean` 对照 Lean 位图。只解压排版源码时省略 `--lean` 及路径。[点集构造器](checks/planar_construction.py)以整数正交折线图为输入。运行 `python -B checks/verify_planar_drawings.py --full` 逐源复核 K₄ 和立方体图，包括两份全图分数对偶。以上程序只需 Python 3.10 或更新版本的标准库。

[ResearchChecks.lean](checks/ResearchChecks.lean) 集中列出形式声明及公理依赖查询。在研究仓库的 `lean/analysis` 目录使用仓库锁定的工具链构建后，执行 `lake env lean ../../paper/geometric-transversals/checks/ResearchChecks.lean`。如另行解压排版源码，替换为该文件的绝对路径。这份清单保留 123 条公理查询。扩展部分见[逐章对照表](../../lean/analysis/checks/Transversals.md)和[查询清单](../../lean/analysis/checks/Transversals.lean)。在 `lean/analysis` 中依次执行 `lake build EpsNetsAnalysis.Transversals.All` 与 `lake env lean checks/Transversals.lean`。核验边界见附录 C。

### 第 4–6、9、13 章的专项复核

[ProofRoutes.lean](checks/ProofRoutes.lean) 打印关键定义、定理类型和 39 条公理依赖报告。只查这些章节时，在仓库的 `lean/analysis` 目录执行下列命令。

```sh
lake build EpsNetsAnalysis.TwoB.All EpsNetsAnalysis.Transversals.Weak.Maximum EpsNetsAnalysis.Transversals.Dual.Maximum EpsNetsAnalysis.Transversals.Remaining.FreeRatios
lake build EpsNetsAnalysis.Transversals.ChapterSix EpsNetsAnalysis.Transversals.Profile.Threshold EpsNetsAnalysis.Transversals.Treetop.Tetra
lake env lean ../../paper/geometric-transversals/checks/ProofRoutes.lean
```

逐项检查公理依赖是否限于 `propext`、`Classical.choice`、`Quot.sound`。定理所带的前提需另读类型和定义。下列几处可直接对照[附录 C](chapters/formal.tex)。

- [引理 4.2](chapters/04-cubic.tex#L93) 的列大小为 r，度数上限为 2 的 r 次方。对照 `TwoB.Dense` 的 `cap`、`total` 和 `TwoB.avg_miss`。[第 5 章](chapters/05-bucket.tex) 的重赋权、五项交替排除及修补分别见 `Strategy.integral`、`no_exclusive_five`、`Layer.guards`。
- [第 6 章](chapters/06-rectangles.tex#L64) 从 `W.covers_pair` 检查每个相交对的计费方向。从 `W.plan_exists` 检查 `W.due_limit` 和 `W.expected_contacts` 所需的分配方案，再对照 `chapter_six` 的结论。
- [引理 9.2](chapters/09-switch.tex#L27) 先固定交换表，稀疏版还固定保留集。两条 `switch_estimate` 的量词和 `Switch.tableSum` 的求和范围可直接核对。[同时成立的论证](chapters/09-switch.tex#L143)使用 Azuma 不等式，Lean 使用指数矩。具体几何族的前提由 `Profile/Family.lean` 验证。
- [定理 13.2](chapters/13-facets.tex#L22) 的书面构造处理任意首处分歧。Lean 只要求两个地址恰有一位不同，采用独立的尺度和取整证明，得到相同的渐近首项与对数位长。

在本目录运行 [`python -B checks/verify_tree_scale.py`](checks/verify_tree_scale.py)，可用 Python 3.10 以上的标准库复算第 13 章三棵有限树。取 (k, m) 为 (2, 3)、(3, 2)、(3, 3)，按正文取 M = k + m 和层尺度，有限算例取 λ = (k m^H)⁻⁵¹²。程序核对公分母、四点仿射独立性、1,528 次球面等式及 27,593 次严格球外比较。任意树深的余项界、一般位置扰动和位长由正文另证。

### 其他结论的复核范围

第 5 章在同一定理中给出轴比种数、跨度和中心线数的联合依赖。第 7 章分别给出 135 点指定表与全体球的最优值 61 和 87、两套七元三列坐标下分别恰有 45 和 46 条可实现查询，以及十六点的必要条件。第 17 章的欧氏上界 4.88 使用剩余列的 4.90 估计。整数最优为 3 时，线段深度证明给出严格小于 2.737482979943 的上界。一般三维精确间隙仍未知。各结论的形式证明范围见[新增声明对照](../../lean/analysis/checks/Transversals.md#补充结论与复核范围)。

第 19 章区分了二维无向导航的有限模块算例、两种平面强 NP 完全性归约和近似算法。当前欧氏算法在至少两个互异点时逐例严格小于 408/263。[较早的欧氏平面形式证明](../../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/JointPlane.lean)证明固定比值 19899/12569 和 68/43 加任意正误差。[双曲平面算法](../../lean/analysis/EpsNetsAnalysis/Transversals/Remaining/DiskFinal.lean)通过整数势、带权局部覆盖与强制边计数得到 5/3。两条构造均允许距离并列，详见[联合选边](chapters/19-exchanges.tex)。

第 10 章的三维点列在折算后的对数幂窗口上达到紧阶。第 11 章区分任意样本、低秩支撑和指定乘积表。第 12 章给出对偶矩形任意整数窗口的套数紧阶。椭圆、抛物柱面球与圆柱面球的套数发散下界带精度假设。不限位数时，圆柱面构造给出固定比例上界。自由三维的全门槛问题仍见[开放问题表](../../docs/frontiers.md#c1)。
