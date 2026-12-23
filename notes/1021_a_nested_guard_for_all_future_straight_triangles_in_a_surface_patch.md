# 1021　一次标记管住一片曲面里所有未来直边三角形

2026-12-23 UTC · [直边的唯一延拓](381_removing_lower_vertices_without_creating_tilted_maxima.md#min) · [原始名单](997_a_path_to_one_corner_pays_local_roof_changes_without_thinning.md#main) · [保护整只三角形](1020_removing_unprotected_interior_vertices_at_a_subquadratic_price.md#protect) · [Djidjev–Venkatesan](https://doi.org/10.1007/3-540-60618-1_66) · [Lipton–Tarjan](https://www.cs.princeton.edu/courses/archive/fall06/cos528/handouts/sepplanar.pdf) · [English proof](#english)

<a id="main"></a>

## 1　标记的是旧三角形

取 381 的带边界直边三角网。允许远处投影重叠。设网有 $m\ge1$ 只三角形，所在定向曲面各分支亏格之和为 $g$。给三角形 $T$ 正质量 $d_T$，平均值 $\bar d$。对任意由三个原顶点在一张单层上实现的直边三角形 $D$，以 $\mathcal T(D)$ 记有正面积重叠的旧三角形，在曲面内取交。要求 $D$ 的开部在曲面内点中。取二的幂 $k\ge2$。

**引理 1。** 有一组固定三角形 $F$ 和一列嵌套的标记
$$
    F\subseteq F_k\subseteq F_{k/2}\subseteq\cdots\subseteq F_1,
    \qquad |F|\le C_0(\sqrt{gm}+m/k).
$$
可预定任意常数 $a\ge1$，使
$$
 \begin{aligned}
  |F_h\setminus F|&\le 2m/(a h),\\
  \mathcal T(D)\cap F_h=\varnothing\quad&\Longrightarrow\quad
       \sum_{T\in\mathcal T(D)}d_T\le C a h\,\bar d\log(2k)
                    \qquad (h=1,2,4,\ldots,k).                     \tag{1}
 \end{aligned}
$$
$C_0,C$ 绝对。若要求 $F$ 中的 $m/k$ 项也带任意小固定系数，可将下文的片大小上限从 $k^2$ 换为 $A^2k^2$，此时 (1) 中用 $\log(2Ak)$。**没有**限制 $D$ 从哪次重剖产生，且不要求质量对应互异的输入标签。

<a id="cut"></a>

## 2　切成小片，只数片内的几何选择

共边图度数至多三，封起边界后仍嵌入同亏格的闭定向曲面。由 Djidjev–Venkatesan 的平面化边集界，每个正亏格分支去掉 $O(\sqrt{g_j m_j})$ 条边就可平面化。可把边的两个端点都取入 $F$。若有平行边先取简单图，相邻关系相同。用最小亏格只会改善估计。由 Cauchy–Schwarz 总数为 $O(\sqrt{gm})$。

对留下的平面图取平衡顶点分隔，分隔点也取入 $F$。在连通块大小不超过 $k^2$ 时停止。按节点规模 $s\in[2^j k^2,2^{j+1}k^2)$ 分档，同一三角形每档至多出现常数次，故 $O(\sqrt s)$ 的分隔数合计至多
$C\sum_{j\ge0}m/(2^{j/2}k)=O(m/k)$。用 $Ak$ 也一样。

若 $\mathcal T(D)$ 避开 $F$，它在共边图中连通，因在 $D^\circ$ 内可用避开旧顶点、横穿旧边的折线连接任意两个开重叠点。故只涉及一个余片。大小为 $s$ 的余片至多有 $(3s)^3$ 种候选 $D$。确实，三角均为片中旧三角形的角。先给定三个投影位置，在第一个角再按能够进入开三角形的旧角扇区计数，可直接用旧角的出现次数为第一个角计费。开楔与该扇区有开重叠，给出初始的一小片。两种实现若在那里相同，就在整个开三角形上相同，因为投影在内点是局部同胚，两提升相等的集合在开三角形中既开又闭。闭包决定三条边。这个论证允许多个角有相同的投影位置，退化投影三角形不取。

<a id="draw"></a>

## 3　精确取样次数保证所有尺度同时成立

仅对余片 $B$ 中的三角形作选择。记 $u_B=\sum_{T\in B}d_T/\bar d$，所有 $u_B$ 之和至多 $m$。各片预备一列按 $d_T$ 成比例、有放回的独立抽取。对尺度 $h$，用前 $\lfloor u_B/(ah)\rfloor$ 次出现过的三角形，和 $F$ 一起作 $F_h$。标记数不超过 $m/(ah)$ 加 $|F|$，且自动嵌套。

若片内有候选的重叠质量超过 (1) 右端，则 $u_B/(ah)\ge2$，所取次数至少为 $u_B/(2ah)$。它完全漏过的概率至多
$$
                \exp\!\left(-\frac{\sum_{T\in\mathcal T(D)}d_T}
                                         {2ah\bar d}\right)
                 \le (2k)^{-C/2}.
$$
对该片全部 $\le27k^6$ 个候选及 $1+\log_2 k$ 个时段用并集上界，取绝对大常数 $C$，失败概率小于一。逐片各自选成功的序列，毋须对全部余片作并集上界。故可同时满足 (1)，甚至可去掉第一式中的 $2$。$\square$

若每只已标出的旧三角形始终作为一整片留在当前网中，则其余当前三角形自动满足 (1)，因为三角网开部不交。可以只释放标记，不能叫已删掉的角重新成为标记。故嵌套性在下一步有用。

<a id="english"></a>

## English proof

In the dual of a straight triangulation of an orientable surface, first remove the endpoints of a planarizing edge set. The bounded-degree planarization theorem of Djidjev and Venkatesan and Cauchy–Schwarz give $O(\sqrt{gm})$ triangles. Apply planar separators down to components of size $k^2$. Summing by dyadic size costs $O(m/k)$ further triangles. Denote the removed triangles by $F$.

A realized straight triangle with old corners and no positive-area overlap with $F$ lies, up to its boundary, in one remaining component. Indeed its overlap set is dual-connected by generic paths. In a component of size $s$ there are at most $(3s)^3$ possibilities. The first corner occurrence fixes a sector meeting the open wedge. Together with the projected corner coordinates this fixes an initial open patch. Two lifts agreeing there agree throughout the open triangle by local uniqueness and closedness of the coincidence set. This also handles distinct sheets of the projection.

In each component $B$ take a sequence of independent draws proportional to the masses. At scale $h$ mark the first $\lfloor u_B/(ah)\rfloor$ draws, with $u_B$ the component mass divided by the global mean mass. The marks are nested and their number outside $F$ is at most $m/(ah)$. A candidate of overlap mass greater than $Cah\bar d\log(2k)$ ensures that rounding leaves at least half the unrounded number of draws. Its miss probability is at most $(2k)^{-C/2}$. Union bound over at most $27k^6$ candidates and $1+\log_2 k$ scales in this one component, then fix a successful sequence separately in each component. This gives (1) without any dependence on the total number of components.
