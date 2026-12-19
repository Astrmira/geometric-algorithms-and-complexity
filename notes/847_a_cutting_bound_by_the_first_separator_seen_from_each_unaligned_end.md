# 847　只给未对齐的原蓝端付到第一道预切线的距离

2026-12-19 · [English proof](#english) · [实际切口](826_a_cutting_bound_by_the_actual_load_on_a_feedback_set.md#main) · [穿缝路径](827_the_sharp_three_dimensional_bound_with_bounded_cycle_rank_per_component.md#main) · [随机次序](842_a_fourth_log_moment_on_blue_contacts_for_spatial_cuttings.md#main) · [宽孔](843_sparse_long_contacts_and_compatible_red_orders.md#main) · [降高](845_starting_at_arbitrary_red_seams_and_compressing_full_row_contacts.md#main) · [压缩](846_only_the_exposed_ends_of_blue_contacts_require_future_insertions.md#main)

<a id="main"></a>

## 1　一个同时使用两色的充分条件

在 782 的两端原曲面上，以 $c$ 记一道完整红接触，$L(c)=A(c)+Q(c)$ 用 825、824 的原费用。记 $\mathcal U$ 为 846 的未对齐原蓝端集。对每个 $a\in\mathcal U$，从这一头向内顺序列出原接触内部的红横穿
$$
                 C_a=(c_{a1},\ldots,c_{aw_a}).
$$
同一条红接触不会在一张表中出现两次。若两头均未对齐，就有两张方向相反的表。给定预切集 $F$，定义
$$
 g_a(F)=\max\{0\le j\le w_a:F\cap\{c_{a1},\ldots,c_{aj}\}
                                      =\varnothing\}.
$$
这只数第一道入选分隔**以前**的红线。令 $\Phi(j)=\log^4(1+j)$，取自然对数。

**定理 1。** 对三维输入，令 $N=r^2+m(r/n)^3$。存在开内部两两不交、覆盖空间、每只开部至多遇 $n/r$ 张实际输入的四面体切割，规模至多
$$
           \boxed{O\left(N+\mathbb E\min_F
              \left[\sum_{c\in F} L(c)+
                       \sum_{a\in\mathcal U}\Phi(g_a(F))\right]\right).} \tag{1}
$$
期望对原抽样。极小值在看到整份表后取，$F$ 没有断圈要求。也可逐个整分支和 826 的森林方法择优。

<a id="proof"></a>

## 2　只对预切后余下的横穿重新排位

**证明。** 固定抽样与 $F$。按 845 压缩，费用在取总期望时收 $O(N+\mathbb E\sum_{c\in F}L(c))$。按 846 在未插入的红接触上重新独立取均匀优先数。每道这样的红接触用其第一条压缩行求插入时的首块宽。它的行段内没有 $F$，所有分隔互异，故 842 引理 1 中 $j=1$ 的期望界不变。

其余旧块的开始位置来自余段的开部。在预切横穿一侧不会产生纪录。朝向另一头的纪录若发生，也只涉及该余段内部的前缀。宽度按射入侧的一条压缩行计，这行的全部内部红分隔仍互异，且余段内部各分隔都横穿它。因此 842 的积分原样成立。即便余段两端都是原端，也只需按该小段的内部红分隔数 $w'$ 付 $O(\log^4(2+w'))$。

每段按 846 引理 1 指给一头未对齐原端 $a$，且 $w'=g_a(F)$。指派不重复。原蓝端数和红接触数均为 $O(P)$，其中 $P$ 是**开缝前**的周长。特别地，虽有可能另产生很多两头已对齐的小段，它们不参与这项估计。所以
$$
                     \mathbb E_\pi T_\pi^F
                        \le C\left(P+\sum_{a\in\mathcal U}
                                       \Phi(g_a(F))\right).
$$
用 846 式 (1)、$\mathbb E P=O(N)$ 及 631 的中间切割，对每次样本选极小集，得到 (1)。开部还可避开 $L$。一般位置的极限及外部按 151。$\square$

<a id="example"></a>

## 3　消除整齐行的多付

取 $F=\varnothing$，只需计至少一端未对齐的蓝接触。843 两种高度下，完整区内部的接触均不计。仅有邻接中间行的 $2(q+1)$ 条可能提供未对齐端，每条宽 $t$。因此即使 $h=t^3$，第二项的确定性费用也只为 $O(q\log^4(2+t))=o(P)$，而原 $T_\pi$ 对任何次序都至少为 $\Omega(P\log^3 t)$。

本例比较同一抽象阵列上的费用。式 (1) 对实际几何输入的额外期望是否总为 $O(N)$ 仍需证明，且式 (1) 并非必要条件。

<a id="english"></a>

## English proof

Write $L(c)=A(c)+Q(c)$ for each complete red contact as in 825 and 824. For every original unaligned blue end $a$ in 846 list its successive internal crossings $C_a=(c_{a1},\ldots,c_{aw_a})$. Entries are distinct. If both ends are unaligned use both orientations. Let $g_a(F)$ count entries strictly before the first member of $F$, taking $w_a$ if there is none. Put $\Phi(j)=\log^4(1+j)$.

**Theorem.** For $N=r^2+m(r/n)^3$ the three-dimensional cutting has size at most
$$
       O\left(N+\mathbb E\min_F\left[
              \sum_{c\in F}L(c)+\sum_{a\in\mathcal U}\Phi(g_a(F))
                         \right]\right).
$$
Open interiors are disjoint and each meets at most $n/r$ actual inputs. The minimum is taken after sampling, without requiring a feedback set. One may also choose the forest method of 826 on other whole components.

**Proof.** Choose $F$ and compress by 845. The cost of this initial descent, after averaging, is $O(N+\mathbb E\sum_{c\in F}L(c))$. Give the remaining red contacts independent uniform priorities. The first block of an insertion is read in the first compressed row. Its interval has no preinserted internal crossing and separators are distinct. Use the unconditional $j=1$ estimate of 842.

Every later block starts inside a remaining piece. A preinserted crossing at an endpoint precludes a record from that direction. Other records only involve internal prefixes of the piece. The entering compressed row still contains every internal separator of the piece in order and has distinct separators. Thus the integral of 842 applies. A piece with $w'$ internal crossings costs $O(\log^4(2+w'))$ even when both orientations are needed.

By 846 assign each such piece to an original unaligned end $a$, with $w'=g_a(F)$. No end is used twice. The number of original blue ends and red contacts is $O(P)$ for the original perimeter. The possibly numerous pieces aligned at both new ends need no charge. Hence $\mathbb E_\pi T_\pi^F\le C(P+\sum_a\Phi(g_a(F)))$. Apply (1) of 846, $\mathbb E P=O(N)$ and 631. Minimize on each sample. Open interiors may also avoid $L$. Use 151 for limits and the exterior. $\square$

For $F=\varnothing$ full matches cost nothing. In 843 only $2(q+1)$ contacts next to the central row can contribute unaligned ends. Their width is $t$, so even for $h=t^3$ the deterministic extra charge is $O(q\log^4(2+t))=o(P)$, whereas every old order has $T_\pi=\Omega(P\log^3 t)$. This compares charges on an abstract array. Whether the additional expectation is always $O(N)$ on the actual spatial samples remains open.
