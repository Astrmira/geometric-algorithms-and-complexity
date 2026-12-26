# 1729　有序关联表中分母组的空间集中

2026-12-26 UTC · 手册第 2 问 · [分组计数](1722_incidence_counts_within_denominator_groups_and_projective_integer_images.md#main) · [共同坐标](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#main) · [原输入上的推论](1730_spatial_mixing_of_projective_denominators_and_original_weak_nets.md#main) · [有限核对](../experiments/handbook_20261223/denominator_localization_and_mixed_input.py) · [English proof](#english)

<a id="main"></a>

## 1　结论

取 [1720](1720_one_chart_for_the_early_edges_and_many_separated_late_areas.md#main) 的有序严格凹表和任意 $m^{4-o(1)}$ 个指定关联。设相关点有同一实矩阵给出的表示
$$
    (p,1)=Tz_p/d_p,\qquad d_p\ne0,\qquad
        z_p\in[-H,H]^q\cap\mathbb Z^q,\quad H\ge1,\quad 2\le q\le m^{1/2-\eta}
$$
其中 $\eta>0$ 固定。用二进对数，取 $\log(32mqH)\le V=m^{o(1)}$，记
$$
   g(p)=\lfloor\log |d_p|/V\rfloor,\qquad K=m/q^2 .
$$
用 $\lessapprox$ 略去一致的 $m^{o(1)}$ 因子，$\asymp_*$ 表示双向 $\lessapprox$。

**定理。** 在 [1726，定理 2](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#main) 的共同坐标里，有参数 $b,t$ 满足
$$
     b\ll q,\qquad \sqrt b\lessapprox t\lessapprox b,\qquad
                m^{44}t^{39}\lessapprox q^{90}b^{38}.             \tag{1}
$$
把平面划成边长 $1/D$ 的半开正方形，$D\asymp_* K$，对任意预定平移均可。在后段能保留 $m^{4-o(1)}$ 个指定关联，使得

1. 使用 $\asymp_* b$ 个分母组，每组至多 $\lessapprox m^3/b$ 个点。每行每组的点数至多 $\lessapprox m/t$，且同一行同一组只占 $m^{o(1)}$ 个格子。
2. 每个非空的组与格子之交至少有 $\gtrapprox m^3/t^2$ 个不同点。每组占 $\lessapprox t^2/b$ 个格子，每格有 $\lessapprox t^2/D^2$ 个组。
3. 点数共 $\asymp_* m^3$。每个横向宽 $1/D$ 的竖条含 $\lessapprox m^3/D$ 个点，每格含 $\lessapprox m^3/D^2$ 个点。

这些是所留关联的计数。若 $q=m^{88/217+o(1)}$，由 (1) 必有
$$
        b=q^{1+o(1)},\quad t=q^{1/2+o(1)},\quad
               D=q^{41/88+o(1)} .
$$
所以每组只占 $q^{o(1)}$ 格，每格至多有 $q^{3/44+o(1)}$ 个组。每个非空交中有 $m^3/q^{1+o(1)}$ 个点。

## 2　行内的组数和矩估计

转到 1726 的后段，吸收仿射变换到 $T$，保留原分母。坐标在有界框内，横向跨度至多一，同行横距大于 $1/m$，割线斜率绝对值至多一。每个点在长 $O(V)$ 的对数高度窗口内至多出现 $m^{o(1)}$ 次。球和条带计数给出第 3 条的两个上界。按 [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#main)，分母组数为 $O(q)$，且固定 $p$ 时
$$
   \mathcal B_p=\{\lfloor\log M_p(u,v)/V\rfloor-2g(p):M_p(u,v)>0\},
  \qquad M_p(u,v)=|\det((p,1),Tz_u,Tz_v)|
$$
只有 $O(q^2)$ 个元素。后者使用 $q^2$ 个绝对值至多 $H^2$ 的整数乘积。

按 [1722，第 2 节](1722_incidence_counts_within_denominator_groups_and_projective_integer_images.md#main) 对组大小和行组交大小分别作二进分档，保留 $m^{4-o(1)}$ 个关联。有 $b$ 个组，每组原有 $[P,2P)$ 个点，所取行组交各有 $[s,2s)$ 个关联。令 $t=m/s$。由 $bP\lessapprox m^3$、总行数和 1722 的分组关联估计得 $\sqrt b\lessapprox t\lessapprox b$。

再按 1722 第 3 节用 $k=\lceil m^{2\epsilon}\rceil$ 个前驱取块，$\epsilon>0$ 可任意小且固定。在每条留下的长行，每个合格起点 $p$ 和其同组后继 $u$ 都有至少 $m^{1-\epsilon}/(6s)$ 种后半行分母组可用，因为每组至多有 $2s$ 个位置。只用横距下界 $1/m$ 和上述窗口计数，故可直接用这里的 $V$。固定一个起点可取 $\gtrapprox m^{1-2\epsilon}$ 个分离块，每块给 $\gtrapprox t m^{-\epsilon}$ 个不同移位 $d$，总移位数至多 $b$。相应的 $B,B+d$ 均在 $\mathcal B_p+\{-4,\ldots,4\}$ 内，且 $B-d$ 确定块。代入 [1723，推论 2](1723_two_terminal_steps_of_the_alternating_chain_and_projective_weak_nets.md#main)，得到
$$
       m^{44-127\epsilon}t^{39}\lessapprox q^{90}b^{38}.
$$
分档先于 $\epsilon$ 的选择，故得 (1)。

## 3　同组的三个远位置

从分档后的关联重新开始。令 $k=\lfloor K/F\rfloor$，$F=m^{o(1)}$ 充分大，具体损失如下。每点跳过前 $k$ 次，按到第 $k$ 个前驱的原行号差保留最常见的二进档 $[d,2d)$，余下 $m^{4-o(1)}$ 个关联。从零开始把原行每 $d$ 行分为一块。令 $h_j$ 为第 $\max(0,j-2)$ 块首行高度，$H_j^*$ 为第 $j$ 块末行高度，$I_j=[\log h_j,\log H_j^*]$。沿用 [1715](1715_a_power_saving_for_projective_integer_images_without_a_horizontal_span_bound.md#main) 的三个性质。

- 每点每块至多出现 $k$ 次。
- 每个半宽 $h_j/16$ 的仿射带在一行中至多含 $m^{o(1)}m/k$ 个保留位置。
- 对每个模三剩余类，$I_j$ 有序且内部两两不交。

取整数 $l\asymp_* m/k$ 严格大于第二条的一致上界。在一行内按现有横序计秩。若三个同组点按序相邻两段的秩差都至少为 $l$，标记三个关联。中点到外弦的竖距必大于 $h_j/16$。对弦上方的非负凹高函数，若中间值至多为半宽，则它不可能在中点两侧都取严格更大的值，故至少一整侧在带内。由横距和行带，三点行列式绝对值在 $[h_j/(16m),H_j^*]$ 内。于是每个被标记的 $p$ 都有 $B\in\mathcal B_p$ 使
$$
                         \operatorname{dist}(VB,I_j)\le 10V .       \tag{2}
$$

对固定 $p,B$，每个模三剩余类至多两个相交区间伸出长 $20V$ 的窗口，其余各含一次该点的实际对数高度，至多 $m^{o(1)}$ 个。故每点标记的块数至多 $m^{o(1)}q^2$。总标记数至多
$$
                      m^{3+o(1)}kq^2\le m^{4+o(1)}/F .
$$
这里的损失只用原点数、窗口计数与固定读数的上界。跳过的次数至多 $m^{3+o(1)}K$，分档至多损失 $O(\log m)$ 倍。可先据此选 $F$ 使标记数为所取关联数的小量。

去掉标记后，每行每组可被两个各含 $l$ 个连续秩的区间覆盖，秩仍按标记前计算。贪心从最左位置起覆盖即可，否则出现三个远位置。每行去掉满足 $X_{\min(i+l,r)}-X_i>L l/m$ 的秩 $i$，这里 $r$ 是原行本轮的长度。所有差值之和至多 $l$，故每行损失至多 $m/L$。选 $L=m^{o(1)}$ 足够大使损失可略。每个秩区间从首个留下的位置算起，横跨度至多 $Ll/m$，纵跨度由割线界也至多为此值。因 $DLl/m=m^{o(1)}$，行内同组只占 $m^{o(1)}$ 格。

## 4　格内的关联计数

对每个非空的组格交 $i$，记 $n_i$ 为不同点数，$J_i$ 为相关行数。由前一步和原来每个行组交至少有 $s$ 个关联，
$$
               \sum_i n_i\lessapprox m^3,\qquad
               \sum_i J_i\lessapprox m^3t .
$$
对 $n_i<\Lambda$ 的交，用 [1662 的遗传关联界](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#main) 和 Hölder 不等式，关联总数至多
$$
           m^{o(1)}\left((\Lambda m^3)^{1/3}(m^3t)^{2/3}
                                    +m^3+m^3t\right).
$$
取 $\Lambda=m^3/(t^2 L')$，$L'=m^{o(1)}$ 足够大。删去整个小交的损失可略，其余交的点数不变。全表再用关联界知仍有 $\gtrapprox m^3$ 个点。除以单组和单格的点数上界即可得全部结论。$\square$

<a id="english"></a>

# Localization of denominator classes in ordered incidence tables

Take the strictly concave ordered table of [1720](1720_one_chart_for_the_early_edges_and_many_separated_late_areas.md#english) with any $m^{4-o(1)}$ designated flags. Assume a common real matrix representation on the participating sites
$$
   (p,1)=Tz_p/d_p,\quad d_p\ne0,\quad z_p\in[-H,H]^q\cap\mathbb Z^q,
        \qquad H\ge1,\quad 2\le q\le m^{1/2-\eta}
$$
for fixed $\eta>0$. With binary logs take $\log(32mqH)\le V=m^{o(1)}$, and write $g(p)=\lfloor\log |d_p|/V\rfloor$, $K=m/q^2$. Use $\lessapprox$ for uniform losses $m^{o(1)}$ and $\asymp_*$ for two such inequalities.

**Theorem.** In the common chart of [1726, Theorem 2](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#english) there are parameters $b,t$ with
$$
      b\ll q,\qquad \sqrt b\lessapprox t\lessapprox b,\qquad
                  m^{44}t^{39}\lessapprox q^{90}b^{38}.             \tag{1}
$$
Use a grid of half-open squares of side $1/D$ for any $D\asymp_*K$ and any fixed translation. One can keep $m^{4-o(1)}$ designated flags in the later stage such that

1. There are $\asymp_* b$ classes, each of at most $\lessapprox m^3/b$ points. On each row each class has at most $\lessapprox m/t$ points and occupies at most $m^{o(1)}$ cells.
2. Every occupied class and cell intersection has at least $\gtrapprox m^3/t^2$ distinct points. Each class uses $\lessapprox t^2/b$ cells and each cell meets $\lessapprox t^2/D^2$ classes.
3. There are $\asymp_* m^3$ points in total. A vertical strip of width $1/D$ contains $\lessapprox m^3/D$ points and a cell contains $\lessapprox m^3/D^2$ points.

These counts concern the retained flags. If $q=m^{88/217+o(1)}$, then (1) forces $b=q^{1+o(1)},t=q^{1/2+o(1)},D=q^{41/88+o(1)}$. Each class uses only $q^{o(1)}$ cells, each cell meets at most $q^{3/44+o(1)}$ classes and each occupied intersection has $m^3/q^{1+o(1)}$ points.

**Proof of (1).** Take the later stage from 1726, absorbing affine changes into $T$ without changing any denominator. The abscissa span is at most one, the row gaps exceed $1/m$, secant slopes are bounded by one in modulus, and each point occurs at most $m^{o(1)}$ times in any log height window of length $O(V)$. Ball and strip bounds give both local counts in part 3. By [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english) there are $O(q)$ classes, and for fixed $p$ the set
$$
  \mathcal B_p=\{\lfloor\log M_p(u,v)/V\rfloor-2g(p):M_p(u,v)>0\},
      \qquad M_p(u,v)=|\det((p,1),Tz_u,Tz_v)|
$$
has size $O(q^2)$ by reading $q^2$ integer products bounded by $H^2$.

As in [1722, Section 2](1722_incidence_counts_within_denominator_groups_and_projective_integer_images.md#english) sort by dyadic class population and by dyadic row and class intersection size, keeping $m^{4-o(1)}$ flags. There are $b$ classes originally of sizes in $[P,2P)$, and selected intersections have sizes in $[s,2s)$. Put $t=m/s$. The bound $bP\lessapprox m^3$, the row count and the incidence estimate of 1722 give $\sqrt b\lessapprox t\lessapprox b$.

For fixed arbitrarily small $\epsilon>0$ use Section 3 there with $k=\lceil m^{2\epsilon}\rceil$ predecessors. Each eligible starting point and same-class successor on a surviving long row have at least $m^{1-\epsilon}/(6s)$ available classes in the second half by the $2s$ cap. With the gap $1/m$ and the log window bound we may use our $V$ throughout. At some fixed starting point there are $\gtrapprox m^{1-2\epsilon}$ separated blocks with $\gtrapprox t m^{-\epsilon}$ shifts $d$ each and at most $b$ overall. The witnesses $B,B+d$ lie in $\mathcal B_p+\{-4,\ldots,4\}$, with $B-d$ determining the block. By [1723, Corollary 2](1723_two_terminal_steps_of_the_alternating_chain_and_projective_weak_nets.md#english) we have $m^{44-127\epsilon}t^{39}\lessapprox q^{90} b^{38}$. The bins precede the choice of $\epsilon$, proving (1).

**Three separated ranks of one class.** Restart with the flags of the chosen dyadic bins. Take $k=\lfloor K/F\rfloor$ with $F=m^{o(1)}$ sufficiently large as specified below. Skip the first $k$ appearances per label and take a most frequent dyadic bin $[d,2d)$ of distances in original row numbers to the $k$-th predecessor. There remain $m^{4-o(1)}$ flags. Split the original rows into blocks of length $d$ starting at zero. With $h_j$ the first height of block $\max(0,j-2)$ and $H_j^*$ the last height of block $j$ write $I_j=[\log h_j,\log H_j^*]$. By [1715](1715_a_power_saving_for_projective_integer_images_without_a_horizontal_span_bound.md#english) there are at most $k$ appearances per point per block, every affine band of half-width $h_j/16$ contains at most $m^{o(1)}m/k$ selected entries of its row and the $I_j$ within each residue modulo three are ordered with disjoint interiors.

Take an integer $l\asymp_*m/k$ strictly above the uniform band bound. Mark all three flags of any same-class triple with both successive rank gaps at least $l$ in the current row. The middle point is at vertical distance more than $h_j/16$ from the outer chord. Indeed the nonnegative concave height above the chord cannot exceed its middle value somewhere on both sides of the middle point, so one whole side would otherwise be in the band. By the gap and row residual the absolute determinant belongs to $[h_j/(16m),H_j^*]$. At each marked $p$ there is thus a $B\in\mathcal B_p$ with $\operatorname{dist}(VB,I_j)\le10V$.

For fixed $p,B$ at most two intersecting intervals per residue extend beyond the window of length $20V$, and all other intervals in question contain an actual log height of $p$ in this window. Thus there are at most $m^{o(1)}q^2$ marked blocks per point. At most $m^{3+o(1)}kq^2\le m^{4+o(1)}/F$ flags are marked. These losses depend only on the initial point count, window bound and reading bound. The skipped count is at most $m^{3+o(1)}K$ and binning loses at most a factor $O(\log m)$. Hence one can choose $F$ in advance to make the marks negligible.

Delete the marks. On a row the remaining positions of a class fit in two intervals of $l$ consecutive ranks counted before deleting marks. Indeed greedily covering from the left would otherwise give three separated positions. For the row of length $r$ also discard ranks $i$ with $X_{\min(i+l,r)}-X_i>Ll/m$. The sum of these differences over all ranks is at most $l$, so the loss per row is at most $m/L$, negligible in total for suitable $L=m^{o(1)}$. Within each rank interval measure from its first remaining point. The horizontal and hence vertical spans are at most $Ll/m$. Since $DLl/m=m^{o(1)}$, the claimed cell bound per row and class follows.

**Counting within cells.** At each occupied intersection $i$ of class and cell let $n_i$ be the point count and $J_i$ the number of rows used. By the previous paragraph and the initial lower bound $s$ for row and class intersection sizes,
$$
               \sum_i n_i\lessapprox m^3,\qquad
               \sum_i J_i\lessapprox m^3t .
$$
Over $n_i<\Lambda$ the [hereditary incidence bound](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#english) and Hölder give total flags at most
$$
           m^{o(1)}\left((\Lambda m^3)^{1/3}(m^3t)^{2/3}
                                    +m^3+m^3t\right).
$$
Take $\Lambda=m^3/(t^2 L')$ with $L'=m^{o(1)}$ sufficiently large. Discard these entire intersections at negligible cost, leaving all other point counts unchanged. Applying the incidence bound once more shows there are still $\gtrapprox m^3$ points. Comparison with the class and cell population caps proves the remaining assertions. $\square$
