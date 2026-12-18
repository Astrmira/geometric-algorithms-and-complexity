# 615　从墙面到三维凸体，每条投影边分摊的原冲突有指数矩

2026-12-18 · [English proof](#english) · [实穿原边](613_preserving_a_cell_under_deletion_of_edge_only_marks.md#edge) · [整张竖直面](614_exponential_prices_across_an_entire_vertical_facet.md#main) · [共同分点](191_gluing_caps_after_shortening_vertical_walls.md#sides)

<a id="main"></a>

## 1　同时算两种凸包

给一般位置的空间三角形，用 612 的抽样和 611 的凸格 $C$。记 $N=r^2+mp^3$。对每个投影凸多边形 $\pi C$ 取以下两种表之一。

1. 只列真正的拐角。
2. 再列它的墙边在 612 中所用的分点。按实际高度层传递。一张直接墙沿 $e$ 自己的两侧读到同一间隙的一部分时，使用略去 $e$ 的整格的分点。

表长记为 $d_C$，取每个表项在 $C$ 上的整条闭竖列，以这些竖列作凸包 $K_C$。令 $w_C$ 数进入 $K_C$ 三维开内部的原输入，$g_C$ 只数其中 $S\setminus B$ 的标签。空内部计零。不同 $K_C$ 的开内部不交。第一种表中 $d_C=v(\pi C)$，与原格沿上下界的换面次数无关。

**定理 1。** 对两种表分别有
$$
         \boxed{\displaystyle
      \mathbb E\sum_C d_C
          \exp\left(c\,\frac{p w_C+g_C}{d_C}\right)=O(N).}       \tag{1}
$$
特别地，
$$
       \mathbb E\sum_C p w_C=O(N),\qquad
       \mathbb E\sum_C \frac{(p w_C)^3}{d_C^2}=O(N).              \tag{2}
$$
若只取 $d_C\le D$ 的格，全部相应凸包可以切成开内部冲突至多 $n/r$ 的四面体，所需个数的期望为 $O_D(N)$。这个结论也容许先把每个凸包换成其中至多 $O_D(1)$ 个内点不交的四面体。

<a id="edge"></a>

## 2　厚侧与零厚侧

相邻表项的两列之间取凸包 $P$。若原侧面有正厚度，第一种表用 [614](614_exponential_prices_across_an_entire_vertical_facet.md#main)，第二种表用 [612](612_exponential_wall_costs_for_the_entire_unsampled_population.md#main)。在第二种表中，即使墙的一侧被本边自身的真面分成两格，另一侧只有一格，取自 $C$ 的两列仍分别是墙格两列的子段。每片只给有界个空间格使用。若横墙延过起始列，在该列按实际高度分段。由 611 与 613 的计数有 $\mathbb E\sum d_C=O(N)$。

余下的投影边上厚度为零。因厚度非负凹，只要在相对内部为零，整条边厚度为零。共同高度既凸又凹，因而仿射。这是两张实际真面交线或框上的一段。一般点处沿本边截面收缩必须有两个相反的非竖直约束。给定这两张真面的标签和在场身份，沿其真交段依次列出与其他输入的真实横穿，各标签至多一次。每项独立成为 $R$ 的概率为 $p+(1-p)p/2$，成为纯标记的概率为 $(1-p)p/2$。

一个零厚边的开部不能包含另一个 $R$ 面的横穿。否则该面在这一点贯穿，沿零厚边两侧的邻近 $C^\circ$ 点在该面两侧，违反凸性与避开真面。对同一真交段上被 $R$ 分出的每个区间 $I$，写 $h_I,t_I$ 为内部未选数和纯标记数。若原表长 $a$，则
$$
             \mathbb E\sum_I e^{c_0(p h_I+t_I)}=O(1+pa).       \tag{3}
$$
从首项或每次成功之后向前看，若下一项没有成功，计入指数后的继续系数为
$$
       e^{c_0p}\big((1-p)^2+(1-p)p\,e^{c_0}/2\big)
                         \le 1-c_1 p
$$
对充分小的 $c_0>0$ 成立。成功的概率至多 $3p/2$，遇表尾的余项至多一。求几何和并按起点出现概率相加得 (3)。

同一真交段的开部在一般点处只有常数个相邻扇区。分割产生的零厚子段可在每个高度位置按常数重数计，包含端点，因为真实横穿位置及墙的偶合只涉及常数个支撑和相邻格。将 (3) 分摊给这些子段时，常数项由总边数付。其余用 $e^{x+y}-1\ge(e^x-1)+(e^y-1)$，按有界重数减小指数常数。指定真面对的概率为 $O(p^2)$，对所有对有 $\sum a=3m$。外框没有输入接触。得到
$$
             \mathbb E\sum_{C,P}\exp(c_2(p w(P)+g(P)))=O(N).   \tag{4}
$$

<a id="convex"></a>

## 3　进入中间凸包的片一定留下见证

若标签 $i$ 没有原边进入 $C^\circ$，而 $T_i$ 进入 $K_C^\circ$，它在 $C^\circ$ 中就是支撑的完整开截面。事实上平面同开凸格的交连通，真实三角形在那里没有相对边界。取闭包可知整个平面同 $C$ 的交也落在 $T_i$ 内，因平面穿过内部。

该平面严格分隔 $K_C$ 的某两个生成点。沿各竖列和相邻列凸包组成的连通集合走，必遇到这个平面，因而也遇到真实三角形。纯标记的原边全部已封。以 613 的 $u_C$ 表示有原边进入 $C^\circ$ 的标签数，得到
$$
             p w_C+g_C\le p u_C+\sum_{P\text{ 属于 }C}
                                  (p w(P)+g(P)).                \tag{5}
$$
由 $d_C\ge b_C$、[613 式 (2)](613_preserving_a_cell_under_deletion_of_edge_only_marks.md#edge) 和 $e^x-1\le xe^x$ 有
$$
             \mathbb E\sum_C d_C e^{c_3p u_C/d_C}=O(N).
$$
对 (5) 中另一项用每格 $d_C$ 份的 Jensen 不等式及 (4)，再对两项取平均，得 (1) 及 (2)。

$d_C\le D$ 时 $K_C$ 至多有 $2D$ 个顶点，可剖分为有界个四面体。逐个按进入的 $w_C$ 张输入支撑作通常的超平面切割，参数取 $\max(1,p w_C)$，裁回原四面体。由 [154 的局部超平面估计](154_sharp_cuttings_under_boundary_avoidance.md#convex) 或普通三维超平面切割，费用 $O_D(1+(p w_C)^3)$。对 (1) 求和即得末项结论。$\square$

<a id="scope"></a>

## 4　这个估计没有覆盖的区域

$K_C$ 的投影仍是整个 $\pi C$，但上、下沿之间可能还有两块正体积余部。第二种表中，各格沿相应共墙同步所需的列都列入，仍须给这些余部找带冲突估计的填法。另一方面，(1) 只有除以 $d_C$ 后的指数矩，对大投影多边形再用整格的三次方费用可能过大。两种损失都没有在 (2) 中抹掉。

<a id="check"></a>

## 5　有限核对

[有理数程序](../experiments/verify_parallel_walls_and_gap_routes.py)在 3,072 条路径上核对第一次失效的恢复规则，又对 13 组三维输入各枚举三个纯标记的全部子集。程序按投影支撑直线和真实截高细分，再越过没有墙的面拼接，得到 104 份分割中的 6,946 只凸格。它逐格查保留见证，做了 16,658 次子集核对及 98,115 次原边裁剪。在 3,097 次转接中，有 356 次来处已被新面与原边分开。特设的例子还检验了删除低处的标记后才启用一片高处直接墙的现象。

在全部三个纯标记都保留的组中，程序另查了 2,738 次支撑平面严格分隔角列的情形。373 次在所查边界遇三角形相对内部，687 次只在原边上读到接触，1,678 次只遇支撑延长部分。这些计算核对构造和分类，不能代替 (1) 的概率估计。

<a id="english"></a>

## English proof

Let $N=r^2+mp^3$ in the random construction of 611–612. For each space cell $C$ list the vertices of its convex projection, optionally including the synchronized wall divisions of 612 at the relevant heights. On a direct wall transmit positions in the full carrier cell ignoring its own edge, even if one side uses only a subinterval. Write $d_C$ for the list length, $K_C$ for the hull of the full closed columns of $C$ there, and $w_C,g_C$ for the numbers of all input labels and of edge-only labels in $S\setminus B$ meeting its three-dimensional open interior. We prove, for either choice,
$$
                 \mathbb E\sum_C d_C
                    e^{c(pw_C+g_C)/d_C}=O(N).
$$
Consequently $\mathbb E\sum_C p w_C=O(N)$ and $\mathbb E\sum_C(pw_C)^3/d_C^2=O(N)$.

For each consecutive pair use the hull $P$ of its two columns. On positive sides the exponential sum of $pw(P)+g(P)$ is bounded by [614](614_exponential_prices_across_an_entire_vertical_facet.md#main) for the first choice and [612](612_exponential_wall_costs_for_the_entire_unsampled_population.md#main) for the second. The columns of a space cell can use subintervals, and each elementary panel serves constantly many cells. Split transverse walls at the launch column in the second choice. By 611 and 613, $\mathbb E\sum_C d_C=O(N)$.

If the nonnegative concave thickness is zero at a relative interior point of a side, it is zero throughout that side. The common affine height traces a true intersection segment or the frame, by the opposite nonvertical constraints at generic points. Condition on two defining true labels and their statuses. There are $a$ ordered true crossings with other inputs along their intersection, one at most per label. No selected real crossing lies inside an open collapsed side, since the crossing plane continues through the point and would separate nearby interior points of the same convex cell. For each interval $I$ between real crossings, including the two end intervals, let $h_I,t_I$ count the nonreal and edge-only labels there. Then
$$
                  \mathbb E\sum_I e^{c_0(p h_I+t_I)}=O(1+pa).
$$
Indeed at a possible start the exponential continuation factor on a failure is
$$
            e^{c_0p}((1-p)^2+(1-p)p\,e^{c_0}/2)\le 1-c_1p
$$
for small absolute $c_0$. The success probability is at most $3p/2$, and the terminal term is at most one. Sum geometrically and weight starts by their probabilities. Subsegments have bounded multiplicity, including endpoints by general position and bounded local support counts. Pay the constant terms by the total number of sides and use superadditivity of $e^x-1$ for the remainder, reducing the exponent by the multiplicity factor. The defining pair costs probability $O(p^2)$ and $\sum a=3m$. The frame meets no input. This proves
$$
             \mathbb E\sum_{C,P}e^{c_2(pw(P)+g(P))}=O(N).
$$

If no edge of a triangle enters $C^\circ$ but the triangle meets $K_C^\circ$, its plane cuts $C^\circ$ in a complete section by connectedness. The entire closed section belongs to the triangle by approximation from the interior. The plane strictly separates two generators of the hull. The columns and consecutive panels form a connected set, hence at least one panel meets the actual triangle. All marked edges are sealed. With $u_C$ from [613](613_preserving_a_cell_under_deletion_of_edge_only_marks.md#edge) this gives
$$
               pw_C+g_C\le pu_C+\sum_{P\text{ of } C}
                                           (pw(P)+g(P)).
$$
Since $d_C\ge\max(1,k(C))$, the exponential edge estimate there and $e^x-1\le xe^x$ give $\mathbb E\sum_Cd_C e^{c_3pu_C/d_C}=O(N)$. Apply Jensen's inequality to the $d_C$ panels in each cell and then combine the two bounds by convexity.

In particular the cores with $d_C\le D$ can all be cut at the original budget $n/r$ at expected total cost $O_D(N)$. Split the hulls with at most $2D$ vertices into boundedly many tetrahedra and use [local hyperplane cuttings](154_sharp_cuttings_under_boundary_avoidance.md#convex) at cost $O_D(1+(pw_C)^3)$ on each hull. This works as well for any bounded number of interior-disjoint tetrahedra contained in each such hull.

The projection of each hull is the original polygon, but positive volumes can remain above and below it. Those volumes and an unnormalized cost bound for large projected polygons are separate issues.

**Finite checks.** The [rational verifier](../experiments/verify_parallel_walls_and_gap_routes.py) tests first failures on 3,072 paths. It reconstructs cells by gluing projected atoms across unblocked faces. Thirteen scenes with all eight subsets of three pure marks give 104 subdivisions, 6,946 cells, 16,658 subset checks and 98,115 edge clips. In 356 of 3,097 transfers a new face separates the arrival from the original edge. A prescribed scene activates a previously absent direct cell upon deletion of a lower mark.

With all three pure marks present, 2,738 supporting planes strictly separate generating columns. At the tested boundary contacts 373 meet the relative interior of the triangle, 687 meet only its edges and 1,678 meet only its extension. These checks test the construction and the distinctions in the proof. The moment bound uses the general argument above.
