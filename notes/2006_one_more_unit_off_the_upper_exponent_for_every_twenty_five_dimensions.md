# 2006　一般高维弱网的指数每二十五维可再减一

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [物理坐标](2003_a_general_dimension_minus_three_upper_exponent_from_dimension_sixty_one.md#main) · [三角剖分](2004_additive_relations_between_products_of_projected_rows.md#triangulate) · [共同比值](2005_the_unread_ratio_separates_a_gap_or_adds_independent_rows.md#count) · [原归纳](2000_subtracting_a_fixed_fraction_of_the_dimension_in_a_general_weak_net_upper_exponent.md#cost) · [有限核验](../experiments/handbook_20261223/sumsets_and_inserted_rows.py) · [English proof](#english)

<a id="main"></a>

## 1　适用范围

对任意有限支撑概率，以 $f_d(R)$ 记命中所有质量至少 $1/R$ 的凸集所需弱网大小的最坏值，网点可在任意位置。

**定理。** 固定 $k\ge3,\ d\ge25k-33$，两者均为整数。任给 $\alpha>0$，
$$
                 \boxed{\qquad f_d(R)=O_{d,\alpha}(R^{d-k+\alpha})
                                             \quad(R\ge2).\qquad}   \tag{1}
$$
从第 $42$ 维起可取 $k=\lfloor(d+33)/25\rfloor$。第 $42,67,92$ 维的上界主幂分别至多为 $39,63,87$。这一步扩大了 [2003](2003_a_general_dimension_minus_three_upper_exponent_from_dimension_sixty_one.md#main) 的一般上界范围。尚未判定紧阶。

<a id="budget"></a>

## 2　两种锚点安排之一足够

置
$$
   t=d-k,\qquad m=t+1,\qquad c=2k-4,\qquad D=2c+3=4k-5 .
$$
假设给出 $m\ge6D-2$。考虑 [1978](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#main) 的局部构造中任意一对原来相邻的未读行。依 [2005 第 1 节](2005_the_unread_ratio_separates_a_gap_or_adds_independent_rows.md#main) 的次序，若能读出一行，或能在两行间插入已有读数的正值，则记下这项选择。否则有该篇 (1) 的分离。使用 [2003](2003_a_general_dimension_minus_three_upper_exponent_from_dimension_sixty_one.md#derivatives) 的物理偏导、[2001](2001_one_derivative_constraint_with_an_unknown_common_slope_offset.md#proof) 的两次选基，以及 [1996](1996_a_dimension_bound_for_products_from_the_curvature.md#main) 的曲率集合 $S$。这些步骤均在安排锚点**之前**，不要求 [1997](1997_placing_anchors_when_curvature_and_coordinate_orders_disagree.md#main) 原有的维数充分条件。

设 $s=|S|$，以 $l$ 记 $S$ 中落在两个分界之间的数目。$J=0$ 时取 $S=\varnothing,l=0$。沿用 1997 的
$$
                           A=m-s-l,\qquad B=R_0-r ,
$$
其中必要时反转两种次序，使错位指标在原左段。$R_0$ 是此时原右段的长度，$r$ 是其中属于 $S$ 的指标数。

若 $l=0$，由 $3s\le2m+1$ 得 $A\ge(m-1)/3\ge D$。若 $l>0$，按 [2004](2004_additive_relations_between_products_of_projected_rows.md#main) 及 [2005 第 3 节](2005_the_unread_ratio_separates_a_gap_or_adds_independent_rows.md#count) 取到 $s\le\lceil m/2\rceil$。按 [1997 第 3 节](1997_placing_anchors_when_curvature_and_coordinate_orders_disagree.md#choice) 在错位指标及原右段高指标的并上计乘积，仍有
$$
                       2A+B\ge m-s-1+r\ge\lfloor m/2\rfloor-1
                                        \ge3D-2 .                  \tag{2}
$$
因 $A,B$ 为整数，不可能都小于 $D$。$A\ge D$ 时用 1997 的第一种安排，否则用其第二种安排。在两种情形均得到 $q$ 个锚点，$q_0$ 个和原来的分界相合，且
$$
                               m-2q+q_0\ge2c+3 .
$$
1997 中对变化量和插值系数的证明只用所选安排的这项余量。于是可用 [2001 第 3 节](2001_one_derivative_constraint_with_an_unknown_common_slope_offset.md#proof) 的斜率及截距估计，再按 [2002](2002_a_projected_representative_supplies_the_origin_for_the_slopes.md#main) 读到一行。附加子表的费用指数只需超过 $t$。

<a id="marks"></a>

## 3　允许插入行时的最后费用

对每一对原来相邻的未读行分别进行。后来若其中一行获得读数，就不必保留这对的插入行。设最后实际未读行数为 $h\le k$。若 $h\ge1$，相邻未读行对至多有 $h-1$ 对，每对只插入一行，故扩充后有读数的行数
$$
                     L\le d+1-h+(h-1)=d .
$$
未读行已互不相邻，按 [1972](1972_inserting_a_nonlinear_reading_between_consecutive_unread_rows.md#sum) 只须
$$
              h+\lfloor(L+1)/2\rfloor
                        \le k+\lfloor(d+1)/2\rfloor\le d-k=t
$$
个标记。末步只须 $d\ge4k+1$，在本范围内成立。$h=0$ 时不用插入行，$\lceil(d+1)/2\rceil\le t$ 同样足够。

每份插入式仅有固定有理次幂和前面已有的读数，所需单位数和估值倍数可在分割树深度以前确定。为最后正组合多留固定间隔的组，把所有相邻比的增长再放大。插入行无需解释为物理线性坐标，1972 的末步同时删除该行和给它的参考。正组合所用的切口值仍可按 [1978 第 3 节](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#isolated) 对读数逐项排序后预选。

固定 $p=t+\alpha$。此处 $t$ 大于等于 1978 的其余费用指数。前面的分类和计数只增加固定次选组及有限种局部公式。和 [2000 第 4 节](2000_subtracting_a_fixed_fraction_of_the_dimension_in_a_general_weak_net_upper_exponent.md#cost) 相同，先定全维基数和单项次数，再定估值、比较及选组常数，随后各批转移和递归依次选分辨率。可令每个子比值至多 $R/2$，$p$ 次幂的和至多 $R^p/2$，局部费用为 $O(R^t\log(2R))$。比值归纳和一般位置转移即给 (1)。$\square$

---

<a id="english"></a>

## One more unit off the upper exponent for every twenty-five dimensions

**Theorem.** For integers $k\ge3$ and $d\ge25k-33$ and every $\alpha>0$,
$$
                        f_d(R)=O_{d,\alpha}(R^{d-k+\alpha})
                                              \qquad(R\ge2)
$$
for arbitrary finitely supported probabilities and weak nets for all convex sets. In particular take $k=\lfloor(d+33)/25\rfloor$ for $d\ge42$. This improves the range of Note 2003. The tight order remains open.

**Proof.** Take $t=d-k,\ m=t+1,\ c=2k-4,\ D=2c+3=4k-5$, so $m\ge6D-2$. For an originally adjacent unread pair in Note 1978 first apply the gap lemma of Note 2005. Record any direct reading or readable insertion. Otherwise use the separation there. Apply the physical derivative construction of Note 2003, the two bases of Note 2001 and the curvature set $S$ of Note 1996. These steps precede anchor placement and require no dimension hypothesis from Note 1997.

Write $s=|S|$ and $l$ for the number of indices of $S$ between the cuts. For zero curvature take $s=l=0$. As in Note 1997 reverse both orders if needed to put the mismatches on the original left. Let $R_0$ be the length of the resulting original right segment and $r$ its number of indices in $S$. Put $A=m-s-l$, $B=R_0-r$.

If $l=0$ then $3s\le2m+1$ gives $A\ge(m-1)/3\ge D$. If $l>0$, Notes 2004 and 2005 give $s\le\lceil m/2\rceil$. The product count on the union of mismatches and right indices in $S$ in Note 1997 gives $2A+B\ge m-s-1+r\ge\lfloor m/2\rfloor-1\ge3D-2$. The integers $A,B$ cannot both be below $D$. Use the first placement of Note 1997 if $A\ge D$, and its second otherwise. Both give $m-2q+q_0\ge2c+3$. The variation and interpolation estimates there use just the respective placement. The slope and intercept argument of Note 2001 followed by Note 2002 now reads one row with additional sublist costs at any exponent above $t$.

Process all originally adjacent unread pairs. Remove insertions when either row is later read. With $h\ge1$ unread rows left, at most $h-1$ insertions are needed so at most $d$ rows in the enlarged order have readings. The unread rows are isolated. Note 1972 needs at most $k+\lfloor(d+1)/2\rfloor\le d-k$ marks since $d\ge4k+1$. If $h=0$, $\lceil(d+1)/2\rceil$ marks suffice.

Each insertion uses only fixed rational powers and earlier readings, with bounded unit counts and factors before fixing tree depth. Reserve a subsequence with sufficiently large fixed spacing for the last positive combination. Each inserted row and its reference are removed together as in Note 1972. The scalar thresholds are still preselected by sorting the readings as in Note 1978. With $p=t+\alpha$, all other cost exponents of that note are at most $t$. The extra comparisons only require finitely many further selections and local formulas. Choose constants and successive resolutions in the order of Note 2000, Section 4. Subratios are at most $R/2$ with sum of $p$-th powers at most $R^p/2$. The local cost is $O(R^t\log(2R))$. Induction and the same removal of general position prove the claim. $\square$
