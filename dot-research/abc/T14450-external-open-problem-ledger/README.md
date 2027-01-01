# 外部开放问题、猜想与研究副产品索引

**2027-01-01 首版。** 这份索引独立于专著 A/B/C 原问题进展。后续每有可验证的外部开放问题、猜想、相关文献的未解命题，追加一条记录；不将本项目自行定义的技术障碍冒称外部开放问题。外部出处须尽量核对原论文的命题、假设及原文页码。将证明状态与新颖性状态分开；即使严格推出原文命题，也不等于已确认无人更早解决或已通过同行评议。

## 已证：吻合外部文献明确陈述的开放问题

### EXT-001 — Random Sampling with Removal：一般 violator space 的删除依赖
- **外部来源：** K. L. Clarkson, B. Gärtner, J. Lengler, M. Szedlák, *Random Sampling with Removal*, Discrete & Computational Geometry 64 (2020), 700–733. [正式 DOI](https://doi.org/10.1007/s00454-020-00193-0)；[作者 arXiv 版本](https://arxiv.org/abs/1512.04226)；[ETH 正式公开稿](https://www.research-collection.ethz.ch/items/5074450a-ac12-403a-8da8-19437498b5ed)。正式版 p.730 明确提出一般 violator spaces 中随删除量 k 指数增长的上界能否降为多项式，p.731 进一步指出线性也可能成立。arXiv 版本 p.31 对应同一问题（Theorem 27/31 区分一般与额外正则假设）。
- **项目结果：** [T14360](../T14360-general-violator-removal-linear-bound/)；[文献核对补充 T14375](../T14375-violator-removal-bibliographic-correction/)。
- **精确定理：** 对具有 consistency / locality、组合维数 δ 的一般有限 violator space，从 n 个约束均匀抽取 r 个后，允许看过样本任意删除至多 k 个。所有删除集合的最大违反数的期望不超过 8(δ+k)n/r；当 r≥4(δ+k) 时，未抽样违反数最大值满足尾界 min{1,8^(δ+k) exp(−rh/(2n))}。在 δ+k≤r≤n/2 的常见参数范围，有匹配阶下界。无非退化、基唯一性及基正则性要求。
- **证明状况：** 自包含组合证明，根复核；316 个有限 violator spaces、349,912 项精确控制独立复现。原文假设和开放问题已核对。**相对于所述原题，数学结论已证。**
- **文献优先性：** 定向后续文献检索尚未发现同样一般界；未完成穷尽查重，亦未经过外部同行评审。不宣称历史首证。
- **实际副产品：** [T14380](../T14380-c123-compressed-rankk-sample-index/)、[T14410](../T14410-c123-tolerant-lptype-sunflower-dimension/)、[T14435](../T14435-c123-persistent-all-prefix-conflict-dictionary/)；压缩采样 Top-k 冲突字典、容忍型 LP-type 维数与跨尺度复用。

## 相关结果与原创猜想（不得计作外部开放命题已证）

### REL-001 — Hartshorne–Zak 临界维数的普通球密度实几何刚性
- Zak 的线性正规性与四类 Severi 多样体分类是已知代数定理：[Zak 1986](https://doi.org/10.1070/SM1986v054n01ABEH002963)。四种紧实射影平面的球面嵌入及圆形射影线也是经典：[Atiyah–Berndt 2002](https://arxiv.org/abs/math/0206135)。
- 项目新结果：普通球有限精确迹密度到切空间的桥接、四种临界实维数的实际普通球见证、正性导出的实 Möbius 刚性。[T14320](../T14320-c5-ball-density-secant-defect/)，[T14345](../T14345-c5-four-division-algebra-sphere-incidence/)，[T14440](../T14440-c5-all-four-real-critical-Mobius-rigidity/)，[T14420](../T14420-c5-four-projective-plane-uniform-pole-density/)。
- **已证范围：** 光滑、不可约、非退化且与实流形等维的复代数闭包假设下；不是新证明整个 Zak 定理，更不是外部未解猜想的无条件解决。
- **原创独立猜想 CONJ-001：** [实共形割线刚性猜想](../T14445-CONJECTURE-real-conformal-secant-rigidity/)，试图彻底去掉复代数闭包限制。**未证。**

## 续录规范

每一项记录：标识、原始文献及命题定位、原题陈述与假设、项目定理、证明与精确复算路径、是否完整覆盖外部原命题、尚未解决之范围、优先性查重状态。若仅改进常数、特殊子类或证明另一个相关命题，放入相关/部分推进区；若是反例则写明推翻的精确命题、不是其邻近的一般猜想。独立追加日期版本，保留原记录和更正，不覆盖已有证明。
