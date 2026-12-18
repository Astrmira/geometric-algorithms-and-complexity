# 584　一般两色屋面按二进深度处的秩求和

2026-12-18 · [English proof](#english) · [逐层计数](330_opening_exceptional_faces_without_paying_for_every_hole.md#peel) · [路径秩](332_paths_between_marks_and_the_remaining_homology_rank.md#layers) · [交替稀疏](583_alternating_two_thinnings_and_paying_for_short_relative_curves.md#main)

<a id="main"></a>

## 1　从逐个深度改为二进深度

用 330、332 的一般两色图册，特殊标记集 $M$ 含全部边界顶点和全部非普通点。记 $A$ 为特殊角次数加一，$X$ 为普通横穿数。在原顶点间以同一面为一步，记 $M_t$ 为到 $M$ 距离至多 $t$ 的点。删去 $M_t$ 及其入射面和边，得到诱导复形 $K_{t+1}$，孤点和不附面的边照留。记
$$
           b_t=\beta_1(K_{t+1})=h_{2t},\qquad t\ge0,
$$
后一等式为 332 式 (6)。$h_l$ 是模掉经过至多 $l$ 个普通点的全部标记间路径后余下的相对维数。

**定理 1。** 在每个原底格上保留凹上界、高于或等于该格凸下界，降低时用到的四面体数和终态仿射片数合计可做到
$$
       \boxed{O\left(A+\sum_{j\ge0} b_{2^j}\right)
              =O\left(A+\sum_{t\ge1}\frac{b_t}{t}\right).}       \tag{1}
$$
括号内两项同阶，因 $b_t$ 不增且 $b_0=O(A)$。各和最终为零。对每个 $j$ 也可取 (1) 的部分和，到 $t=2^j$ 以后用原上界 $b_t\le b_{2^j}$，或使用下述余项估计。

<a id="good"></a>

## 2　先只看四边形

把 192 的全部例外面单独留出，其边数之和为 $O(A)$。好四边形按仍有两侧的边相接，在点处分开不相连的扇区，得 583 的曲面 $S'$，周长 $O(A)$。在 $S'$ 上先只标其边界顶点，以撇号记其 $K',b',h'$。

对 $l\ge0$，
$$
                         d(4l+8)\le h'_l .                        \tag{2}
$$
确实，任意两个同面顶点可以在面内用一条弧连接。将经过至多 $l$ 个内部点的路径在中途边界点处分开，在每个内部点的小邻域内绕过点，至多穿四条边。起终点移到边界边开部时也各只需至多四次。面内步骤可以避开该面周边。所得弧与原路径在相对同调中给出相同的类。由 583，费用至多
$$
                      O\left(A+\sum_{j\ge0} b'_{2^j}\right) .    \tag{3}
$$
例如当 $j\ge4$ 时在 (2) 中用 $l=2^{j-3}$，其余常数档按 $O(A)$ 支付。

<a id="long"></a>

## 3　每一层只多付仍未碰到的长面

称 $K_1$ 中长度大于四的面为长面。设
$$
        S_i=\sum_{f\in K_i}(\deg f-4),\qquad
        P_i=2|E(K_i)|-\sum_{f\in K_i}\deg f.
$$
本节证明
$$
                        b'_t\le b_t+S_{t+1}.                     \tag{4}
$$
在原图中令 $B$ 包含 $M$ 及全部例外面的全部顶点。记 $B_t$ 为到它距离至多 $t$ 的集合。注意这里 $B_t$ 与 330 的外露点记号不同。原图中保留下来的 $K(B_t)$ 与 $K'_{t+1}$ 相同。事实上 $B$ 外的点恰是好曲面的内点，每个这样的点周围四面都是好面。走向 $B$ 的最短路在最后一步以前只走好面，最后一步所在的好面给出相应的边界副本。反向将副本投回也成立。诱导边、面均保持，包含那些最终不附面的边。

由 332 第 3 节，从 $M_t$ 扩充到 $B_t$ 时，在同面图上连到旧标记的点不增加余秩。其余每个新增连通分支至多增加一，先加一点使相对空间维数加一，再沿树加入其余点即可。每个未连到 $M_t$ 的分支都含有例外面的顶点，因为从 $B_t$ 中每点有一条全在 $B_t$ 中的路通向 $B$。含标记的面已经连到 $M_t$。一个未连到 $M_t$ 的长面全部顶点在同一新分支，且没有顶点在 $M_t$ 中，故整张面仍在 $K_{t+1}$。这些面各贡献至少一单位的 $S_{t+1}$。这就证明了 (4)。

[330 式 (4)](330_opening_exceptional_faces_without_paying_for_every_hole.md#peel) 的逐层恒等式给出
$$
               S_i+S_{i+1}\le P_i-P_{i+1}+8 b_{i-1}.
$$
其中可以直接用本层的秩，因为下一层到本层的同调单射。乘以 $1/i$ 求和，用 $P_i\ge0$、$P_1+S_1=O(A)$ 和 $b_0=O(A)$，得到
$$
            \sum_{i\ge1}\frac{S_i}{i}
               \le P_1+8\sum_{i\ge1}\frac{b_{i-1}}{i}
               =O\left(A+\sum_{t\ge1}\frac{b_t}{t}\right).        \tag{5}
$$
$S_i$ 也不增。把 (4)、(5) 代回 (3)，再接回单独留出的例外面，证明 (1)。在每只底格内，保留的蓝侧高度仍为原值，两侧均只降低，故可凹地接回。$\square$

<a id="tail"></a>

## 4　可随尺度变化的判据

若在原相对空间里，对每档 $t=2^j$ 都有一组标记间路径，扣去同面免费连线后余维至多 $D_j$，各路经过的普通点次数合计至多 $E_j$，则
$$
                       b_{2^j}\le D_j+E_j/2^{j+1}.              \tag{6}
$$
只去掉超过门槛的长路即可。特别地各档只需分别构造，既无嵌套要求，也不用将各档标记真正同时加入。若只给出前面若干档，取 $T=2^J$，还有
$$
        \sum_{j\ge J}b_{2^j}\le O\big(b_T\log_2(2+X)\big)
$$
因为到 $X+1$ 步时没有普通点可留。三维两端对 193 的原图册分别用本定理即可。应用时要用相应屋面的实际标记，尤其不能直接把所有内部红顶点略去。

[有限核验](../experiments/verify_alternating_roof_thinning.py)检查 38,492 轮稀疏，穷举三乘三方格的 4,096 种邻接保留方式，核对 4,326 次模二链限制，并在 261 张有理坐标交叠图上核对逐层长面秩和。这里只验证有限离散步骤。

<a id="english"></a>

## English proof

Use the two-color atlas of Notes 330 and 332, with $M$ containing all boundary vertices and nonordinary vertices. Write $A$ for one plus the special corner count and $X$ for the ordinary crossings. Using cofacial steps, let $M_t$ be the distance-$t$ neighborhood of the marks and put $b_t=\beta_1(K(M_t))=h_{2t}$ by Note 332. Retain all induced edges and isolated vertices. The cost of filling and the final affine pieces is
$$
       O\left(A+\sum_{j\ge0} b_{2^j}\right)
        = O\left(A+\sum_{t\ge1} b_t/t\right).
$$
The bracketed expressions are comparable by monotonicity and $b_0=O(A)$.

Remove all exceptional faces of Note 192, of total degree $O(A)$. Glue the remaining good quadrilaterals along paired edges, separating sectors as usual. This gives a surface of perimeter $O(A)$. Mark just its boundary vertices and use primes for its quantities. For the transverse curves of Note 583 one has $d(4l+8)\le h'_l$. Split a marked path at intermediate boundary visits. Draw each cofacial step inside its face, bypassing each ordinary vertex in a small neighborhood through at most four edge crossings. The two ends may likewise be shifted to open exposed edges. This preserves the relative class and proves the inequality. Taking $l=2^{j-3}$ for $j\ge4$ and paying $O(A)$ for the first few scales, Note 583 gives cost $O(A+\sum_j b'_{2^j})$.

Let $B$ consist of $M$ and the vertices of all exceptional faces, and write $B_t$ for its neighborhood in the original cofacial graph. The surviving induced complex $K(B_t)$ is precisely the primed complex at depth $t$. Indeed the vertices outside $B$ are precisely the interior vertices of the good surface. Every step to the first visit to $B$ is in a good face and gives a path to the corresponding boundary copy. Conversely project the copies back. This also preserves every induced edge and face.

Write $S_i=\sum_f(\deg f-4)$ and $P_i=2|E|-\sum_f\deg f$ on $K_i=K(M_{i-1})$. Then
$$
                          b'_t\le b_t+S_{t+1}.
$$
To enlarge $M_t$ to $B_t$, points joined by cofacial steps to the old marks add no rank by Section 3 of Note 332. Each remaining new component costs at most one, adding a first point and then a spanning tree. Every such component contains a vertex of an exceptional face, by following shortest paths back to $B$. A face touching $M$ already connects to $M_t$. Thus this component contains every vertex of a face of degree greater than four still present in $K_{t+1}$. Distinct components use distinct faces.

The recurrence in Section 2 of Note 330 gives
$$
             S_i+S_{i+1}\le P_i-P_{i+1}+8 b_{i-1},
$$
using that the next homology injects into that of the current layer. Multiply by $1/i$ and sum. Since $P_i\ge0$ and $P_1+S_1+b_0=O(A)$, the result is $\sum_i S_i/i=O(A+\sum_{t\ge1} b_t/t)$. Monotonicity of $S_i$ bounds the dyadic sum as well. This proves the bound, restoring the exceptional faces at linear cost. Along remaining blue seams both sides keep the original height and have only decreased, so concavity within each original base polygon is preserved.

At scale $2^j$, any family of marked paths of total ordinary-vertex multiplicity $E_j$ spanning up to codimension $D_j$ modulo cofacial connections gives $b_{2^j}\le D_j+E_j/2^{j+1}$ by dropping paths over the threshold. Choices may differ at each scale. From $T=2^J$ onward the tail is $O(b_T\log_2(2+X))$ since there are no ordinary vertices left at distance $X+1$. The marks must belong to the actual atlas being filled.
