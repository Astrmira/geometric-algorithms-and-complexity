# 1818　平面弱网的每个超线性幂次门槛等价于一类严格凹链表的存在

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [装填](1816_a_two_sided_depth_packing_test_for_planar_weak_nets.md#main) · [抽样](1817_carrying_depth_through_ordered_row_sampling.md#main) · [原临界提取](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#english) · [共同坐标](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#main) · [核验](../experiments/handbook_20261223/depth_packing_and_ordered_sampling.py) · [English proof](#english)

<a id="main"></a>

令 $F(R)$ 为平面有限支撑概率所需弱 $1/R$ 网大小的上确界，$F_{\rm set}$ 限于互异点的均匀概率。给定
$$
               1<q\le3/2,\qquad h=q/(q-1)\ge3 .
$$
下文的存在都沿某列趋于无穷的参数。$d_T$ 是 [1816](1816_a_two_sided_depth_packing_test_for_planar_weak_nets.md#main) 的闭半平面深度。

**定理。** 下列条件等价。

1. $\limsup_{R\to\infty}\log F(R)/\log R\ge q$。
2. 把第 1 项换为 $F_{\rm set}$。
3. 存在 $N=m^{h+o(1)}$ 个互异平面点及其中的 $J=m^{h+o(1)}$ 行，每行有 $m^{1+o(1)}$ 个点，且
$$
                   \boxed{\ \sup_z\sum_i d_{T_i}(z)\le m^{1+o(1)}.\ }       \tag{1}
$$
4. 第 3 项成立，且可同时要求以下条件。点在 $0\le x\le1,\ |y|\le1$ 内，每个点的行度为 $m^{1+o(1)}$。各行按横坐标严格递增并成严格凹链。有非降的 $H_i>0$ 及直线 $\ell_i(x)=s_ix+b_i$，行内
$$
  |y-\ell_i(x)|\le H_i/100,\qquad
           |\text{任意两点的割线斜率}-s_i|\le 10H_i .
$$
共点两行有 $|s_i-s_j|>\exp((\log m)^2)\max(H_i,H_j)$。任意仿射 $g$、$v\ge0$ 和整数 $b\ge1$，每行落入 $|y-g(x)|\le v$ 且在此前至少有 $b$ 次高度不低于 $16v$ 的出现的点数至多
$$
                         m^{o(1)}(m/b+1).                                  \tag{2}
$$
全部次幂误差均一致。第 4 项特别使两行至多共一点。

**第 3 项给出下界。** 取最短行长 $l$，参数 $R=N/\lceil l/2\rceil=m^{h-1+o(1)}$。由 [1816 式 (2)](1816_a_two_sided_depth_packing_test_for_planar_weak_nets.md#main)，需要至少 $Jl/(2m^{1+o(1)})=m^{h-o(1)}$ 个刺点。这给出第 2 项。第 2 项蕴含第 1 项，第 4 项蕴含第 3 项。

## 1　用小参数预先排除横坐标集中的行

现从第 1 项证明第 4 项。取 $b_0=(1+q)/2>1$。按 $F(j)/j^{b_0}$ 在 $2\le j\le R$ 的整数纪录选取 $R$，使
$$
             F(R)\ge R^{q-o(1)},\qquad
             F(j)\le F(R)(j/R)^{b_0}\quad(2\le j\le R).                    \tag{3}
$$
确实，在任何达到第 1 项的整数序列上取前缀最大点，最大点趋于无穷，且 $q-o(1)>b_0$ 保证第一个不等式。实参数可先向上取整。

固定 $0<a<q-1$，使用
$$
 M=\lceil R^{1+a}\rceil,\quad R'=2R,\quad L=\log(2R'),\quad E=e^{\sqrt L}.
$$
取需要 $F(R)$ 个网点的概率（有界整数值），在原支撑上以总变差小于 $1/(4R)$ 有理化，展开为 $n$ 个标号。新表门槛 $k=\lceil n/R'\rceil$ 的网足以处理旧输入。按 [370 第 2 节](370_ordered_rows_for_arbitrary_planar_tables_and_all_sampled_centers.md#geometry) 置
$$
              t=\lfloor k/E^{70}\rfloor,\quad
              R_0=5nL^2/t,\qquad K=\lceil L^{20}R_0^a\rceil .
$$
若 $t=0$ 或 $t<KL^2$，取全表费用为 $R^{1+a+o(1)}=o(F(R))$，矛盾。370 的三角形网和距离网同样只费 $R^{1+a+o(1)}$。对每个未刺中的 $k$ 元凸包 $Q_i$，取该节给出的 $t$ 元候选行，竖段及反射按 [1817](1817_carrying_depth_through_ordered_row_sampling.md#main) 使用。以下额外预选的网也可以先取。

按横序将原标号每 $\lceil n/E^B\rceil$ 个分块，末块可短。$B$ 为足够大的固定数。对每块刺中其中含至少 $t/L^5$ 个标号的全部凸集。因 $n\ge F(R)$，块数至多 $2E^B$，块内所需参数向上取整后至多 $R E^{72-B}$（不足二取二）。用 (3)，总代价至多
$$
                    2F(R) E^{B+(72-B)b_0}=o(F(R))                          \tag{4}
$$
只要 $(b_0-1)B>72b_0$。记每块首项的横坐标表为 $Z$。

## 2　全平面约束与共同横区间

对余下凸包使用 [1816 定理 2](1816_a_two_sided_depth_packing_test_for_planar_weak_nets.md#main)，其参数为 $R'=2R$、$A=32$、$W=64M$，指定位置为相应竖直平移。由 (3)，$F(R/16)\le 8^{-b_0}F(R)$，其他费用都是 $o(F(R))$。所以必可取三组权界。用 [1817](1817_carrying_depth_through_ordered_row_sampling.md#main) 抽 $M$ 行和 $n_0\le R_0K$ 个位置。该引理也使用参数 $R'$。得到度数和深度均至多 $R^{a+o(1)}$，并有 $C(KL^2/b+L)$ 的历史界。由 [421](421_strictly_concave_rows_and_rank_separated_chords.md#main) 可在每行保留 $K$ 个严格凹的点，割线斜率离中心斜率至多 $5H_i$ 除以该行横跨度。

还可同时使每个抽中行在每个原秩块内的候选项抽中次数少于 $K/10$。先给定行，期望至多 $n_0t/(nL^5)=O(K/L^3)$，故对所有抽中行和块取并有效。每个用于行的真实位置在全样本至多有 $O(L)$ 份。因为任何这样的单点在三角形网下原重数低于 $t/(KL^2)$，给定一个抽样位置后其余副本期望至多五，对位置取并即可。

每行的首四分之一和末四分之一都跨越至少两个秩块，故各自的横坐标闭区间中都有 $Z$ 的一项。取最常用的一对，保住至少 $M/(2E^B)^2$ 行。只留两个坐标之间的项，各行仍有至少 $K/2$ 项。把这个公共区间归一到 $[0,1]$。区间长度不超过任一参与行先前的横跨度，所以割线误差至多 $5H_i$。

## 3　方向与度数

用 [377 引理 2](377_row_sampling_and_separated_slopes_at_each_label.md#directions)，分离倍率取 $\exp(L^3)$。只损失对数的固定次幂。对同位置的样本副本只留度数最大的一个，至多再损失一个 $O(L)$ 因子。于是关联总数 $I=R^{1+2a+o(1)}$，两侧顶点数各至多 $R^{1+a+o(1)}$，最大度数至多 $R^{a+o(1)}$。按此步开始时的总顶点数 $V$，反复删去当前度数小于 $I/(2V)$ 的点或行。损失至多一半。两侧度数均为 $R^{a+o(1)}$，两侧顶点数各为 $R^{1+a+o(1)}$。所有操作只删项或作共同可逆仿射变换，深度上界保持。最后作一次公共纵向正缩放使 $|y|\le1$，高度与斜率同时乘相同因子。

令 $a$ 从下方充分慢地趋于 $q-1$，取 $m=\lfloor R^a\rfloor$。式 (1)、(2) 和其余条件全部得到。$\square$

## 4　端点的一种更强等价形式

$q=3/2$ 时，可在第 3 项中额外要求同行横距、同点各行割线斜率间距均大于 $1/m$，$0\le x\le1,\ |y|\le1$，割线斜率绝对值至多一，各行严格凹并落在半宽至多 $\exp(-m^{1-o(1)})$ 的仿射带中。确实，第 3 节末尾先截到共同最小行长，用它重新记 $m$。截前的历史界仍有 $O(KL^2/b+L)$ 的具体形式，$K=m^{1+o(1)}$，符合 [951](951_a_common_horizontal_scale_for_many_late_determinants.md#main)。由 [1726 定理 2](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#main) 取共同坐标及后段。该步为共同可逆仿射变换和删项，后段有 $m^{4-o(1)}$ 次出现，行数至多 $m^{3+o(1)}$。舍去长度小于后段平均行长一半的行即可。反向仍然只用 (1)。

因此，在任一固定 $q$，构造第 3 项即可把下界推到该幂次的上极限，排除第 4 项则给出严格低于该幂次的统一上界。此处未断言任何 $q>1$ 的构型存在，也未排除端点构型。

---

<a id="english"></a>

# Every superlinear power threshold is equivalent to a sparse table of concave chains

Fix $1<q\le3/2$ and $h=q/(q-1)$. Let $F$ be the worst weak $1/R$-net size for finitely supported planar probabilities, and $F_{\rm set}$ its restriction to uniform probabilities on distinct sites.

**Theorem.** The following are equivalent.

1. $\limsup\log F(R)/\log R\ge q$.
2. The same holds for $F_{\rm set}$.
3. Along a sequence $m\to\infty$ there are $m^{h+o(1)}$ distinct planar sites and $m^{h+o(1)}$ rows on them, each with $m^{1+o(1)}$ entries, satisfying $\sup_z\sum_i d_{T_i}(z)\le m^{1+o(1)}$.
4. In item 3 one may also require the following. Each site has degree $m^{1+o(1)}$, $0\le x\le1$ and $|y|\le1$. Each row is a strictly concave chain on distinct abscissae. For nondecreasing $H_i>0$ the row lies within vertical distance $H_i/100$ of a line of slope $s_i$, and all its secant slopes differ from $s_i$ by at most $10H_i$. Rows sharing a site satisfy $|s_i-s_j|>\exp((\log m)^2)\max(H_i,H_j)$. For every affine $g$, $v\ge0$, integer $b\ge1$, each row has at most $m^{o(1)}(m/b+1)$ entries within vertical distance $v$ of $g$ having at least $b$ prior occurrences of height at least $16v$. Errors are uniform.

*Proof.* With $N$ sites and minimum row length $l$, [1816, Theorem 1](1816_a_two_sided_depth_packing_test_for_planar_weak_nets.md#english) gives at least $m^{h-o(1)}$ required points at $R=N/\lceil l/2\rceil=m^{h-1+o(1)}$. Thus 3 implies 2. It remains to deduce 4 from 1.

Set $b_0=(1+q)/2$. Taking prefix maxima of $F(j)/j^{b_0}$ on integer witnesses to 1 gives a sequence with
$$
 F(R)\ge R^{q-o(1)},\qquad
 F(j)\le F(R)(j/R)^{b_0}\quad(2\le j\le R,\ j\text{ integral}).
$$
The maximizing indices tend to infinity since $q>b_0$. Round real witnesses up first. Fix $0<a<q-1$, and set $M=\lceil R^{1+a}\rceil$, $R'=2R$, $L=\log(2R')$, $E=e^{\sqrt L}$. Rationalize an extremal probability on its support within total variation $1/(4R)$ and expand to $n$ labels. A net at threshold $k=\lceil n/R'\rceil$ suffices for the original problem. Use [370, Section 2](370_ordered_rows_for_arbitrary_planar_tables_and_all_sampled_centers.md#geometry) with
$$
 t=\lfloor k/E^{70}\rfloor,\qquad R_0=5nL^2/t,\qquad K=\lceil L^{20}R_0^a\rceil .
$$
If $t=0$ or $t<KL^2$, taking all labels would cost $R^{1+a+o(1)}=o(F(R))$. The preliminary triangle and distance nets in that proof cost this much as well. For each remaining hull take the length $t$ candidate there.

Additionally partition the original labels by horizontal rank into blocks of $\lceil n/E^B\rceil$ entries, allowing a shorter last block. Stab every convex set containing at least $t/L^5$ entries of any one block, using a separate weak net per block. For fixed $B$ with $(b_0-1)B>72b_0$, there are at most $2E^B$ blocks. As $n\ge F(R)$, their parameters rounded up and raised to at least two are at most $R E^{72-B}$ for large $R$. The total cost is at most $2F(R)E^{B+(72-B)b_0}=o(F(R))$ by the record property. Let $Z$ list the first abscissa of each block.

On the remaining hulls use [1816, Theorem 2](1816_a_two_sided_depth_packing_test_for_planar_weak_nets.md#english) with $R'$, $A=32$, $W=64M$ and the downward translates from [1817](1817_carrying_depth_through_ordered_row_sampling.md#english). The smaller problem costs $F(R/16)\le8^{-b_0}F(R)$, and all other costs are $o(F(R))$. Thus the weight bounds hold. The sampling lemma in 1817 gives $M$ rows and at most $R_0K$ positions, maximum degree and total depth at most $R^{a+o(1)}$, and history bound $C(KL^2/b+L)$. By [421](421_strictly_concave_rows_and_rank_separated_chords.md#main) keep $K$ strictly concave entries per row with secant error at most $5H_i$ divided by its horizontal span.

Two further events hold with high probability. Given the sampled rows, the expected number of sample hits from one candidate in one block is at most $n_0t/(nL^5)=O(K/L^3)$. Thus every such count is below $K/10$ by a binomial tail and a union bound. Every used site has $O(L)$ sample copies, since by the preliminary triangle net it has fewer than $t/(KL^2)$ original labels. Conditional on one position there are at most five further copies in expectation, so take a union bound over positions.

The first and last quarters of any selected chain each span a block boundary, so their closed horizontal ranges each contain a member of $Z$. Take the most frequent pair, retaining at least $M/(2E^B)^2$ rows. Keep only entries between these two coordinates, at least $K/2$ per retained row. Normalize that interval to $[0,1]$. Its length is at most the preceding span in each participating row, giving secant error at most $5H_i$.

Apply [377, Lemma 2](377_row_sampling_and_separated_slopes_at_each_label.md#directions) with separation factor $\exp(L^3)$, losing only a fixed power of $L$. At each site keep just the highest degree copy, losing at most a further $O(L)$ factor. There are now $I=R^{1+2a+o(1)}$ incidences on $V\le R^{1+a+o(1)}$ vertices in total with maximum degree at most $R^{a+o(1)}$. Iteratively remove vertices on either side with current degree below $I/(2V)$, losing at most half the incidences. Both sides have size $R^{1+a+o(1)}$ and degrees $R^{a+o(1)}$. Depth is preserved or decreased by all restrictions and common invertible affine maps. Scale vertically to bound $|y|$ by one, scaling all heights and slopes together. Taking $a\uparrow q-1$ sufficiently slowly and $m=\lfloor R^a\rfloor$ proves 4. $\square$

**At $q=3/2$**, item 3 remains equivalent if one also requires strictly concave chains in $[0,1]\times[-1,1]$, absolute secant slopes at most one, within-row horizontal gaps and between-row secant slope gaps at a shared site exceeding $1/m$, and affine half-widths at most $\exp(-m^{1-o(1)})$. Truncate the extracted rows to common minimum length, renamed $m$. The inherited bound $O(KL^2/b+L)$, $K=m^{1+o(1)}$, supplies the [history assumption of 951](951_a_common_horizontal_scale_for_many_late_determinants.md#main). Take the later stage of [1726, Theorem 2](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#main), which uses a common invertible affine change and restrictions. There are $m^{4-o(1)}$ surviving incidences in at most $m^{3+o(1)}$ rows. Discard rows shorter than half the average. The converse still uses only item 3.

This reduction does not establish existence for any $q>1$ or nonexistence at the endpoint.
