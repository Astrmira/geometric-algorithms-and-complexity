# 1590　五维急降情形归约为秩四表上的次二次计数

2026-12-25 UTC · 手册第 2 问 · [四列读数](1585_a_single_normalized_four_column_determinant_at_a_five_dimensional_cut.md#main) · [其余情形](1588_sparse_logarithmic_scales_with_projective_anchors_and_the_five_dimensional_exponent_72_over_19.md#main) · [区间压缩](1589_fractional_interval_choices_or_disjoint_intervals_on_a_small_label_set.md#main) · [名次跳步](1526_jumping_in_sorted_order_at_a_cut_with_lists_depending_on_the_other_marks.md#main) · [English proof](#english)

<a id="main"></a>
## 1　还要排除怎样的表

第 1527 篇要求给任意秩四矩阵的所有非零项分配短表。这里改为数一类非常特殊的稀疏表中有多少行。每行只取预定的常数 $q$ 个标号，必须同时通过下列检查。

* 所有行共用一个标号顺序。每行的数是一个四维线性读数绝对值的负对数，允许小误差。沿行严格递增，每步都远大于之后全部增量之和。
* 任意四个同行标号的归一化四阶行列式，必须读出第二个或第三个标号的数，位置全表一致。因此两行最多共用三个标号。
* 在每个标号处，看不同的行从该处跳到后续位置所需的步长区间。这些区间两两不交。另一条轴上的读数区间也两两不交，允许每行同时加上其线性形式各非零系数的绝对值对数。
* 可以进一步要求每次线性读数相对于最大单项都有极强相消。

**定理。** 如果对某组固定 $q\ge5,\ A\ge1,\ 0<\delta\le1$，这种表在至多 $M$ 个标号上的行数为 $O(M^{2-\delta})$，五维任意实点表的凸集弱网就有
$$
               O_\xi\big(R^{\max(72/19,\,4-\delta)+\xi}\big)
                      \qquad(\xi>0).
$$
这里 $M^A$ 是对数轴上的精度。若一般五维上界的主幂四不能下降，则每组固定参数都能产生超过任意给定次二次幂的表。本文证明蕴含，未证明所需的行数界。即使成立也只改进五维上界。

<a id="english"></a>
# A subquadratic packing criterion for the rapid case in dimension five

**Abstract.** We give a sufficient condition for a power saving in the unrestricted five-dimensional weak-net problem. It concerns a rank-four matrix on a sparse set of prescribed entries. The entries in each row have rapidly varying magnitudes and agree with every ordered four-column determinant test. At a shared label, two families of intervals on different axes must be disjoint across rows. A fractional covering argument yields a single table on a number of labels linear in the local reciprocal threshold. The required extremal estimate remains open.

## 1. A finite extremal problem

Fix $q\ge5$ and $A\ge1$. At capacity $M\ge2$ write $E=M^A$. Take at most $M$ ordered labels $x$, each carrying a nonzero column $v_x\in\mathbb R^4$ and positive numbers $d_j(x)$ for $1\le j\le4$. Choose $j_*=2$ or $3$ for the entire table. Require $d_{j_*}=d_{j_*+1}=1$. The order is nondecreasing in $d_{j_*-1}(x)$, with ties broken once.

Each row $i$ uses $q$ labels $x_1<\cdots<x_q$, with real levels $l_1,\ldots,l_q$ and a nonzero linear form $g_i$. Subscripts for the row are suppressed on its labels and levels. For $j<q$ set
$$
            T_j=l_{j+1}-l_j,\qquad S_j=l_q-l_{j+1},\qquad S_q=0 .
$$
Require the following properties.

1. The levels increase and $T_j\ge100E(1+S_j)$. The values $g_i(v_{x_j})$ are positive and
$$
                      |l_j+\log_2 g_i(v_{x_j})|\le E/100.           \tag{1}
$$
2. For every four labels $y_1<\cdots<y_4$ of the row, if $y_{j_*}=x_j$ then
$$
      \left|l_j+\log_2|\det(d_1(y_1)v_{y_1},\ldots,
                                     d_4(y_4)v_{y_4})|\right|\le E/100 .
                                                                    \tag{2}
$$
In particular all these determinants are nonzero.
3. At a label $x_j$ with $j<q$ put the interval of steps
$$
                  [T_j-E(1+S_j),\ T_j+S_j+E] .                    \tag{3}
$$
At every label $x_j$, including the last one, put the following union on a separate line:
$$
 \begin{aligned}
     &\bigcup_{c\in C_i}[l_j+c-E,\ l_j+c+E(1+S_j)],\\
     &C_i=\{0\}\cup\{\log_2|g_{ia}|:1\le a\le4,\ g_{ia}\ne0\},
 \end{aligned}                                                     \tag{4}
$$
where $g_{ia}$ are the coefficients in the common coordinates. At every fixed label, the sets (3) present there are pairwise disjoint across the rows. The same is required separately of the unions (4).

Define $P_{q,A}(M)$ as the maximum row count imposing also
$$
               g_i(v_{x_j})<2^{-E/2}\max_a|g_{ia} v_{x_j,a}|       \tag{5}
$$
at every occurrence. The capacity $M$ controls both the allowed size and $E$ even if fewer labels are used.

**Two immediate bounds.** Two rows share at most three labels. Otherwise (2) uses the same pivot in their common quadruple and (4) with shift zero would intersect. In particular the maximum is finite. Dropping (5) increases it by at most $4M$ for all large $M$. Indeed on a violation choose an index $a$ maximizing the absolute product. Since the sum is at most four times that product and is at least $2^{-E/2}$ times it, (1) gives
$$
                 -\log_2|v_{x_j,a}|
                   \in [l_j+\log_2|g_{ia}|-E,\,
                         l_j+\log_2|g_{ia}|+E].
$$
For each label and index this is possible in at most one row by (4). Discard all rows containing such an occurrence.

## 2. The implication for weak nets

**Theorem 1.** Suppose $P_{q,A}(M)=O(M^{2-\delta})$ for some fixed $q,A$ as above and $0<\delta\le1$. Then for every fixed $\xi>0$ all finite lists of points in $\mathbb R^5$ admit weak $1/R$-nets for convex sets of size
$$
                    O_\xi(R^{p+\xi}),\qquad
                    p=\max\{72/19,\,4-\delta\}.                    \tag{6}
$$
Other constants may depend on $q,A,\delta$ and the assumed bound.

Use the recursion and five-label tests of [Note 1528](1528_five_witness_groups_and_the_exponent_nineteen_fifths_outside_rapid_chains.md#english) with the improvement of [Note 1588](1588_sparse_logarithmic_scales_with_projective_anchors_and_the_five_dimensional_exponent_72_over_19.md#english). At a node there are $N$ labels, threshold $K$, ratio bound $\rho\ge N/K$, and a fixed number of candidate reading functions. The ordinary, lower-rank and nonrapid outcomes are already covered at local cost $O(\rho^{72/19} R^{\xi/3})$, making the losses in those notes small enough. Here $R$ is the root parameter. We must handle the rapid runs. We review the data used for that step.

The unresolved cut has unread left row $F_u$ and read right row $F_{u+1}$ with $u=1$ or $3$. Put $t=\log_2(F_{u+1}/F_u)$ and $W=W_{u+1}$. The other two marks $B,C$ are in fixed groups outside the working run. We need many choices of a left mark $x$ and a step $z$ such that
$$
                      t(x)+z
$$
lies between two fixed later reference levels with enough spare groups before and after. Then $(W(x)/W(B))\,2^z$ supplies the coefficient ratio for this cut. The other cut uses its ordinary menu. The references of the left block fit in spare slots around $x$, as in [Note 1387](1387_adjacent_blocks_need_only_ratios_between_two_visible_row_growth_rates.md#english).

Fix the reading functions, the orientation and the two labels $B,C$. Work on all targets for which they are successful, fixing one witness run per target. All choices in what follows may depend on the pair but the formula for the final points will use just the two marks, a label and a step. Use $s=\lfloor c_0K/2\rfloor$ with $c_0>0$ the fixed extraction fraction. Set
$$
                     r=N/s,\quad M=\lceil 2r/(1-e^{-1})^q\rceil .
$$
We may take $r$ sufficiently large. Bounded local ratios use a classical net, and small thresholds use the input labels. In the rapid branch we may use any sufficiently long fixed run with the following property for triples $x<y<z$ from distinct groups:
$$
           t(y)-t(x)> M^{3A+3}\big(t(z)-t(y)\big).                 \tag{7}
$$
Indeed $M\le C_q' \rho\le C_q' R$ with constants allowed to depend on the extraction fraction. Amplify the initial factor $R^{\eta_0}$ by keeping every $h$-th group, for fixed $h$ with $h\eta_0>3A+5$, as in Note 1528, Section 4. Adjacent group increments are at least one. Reserve an extra group at the very end, so all differences actually used between separated positions exceed $M^{3A+3}$. The count of required groups is fixed before choosing $c_0$. The cutoff on $R$ can be set afterwards.

## 3. Intervals before compression

Choose a sufficiently large constant number $b_0$ of data groups, trimming each to $s$ labels. Following each group $j$ reserve two representatives $L_j<H_j$ in the order of the run. Leave spare groups on both sides of every slot for block references. After all these take $Z$ and more spare groups before the right block. Write $t(L_j),t(H_j),t(Z)$ for their levels.

Take the quotient and the functions $D_1,\ldots,D_4$ from [Note 1585](1585_a_single_normalized_four_column_determinant_at_a_five_dimensional_cut.md#english). Use
$$
                  v_x=w_x/W(x),\qquad d_a(x)=W(x)/D_a(x).
$$
These are common over the successful targets. Only labels used in data groups are needed. The order by $d_{j_*-1}$ is consistent with each run. For each target use the translation $b$ and linear form $g$ of that note, freezing three spare auxiliary columns outside all the data groups. Set $l(x)=b+t(x)$. Equations (1) and (2) hold with fixed error, hence with error at most $E/100$ for large $r$. For every $x$ in group $j$ assign the step interval
$$
                  [t(L_j)-t(x),\ t(Z)-t(x)]                        \tag{8}
$$
and the union of level intervals
$$
           \bigcup_{c\in C_g}
           [l(x)+c-E,\ l(x)+c+t(H_j)-t(L_j)] ,                    \tag{9}
$$
using the coefficients of $g$ as in (4).

Use every $q$-subset of data groups of each target as a row in [Note 1589](1589_fractional_interval_choices_or_disjoint_intervals_on_a_small_label_set.md#english), with two lines and at most five components on each. Impose total received weight $s$ for each such row. We claim that a total cost
$$
                          O(s M^{2-\delta})                         \tag{10}
$$
suffices.

Indeed that note compresses a minimum cost $W_*$ to $\Omega_q(W_*/s)$ rows using at most $M$ labels and one label per chosen group. The intervals are disjoint at shared labels. In one compressed row take the $q$ surviving labels in order and use their original $l(x)$. By (7) they satisfy the required inequalities for $T_j$. For any pivot $x$ and next retained label $y$, write $S$ for the increase from $y$ to the last retained label. If $L,H$ follow the original data group of $x$, then
$$
           t(y)-t(L)> E(1+S),\qquad t(H)-t(L)>E(1+S).
$$
For the second estimate apply (7) to $L,H$ and the last retained label, and use the spare group at the end for the additive margin. Also $t(Z)$ exceeds the last retained level of $t$ by at least $E$. Thus (8) contains (3), and (9) contains (4), including at the last label where the required right margin is only $E$. The compressed rows satisfy all requirements except possibly (5). The two immediate bounds of Section 1 and the assumed estimate for $P_{q,A}$ now prove (10).

## 4. Converting the two lines into steps

Choose rational optimal weights in (10), possible because the interval membership matrix is finite and binary. Every target has all but at most $q-1$ data groups receiving weight at least $s/q$, since all $q$-subsets were used. If any group receives weight at least $s/(2q)$ in (8), use its steps directly. Otherwise many groups each receive at least $s/(2q)$ on the second line. For each of these groups, at least $s/(10q)$ uses one common shift from (9). Keep a long subsequence using the same shift, by the five choices within this target.

For the remaining case sort the entire second-line record list by value, with multiplicities after clearing denominators. In a retained group use the records at the indicated labels in the one shift interval. After subtracting the common $b+c$, every such record at $x$ in group $j$ has value
$$
                     t(x)+e_x,\qquad
                 -E\le e_x\le t(H_j)-t(L_j).                      \tag{11}
$$
In particular these values lie strictly before $t(H_j)$ and after preceding groups' upper bounds. Thus the sorted positions of different retained groups are separated.

Fix $0<\eta<\min(1/4,\xi/6)$. Apply [Note 1526, Lemma 1](1526_jumping_in_sorted_order_at_a_cut_with_lists_depending_on_the_other_marks.md#english) to these positions, using a common integer group size equal to the denominator times $s/(10q)$, multiplying the denominator as needed. The ratio of the entire length to this size is $O(M^{2-\delta})$ by (10). With jump parameter $M^{-\eta}$, only a constant number of groups is required, and the list of jumps has length $O(M^\eta\log(2M))$. The group requirement is bounded in terms of $\eta$ and $q$ at large $M$. For each starting record add as candidate steps the differences of record values under all the prescribed jumps that stay in the list. Keep its label. Omit nonpositive steps. Normalize weights back by the denominator.

For a starting group $j$ supplied by the lemma, the total successful starting weight is at least $s/(20q)$. At each such record the landing value after subtracting $b+c$ lies between two later group medians. It is therefore above $t(H_j)$ and below $t(Z)-E$. Subtracting $e_x$ as in (11) puts $t(x)+z$ between $t(L_j)$ and $t(Z)$. In particular the successful steps are positive. A landing record need not come from a retained group itself.

## 5. Combining the pairs

The total weight per pair of marks is at most $O(s M^{2-\delta+\eta}\log(2M))$. For a successful target there are $\Omega(s^2)$ successful pairs. Keep a constant fraction for which the same data group supplies the starting marks. In (8) and (11) the same two bounding representatives for that group work, so one fixed reference simplex receives weight $\Omega(s^3)$. Only the weight is needed, even if a label repeats. The ratio of total weight over all pairs to this successful weight is
$$
              O\left(\frac{N^2s M^{2-\delta+\eta}\log(2M)}{s^3}\right)
                       =O\big(\rho^{4-\delta+\eta}\log(2\rho)\big).
$$
Use the strong net theorem for simplices on the resulting weighted list. All pair-specific constructions were local. There is no recursive family indexed by the pairs.

The four original child families of [Note 1490, Section 3](1490_five_dimensional_weak_nets_outside_rapid_chains_of_projective_increments.md#english) have summable ratio factors to the power $p>3$ in (6). The full-space choice still satisfies $5-5p(1-\beta)<0$ for $3/5<\beta<2/3$. Including the logarithm from the simplex net and the other outcomes gives local cost $O(\rho^p R^{\xi/2})$ for large $R$. Summing over the tree proves (6). $\square$

In particular, if no fixed power saving on four is possible for general five-dimensional inputs, then for every fixed $q,A$ and every $\delta>0$ there are arbitrarily large capacities with more than $M^{2-\delta}$ rows of the stated type. This is a necessary condition. A large table alone does not supply a lower bound for weak nets.
