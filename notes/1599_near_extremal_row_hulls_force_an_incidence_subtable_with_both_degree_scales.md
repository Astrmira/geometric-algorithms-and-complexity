# 1599　弱网达到临界规模时，实际输入内必有两侧度数都正确的关联子表

2026-12-25 UTC · 手册第 2 问 · [单行代价](1596_a_universal_lift_for_the_weak_net_exponents_of_tables_with_bounded_row_intersections.md#main) · [三维点线提升](1598_one_translated_quadratic_lift_works_for_every_weighted_point_line_table.md#main) · [复实现数](1552_quasipolynomially_many_complex_drawings_and_a_degree_bound_from_the_graph_alone.md#main) · [English proof](#english)

<a id="main"></a>
## 1　从刺穿困难反推原表结构

假设任意 $u$ 列和 $v$ 行的关联数至多
$$
                  C\big(u^\lambda v^\mu+u+v\big),\qquad
         0<\lambda,\mu<1,\quad \lambda+\mu>1 .
$$
一行自己的弱网代价为 $O(t\log^C(2t))$，其中 $t$ 是行内的逆密度。写 $p=1/(2-\lambda-\mu)$，$V=R^p$。若一份给定输入的整表凸包测试至少需要 $\eta V$ 个刺点，$\eta>0$ 固定，则在**同一份带权输入**中能保留一些行和列，使

* 两边规模均为 $\Theta_\eta(V)$，
* 每个保留标号的原质量均为 $\Theta_\eta(1/V)$，
* 诱导子表中每行和每列的度数均为 $\Theta_\eta(V/R)$。

反之，这种子表使第 1594 篇删点代价在某个固定倍数的 $R$ 处达到 $\Omega(V)$。因而在具有有界两行交和低维暴露提升的情形，同一张表的比较映射也达到该阶。反向不要求任意物理映射都有大代价，常值映射显然做不到。

## 2　应用于点线

点线情形 $\lambda=\mu=2/3$。若最小刺穿数为 $R^{3/2-o(1)}$，令 $m=\sqrt R$，可以得到两侧 $m^{3+o(1)}$ 个顶点、度数 $m^{1+o(1)}$ 的实点线子图。由第 1552 篇还可再取诱导子图，同时保留顶点和边数主幂，复射影画法只有准多项式多种。这里先从给定的带权弱网例子提取真实点线子图，再使用该图自身的结构定理。

<a id="english"></a>
# Near-extremal row hulls force a subtable with both degree scales

**Abstract.** A weak-net instance formed by sublists on individual rows can attain the power predicted by an unbalanced incidence estimate only if its own incidence table has a large induced subtable with both degrees at the predicted scale. The retained labels also have comparable original weights. We give the converse for the deletion cost and hence for realizations exposing the rows, up to a constant change of threshold.

## 1. An estimate for small atoms

Use $\tau_R$ for the piercing number of all row-supported tests as in [Note 1594](1594_exposed_rows_after_projection_and_the_cost_of_removing_heavy_labels.md#english). Suppose for any $u$ columns and $v$ rows the number of incidences is at most
$$
                C(u^\lambda v^\mu+u+v),\qquad
        0<\lambda,\mu<1,\quad \lambda+\mu>1 .                       \tag{1}
$$
Assume a single row at reciprocal threshold $t\ge1$ admits $O(t\log^C(2t))$ piercing points for arbitrary restrictions and normalized weights. Put
$$
            p=\frac{1}{2-\lambda-\mu},\quad
            q=\frac1{1-\mu},\quad V=R^p .
$$
Thus $q>p>1$. We allow a subprobability on the labels and keep the absolute threshold $1/R$ unchanged.

**Lemma 1.** If every label has weight at most $\omega\le c/R$ for sufficiently small $c>0$, then
$$
                     \tau_R\ll R\log^{C+1}(2R)
                                    +(R\omega^{1-\lambda})^q .     \tag{2}
$$
If only rows with mass at least $T/R$, $T\ge1$, are tested, the second term can be multiplied by $O(T^{-(q-1)/2})$.

**Proof.** We can assume $\omega>0$. Take all $v$ rows with mass at least $t/R$. Sum the masses over them. The sum is bounded by $\omega$ times the total degree on the $\lceil1/\omega\rceil$ highest-degree labels, using all if fewer. Hence
$$
            vt/R\ll \omega^{1-\lambda}v^\mu+1+\omega v .
$$
Absorb the last term for $t\ge1$. We obtain
$$
                   v\ll R/t+(R\omega^{1-\lambda}/t)^q .             \tag{3}
$$
Sum over the classes $t\le R\,w(E_i)<2t$ with $t=T,2T,4T,\ldots$ up to $R$, charging $O(t\log^C(2t))$ per row. For the second term use $\log^C(2t)\ll t^{(q-1)/2}$. This proves both estimates. $\square$

In particular deleting all atoms above $1/V$ gives $\tau_R=O(V)$ for large $R$, since $(R V^{\lambda-1})^q=V$.

## 2. Extraction at the critical order

**Theorem 2.** Fix $\eta>0$. If $\tau_R\ge\eta V$ and $R$ is sufficiently large, there are sets of rows and labels both of cardinality $\Theta_\eta(V)$ whose induced subtable has every degree on both sides in $\Theta_\eta(V/R)$. Each retained label has original weight $\Theta_\eta(1/V)$. Other constants may depend on the assumptions above.

**Proof.** For a sufficiently large constant $B$ hit every label of mass greater than $B/V$ by its image at cost at most $V/B$. Split the other labels into light ones of mass below $b/V$ and the remainder, for a small constant $b>0$. Every unhit test has at least $1/(2R)$ mass of one of these types. A hit on that portion suffices.

The light portion costs at most
$$
                   O(R\log^{C+1}(2R)+b^{q(1-\lambda)}V)
$$
by (2) at $2R$. Choose $B,b$ so that the initial and light costs together are at most $\eta V/3$ for large $R$. For the remaining labels apply (2) at $2R$ with $\omega=B/V$ to all rows having at least $T/(2R)$ remaining mass. They cost
$$
            O(R\log^{C+1}(2R)+B^{q(1-\lambda)}V T^{-(q-1)/2}).
$$
Take the constant $T$ sufficiently large to make this at most $\eta V/3$ as well.

The rows with remaining masses in $[1/(2R),T/(2R))$ must account for at least $\eta V/3$ piercing points. Each costs $O(T\log^C(2T))$ and (3) bounds their number by $O_B(V)$. Thus there are $\Theta_\eta(V)$ rows, each incident with at least $V/(2BR)$ and at most $TV/(2bR)$ remaining labels. There are at most $V/b$ remaining labels in all.

The induced subtable therefore has $\Theta_\eta(V^2/R)$ incidences. Remove the labels with degree above $K V/R$, of which there are $O_\eta(V/K)$. By (1) the number of incidences lost is at most
$$
                       O_\eta(K^{-\lambda} V^2/R+V),
$$
using $V^{\lambda+\mu}=V^2/R$. Choose $K$ large and then $R$ large to retain at least half the incidences. Repeatedly delete any row or column of current degree below $c_0V/R$. This removes at most $O_\eta(c_0V^2/R)$ incidences, so a small $c_0>0$ preserves a fixed fraction. The two upper degree bounds force both surviving side sizes to be $\Omega_\eta(V)$. All deletions were of whole vertices. $\square$

## 3. The converse at a comparable threshold

If there are at least $c_1V$ rows in such a subtable, row degrees at least $c_2V/R$, column degrees at most $C_3V/R$, and label weights at least $c_4/V$, then
$$
                        H(C_5 R)\gg V                               \tag{4}
$$
for a constant $C_5\ge1$ depending only on the displayed constants. Indeed removing at most $c_1c_2 V/(4C_3)$ labels leaves at least $c_1V/2$ rows with at least $c_2V/(2R)$ surviving incidences. Every one has residual mass at least $c_2c_4/(2R)$. Take $C_5\ge2/(c_2c_4)$ in the deletion cost. Larger removals already pay the desired price.

Consequently if pair intersections are bounded, the projected realization in Note 1594 with fixed target dimension has cost $\Omega(V)$ at $C_5R$ on this same weighted input. There is no converse for an arbitrary chosen map, which could send all labels to a common point.

## 4. Lines and subpower losses

For real point-line tables take $\lambda=\mu=2/3$ by [Szemerédi–Trotter](https://arxiv.org/pdf/2612.39750#page=1). Here $V=R^{3/2}$ and the small-atom term in (2) is $R^3\omega$. For the translated map of [Note 1598](1598_one_translated_quadratic_lift_works_for_every_weighted_point_line_table.md#english), (4) is a lower bound up to factor nine.

The extraction also applies if $\eta=R^{-o(1)}$ with the conclusions interpreted up to factors $R^{o(1)}$. Indeed take $B$ a sufficiently large multiple of $1/\eta$, choose $b$ a sufficiently small fixed multiple of $\eta^{1/(q(1-\lambda))}$, and take $T$ a sufficiently large fixed power of $2+B+1/\eta$. In the remaining estimates each loss is polynomial in these parameters, including $K$ and $1/c_0$ chosen above. The terms of order $R\log^{C+1}(2R)$ or $V$ discarded in the argument are lower by a fixed power.

In particular if such line-supported tests under any allowed map require $R^{3/2-o(1)}$ points, write $m=\sqrt R$. We obtain a real incidence graph with both side sizes $m^{3+o(1)}$, all degrees $m^{1+o(1)}$, and $m^{4+o(1)}$ edges. Its subgraphs still satisfy (1). Thus [Note 1552, Theorem 1](1552_quasipolynomially_many_complex_drawings_and_a_degree_bound_from_the_graph_alone.md#english) yields a further induced subgraph retaining the vertex and edge exponents with at most $\exp((\log m)^{2+o(1)})$ labeled complex projective drawings up to projective equivalence. The assertion concerns the extracted graph and does not prescribe the physical images.
