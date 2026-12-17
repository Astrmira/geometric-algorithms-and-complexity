# 370　任意平面点表上的有序行与所有抽中中心

2026-12-17 · [English proof](#english) · [任意原点](369_uniform_control_of_distance_bins_about_every_origin.md#main) · [带重数的行](353_counting_all_earlier_translations_in_planar_weak_nets.md#main) · [公共尺度](371_common_distance_scales_from_local_bins_and_rank_quantiles.md#main)

<a id="main"></a>

## 1　提取时去掉全表横距的条件

固定 $0<a<1/2$，令 $R\to\infty$，$L=\log(2R)$，$E=\exp(\sqrt L)$。给定任意 $n$ 个平面标号，允许重合。令 $k=\lceil n/R\rceil$，
$$
 m_0=\lfloor k/E^{70}\rfloor,\qquad R_0=5n L^2/m_0,\qquad
                         K=\lceil L^{20}R_0^a\rceil .
$$
若 $m_0=0$ 则取全表。否则 $R_0=R^{1+o(1)}$，$K=R^{a+o(1)}$。可预给至多 $E^{O(1)}$ 个非恒定仿射坐标，含横坐标 $x$。

**命题 1。** 取整数 $R\le M\le R^{O(1)}$。或者有大小 $O(R^{1+a+o(1)}+M\log(2M))$ 的平面弱 $1/R$ 网，或者可在 $n_0\le R_0K$ 个新标号上取得 $M$ 行。新标号为原标号的抽样副本，允许共同反射纵坐标。每行 $S_i$ 含 $K$ 项，行内横坐标互异。除 [353 命题 1](353_counting_all_earlier_translations_in_planar_weak_nets.md#main) 的全部行表结论外，还有如下性质。

对任一预给坐标、任一抽中标号的该坐标值 $c$，每行中除 $O(L^2)$ 项外，到 $c$ 的有符号坐标差都在至多 $5E^{30}$ 个二进档内，含单列的零组。反射时预给坐标相应拉回。档号可按行和中心分别选择。该结论在删行、任意剪短各行及限制抽中标号集后仍成立，例外数按原 $L$ 计。

具体地，行参数 $0<H_1\le\cdots\le H_M$，各行在一条仿射函数的竖直半宽 $H_i/100$ 内。行的横向跨度为 $w_i$，所有行内点对斜率与某个 $s_i$ 相差至多 $5H_i/w_i$。对任意仿射函数 $g$、$w\ge0$、正整数 $t$，有
$$
 \#\{u\in S_i: |y_u-g(x_u)|\le w,\quad
       \#\{j<i:u\in S_j,\ H_j\ge16w\}\ge t\}
                         \le C(KL^2/t+L).                            \tag{1}
$$

<a id="geometry"></a>

## 2　先保证凸包内的局部档数

若 $m_0<KL^2$，取全表即可。否则设 $A=\lfloor m_0/K\rfloor$，有
$$
                     n/A\le 2nK/m_0=R^{1+a+o(1)}\le R^2 .
$$
先用门槛 $m_0/(K L^2)\le A$ 的闭三角形强网，包括退化三角形。再对每个预给坐标取 [369 定理 1](369_uniform_control_of_distance_bins_about_every_origin.md#main) 中门槛为 $A$ 的网。总代价 $R^{1+a+o(1)}$。若 $A<E^{30}$ 已可取全表。

对每份仍未命中的 $k$ 元选择的凸包 $Q$，取所选标号的左右极点为基边端点。去掉两端竖线和基边上的项，每处少于 $A$ 个。反射后可留至少 $k/3$ 项严格在基边上方及两端竖线之间。对左右端点的横坐标各用一次 369，至多再丢 $4A$ 项。余项按到两端的横距档号分组，共至多 $25E^{60}$ 组。某组含至少 $k/(100E^{60})$ 项。

沿用 [301 第 4 节](301_planar_weak_nets_without_horizontal_spread.md#geometry)。取该组竖直高度最大的点，与基边张成三角形。组内到每一端的横距相差至多两倍，故三角形在这些位置的高度至少为最大高度的一半。去掉三角形中的少于 $A$ 项，余下高度按比 $1+1/1000$ 细分，足以留下同档 $m_0$ 项。设细档下端为 $4H_i$。这些标号都在平移后的窄带内，各有向下长 $4H_i$ 的竖段在 $Q$ 中。

依 [353 第 2 节](353_counting_all_earlier_translations_in_planar_weak_nets.md#greedy) 分两侧按高度贪心保留。若两侧都不足 $M$ 行，则平移表的网补齐余下凸包。否则取某一侧最初的 $M$ 个保留行。

<a id="sample"></a>

## 3　中心可由同一份样本给出

在全表有放回抽取 $n_0=\lceil4nKL^2/m_0\rceil\le R_0K$ 项，抽样位置为标号。按 [353 第 3 节](353_counting_all_earlier_translations_in_planar_weak_nets.md#sample)，以概率趋于一可同时控制行长、各基边三角形内的点数及 (1)。这些抽样论证中，三角形内的原标号数使用第 2 节较小的门槛 $m_0/(K L^2)$。中心的例外数则用 $A$。

再固定行、预给坐标和一个样本位置。给定该位置的标号，取其坐标为中心 $c$。在原凸包 $Q$ 中应用 369，固定一份至多 $5E^{30}$ 个档的选择，原候选行中落在其外的原标号少于 $2A$。其余抽样位置仍独立，故抽中这些例外项的次数期望至多
$$
                   (n_0-1)2A/n\le 8 L^2 .
$$
加上已固定位置至多一次，以二项尾界知超出 $32L^2+1$ 的概率为 $\exp(-\Omega(L^2))$ 以内。行、坐标、抽样位置三者共有 $R^{O(1)}$ 种，取并即可。这里没有对可能远大于任意 $R$ 的固定次幂的原标号数取并。

最后按 353 做三角形删点，每行取 $K$ 项互不落入对方基边三角形的标号。这保证横坐标互异和所述斜率界，(1) 与中心结论均在删项后保留。$\square$

<a id="english"></a>

## English proof

Fix $0<a<1/2$, put $L=\log(2R)$, $E=\exp(\sqrt L)$, $k=\lceil n/R\rceil$, $m_0=\lfloor k/E^{70}\rfloor$, $R_0=5nL^2/m_0$ and $K=\lceil L^{20}R_0^a\rceil$. Take the whole table if $m_0=0$. Otherwise $R_0=R^{1+o(1)}$ and $K=R^{a+o(1)}$. Predetermine up to $E^{O(1)}$ nonconstant affine coordinates including $x$.

**Proposition 1.** For an arbitrary planar table and $R\le M\le R^{O(1)}$, either a weak $1/R$ net of size $O(R^{1+a+o(1)}+M\log(2M))$ exists, or the conclusion on ordered rows of [Proposition 1 of 353](353_counting_all_earlier_translations_in_planar_weak_nets.md#main) holds with the parameters above and the following additional property. Around any sampled center in any predetermined coordinate, all but $O(L^2)$ labels of each row lie in at most $5E^{30}$ signed dyadic bins of their coordinate differences, including a separate zero bin. A common vertical reflection acts on the coordinates by pullback. Deletions and restrictions preserve the bound with the original $L$.

In detail, there are $M$ rows of size $K$ on $n_0\le R_0K$ sampled labels. Abscissae are distinct within a row. The half-widths of the vertical affine bands are $H_i/100$ with $0<H_1\le\cdots\le H_M$. For each row of horizontal span $w_i$, its pair slopes differ from a common $s_i$ by at most $5H_i/w_i$. Inequality (1) holds for every affine $g$, $w\ge0$ and integer $t\ge1$.

**Proof.** Take all labels if $m_0<KL^2$. Otherwise set $A=\lfloor m_0/K\rfloor$, so $n/A\le2nK/m_0=R^{1+a+o(1)}\le R^2$. Take a strong triangle net, allowing degeneracies, at threshold $m_0/(KL^2)\le A$. For each predetermined coordinate add the net of [369](369_uniform_control_of_distance_bins_about_every_origin.md#main) at threshold $A$. These cost $R^{1+a+o(1)}$ altogether. If $A<E^{30}$ one can take the entire table.

For every unhit hull of a choice of $k$ labels take as baseline the segment joining its left and right extremes. Remove both endpoint verticals and the baseline, each costing fewer than $A$ labels. Reflect if needed to keep at least $k/3$ strictly upper labels between the two endpoint verticals. Apply 369 at the two endpoint abscissae, removing at most $4A$ further labels. Some one of at most $25E^{60}$ pairs of horizontal distance bins contains at least $k/(100E^{60})$ labels.

As in [301, Section 4](301_planar_weak_nets_without_horizontal_spread.md#geometry), the triangle on the baseline and a label of greatest vertical height in that group has height at least half that maximum at every group abscissa. This follows from the factor of two for distances to each endpoint. Delete the fewer than $A$ labels in this triangle and subdivide the remaining range of heights by ratio $1+1/1000$. Take $m_0$ labels in a single subinterval with lower endpoint $4H_i$. They give a narrow band and downward segments of length $4H_i$ inside the hull. Apply the [greedy translation rule of 353](353_counting_all_earlier_translations_in_planar_weak_nets.md#greedy) separately in each sign. If needed take the first $M$ retained rows of one sign.

Sample $n_0=\lceil4nKL^2/m_0\rceil\le R_0K$ positions with replacement. The [sampling proof of 353](353_counting_all_earlier_translations_in_planar_weak_nets.md#sample) controls row lengths, baseline triangle counts and (1) with probability tending to one. The triangle counts use the smaller threshold $m_0/(KL^2)$.

Fix a row, a coordinate and one sample position. Conditional on the label in that position, take its coordinate as center. By 369 choose at most $5E^{30}$ bins leaving fewer than $2A$ exceptions in the original hull. All other positions remain independent. The expected number of samples of exceptions among them is at most $(n_0-1)2A/n\le8L^2$. Including the conditioned position, the probability of exceeding $32L^2+1$ is at most $\exp(-\Omega(L^2))$. A union bound over rows, coordinates and sample positions has only $R^{O(1)}$ terms, irrespective of the original table size.

Apply the last deletion step of 353 to select $K$ samples per row with no pair in each other's baseline triangles. This ensures distinct abscissae and the slope bound. Inequality (1) and the additional property survive deletions. $\square$
