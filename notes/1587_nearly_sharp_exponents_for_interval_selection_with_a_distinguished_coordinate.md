# 1587　指定一类位置来选区间，整段常数范围内的最优统一指数

2026-12-25 UTC · 手册第 2 问 · [匹配数界](1586_a_power_saving_for_matchings_in_hypergraphs_with_few_induced_colors.md#main) · [区间的见证数](1486_interval_selection_from_disjoint_products_with_linearly_many_observed_scales.md#main) · [嵌套选择](1488_nested_intervals_charge_a_selected_value_only_to_available_marks.md#main) · [English proof](#english)

<a id="main"></a>
## 1　改进和适用范围

$n$ 个标号上的部分有序 $h$ 元函数取值于全序集。有一类指定位置，至少一个。若这些位置用 $E$ 中的标号，其余位置用 $F$ 中的标号，至多出现 $C|E|+C'|F|$ 种值，$C'\ge C\ge2$ 固定。也可直接假定所有位置合计在任意子集 $E$ 上至多出现 $C|E|$ 种值。

令 $s\ge1,\ r=n/s,\ k=\lfloor C\rfloor+1,\ a=k/(hk-1)$。在一个区间内的见证是 $h$ 个两两不交的 $s$ 元集的笛卡尔积，其上所有取值均有定义且在该区间内。见证数是支持互不相交的见证的最大数目。

**定理。** 不交区间中见证数至少 $d$ 的至多有
$$
        O\big(\min\{r d^{-1/h},\,r^{2-a}/d\}\big)
$$
个。在第 1488 篇的 $D+1$ 层嵌套选择中，预选的标号与值对数可降到 $O_D(nr^{1-a+1/D})$。对所有 $k-1\le C<k$ 要求一个共同的主幂，允许任意小的损失并相应增加固定的层数时，这个 $1-a$ 不能再降。下例由随机匹配给出，不主张能用行列式实现。

<a id="english"></a>
# Interval selection with a distinguished set of positions

**Abstract.** We use the matching bound of Note 1586 to reduce the cost of selecting pairs of a mark and a value. In an ordered tuple, a smaller linear bound on the contribution of just one position suffices. Random matchings give the optimal common exponent over each half-open unit interval of linear bounds. This lower example concerns abstract functions.

## 1. Witness counts

Let $f$ be a partial function on ordered $h$-tuples from $n$ labels to a totally ordered set, where $h\ge2$ is fixed. Let $J$ be a nonempty subset of the positions. If the labels at positions of $J$ come from $E$ and those at the other positions from $F$, suppose at most
$$
                              C|E|+C'|F|                            \tag{1}
$$
values occur, for arbitrary sets $E,F$, with $C'\ge C\ge2$ fixed. The case $J$ equal to all positions is included. Put $k=\lfloor C\rfloor+1$, $a=k/(hk-1)$. Fix $1\le s\le n$ and $r=n/s$.

A witness for an interval is a product of $h$ disjoint $s$-sets of labels with $f$ defined everywhere on the product and taking values in that interval. Let $\nu$ be the maximum number of witnesses with mutually disjoint supports in the interval, using all $hs$ labels of each product as its support.

**Theorem 1.** For $1\le d\le r$ any disjoint family of intervals contains at most
$$
              O_{h,C,C'}\big(\min\{r d^{-1/h},\,r^{2-a}/d\}\big)   \tag{2}
$$
intervals with $\nu\ge d$.

**Proof.** Take $\lceil d\rceil$ disjoint witnesses for each qualifying interval. Sample the labels at rate $1/s$. In each witness all factors are hit with probability at least $c=(1-e^{-1})^h$, independently over the disjoint witnesses of that interval. The probability that the number hit is at least $c\lceil d\rceil/2$ is at least $c/2$ by the expectation and the upper bound $\lceil d\rceil$. With probability at least $1-c/4$ at most $4r/c$ labels were sampled. By averaging there is a sample of this size bound retaining a constant fraction of the intervals with this many witnesses each.

Take two copies of the sample, using the first copy at positions of $J$ and the second elsewhere. Take one surviving tuple per hit witness in every retained interval and make its support an edge colored by the interval. Each retained color has a matching of size at least $cd/2$. For any vertex subset let $E,F$ be its two label sets. Since intervals are disjoint, each color present gives a distinct function value. Thus (1) supplies the hypothesis of [Note 1586, Corollary 3](1586_a_power_saving_for_matchings_in_hypergraphs_with_few_induced_colors.md#english), using the first copy as the distinguished set. This proves (2). $\square$

## 2. Marked choices for nested intervals

**Theorem 2.** For each positive integer $D$ one can prescribe
$$
                         O_{h,C,C',D}(n r^{1-a+1/D})               \tag{3}
$$
pairs of a label and an observed value with the following guarantee. Let $I_1\supseteq\cdots\supseteq I_{D+1}$, and in each $I_i$ let a product of $h$ disjoint sets of $2s$ labels have all values defined in $I_i$. For some $i\le D$ and some $b\in I_{i+1}$, at least $s$ labels of one factor of the product for $I_i$ were paired with $b$. The factor need not be in $J$.

**Proof.** Use thresholds $d_j=r^{1-j/D}$ for $0\le j\le D$, with no selection at level zero. At each positive level scan the ordered observed values, ending each consecutive segment at the first value giving witness number at least $d_j$ and starting afresh after that value. Select each such endpoint and keep all older selections. The segments charged at that level are disjoint. By (2) there are at most $O(r^{2-a}/d_j)$ new values. Each remaining gap has witness number below $d_j$.

Give each gap the union of supports of a maximum disjoint family of witnesses. At level zero give the whole order all labels. A gap of level $j-1$ thus has at most $hs d_{j-1}$ assigned labels, and every $2s$ product entirely in the gap has at least $s$ assigned labels in one factor. Otherwise a further disjoint witness could be formed. Pair each newly selected value with all assigned labels of its preceding gap. This costs
$$
                    O(s d_{j-1} r^{2-a}/d_j)=O(n r^{1-a+1/D})
$$
at each level.

Every given interval is hit by level $D$ since $d_D=1$. The first levels hitting the $D+1$ intervals are nondecreasing, so two in succession agree. The earlier interval and a newly selected value in the later one then lie in the same preceding gap. This gives the required pairs, as in [Note 1488](1488_nested_intervals_charge_a_selected_value_only_to_available_marks.md#english). $\square$

## 3. A lower example and the uniform exponent

**Theorem 3.** For every fixed $h\ge2$ and $C\ge2$ put
$$
                   \beta=1-\frac{C}{hC-1}.
$$
For all large $N$ there is a simple $h$-uniform hypergraph on $N$ vertices with $\Omega(N^\beta)$ colors, each forming a matching of size $\Omega(N)$, for which any $v$ vertices induce at most $Cv$ colors.

**Proof.** Take $m=\lfloor c_0N^\beta\rfloor$ independent uniform matchings of size $\lfloor N/h\rfloor$, using consecutive blocks of random permutations, with one color per matching. For a fixed $v$-set the chance that one color appears is at most $N(v/N)^h$ by a union bound. A violation requires at least $\lfloor Cv\rfloor+1$ colors, so $v\le m/C$. By independence, the probability of any violation at size $v$ is at most
$$
 \begin{aligned}
       \left(\frac{eN}{v}\right)^v
       \left(\frac{em}{Cv}\frac{v^h}{N^{h-1}}\right)^{Cv}
          &=\left[e(e/C)^C\,m^C(v/N)^{C(h-1)-1}\right]^v .
 \end{aligned}                                                     \tag{4}
$$
Here one can round the exponent down once the base is at most one. This is the case for sufficiently small $c_0$, since the bracket on the right is then at most $1/8$ uniformly in $v$. Indeed its maximum is bounded using $v\le m/C$ and $\beta(hC-1)=C(h-1)-1$. The sum in (4) is below $1/4$.

Delete every edge occurring in more than one matching from all such matchings. The expected number of deleted occurrences is at most
$$
                 \frac{m(m-1)\lfloor N/h\rfloor^2}{\binom Nh}
                                    =o(mN).
$$
Thus with positive probability the induced color condition holds and at least half the matchings retain at least $\lfloor N/h\rfloor/2$ edges. Discard the other matchings. $\square$

Replace each vertex by $2s$ labels. For each edge choose one ordering and assign the edge color to the entire product of the corresponding classes in this order. The partial function is well defined by simplicity. On every label subset $E$ it takes at most $C|E|$ values, by projection to the original vertices. Here $n=2sN$ and $r=2N$.

Fix any $D$. For a given color take all intervals equal to its singleton. To meet Theorem 2 the selection must have at least $s$ labels in one class of every edge of that color, apart from at most $D$ edges. Indeed $D+1$ failures provide disjoint products refuting the guarantee. If the products may coincide, a single failure already suffices. Thus we need $\Omega(sNm)=\Omega(nr^\beta)$ pairs in total.

For an integer $k\ge3$, as $C$ approaches $k$ from below, $\beta$ tends to $1-k/(hk-1)$. Consequently the infimum of exponents working for every fixed $C\in[k-1,k)$, with constants allowed to depend on $C$ and with any sufficiently large fixed number of levels, is exactly $1-k/(hk-1)$. The upper bound covers (1) with the same $C$ at the distinguished positions and arbitrary fixed $C'\ge C$. This conclusion does not assert an optimal exponent for each separate $C$, or for polynomial functions of the labels.
