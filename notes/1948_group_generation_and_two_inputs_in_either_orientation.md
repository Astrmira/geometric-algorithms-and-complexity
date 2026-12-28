# 1948　两边度数不论大小，分组生成和双输入插值都可用

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [覆盖选择](1893_constant_seeds_for_interpolation_of_arbitrary_fixed_arity_on_long_rows.md#cover) · [分组计数](1933_two_neighbor_generation_from_groups_below_two_thirds.md#pairs) · [分块](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#main) · [有限核验](../experiments/handbook_20261223/boxes_and_short_flag_tests.py) · [English proof](#english)

<a id="main"></a>

## 1　先固定要恢复的那一侧

记 $A=m^{a+o(1)}, B=m^{b+o(1)}$，其中 $0<a,b\le1$ 固定。令
$$
                N=A^2B,\quad J=AB^2,\quad I=A^2B^2 .
$$
简单二部图有 $N m^{o(1)}$ 点、$J m^{o(1)}$ 行，各点度 $B m^{o(1)}$、各行长 $A m^{o(1)}$，误差一致。任意 $u$ 点和 $v$ 行间有至多 $m^{o(1)}((uv)^{2/3}+u+v)$ 面旗。一次更新加入至少有两个已知邻居的顶点。

**引理。** 固定 $\eta,\delta>0$。下列两种规则都能从有界个起始集合经有界轮得到至少 $Nm^{-\eta}$ 个点。

1. 起始集合从任意给定的至多 $N^{2/3}m^{-\delta}$ 个覆盖全体点的组中选。
2. 起始集合是单点。另允许从同一行上任意两个已知点得到这行的全部点。

界可在 $a,b\in[c,1]$ 上统一，只依赖 $c,\eta,\delta$，第二项不需要 $\delta$。下文要用 $A$ 远小于 $B$ 的第一项，且必须恢复点侧，不能先交换两侧再用 [1933](1933_two_neighbor_generation_from_groups_below_two_thirds.md#main)。

<a id="count"></a>

## 2　重复组的两种下界

**证明。** 取 $0<\epsilon<\min(c,\eta,\delta)/20$，第二项可令 $\delta=1$。按 [1933 第 2 节](1933_two_neighbor_generation_from_groups_below_two_thirds.md#cover) 取集合族，每级将至多四集之并更新两轮，第二种规则还加入由原并中两点插值所得的点。各级都向下封闭。用 $L>5/\epsilon$ 级，在第 $i$ 级覆盖点数比例 $3/4-i/(2L)$ 的最少集数记为 $q_i$。因 $q_0\le n\le m^{3+o(1)}$（$n$ 为实际点数），可取相邻两级 $r=q_i\le qm^\epsilon,\ q=q_{i+1}$。若 $q\le m^{2\epsilon}$，已有所求。

否则从全图依次删掉下一级单集能覆盖的超过 $2n/q$ 个剩余点，直至不能。所用集少于 $q$ 个，删点比例低于下一级目标。原来 $r$ 集覆盖中留下至少 $n/(2L)$ 个点，记为 $Y$，分给原来各集得到不交组。任何至多四组经上述一步在 $Y$ 中至多得到 $2n/q$ 个点。由点度下界与行长上界，有 $Jm^{o(1)}$ 条长行，各含 $Am^{o(1)}$ 个 $Y$ 点。在第二种规则下，由一条长行的两点即可知
$$
                          q\le (N/A)m^{o(1)}.                     \tag{1}
$$

若长行内本行出现至少两次的组占 $Im^{o(1)}$ 面旗，按 [1933 第 3 节](1933_two_neighbor_generation_from_groups_below_two_thirds.md#pairs) 对交数和每行组数分档。留 $Jm^{o(1)}$ 条长行，每行指定 $g$ 个重复组，合计仍占 $Im^{o(1)}$ 面旗。每个所指定的单组可确定这行，记 $h=1$。否则取子列用 $Jm^{o(1)}$ 条各有 $Am^{o(1)}$ 个只出现一次的组的长行，每行指定 $g=A^2m^{o(1)}$ 对相异的这种组，记 $h=2$。可将每行指定数取齐。

给定一个指定的组或组对 $d$，记使用它的行集为 $L_d$。对任意 $|U_d|\le 2n/q$，由关联界、$\sum_d|L_d|\le Jg m^{o(1)}$ 及凹性，
$$
 \sum_d e(U_d,L_d)\le m^{o(1)}
       (I q^{-2/3}r^{h/3}g^{2/3}+N r^h/q+Jg).                    \tag{2}
$$
当 $h=1$，先取 $U_d$ 为本组，左端至少 $Im^{-o(1)}$。中项可略。故
$$
             g^2\ge q m^{-\epsilon-o(1)}
                   \quad\text{或}\quad g\ge A m^{-o(1)}.          \tag{3}
$$
当 $A<B$，后一项不必推出前一项。

<a id="end"></a>

## 3　成对计数后再使用度数

现在 $U_d$ 取 $Y$ 中邻接 $L_d$ 至少两行的点。两轮更新保证大小限制。式 (2) 除以 $Ig$ 得
$$
 m^{o(1)}\big((r^h/(q^2g))^{1/3}+r^h/(qBg)+1/A\big).
$$
$h=1$ 时由 $q>m^{2\epsilon}$ 可略。$h=2$ 时第一项可略，第二项至多 $qm^{2\epsilon+o(1)}/N$，由第一种规则的组数界或第二种规则的 (1) 可略。故至少 $Ig m^{-o(1)}$ 对 $(p,d)$ 在 $p\in Y$ 恰给一条邻行。按点取两份这样的 $d$，由二次均值至少有 $NB^2g^2 m^{-o(1)}$ 种。两份只给出同一行的至多 $I g^2m^{o(1)}$ 种。其余各点由至多四组得到，所以
$$
                         B^2g^2\le (r^{2h}/q)m^{o(1)}.            \tag{4}
$$
$h=1$ 时 (3) 第一种可能要求 $B^2\le m^{3\epsilon+o(1)}$，第二种要求 $A^2B^2\le q m^{2\epsilon+o(1)}$，均不可能，因为 $q\le n$。$h=2$ 时第一种规则要求 $N^2\le q^3m^{4\epsilon+o(1)}$，也不可能。

只剩第二种规则的 $h=2$。每一组对所指定的长行在 $Y$ 上的邻点都由这两组得到。解关联不等式，至多 $2n/q$ 个点可支持的长行数为 $O(m^{o(1)}(J/q^2+N/(qA)))$。故
$$
         J A^2\le r^2m^{o(1)}(J/q^2+N/(qA)),\qquad
         A^2\le m^{2\epsilon+o(1)}(1+q/B),
$$
与 (1) 矛盾。取 $L=\lceil 6/\epsilon\rceil$，起始集数至多 $4^L$，轮数至多 $2L$，可一致选取。$\square$

---

<a id="english"></a>

# Group generation and two-input interpolation in either orientation

Let $A=m^{a+o(1)},B=m^{b+o(1)}$ with $c\le a,b\le1$, $c>0$ fixed. Put $N=A^2B,J=AB^2,I=A^2B^2$. Up to uniform $m^{o(1)}$ factors a simple bipartite graph has $N$ points of degree $B$ and $J$ rows of length $A$. Every $u$ points and $v$ rows span at most $m^{o(1)}((uv)^{2/3}+u+v)$ flags. An update adds vertices with at least two known neighbors.

**Lemma.** Fix $\eta,\delta>0$. Boundedly many initial sets and rounds suffice to obtain $Nm^{-\eta}$ points in either of the following cases.

1. Choose initial sets from a prescribed cover of the points by at most $N^{2/3}m^{-\delta}$ groups.
2. Start from singletons and also allow any two points on a row to give all its points.

The bounds depend only on $c,\eta,\delta$, with $\delta$ unnecessary in the second case. When $A<B$ the target side still consists of points.

**Proof.** Take $0<\epsilon<\min(c,\eta,\delta)/20$, using $\delta=1$ in the second case. Use the downward closed families of [1933](1933_two_neighbor_generation_from_groups_below_two_thirds.md#english), merging at most four sets per level and updating twice, including interpolation from the original union when available. With $L=\lceil6/\epsilon\rceil$, let $q_i$ be the minimum number of sets at level $i$ covering fraction $3/4-i/(2L)$ of the $n$ points. Since $q_0\le n\le m^{3+o(1)}$, some $r=q_i\le qm^\epsilon$ with $q=q_{i+1}$. For $q\le m^{2\epsilon}$ we are done. Otherwise greedily remove more than $2n/q$ remaining points in a single next-level set until this is impossible. Fewer than $q$ sets were used, so less than the next target fraction was removed. At least $n/(2L)$ points of the optimal cover by $r$ sets survive. Partition these points $Y$ among the sets. Any four groups together produce at most $2n/q$ points of $Y$ in one level. By the degree bounds $Jm^{o(1)}$ long rows each meet $Y$ in $Am^{o(1)}$ points. Interpolating one such row gives (1) in case 2.

If repeated groups on long rows account for $Im^{o(1)}$ flags, sort dyadically by intersection size and then by number of groups per row as in [1933](1933_two_neighbor_generation_from_groups_below_two_thirds.md#english). Keep $Jm^{o(1)}$ long rows each designating $g$ repeated groups, still accounting for $Im^{o(1)}$ flags. Each designated group gives the row. Put $h=1$. Otherwise, passing to a subsequence, on $Jm^{o(1)}$ long rows designate $g=A^2m^{o(1)}$ pairs of groups occurring just once on that row. Put $h=2$. Trim counts to be equal per row.

For each designation $d$ let $L_d$ consist of the rows using it. Concavity and $\sum_d|L_d|\le Jg m^{o(1)}$ give (2) for any sets of at most $2n/q$ points. For $h=1$ apply it first to the groups themselves. The middle term is negligible compared to $I$, giving the alternatives (3). The second need not imply the first.

Now use the points of $Y$ incident to at least two rows of $L_d$. Their number is allowed by the two updates. Dividing (2) by $Ig$ gives up to subpower factors
$$
                   (r^h/(q^2g))^{1/3}+r^h/(qBg)+1/A.
$$
For $h=1$ this tends to zero with a power saving by $q>m^{2\epsilon}$. For $h=2$ the second term is at most $qm^{2\epsilon+o(1)}/N$, small by the original cover bound or (1), and the other terms are small as well. Long rows thus give at least $Ig m^{-o(1)}$ pairs $(p,d)$ with exactly one incident row of $L_d$ at $p\in Y$. Pairing designations at each point gives at least $NB^2g^2 m^{-o(1)}$ choices by Cauchy. At most $Ig^2m^{o(1)}$ use the same row. The others recover the point from at most four groups, proving (4).

For $h=1$, (3) and (4) force $B^2\le m^{3\epsilon+o(1)}$ or $A^2B^2\le q m^{2\epsilon+o(1)}$, impossible since $q\le n$. For $h=2$ case 1 forces $N^2\le q^3m^{4\epsilon+o(1)}$. In case 2 each pair produces all the $Y$ points of the long rows using it. Solving the incidence bound for the number of these rows gives at most $m^{o(1)}(J/q^2+N/(qA))$. Summation yields $A^2\le m^{2\epsilon+o(1)}(1+q/B)$, contradicting (1). At most $4^L$ initial sets and $2L$ rounds were used. $\square$
