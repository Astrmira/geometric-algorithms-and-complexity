# 924　有环的条带图也能用配对缺口给每道接触定坐标

2026-12-19 · [English proof](#english) · [两岸次序](894_an_ordered_forest_of_strips_gives_a_planar_acyclic_column_graph.md#main) · [真实交段](895_true_strip_adjacencies_after_opening_blue_contacts.md#adj) · [单调画法](900_a_strictly_monotone_plane_drawing_for_ordered_strip_forests.md#draw) · [两色坐标](923_two_coordinate_systems_for_the_cycles_of_the_cell_table.md#main)

<a id="main"></a>

## 1　把同一对岸的全部接触按次序编号

使用 894 中每带一张表、各行各占一段的约定。保留配对的单调性、同岸不同邻岸的序号范围不交、每条带边连接不同带。**取消带图无圈的要求。** 表中的相邻格之间若属于同一行，就有红单位；若属于不同行，称这处为行断口。同一行在一带内取固定方向，两岸的表序相同。给一处相邻格的分隔，两岸各至多有一条带边的配对跨过这个位置，即在两侧均有配对。

带图记为 $H$。带边 $\lambda$ 含所有连接这对岸的蓝单位配对。它们依一岸表序排列，另一岸同序或逆序。每道蓝接触占一个连续段，记这些接触依次为
$$
                         b_{\lambda,1},\ldots,b_{\lambda,m_\lambda}.
$$
接触在两表中都连续。内部相继两份配对之间恰有一道内部接头。若只接一个单位，仍是一段。

对 923 的 $z\in Z$ 记
$$
 y_\lambda=\sum_{a=1}^{m_\lambda}s_{b_{\lambda,a}}(z),\qquad
 f_{\lambda,k}=\sum_{a\le k}s_{b_{\lambda,a}}(z)
                         \quad(1\le k<m_\lambda).
$$
行图各点的偶度按带相加给 $y\in Z_1(H)$。每两个相继的**接触段**之间设一个缺口点 $(\lambda,k)$，它有一个势 $f_{\lambda,k}$。另设公共点 $o$，$f_o=0$。缺口指表序中的位置，允许两段在一岸没有空格，但在这里不再是同一接触。

<a id="prefix"></a>

## 2　在各表的分隔处作前缀和

暂在每道接触内部的一对相继配对之间也放一个临时点。这样一条带边的相继蓝单位之间总有一个点。给每个蓝单位赋位 $x_e$，使一段之和为 $s_b$，例如全给首项。临时点的势也取这张带边上的相应单位前缀和。换一份分配只会改变临时点的势。

对一带内的每处分隔 $p$，记
$$
                 t_p=\sum_{e\text{ 在本带的端点位于 }p\text{ 以前}}x_e .
$$
两岸分开相加。在一岸上，一条带边对这个前缀的贡献只有以下四种。

* 整段在右边，贡献零。整段在左边，贡献 $y_\lambda$。
* 有配对在两边，在正序岸贡献对应点的 $f$，逆序岸贡献 $y_\lambda+f$。

同一岸至多出现一次第二种情形。该岸不出现这一情形时以 $o$ 占位。因此可给分隔画一条连接两岸所指点的边，允许环和重边，且
$$
                  t_p=f_{u(p)}+f_{v(p)}+\ell_p(y).                \tag{1}
$$
$\ell_p$ 是由上述规则确定的线性式。行断口要求 $t_p=0$，其边标为免费边。表的起末位置自动取零，因为 $y\in Z_1(H)$。

在每道蓝接触的两头之间另画一条蓝边，所指点为该段前后的缺口，最外端改指 $o$。其值
$$
                        s_b=f_u+f_v+\ell_b(y),                     \tag{2}
$$
其中在所属带边的最后一段取 $\ell_b(y)=y_\lambda$，其余取零。这包括只有一段时的环边。

<a id="series"></a>

## 3　消去临时点得到图 $D$

一个临时点的两份配对在两表中都是相邻格，且两侧各有一根真实红单位。它恰接在这两根红单位的分隔边上，度为二。行断口和 (2) 的蓝边都不用临时点。沿每道红接触 $c$ 将真实分隔边串接，压成一条红边，把 $\ell_p$ 相加记作 $\ell_c$。压完后的图记为 $D$，点为 $o$ 和全部缺口。于是
$$
                         r_c=f_u+f_v+\ell_c(y).                   \tag{3}
$$
保留每个行断口的免费边及 (1) 的约束。

**定理 1。** $Z$ 与以下资料的全体线性同构。取 $y\in Z_1(H)$ 和 $D$ 上的势 $f$，满足 $f_o=0$ 和全部免费边的 (1) 为零。两色接触坐标由 (2)、(3) 给出。

**证明。** 先从 $z$ 出发。以蓝坐标确定 $y$ 和全部非临时势。用所选的 $x_e$。在每张表沿水平路径从左向右解中心图的偶度条件，解唯一，正是所有 $t_p$。各行入射和为零，故行断口的值都为零。这给出 $X$ 中的一只环向量，蓝坐标与 $z$ 一致，按 923 它代表 $z$。串接分隔时每个临时势出现两次，故 (3) 正确。

反过来给上述资料，由 (2) 求出每个 $s_b$。沿每条带边相加恰还原 $y_\lambda$，各前缀也还原 $f$。随意分给蓝单位，按前缀求各 $t_p$。免费边处没有临时势，故给定的约束使每个行断口都为零。表头表尾为零，表内每格满足偶度条件。因此得到原中心图的一只环向量，按 923 其类只由蓝坐标决定。两个构造互逆。$\square$

带图为森林时 $y=0$。此时每个行断口只要求两点等势，收缩这些免费边以后，每个不含 $o$ 的点给一份独立的二元选择。后面还要计算这些点如何对应于 909 中的面。

<a id="english"></a>

## English proof

Use the ordered tables of 894, with a consecutive block for each row. Keep monotone partial matchings between distinct strips, including order reversal, and disjoint ranges for distinct neighbors on the same bank. The strip graph $H$ may have cycles. Call a horizontal separation between different rows a row break. Order the matched units of each strip edge $\lambda$ by one bank. The other bank gives the same or the reverse order. Each blue contact occupies a consecutive run of these units, consecutive also in each table. Between successive runs make a gap vertex. Use one additional vertex $o$ of potential zero.

For a cycle class of 923 sum the blue contact coordinates of each strip edge to get $y_\lambda$. Then $y\in Z_1(H)$ by row parity summed over strips. Give each gap the prefix sum $f_{\lambda,k}$ of the first $k$ run coordinates. Within each run distribute its coordinate arbitrarily among the individual matched units, writing their bits as $x_e$. Insert a temporary vertex between successive units of the same run, with potential equal to the corresponding unit prefix sum.

At each horizontal separation $p$ take the sum $t_p$ of all incident matched bits on the preceding part of that table. On either bank a strip edge entirely before the cut contributes $y_\lambda$, one entirely after contributes zero. At most one matching on each bank straddles $p$. It contributes the corresponding prefix potential, plus $y_\lambda$ if reversed. A bank without a straddling matching supplies $o$. Draw an edge between the two supplied vertices. Thus (1) holds with a fixed linear form in $y$. A row break imposes value zero, represented by a free edge. The two ends of the table already have value zero by strip parity.

Give a blue contact an edge between the preceding and following gap vertices, using $o$ at either extreme. Equation (2) gives its value, with linear term $y_\lambda$ on the last run alone. Every temporary vertex has degree two, incident precisely to the two real red units of its joint, with neither breaks nor blue contact edges using it. Suppress these vertices in series along red contacts, summing their linear terms to obtain (3). The resulting multigraph $D$ retains loops, breaks, red and blue edges.

The cycle space $Z$ is isomorphic to the pairs $(y,f)$ satisfying $y\in Z_1(H)$, $f_o=0$ and the free equations. Indeed from a class, distribute its blue coordinates as above. The unique horizontal correction on each table path is given by the prefixes $t_p$. Every break has value zero by row parity, so this is a cycle of the actual center graph, representing the original class by 923. Temporary potentials cancel in pairs in each red sum. Conversely, (2) recovers blue coordinates summing to $y_\lambda$ on each strip edge and giving the prescribed gap prefixes. Distribute each among its units. The free equations do not involve temporary potentials, so the correction vanishes at every break, and parity holds at every cell. This gives a class determined by its blue coordinates. The maps are inverse. For a strip forest, $y=0$ and after contracting free edges there is one independent bit per vertex other than the root.
