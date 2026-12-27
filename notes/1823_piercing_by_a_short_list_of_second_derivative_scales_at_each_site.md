# 1823　每个标号预报图像二阶导数的量级，就能刺中逐行另选的曲线

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [秩区间](489_product_estimates_for_chord_gaps_by_one_or_two_rank_trees.md#main) · [半代数函数的稳定区间](497_simultaneous_scale_control_for_semialgebraic_functions_on_a_heavy_row.md#main) · [两参数族](501_near_linear_piercing_for_subsets_on_two_parameter_curve_families.md#main) · [射影切向应用](1824_projective_tangents_of_bounded_height_on_curves_in_arbitrary_dimension.md#main) · [核验](../experiments/handbook_20261223/projective_tangents_and_curvature_lists.py) · [English proof](#english)

<a id="main"></a>

给 $N$ 个平面标号 $p=(x_p,y_p)$，坐标允许重复。$R=N/k\ge2$，$L=\ln(2R)$，$E=\exp\sqrt{(\ln2)L}$。为每个标号预先给出一个有限整数集 $J_p$，写
$$
                           A=N^{-1}\sum_p |J_p|.
$$
考虑一族凸集。每个成员各有至少 $k$ 个内部或边界标号作见证，满足下列一种条件。

* 标号的像共线。
* 标号在一条 $C^2$ 图像 $y=g(x)$ 上，区间包含所用横坐标，$g''$ 不为零。每个见证标号有
$$
                        \lfloor\log_2|g''(x_p)|\rfloor\in J_p .          \tag{1}
$$

曲线和区间可逐个凸集任取。换一套共同坐标或用固定有限套坐标分别处理也可以。

**定理。** 若每张图在见证标号的横区间上 $|g''|$ 最大与最小之比至多二，存在大小
$$
                           O\big(R(1+A)L^3\big)                         \tag{2}
$$
的横截集。若各图改为任意有界描述复杂度的半代数图像，允许曲率变化无界，则有
$$
                         O_D\big(R(1+A) E L^{18}\big) .                 \tag{3}
$$
$D$ 统一控制单张图的描述复杂度。无须整个族有固定数量的自由参数。两项中的 (1) 都只在实际使用的标号上检查。

## 1　曲率在一个固定范围内时

若 $A>R$，直接用一般弱网 [1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#main)。以下取 $A\le R$。固定 $K=1024$，若 $k<1000K$ 则取全部标号。共线情形可对原标号作线段强网。相同位置出现至少 $k/(4K)$ 次时也可直接纳入，费用 $O(R)$。

沿横序对标号二分，平局任意固定，至深度 $\lceil\log_2(1000KR)\rceil$ 或单项为止。每个标号登记自身，并对其路径上横坐标极值为 $U,V$ 的每个节点以及 $j\in J_p$，登记
$$
                p+(0,\ \pm 4\cdot2^j(x_p-U)(V-x_p)).                 \tag{4}
$$
一共 $O(N(1+AL))$ 份记录，重合的分别计数。

给定一份图像见证。记其最小、最大横坐标为 $a,b$，$a=b$ 已处理。把 $[a,b]$ 分成 $K$ 个等长段，取含至少 $k/K$ 项的一段。将其中所有见证项的最小到最大横坐标 $[l,r]$ 所含的全表标号分解成极大的完整节点，两个末层边界残片丢弃。各残片至多 $\lceil k/(1000K)\rceil$ 项，完整节点至多 $O(L)$ 个，故有一个节点带着至少 $c k/L$ 个见证项。记这些项为 $G$，其两端横坐标为 $a',b'$。若 $a'=b'$，用该点的原始记录。

否则对任意 $p\in G$，在 (4) 取 (1) 的 $j$ 并取 $g''$ 的符号。任一横跨 $x_p$ 的内外弦，其弦点相对图像的有向竖距以此符号为正。对端点 $u,v$，绝对值在
$$
           [2^j/4,\,2\cdot2^j]\,(x_p-u)(v-x_p)
$$
内，这是二阶插值余项，端点处按零计。由于节点包含 $G$，(4) 的位移至少达到 $a',b'$ 的弦。又因 $[U,V]\subseteq[l,r]$ 且 $r-l\le (b-a)/K$，有
$$
     (x_p-U)(V-x_p)\le(2/K)(x_p-a)(b-x_p).
$$
事实上两外因子至少一个不小于 $(b-a)/2$，对应内因子至多 $(b-a)/K$。故 (4) 没有越过 $a,b$ 的弦。于是 $G$ 对应的这些记录都在同一四点凸包内，即两条弦的端点所张凸包，因而也在查询内。

对记录上的闭四点凸包作强网，要求命中含至少 $ck/L$ 份记录的每个四点凸包。固定 VC 维的强网定理给出 $O(R(1+AL)L^2)$ 项，因 $A\le R$。这证明 (2)。这一论证沿用 [489](489_product_estimates_for_chord_gaps_by_one_or_two_rank_trees.md#main) 的内外弦做法，允许每个标号自行选择本次使用的尺度。$\square$

## 2　任意的参数间距

对有界复杂度的半代数图像，$|g''|$ 可拆成有界多个连续单调的半代数段，各段复杂度有界。用 [497](497_simultaneous_scale_control_for_semialgebraic_functions_on_a_heavy_row.md#main) 的分段结论，先取 $O_D(RE L^{18})$ 个点。每份余下的见证中有一个闭区间，包含至少
$$
                            c_D k/(E L^{15})
$$
个标号，其上 $|g''|$ 至多变化两倍。单点区间按共线处理。若这个门槛小于二，可取全部标号，否则向下取整后应用 (2)。新参数至多 $O_D(R E L^{15})$，新对数为 $O_D(L)$，清单未变，得 (3)。$\square$

例如，若一列这类表需要 $R^{1+\delta-o(1)}$ 个刺点，则任何能为每个查询提供固定正比例见证的清单都须满足 $A\ge R^{\delta-o(1)}$。这也适用于每个查询有许多候选见证、只要求其中一份合格的情形。

---

<a id="english"></a>

# 1823　Piercing with a list of second derivative scales at each label

Take $N$ planar labels $p=(x_p,y_p)$, allowing coincidences. Put $R=N/k\ge2$, $L=\ln(2R)$, $E=\exp\sqrt{(\ln2)L}$. Give each label a finite set of integers $J_p$ in advance and let $A=N^{-1}\sum_p|J_p|$. Each convex query contains at least $k$ witness labels, either collinear or on a $C^2$ graph $y=g(x)$ with nonzero second derivative on the interval in use and
$$
                        \lfloor\log_2|g''(x_p)|\rfloor\in J_p          \tag{1}
$$
at each witness. Graphs and intervals may vary freely between queries. One can work in any fixed finite number of common coordinate systems.

**Theorem.** If the ratio of the largest to smallest $|g''|$ on each witness interval is at most two, the queries have a transversal of size
$$
                              O(R(1+A)L^3).                            \tag{2}
$$
For arbitrary semialgebraic graphs of individually bounded description complexity $D$ with no ratio requirement the bound is
$$
                              O_D(R(1+A) E L^{18}).                    \tag{3}
$$
There is no bound on the number of parameters of the whole family. Condition (1) concerns just the witness labels.

For $A>R$ use [1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#english). Assume $A\le R$, put $K=1024$ and take the whole input if $k<1000K$. A strong net for segments handles collinear witnesses. Include sites of multiplicity at least $k/(4K)$ at cost $O(R)$.

Bisect the labels by horizontal rank, breaking ties consistently, to depth $\lceil\log_2(1000KR)\rceil$ or singletons. Record each label and, for every node on its path with extreme abscissas $U,V$ and every $j\in J_p$, record both points
$$
                 p+(0,\ \pm4\cdot2^j(x_p-U)(V-x_p)).                  \tag{4}
$$
There are $O(N(1+AL))$ records with multiplicities.

Let $a<b$ be the extremes of a graph witness. Equal extremes have already been treated. Divide $[a,b]$ into $K$ equal intervals. Choose one with at least $k/K$ witnesses and let $l,r$ be their extremes. Decompose the full list of labels in $[l,r]$ into maximal complete nodes, dropping up to two boundary fragments of size at most $\lceil k/(1000K)\rceil$ each. Among $O(L)$ nodes one contains a set $G$ of at least $ck/L$ witnesses. Let $a',b'$ be their extreme abscissas. For equal extremes use the original records.

For $p\in G$ take $j$ as in (1) and the sign of $g''$. For an enclosing chord on $u,v$ the signed vertical displacement from the graph has this sign when nonzero. Its magnitude belongs to
$$
                    [2^j/4,\,2\cdot2^j]\,(x_p-u)(v-x_p)
$$
by linear interpolation with second derivative remainder. Since the node contains $G$, (4) reaches the chord on $a',b'$. Since $[U,V]\subseteq[l,r]$ and $r-l\le(b-a)/K$,
$$
                (x_p-U)(V-x_p)\le (2/K)(x_p-a)(b-x_p).
$$
One outer factor is at least $(b-a)/2$ and its matching inner factor is at most $(b-a)/K$. Thus (4) stays short of or on the outer chord. All chosen records lie in the convex hull of the four endpoints, inside the query. A strong net for closed hulls of at most four points on the record list, at threshold $ck/L$, costs $O(R(1+AL)L^2)$ by bounded VC dimension and $A\le R$. This proves (2) using the chord argument of [489](489_product_estimates_for_chord_gaps_by_one_or_two_rank_trees.md#english).

For (3), $|g''|$ splits into boundedly many continuous monotone semialgebraic pieces of bounded complexity. Apply [497](497_simultaneous_scale_control_for_semialgebraic_functions_on_a_heavy_row.md#english) for piecewise functions, spending $O_D(RE L^{18})$ points. Every remaining witness has a closed subinterval containing at least $c_D k/(E L^{15})$ labels with variation factor at most two. A singleton counts as collinear. Take all labels if this threshold is below two. Otherwise round it down and apply (2) with parameter $O_D(R E L^{15})$, logarithm $O_D(L)$ and the same lists. This proves (3). $\square$

Consequently a sequence requiring $R^{1+\delta-o(1)}$ piercing points forces $A\ge R^{\delta-o(1)}$ for every such list system serving a fixed positive fraction of the witnesses in each query.
