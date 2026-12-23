# 1069　非条格两岸都能预读交对，带格用实际来源岸

2026-12-23 UTC · [本墙弦](1065_one_bottom_chord_replaces_the_sign_test_on_every_anchored_rectangle.md#chord) · [外侧](1056_charging_the_compressed_bands_by_their_two_outer_sides.md#outer) · [局部恢复](1057_synchronizing_the_original_sides_by_spatial_marks.md#recovery) · [改真解码](938_recovering_multiple_crossings_from_one_gap_and_a_fixed_line.md#mixed) · [非完整线段](939_decoding_partial_segments_and_lines_selected_along_an_axis.md#axis) · [English proof](#english)

<a id="main"></a>

## 1　起点和计入的两类交对

采用 1066 的版本。上端向上。取 1065 的普通端点记录 $q$，红侧为 $F$，真间隔为 $\widehat q$。在非条格用任一岸，在带格只用**实际从标点读出该选线的那一岸**。每份记录试两种沿侧方向，记为 $\alpha$。在 $F$ 的相对内部看两张实际非真三角形的相对内部横交点 $y$，投影在指定前方，严格低于 $U$、高于 $\ell_F$。若一张为该墙自身的主人，另允许交点在其原边上，条件是从 $Q$ 内侧移向此墙时相交线段实际到达该点。计下列两类的并集。

* 至少一张的仿射支撑在 $q$ 的横标处严格低于 $U(q)$。
* 至少一张实际接触 $\widehat q$。

每对只计一次，权为 $\mu_i\mu_j$，合计 $M_\alpha$。所用前方只限在 $F$ 内，毋须给出另一个端点。实际使用时只在同一常规排内读，交点高于所用两端的真高度弦。此弦不低于 $\ell_F$。

**定理 1。** 对某个绝对 $c>0$，
$$
                   \boxed{\displaystyle
             \mathbb E\sum_\alpha \exp(c\sqrt{M_\alpha})=O(N).}      \tag{1}
$$
不需要额外的横切随机量或直接墙余量。

<a id="start"></a>

## 2　起点可以在联合抽薄后预先列出

用 1054 的联合抽薄，先将一半 $B$ 降为纯标记，再删一半现有纯标记。大、小表都采用 1053 的墙，已留下的原始墙不重新出发。小表按 1057 **完整**的标点规则（含 1066 加宽的第三类）列出普通端点和两种方向。带格来源端若在小表进入非条格，也列在内。

在非条格保住局部支撑、非条见证和一个标点证据即可，见 1057。带格来源端只保住所用的外端原始条格、两条零边的定义对和外侧证据。后者是原来的一份登记或另一侧的非条见证。原有登记在降真时仍在，删纯时留下登记的标签即可，见 1056 和 1057。保住起步标点本身的证据以及从它到 $q$ 的至多三张相继真支撑。旧的真实上沿在这些开段处不变。即使外端原始格变成了非条格，仍能由所保侧面读到这个点。保住的是这个点和起步所需的支撑，不要求仍有同一整排，亦不要求看到远岸。

这里若新格的常规排已改变，可**直接在小表每个标点读出的前两次普通变化上列起步**，不以变化处仍有完整选线为条件。非条格的特殊片普通角也照列。总期望表长仍为 $O(N)$，由 1057 的逐侧计数。给定大表，每份实际起步有绝对正概率被列到，按真实位置和局部扇区重数有界。

## 3　不再按整格入边数收取起点费用

在第一类中称支撑偏低的标签为低者。对每个低者沿 $F$ 从 $y$ 向 $q$ 走。因起点高度在 $\ell_F$ 以上，同 1065 第 3 节，或者遇到 $W_q$ 或 $\ell_F$，或者有实际原边在侧面横穿。这里 $W_q$ 指 $\ell_F$ 上方至 $q$ 的竖段。在相对边界的无关偶合由一般位置排除。于是所有实际参与的低者总权 $A_\alpha$ 受 1065 第 2 节的固定名单控制，
$$
               \mathbb E\sum_\alpha e^{c_0 A_\alpha}=O(N).         \tag{2}
$$
在带格只需来源原始表项及其四尖端价格。墙主若是低者另加常数。这一项在大表上估计。没有把非条格的全部入边名单按所有端点重复。

<a id="mixed"></a>

## 4　在真间隙上解码

固定小表的一份候选，不条件于实际采用它。由 998 的条件分布，各剩余标签独立，非真状态的权期望至多真概率的 $11$ 倍。按 938 的平面模型，从指定换面点向前读真间隙。为避开沿原边的强制相交，可将截面向指定格内平行移动充分小的量，起点也移到同一对真支撑的交线上。固定小表决定所用支撑、侧别和微移。所有可能状态有限，实际严格的交点、起步符号及同一侧内部前缀的读法在充分小的移动下都保持。具体地，从起点到任一所用交点投影的紧子段仍在该格的投影开部。若交点只在所测开区间的一端，以相对内部的稍长前缀读。起点取单侧真支撑，合格前缀上界凹、下界凸、正厚且中间无真面。墙主原边上的接点以进入 $Q$ 的真实交线单侧极限读取，微移后两张截线仍在相对内部横交；若已知它的身份，可在小表起步时指定其状态。原检验轴 $\widehat q$ 使用未移动的真交线。两类检验并不要求轴与竖截线共面。

给一低者 $i$，令 $d_i$ 为 938 第 3 节、939 式 (2) 意义的高邻居权，允许非完整段。对条件试验有
$$
       \mathbb E\left[\sum_{i\ {\rm 非真}}\mu_i(e^{c_1d_i}-1)
                                   \mid\mathcal S\right]\le C .
$$
记中括号内为 $B$。 两低者的权积和至多 $A_\alpha^2$。一低一高的实际总权积至多
$$
                  C(1+A_\alpha)\log(1+B).
$$
确实对参与的低者和一个权一的零值项用 Jensen，即有此界。第二类用 939 引理 2，从起点沿真交线两头读至首次真横穿，取所遇非真面的仿射检验线。合计权积 $Z$ 的平方根有统一条件指数矩。未移动的实际横穿在微移后仍是内部横穿，轴上的标签选择未变。

对上述小表价格用 (2) 以外的条件估计，成功时
$$
       \sqrt{M_\alpha}\le
          C\big(1+A_\alpha+\log(1+B)+\sqrt Z\big).
$$
每个实际记录成功率有统一正下界，故以小表余项和大表的 (2) 分别截尾即可。积分得 (1)。注意这里没有把大表上 $A_\alpha$ 的估计当作给定小表后的条件尾。$\square$

<a id="english"></a>

## English proof

Prelist both sides of a nonband and the actual source side of a selected band crossbar. Under joint thinning keep the local supports, one mark and the successive true planes leading to the switch. For a band keep its outer raw strip and one exterior certificate. A side may now belong to a nonband. Prelist the first two ordinary changes even if the new run has changed. This takes expected linear size, constant retention probability and bounded multiplicity.

Every low participant at a crossing above the fixed wall chord can be followed back to the priced lift or chord unless a rim intervenes. This is exactly the list estimate of Note 1065. Thus the total low weight has a summable exponential moment without repeating a large nonband's entire rim list. Condition on the small data only for the separate decoding estimates. For a pair ending on the wall owner’s rim, require an actual approach from inside the cell and charge the owner separately in the low count. A sufficiently small parallel shift into the cell preserves the strict tests and gives a valid positive convex-concave gap prefix. Use the mixed-star estimate of Note 939 for the high neighbours, with Jensen on the low centres, and the two directed axis prefixes for actual pair-line contacts. The low-low weight is at most the square of the low weight. Combining the tails on successful recovery proves (1).
