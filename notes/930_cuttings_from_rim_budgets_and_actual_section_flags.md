# 930　只为切开的真实截面计费的任意维切割归约

2026-12-23 · [手册第 47.6 节第 7 问](https://arxiv.org/pdf/1702.03676#page=22) · [抽样约定](151_handbook47_cuttings_and_exact_subdivisions.md#survival) · [简单位置的超平面局部界](154_sharp_cuttings_under_boundary_avoidance.md#convex) · [三维零冲突端](590_quadratic_plus_triples_exact_tetrahedral_subdivisions_for_triangles.md#main) · [补充来源](../experiments/handbook_20261223/README.md) · [English summary](#english) · [截面复算](../experiments/handbook_20261223/section_flags.py)

<a id="main"></a>

## 1　把冲突条件降到相对边界

固定 $d\ge3$。在一个包含全部输入的大闭单形 $W$ 中给定 $n$ 张闭的 $(d-1)$ 维单形 $T_i$，每个标签单计。令 $H_i=\operatorname{aff}T_i$，$p=r/n$，$q=1/p$，$1\le r\le n$。令 $m$ 为有公共点的 $d$ 元标签组数。以 $\tau$ 记普通 $1/r$ 切割的最小规模，开内部冲突，允许 Steiner 点和非共形细分。常数规模的外部处理同 151。

对非空的 $j$ 维凸多胞体 $P$，令 $f(P)$ 为完整面旗数，旗从点到 $P$，每个维数恰出现一次。点的值为一，线段为二，多边形为边数的两倍。对满维闭凸块 $C\subset W$，定义

$$
 V_s(C)=
 \sum_{\substack{|I|=s,\ \operatorname{rank}\{\mathbf n_i:i\in I\}=s\\
 \dim D_I(C)=d-s,\ D_I(C)\cap C^\circ\ne\varnothing}}
 f(D_I(C)),\qquad
 D_I(C)=C\cap\bigcap_{i\in I}T_i,                                  \tag{1}
$$

其中 $\mathbf n_i$ 是支撑法向量，$V_0(C)=f(C)$。只取相互独立法向量的组。真实截面按仿射维数计旗，空集不计。也可在下述充分条件中进一步只计在 $C$ 中全截的标签。

**定理 1。** 设 $\mathcal C$ 是 $W$ 的有限凸多胞体分割，开内部两两不交。每块开部只遇到至多 $Aq$ 个标签的相对边界，$A$ 为固定常数。则
$$
 \tau\ \le\ O_{d,A}\left(
  mp^d+\sum_{C\in\mathcal C}\sum_{s=0}^{d-1}p^s V_s(C)
                         \right).                                 \tag{2}
$$
标签、分割均无需简单位置。允许各块的面数无界。条件只控制余维二的原边界，未限制有多少张原片整片穿过当前块。

反过来，若目标切割已存在，把它限制在 $W$。每只非空满维交块至多 $2d+2$ 个侧面，开部至多 $q$ 个访客。因此对这份分割，每块的内层和为 $O_d(1)$，且可取 $A=1$。故手册原问等价于在全部输入上找到满足边界预算、且 (2) 中加权旗数总和为 $O_d(r^{d-1}+mp^d)$ 的**任意凸分割**。下文的递归平面切割只是寻找此分割的一种充分方式，不要求逆向构造也有递归结构。

## 2　一道切面增加多少旗

**引理 2。** 若 $G$ 在 $j$ 维凸多胞体 $P$ 的仿射包中切开其相对内部，得 $P^+,P^-$，且 $G$ 不含整个仿射包，则
$$
 f(P^+)+f(P^-)\le f(P)+2j f(P\cap G).                             \tag{3}
$$
切面可以通过任意旧顶点或旧低维面。

**证明。** $j=1$ 直接计数。旗数等于各侧面的旗数之和。截面作为新侧面付两次。每个被真正切开的旧侧面 $F$ 由归纳比原来多付至多 $2(j-1) f(F\cap G)$。这些 $F\cap G$ 是截面的互异侧面，因它们的相对内部包含原侧面相对内部的点。只碰到而未切开的旧侧面至多照旧付一次。相加即得 (3)。$\square$

## 3　任意凸框内全超平面的抽样

在 $C$ 中先只给一族全超平面。用 $U_s(C)$ 记 (1) 以 $H_i$ 代替 $T_i$ 后的数。对于任意样本 $R$，逐个插入其超平面。由 (3) 在各个被切开的块上相加，再到新超平面上重复，得
$$
 \sum_{P\ {\rm chamber}} f(P)\le
 \sum_{s=0}^d 2^s\frac{d!}{(d-s)!} U_s(C;R).                       \tag{4}
$$
确切地说，每次下到一张新面，只需处理此前超平面在其上的限制。若此前有重合面，则新面根本没有切开任何开块。平行或包含当前仿射包的限制也不产生新切口。每次递归增加一个独立法向量，并需要穿过原 $C$ 的开部。标签按插入序的逆序选取，故同一组不重复。按概率 $p$ 独立抽样，(4) 的期望至多 $O_d(\sum_s p^s U_s(C))$。

固定一次对所有子样本、全部可能顶点的取值互异的线性函数。在每个闭室用最低顶点向不包含它的各侧面递归取锥。所得满维单形数不超过完整面旗数。即使顶点非简单，每只这样的单形也有至多 $d+(d+1)d$ 个样本标签的保留证书。

为验证这一点，沿这只单形的取锥链逐层保留定义下一侧面的一个不等式。每层的最低点在该层仿射包中最小化固定目标。目标在这个仿射包上的限制可以表示成紧约束的内法向量的非负组合，取至多 $d$ 个即够。这由有限维线性规划的最优性条件及锥版 Carathéodory 定理得到。保留这几个约束，固定框的约束始终都在。删除其他样本后，取含旧开室的新室，链上的各等式仍在，旧面仍被相应的新面包含，且由保留的逐层独立等式知维数不变。原最低点仍可行且仍最优，取值互异保证唯一。每一步的下一侧面仍不含当前顶点，故整只单形重现。

现在把样本独立减半。每只单形以至少 $2^{-d(d+2)}$ 的条件概率重现。给定小样本，原样本的额外标签各以 $p/(2-p)$ 独立补回。一只小样本单形若被 $w$ 个全超平面穿过，重现还要求这些标签都没有补回，概率至多 $\exp(-pw/2)$。不同单形的重现可按几何位置单射地指给小样本单形。由 (4) 及尾积分，
$$
 \mathbb E\sum_\Delta(1+(pw_\Delta)^d)
     =O_d\left(\sum_{s=0}^d p^s U_s(C)\right).                    \tag{5}
$$
选择一份不超出该界的样本。超过 $q$ 的单元用通常的全超平面切割，以参数 $w_\Delta/q$ 裁回单元，仅耗 $O_d((pw_\Delta)^d)$。这里使用[手册定理 47.5.1](https://arxiv.org/pdf/1702.03676#page=19)的全超平面形式。这样获得每只开单元至多 $q$ 个全平面冲突的普通切割。

## 4　各块只计算真实交

在 $C^\circ$ 内先暂存碰到原相对边界的至多 $Aq$ 个标签。对其余访客，$H_i\cap C^\circ$ 连通且不碰 $\operatorname{relbd}T_i$，故整个截面在 $T_i$ 内。取闭包可知 $H_i\cap C=T_i\cap C$。对这些全截标签使用 §3。其 $s<d$ 的每份费用都是 (1) 中的一项。$s=d$ 每一组法向独立的原片只有唯一交点，仅能进入一块的开部。因此这项总和至多 $p^dm$，不重复支付边界点。

补回暂存标签，每只单形至多遇 $(1+A)q$ 个原片。对其实际开访客的支撑作常数参数的全超平面切割，裁回单形，复杂度增加固定倍数。重合超平面按标签计，可将各重合副本微扰，用有界框内的紧性恢复，见 [151 §3](151_handbook47_cuttings_and_exact_subdivisions.md#general)。这就证明了定理 1。$\square$

同一证明允许暂存任意 $Aq$ 个开访客，只须其余开访客均在本块全截。沿着原片自身边界作切口不会产生额外的开冲突。

<a id="bsp"></a>

## 5　递归切面上的望远镜求和

给定一棵有限的递归平面分割树。每次用一张超平面 $G_\nu$ 切开当前凸块 $B_\nu$，叶块满足定理 1 的边界预算。记 $P_\nu=B_\nu\cap G_\nu$。对每个 $s<d$，只取在 (1) 的 $B_\nu$ 上合格、且 $D_I(B_\nu)$ 在 $G_\nu$ 的两个严格开侧均有点的 $I$。令 $b_{\nu,s}$ 为这些组的 $f(D_I(B_\nu)\cap G_\nu)$ 之和。特别地 $b_{\nu,0}=f(P_\nu)$。

**定理 3。** 有
$$
 \tau\le O_{d,A}\left(r^{d-1}+mp^d+
             \sum_{\nu}\sum_{s=0}^{d-1}p^s b_{\nu,s}\right).     \tag{6}
$$
**证明。** 子块内合格的截面在父块内也合格。固定一个 $I$，若两严格侧都有点，由 (3) 付 $2(d-s)$ 倍切出的旗数。只有一侧时至多一份原代价，截面完全落在刀上时两个子块的开部都不收费。沿树相加只剩根价和各刀增加量。根处每份 $D_I(W)$ 由常数个约束定义，故 $\sum_{s<d} p^s V_s(W)=O_d(\sum_{s<d}(pn)^s)=O_d(r^{d-1})$。代回 (2) 即得。$\square$

在三维记 $a_\nu$ 为当前区域中被这一刀真正切开的原三角片数，$e_\nu$ 为被这一刀真正切开的、来自不同非平行支撑的两片公共线段数。一段必须有点分别在两个开侧，故只在内部穿越处收费。由 $b_{\nu,1}=2a_\nu$，$b_{\nu,2}=e_\nu$，得到
$$
 \boxed{\displaystyle
 \tau\le O_A\left(r^2+mp^3+
   \sum_\nu [\, f(P_\nu)+p a_\nu+p^2 e_\nu\,]\right).}         \tag{7}
$$
若有触边退化，$a_\nu,e_\nu$ 在这里按 (1) 的内部和维数条件统计，放宽成全部真切开数也给上界。这个式子不含所有穿刀标签数的平方，也没有漏到叶内的虚支撑站项。代价是叶端需要边界预算。与不设该预算、改付漏虚站费用的 Q859T 条件不能直接互换。

## 6　同一刀表上两种计费确实可以相差一整次幂

在三维局部三棱柱 $0\le x,\ 0\le y,\ x+y\le1,\ 0\le z\le1$ 内工作。固定整数 $t\ge2,q\ge1$，$n=tq$，$r=t$。取 $t$ 个非空相继等宽的 $x$ 段。每段内放 $q$ 个不同的阈值 $a_i$，高度 $z_i\in(0,1)$ 全部互异。三角片为
$$
 \{z=z_i,\quad a_i\le x\le1,\quad 0\le y\le 1-x\}.
$$
沿 $x$ 递增在段间切开。每块开部只遇本段 $q$ 枚阈值的相对边界，其他两边在原外壁上。第 $j$ 刀有 $a_\nu=jq$ 而 $e_\nu=0$，切面是矩形。于是 (7) 的刀表总价为 $O(t^2)$，相同刀表若逐刀用 $p^2 a_\nu^2$ 则合计 $\Theta(t^3)$。这只比较两种计法，不是对最少切割数的下界。

## 7　还缺少的估计

(2) 给无条件的等价表述，(7) 给树形分割的充分条件。没有证明对任意输入都存在低价的树。尤其是只把原边界分到每格至多 $Aq$ 条，不能由此断言长的真实交段只会被切开常数次。相反，空处的支撑面交点无需跟踪。在三维，选择切面时可直接以原片和真交段的断裂次数作为几何目标。

<a id="english"></a>

## Proof in brief

In a convex partition with at most $A/p$ original relative boundaries entering each open cell, it suffices to bound the weighted flag sum (2). Interior visitors whose boundaries miss the cell fill their entire supporting sections. Insert a sample of these hyperplanes. Cutting a polytope adds at most twice its dimension times the flag count of the section, by induction on its facets. Restriction to successive cutting planes selects independent labels in decreasing insertion order. This proves (4), including nongeneric sections.

Use a fixed generic objective to pull each chamber from its minimum. Retaining each facet on a recursion path and a conic optimality certificate for each successive minimum forces the same simplex after deletions. The uniform bound on the size of this certificate gives (5) by thinning. Refine overloaded simplices by ordinary hyperplane cuttings, then reinsert the visitors set aside at the beginning and refine by a constant factor. An independent $d$-tuple contributes to at most one open cell, and only if the actual input simplices meet. Conversely a sharp cutting clipped to the frame has bounded cost per cell. For recursive planar cuts the flag increments telescope, giving (6) and (7). The required low-cost partition is still unknown in general.
