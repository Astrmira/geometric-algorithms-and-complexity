# 602　许多互不共用标号和行的正则系统，同时恢复同一批长行

2026-12-18 · [English proof](#english) · [两侧独立抽样](601_two_sided_power_density_survives_independent_vertex_sampling.md#main) · [一个精确方子系统](599_a_well_conditioned_square_system_with_exact_incidences_and_late_triples.md#main) · [严格凹行](421_strictly_concave_rows_and_rank_separated_chords.md#main)

<a id="main"></a>

## 1　保留原表中的长行

假设同 599，即沿一列 $R\to\infty$ 有 $f_2(R)>R^{1+a+\beta_0}$，其中 $0<a<1/2,\beta_0>0$ 固定。给定任意固定 $\lambda>0$ 和整数 $\ell\ge3$。

**定理 1。** 有 $R^c\le r\le R^{1+o(1)}$、$B=r^{a+c}$、$Q\ge\max(8,r^c)$ 和一批标号 $U$。其中 $c>0$ 固定，记 $P=Q^{C(1+\log\log(4r))^2}$，$C$ 固定。可在同一早期关联表中取至少 $\lfloor B\rfloor$ 份子表，彼此既不共用标号，也不共用行。每份子表提供下列数据。

* 一个 [599](599_a_well_conditioned_square_system_with_exact_incidences_and_late_triples.md#main) 型的精确方子系统和一个正则实解。变量数至多 $r^{1+\lambda}$，固定坐标只来自本子表中的至多常数个点。解与雅可比逆的无穷范数至多 $P$。
* 对**整个 $U$** 的每个标号，指定子表内两条直线。用上述解取这两条线的交点即可读出这一标号的两坐标。直线的斜率差至少为 $1/P$。这一步对未抽中的标号同样有效。

在 $U$ 上可取一批晚期长行，每条长行含 $\ell$ 段按横序依次排列的标号，每段至少 $B$ 项。任意两条行至多共用一个标号。取一列正闭区间，相邻至少隔两倍。各行分属一个区间，**从同行任意三段各选一点**，则中间点在两端弦上方，竖直误差在本行所属的区间内，两个相邻横距至少 $1/Q$。可从每行取若干个这样的三元组，使每区间内取出的各三元组无公共标号，合计至少 $|U|B$ 个。这里允许有的行不出现在最后的匹配中。

这些结论在各标号独立选用任一份读出时同时成立，有符号内插误差相对真实值的变化至多 $Q^{-B}$。共用标号的两条长行的跨段割线斜率区间仍不交。没有要求同一段内极近的两点也有这样的横距和斜率控制。

<a id="sample"></a>

## 2　抽样规模

按 599 第 3 节，取前缀的等长表后应用 597 引理 2。先把允许损失的一部分留给高次数标号。度数大于本侧平均值 $M_0$ 倍者，标号占比至多 $1/M_0$，由 [596 式 (1)](596_slope_spread_from_a_horizontal_quantile_and_a_growing_component.md#main) 积分，其边占比至多 $O(M_0^{-p_2/G_2})$，其中 $p_2,G_2$ 为此前缀指数。固定 $M_0$ 足够大即可。删去这些边和原来的坏行束，再用 597 引理 2。所得图 $U,V,E$ 的两侧最大度数都至多新平均值的固定倍数，设平均值为 $D',m'$。与 599 一样仍有足够多的晚期行在 $U$ 上保留半行。

说明参数顺序。599 的 $a_0>a$ 给出固定幂次的余量。在 580 §2 的 $\sigma$ 趋近零时，$m_1\ge r^{a_0-\sigma/2}$，$D_1/T_1$ 的降幂代价至多 $(C_3+2)\sigma$，常数 $C_3$ 与 $\sigma$ 无关。因此可先取 $\nu>0$ 充分小，使 $4\nu<\lambda$，再取 $\sigma<\nu$ 充分小，保证
$$
       m',D'\ge r^{a+3\nu},\qquad
       |U|/m'=|V|/D'\le r^{1+\nu}.
                                                                    \tag{1}
$$
第二式用 $N_1/m_1\le r^{1+\sigma/2}$ 和后续常数损失。最后再减小 $c$，使 $c<\nu$ 且 599 各处严格余量都成立。

按 $p=r^\nu/m',q=r^\nu/D'$ 分别抽取标号与行。为同时取 $L=\lfloor B\rfloor$ 份，在标号侧每个顶点独立地以概率各为 $p$ 取颜色 $1,\ldots,L$ 之一，其余概率不取色，行侧同样用 $q$。由 (1)，$Lp,Lq<1$。第 $j$ 份只取两侧均为颜色 $j$ 的顶点，取其诱导表。由 [601](601_two_sided_power_density_survives_independent_vertex_sampling.md#main)，所有这些表同时满足新的双侧密度界，两侧顶点数各为 $O(r^{1+2\nu})$。

为 [598](598_a_constant_number_of_point_pins_for_both_moving_coordinates.md#main) 取得所需分散性，先用原图指数、$\nu$ 和规模上界选择 601 的新指数，再定 598 所需 $\delta$，最后才定 596 中删行束的门槛。601 式 (8) 选择指数无需最大次数常数。令原图中每行和每束在跨度小于 $\omega$ 的区间内的邻居比例均小于 $\delta/4$，$\omega$ 如 599 式 (4)。对每个顶点、每个颜色及邻居坐标排序的所有连续区间用二项尾界。只有 $r^{O(1)}$ 项，抽中邻居总数的期望至少为 $\Omega(r^\nu)$，故存在一次选择，使每个小跨度区间保留比例均小于 $\delta$，包括顶点自己不在该份时。这里比例的分母是该顶点在该颜色中拥有的邻居数。

<a id="read"></a>

## 3　每个标号由每一份各自读出

仍取原前缀最大高度 $\tau$ 和后期门槛 $H_*=Q^{10B}\tau$，按 599 可使 $H_*\le1$。对各子表分别用 598 和 599 第 2 节。由 (1)，变量数至多 $r^{1+\lambda}$，根与原表相应各坐标之差至多 $P\tau$。所有常数可统一，与子表数无关。

在任意 $u\in U$ 处，每份子表都提供两条原始斜率相距至少 $\omega$ 的关联行。根中两斜率仍相距至少 $\omega/2$，可取 $C$ 使 $\omega/2\ge1/P$。在真实横坐标处，两条线与真实高度相差各至多 $(1+2P)\tau$，故交点的两坐标误差至多 $O(P\tau/\omega)$。由于 $P/\omega=Q^{o(B)}$，统一得到
$$
                  \|\widehat p_u-p_u\|_\infty\le H_* Q^{-6B}.       \tag{2}
$$
每一份均已固定到一个根和一张读线表，再选三元组。不同标号无需相互协调。

<a id="match"></a>

## 4　同一误差区间覆盖所有跨段选择

一开始按 [421 命题 1](421_strictly_concave_rows_and_rank_separated_chords.md#main) 取严格凹行。依 599 第 4 节在晚期行作 [373](373_multiple_matchings_at_separated_scales_of_affine_error.md#time) 的时间选择。每个非空 $V_i$ 至少有 $m_1/\log^2(2R)$ 项，所在块的上下参数为 $h_b,H_b^+$，每项有至少 $t=\lceil T_1\log^6(2R)\rceil$ 次先前使用落在高度不低于 $h_b$ 的行中。以 $\lfloor |V_i|/(2\ell)\rfloor$ 项为一段，从前往后取一段、空一段，直至取满 $\ell$ 段。段长至少 $B$，超过 $\rho m_1$，也超过
$$
                      C_2(T_1m_1\log^2(2R)/t+\log(2R))+1 .
$$
故任取三段中的三点，真实横距至少 $w$，由 [421 引理 3](421_strictly_concave_rows_and_rank_separated_chords.md#rank) 有
$$
             h_b/32 < e_{uvt}\le H_b^+/50                         \tag{3}
$$
且符号为正。此处 421 引理 3 只需 373 的重复使用界。每行的全部割线斜率距本行斜率至多 $10H_i$，来自 378 式 (3)。

用区间 $[h_b/64,H_b^+/40]$，按非空块序对四取余，选择总出现最多的一类。相邻保留块之间至少跳过三个非空块。由 (3)，$H_b^+/h_b>50/32$，故相邻区间至少隔两倍，因为 $(50/32)^3(40/64)>2$。每块用前三段选择即可有 $\Omega_\ell(|V_i|^3)$ 个合格三元组，沿用 373 的极大匹配计数，总匹配数至少 $|U|B$。

由 (2) 和 599 的弦估计，每个跨段三点误差的变化均为 $O(H_* Q^{-6B})$，小于 (3) 下界的 $Q^{-B}$ 倍。横距仍至少 $w/2$，割线斜率变化至多 $O(H_*Q^{-6B}/w)\le H_i$。由 378 式 (3) 的共点分离，跨段斜率区间仍不交。$\square$

[600](600_a_uniformly_conditioned_incidence_system_with_quadratically_many_matched_triples.md#main) 的例子不能满足这些合并条件。这里保留了早期图的抽样和晚期行的跨段选择。正则方程组的规模仍依赖 $r$，多份子表的根只在交点读出上彼此接近。

[精确复算](../experiments/verify_two_sided_incidence_rigidity.py)枚举 4,095 张非空二部表，核对四个格长的关联雅可比秩、1,376 条投影链关联及对应右逆、1,868 组三点匹配、1,969 组短清单积分和 6,720 组独立交点读取。有限核对不证明渐近界。

<a id="english"></a>

## English proof

**Theorem.** Assume $f_2(R)>R^{1+a+\beta_0}$ along a sequence as in 599. Fix $\lambda>0$ and an integer $\ell\ge3$. For some fixed $c>0,C$ put $R^c\le r\le R^{1+o(1)}$, $B=r^{a+c}$, $Q\ge\max(8,r^c)$ and $P=Q^{C(1+\log\log(4r))^2}$. There are at least $\lfloor B\rfloor$ subtables of an early incidence graph, pairwise disjoint on both vertices and rows. Each supplies a square incidence system of type 599 with at most $r^{1+\lambda}$ variables, a constant number of point pins from this subtable and a regular real root. The root and inverse Jacobian have sup norm at most $P$. For every label in the full retained set $U$, two specified lines of each root, separated in slope by at least $1/P$, give its readout by intersection.

A family of late rows on $U$ has $\ell$ ordered groups per row with at least $B$ labels each. Distinct rows share at most one label. Assign each row a positive interval, distinct intervals separated by factors at least two. Every choice from three distinct groups in a row has horizontal gaps at least $1/Q$ and positive vertical error above the endpoint chord in the assigned interval. Some of these triples form matchings within each interval, totalling at least $|U|B$ triples. These assertions hold with each label independently using any subtable's readout, with relative error at most $Q^{-B}$ in the signed interpolation errors. Rows sharing a label have disjoint slope intervals for their cross-group secants.

**Proof.** In the prefix selection of [599 §3](599_a_well_conditioned_square_system_with_exact_incidences_and_late_triples.md#extract), budget part of the deletion allowance in 597 for labels with degree more than a fixed large $M_0$ times the average. These labels occupy at most $1/M_0$ of the side, so integrating (1) of 596 bounds their incidence fraction by $O(M_0^{-p_2/G_2})$. Remove these edges and the exceptional pencils, then perform the two-sided selection. Both sides now have maximum degrees bounded by constant multiples of their new averages $D',m'$. The same late rows are available up to the constant losses allowed in 599.

Choose small $\nu>0$ with $4\nu<\lambda$, then $\sigma<\nu$ sufficiently small in 580 §2. Its initial $a_0>a$ gives fixed slack, $m_1\ge r^{a_0-\sigma/2}$ and $D_1/T_1$ loses at most $(C_3+2)\sigma$ in its exponent, with $C_3$ independent of $\sigma$. This gives (1) above since $N_1/m_1\le r^{1+\sigma/2}$. Decrease $c$ below $\nu$ while retaining the slack of 599.

On the label side assign each vertex independently to each of $\lfloor B\rfloor$ mutually exclusive colours with probability $p=r^\nu/m'$ per colour, leaving the remaining mass uncoloured. On the row side do this independently with $q=r^\nu/D'$. By (1) the probabilities are valid. Apply [601](601_two_sided_power_density_survives_independent_vertex_sampling.md#english) to each same-colour induced graph. With high probability all have the new two-sided density exponents and side sizes $O(r^{1+2\nu})$.

Choose these new exponents, then the required spread fraction $\delta$ of 598, before setting the threshold of 596. Formula (8) of 601 does not require the maximum degree constant for this choice. In the parent graph take every interval of span less than $\omega$ from (4) of 599 to contain at most a $\delta/4$ fraction on the relevant row or pencil. Binomial tails for all consecutive neighbour intervals in both orders and all colours give fractions below $\delta$ within each colour. This includes vertices outside the corresponding subtable. There are polynomially many events and expected sampled neighbourhood sizes are $\Omega(r^\nu)$.

Use the common prefix bound $\tau$ and $H_*=Q^{10B}\tau\le1$ of 599. Apply 598 and the square selection of 599 to each subtable. The roots differ from the corresponding original coordinates by at most $P\tau$. At each $u\in U$ and each colour take two incident rows with original slopes at least $\omega$ apart. At the root the gap is at least $\omega/2\ge1/P$ for large enough $C$. At the true abscissa both lines have height discrepancy at most $(1+2P)\tau$, so their intersection has coordinate error $O(P\tau/\omega)\le H_*Q^{-6B}$ as claimed in (2).

Use strictly concave rows throughout by [421 Proposition 1](421_strictly_concave_rows_and_rank_separated_chords.md#main). Apply 373 to the late rows as in 599. In each nonempty $V_i$ take alternating groups of $\lfloor |V_i|/(2\ell)\rfloor$ labels and gaps of the same size. This length exceeds $B$, $\rho m_1$ and the rank threshold in §4 since $|V_i|\ge m_1/\log^2(2R)$ and each item has at least $\lceil T_1\log^6(2R)\rceil$ previous uses at heights at least $h_b$. Thus every triple across groups has horizontal gaps at least $w$ and satisfies (3) with positive sign by [421 Lemma 3](421_strictly_concave_rows_and_rank_separated_chords.md#rank). That lemma uses only the history bound of 373.

Keep the heaviest residue class modulo four of nonempty blocks in order, using intervals $[h_b/64,H_b^+/40]$. Three intervening nonempty blocks suffice since $(50/32)^3(40/64)>2$. The first three groups give $\Omega_\ell(|V_i|^3)$ eligible triples per row. The maximal matching count of 373 gives at least $|U|B$ triples in total. By (2) and the chord estimate in 599 the error change is $O(H_* Q^{-6B})$, at most $Q^{-B}$ of the lower bound in (3). Horizontal gaps remain at least $w/2$, and secant slopes change by $O(H_*Q^{-6B}/w)\le H_i$. Their separation at shared labels follows from (3) of 378. $\square$

The example in 600 does not have these combined properties. The square systems here still grow with $r$. Their readouts are mutually close without requiring simultaneous algebraic equality.
