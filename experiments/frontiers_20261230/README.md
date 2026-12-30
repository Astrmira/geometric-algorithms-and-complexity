# 12 月 30 日研究材料与复算

[按题号读结论](../../docs/advances/README.md) · [分批目录](batches.tsv) · [固定快照](snapshot.json) · [全部实验](../README.md)

本目录随主仓保存本次吸收的证明、原始数据、程序与勘误。早期探索和反例也保留在资料包里。以分题说明中的条件、后续勘误与实际程序为准。下面的命令均从仓库根目录运行，建议 Python 3.11 或更新版本。核对数学证书时保留 Python 断言。

## 三步离线检查

只需 Python 标准库，无需 Git、网络、数值优化器或原分支。前三条命令均不执行历史脚本。

```sh
python -B experiments/frontiers_20261230/sources.py --verify
python -B experiments/frontiers_20261230/finite.py
python -B experiments/frontiers_20261230/cubics.py
```

1. [sources.py](sources.py) 核对文件清单、压缩包成员、原文件字节数、内容 SHA-256、Git SHA-256 对象和原档 `SHA256SUMS` 系列。预期 1,429 组，14,653 个原文件，共 160,393,547 字节。另有 8,613 条原始摘要，覆盖 8,579 个不同路径。
2. [finite.py](finite.py) 对 C7 两份 49 球证书分别核对 1,029 个严格符号。C5 从母样本整数坐标独立重建球迹并核对 120 个删点核心。它确认 106 个直接排除和 14 个例外。其余排除使用下一节的 `cores.py`。
3. [cubics.py](cubics.py) 验证两份正权矩抵消，重新枚举 29,394 个规范词，检查 1,924,117 个严格差值。[words.xz](words.xz) 每行首列是从零开始按首次出现编号的词，余下每四个整数依常数项至三次项顺序给出一个非零编号字母的多项式，零号字母恒为零。长度为 $m$ 时取 $t_i=2i-m+1$。整数系数由 A0982 中的 `small-grid-check.py --long-six` 逐词求解后保存，复核过程不使用求解器。六字母正例的范围仅为长度至少 19。

## 题号复核

`--run` 会在临时目录中执行指定原始程序。本次使用 Node.js 22.23.4，脚本需要支持 `--permission`，只开放临时目录的文件读取。没有 Node.js 时仍可做上节全部检查和 `cores.py` 的坐标检查。部分大表需要几分钟或更久。

```sh
python -B experiments/frontiers_20261230/replay.py --run A1 A2 A3 A4 A5
python -B experiments/frontiers_20261230/replay.py --run B2 B5
python -B experiments/frontiers_20261230/replay.py --run C1 C2 C3 C6 C7
python -B experiments/frontiers_20261230/cores.py
python -B experiments/frontiers_20261230/cores.py --run
```

| 入口 | 实跑范围 | 结果的边界 |
|---|---|---|
| A1 | A0407 平面混合误差区间 | 使用原题的站间距和覆盖半径承诺 |
| A2 | A0263 的接口数据、A0270 的 38 个局部状态与价格核算、A0271 的过渡段 | 程序核对局部支撑，整图拼接另读 A0270、A0275 |
| A3 | A0565 两种分解的有限样本 | 单指数上界使用平面图计数论证 |
| A4 | A0576、A0910、A0975、A0984 | 核对平面三选、三维转移、六点反例与双线投影。未求得一般点对深度常数 |
| A5 | A0695、A0905 | 小整数坐标和维数跳变的有限对照 |
| B2 | O0001–O0007 的 8 个程序 | 精确字段一致。O0003 与 O0005 共八个已知近似值允许相差一个浮点末位，差异逐条报告 |
| B5 | A0449 四个程序、A0973 主核验、A0981 两个程序 | 有限构造及反例对照。任意规模证明另读原稿 |
| C1、C2、C3 | A0976、A0496、A0603 | 局部曲面转移、七方程一阶矩、有限合并的实例。一般结论依赖原书引理和书面证明 |
| C5 | A0864、A0868、A0928、A0937、A0940、A0947、A0955、A0961、A0969、A0972、A0980 | 在 [cores.py](cores.py) 中重组各批证书。共 13 个例外核心，必须同读 A0957 |
| C6 | A0930 | 五维一般多胞体的有限构造对照 |
| C7 | A0137、A0140、A0144、A0149、A0974、A0982 | 抽象上界枚举、整轴 132 与 138 见证、两份时间表的反例。等距正例另由 `cubics.py` 直接核对 |

只需一组时可用 `replay.py --run A2` 或 `cores.py --run --only A0928`。后者读取 A0896、A0914、A0920、A0921、A0926 的依赖，组合检查最后的索引与覆盖。两个归一化输入在 A0896 和 A0920 间各差一个换行，已核对 JSON 内容一致。A0864 把重复点记录单独放在 `D`，核验时与 `R` 合并比较。A0140 和 A0144 的最小整数差在程序和结果文件中分别为整数、十进制字符串，比较前转为任意精度整数。所有原文都未改写。

## C4　两种度量下的严格点对证书

[ellipses.py](ellipses.py) 的 `atlas` 和 `eight` 使用标准库和主仓已有的 [geometry_20261224](../geometry_20261224/README.md) 方向资料。原书上界核验 `verify_tangent.py` 需要 SymPy。`exterior` 使用 SymPy 和支持 C++20、128 位整数的 GCC 或 Zig。`all` 顺次执行三项。

```sh
python -B experiments/geometry_20261224/verify_tangent.py
python -B experiments/frontiers_20261230/ellipses.py --run atlas
python -B experiments/frontiers_20261230/ellipses.py --run exterior --cxx g++
python -B experiments/frontiers_20261230/ellipses.py --run eight
```

本次在 Windows 上用 Zig 0.14.1 复现。使用 Zig 时改用 `--cxx zig` 或传入其可执行文件的完整路径。程序在临时目录提供标准头集合和两个整型别名，两份归档 C++ 源码不变。外部分片的通过标准为有理端点、前缀树结构、叶分类、节点数和树 SHA-256 全部一致。

| 模块 | 原始批号 | 核验规模 |
|---|---|---|
| 七点方向与着色 | A0112、A0093 | 54 个投影情形、78 种着色、745 叶和 388 叶 |
| 七点外部覆盖 | A0135 | 2 份符号核验、8 片、1,477,902 个节点、738,955 叶，其中 338,537 个 R 叶 |
| 八点 | A0697、A0927 | 229 个分块、七类无未决节点。另有三套实际样本，各自覆盖全部 28 对 |

证明依赖、严格端点与舍入方向见 [C4 分题说明](../../docs/advances/ellipses.md)。临界商等式同时依赖原书族内最小值和研究稿的解析下降。

## 查一个原始批次

```sh
python -B experiments/frontiers_20261230/sources.py --find C7
python -B experiments/frontiers_20261230/sources.py --list A0886
python -B experiments/frontiers_20261230/sources.py --show A0886 proof.md
python -B experiments/frontiers_20261230/sources.py --export A0886 roster-evidence
```

`--show` 不写文件，省略短文件名时打开批次入口。`--export` 只接受不存在的新目录，不会回写旧文件。跨批材料先查看 `--list`。较长路径在包内取短名，脚本运行时如需原名，请按原路径映射和证明说明组装。直接执行历史文件前请检查其依赖和访问路径。

| 卷 | 批号 | 组数 | 文件数 | 内容 |
|---|---|---:|---:|---|
| [abc.zip](abc.zip) | A0001–A0984 | 984 | 7,839 | A、B、C 综合研究，含多题合批 |
| [parity.zip](parity.zip) | O0001–O0007 | 7 | 37 | B2 原题 |
| 同上 | N0001–N0426 | 426 | 6,699 | B2 扩展，含旧目录之后的 44 组 |
| [history.zip](history.zip) | I0001–I0012 | 12 | 78 | 旧索引、说明和原分支中的三个 README 版本 |

[批次表](batches.tsv)的 `entry` 为阅读入口，`directory` 为原路径前缀。`first` 和 `last` 按固定历史的第一父链顺序标识一组在本次比较中首次和末次变动。`topics` 可多选，用于导航。[逐文件表](files.tsv.xz)逐行保留组号、短文件名、完整原路径、字节数、内容摘要、Git 对象号及首末提交。短名影响 3,750 份文件，单个组内相对名最长 96 个字符。原来的路径与文件内容均可查证。历史索引中的旧路径和旧结论不覆盖主仓。
