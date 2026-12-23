# 1056　跨过多只旧格的带格，只须分别认出两个外侧

2026-12-23 UTC · [两种减样](1053_promotion_after_the_last_batch_fixes_the_entire_wall_set.md#keep) · [非条格](1055_all_large_raw_cells_leave_only_strips_on_input_walls.md) · [恢复真面](618_charging_new_projection_cuts_by_thinning_the_real_faces.md#restore) · [标记转移](619_unscaled_exponential_moments_for_all_spatial_column_cores.md#transfer) · [English proof](#english)

<a id="main"></a>

## 1　两个方向相反的包含

带格采用 1055 的规则，先把有上、下内点事件的条格改作非条格。固定 1053 的全部原始墙。

**引理 1。** 在 $S$ 不变时，把一些 $B$ 只降为纯标记，按 1053 的登记重作选留。以前保留的墙片仍被覆盖。

**证明。** 固定墙上，真截痕只减少，内端点引起的竖切只减少。直接带的实穿位置即使不再需要固定切分，仍有 1053 第 1 节的补充登记。由投影支撑确定的直接站和所有原始墙相遇登记也仍在。若一个内端点不再引起固定竖切，其处的实际直接带仍以原高度范围接入，留下相应登记。在原始延长片内，端点所属的直接带跨过该初始空隙整列。在直接带内，另一原边的投影位置原已登记本带整列。每一旧基本片的开部进入一只新基本片，原先的正长登记仍有正长的部分在其上，沿实际边的开接触也不会消失。因此新基本片保留。$\square$

这与固定 $R$ 只删 $G$ 的情形方向相反。后一情形旧格可以通过至多常数个纯标记保留完整带格，见 1053。内点事件的三面支撑不动，删除串内弦不会新增事件，因真三重交不在这些墙上。外侧由事件给出非条格见证时也保留它。

<a id="outer"></a>

## 2　从一片看到两端

带格 $Q$ 的正侧 $F$ 是一只外端原始条格的一整张竖直面。两个端点都是厚度零的位置。记它们在空间的连线为 $\ell_F$。对各侧在小表中列出

* 非条格所有两端收缩的正侧连线，
* 合并后的带格的两张正侧连线。

这些表的长度均为 $O(M)$。从 $B$ 独立降半数，保住外端原始条格的两道竖墙、两条零边的真支撑和端点处的局部约束，投影四边形仍完全相同。确实旧格只扩大，四个支撑方向已限死投影，端点高度被相反两界限死。若新格变成非条格则已入表。否则这道外侧在合并时也不会丢失。原来有开片已选留时用引理 1，合并只能越过**整张未留片**。原来是外露内墙时，保住对岸非条见证。若整侧只有一部分被另一墙接入，接入处已经有正长登记，属于第一种。于是一个连线只须常数个支持，恢复概率有正下界。给定两表，同一条线段至多有常数个侧面副本。它在固定边平面内，两端之间相对内部的弦点属于该面，若弦在真面上取相应邻侧。每点只有常数个扇区。

对大表 $\ell_F$ 记 $g(\ell_F)$ 为闭接触它的纯标记数。定义支撑外的标签只有在相对内部横穿时才会相遇。这样的标签恢复为真面会切进大格开部，不能恢复。因而照 618 第 3 节，
$$
                    \mathbb E\sum_F e^{c g(\ell_F)}=O(N).        \tag{1}
$$
这里两侧分别读，没有要求少放真面以后整条带仍在。

<a id="core"></a>

## 3　没有跨旧格使用四位读数

沿每条零边也有同一估计。从真交段用 615 式 (3) 的几何间隙。不同截段对同一实际位置只有常数重数，可能切得很细时用指数减一后的超可加性，有界的每段端点项用段数支付。$R$ 的边际是真概率 $\Theta(p)$ 的独立样本，条件于 $R_0,B$，其余标签成为纯标记的概率是 $(1-q)p/(1-qp)\le p$。

令 $K_Q$ 为投影四角上四个空间点的凸包。记 $w_Q$ 为接触 $K_Q$ 或有实际原边进入 $Q^\circ$ 的非真标签数，$g_Q$ 为其中纯标记数。则
$$
                  \boxed{\displaystyle
                     \mathbb E\sum_Q e^{c(p w_Q+g_Q)}=O(N).}    \tag{2}
$$
确实纯标记的原边不进 $Q^\circ$，因为合并只跨不含原边的墙片且不越过接入处。在 $Q$ 内切过 $K_Q$ 的纯标记给完整平面截面，分离一对生成点。两条零边和两条 $\ell_F$ 组成的闭路上必有接点。定义标签和仅在相对边界相遇的例外按 619 的一般位置只加常数。故 (1) 给 $g_Q$ 的指数矩。再独立删半数 $G$，保住整个 $Q$ 的代价有常数界。条件于 $R_0,B$，纯标记概率至少 $p/2$，删半后未在小样本者的补回概率至少 $p/4$。因此用 619 的二项下尾转移给 $p w_Q$ 即可。小表内 $N$ 的规模估计依然成立，因减小纯标记概率只会减小 $M$ 的共同上界，可重用同一批原始墙的上界。$\square$

带格开投影内没有真实上、下顶点，零边在整串上都是同一仿射段。每条非平凡真折线连接两道正墙。故上、下各自是一排，首末横线为两条零边。不必把排中的每根真折线加入 $K_Q$。由 (2) 及 631 的切割，这些带格的中间部分也达到目标预算。至此所有中间体的切割只需 $O(N)$ 的期望费用，剩余四边形排的两侧**全在输入原边墙上**。

<a id="english"></a>

## English proof

Use the bands of Note 1053 with the interior-vertex convention of Note 1055. Under demotion at fixed $S$, real traces and their required splits only disappear. The old stations still register the corresponding sections, including crossings of the carrier with demoted faces and actual rim locations. An old trace endpoint in an extension caused a direct meeting across that initial column. In the direct part the whole section is registered. Thus each retained piece remains covered. This inclusion is opposite to pure deletion at fixed real faces.

For one outer side keep the two positive and two zero-side supports of its terminal raw quadrilateral and the local endpoint supports. Its projection cannot expand. If it becomes a nonband, the two-tip chord is still listed. Otherwise it stays external to band merging by persistence of a retained patch or by keeping a nonband witness opposite an exposed omitted cut. This gives bounded recovery for each chord, with bounded multiplicity, without preserving the whole chain under demotion. Use Note 618 on these chords for (1). Zero-side chords use the geometric gaps on actual pair segments.

Pure labels have no rim in the merged open body. A transverse contact with the four-point hull separates two generators and is witnessed on the cycle of the four chords. The usual general position convention costs boundedly many further incidences. Under pure deletion the entire band can be preserved by boundedly many labels. The binomial transfer of Note 619 gives (2), including entering rims. No four-bit estimate was used across different initial cells. Each end of a band consists of a single run, with the two zero sides as terminal chords. Together with Note 1055 this pays for all middle bodies and leaves only runs on original edge walls.
