# 1695　每个端点只有两个变量时的局部数值秩估计

2026-12-26 UTC · 手册第 2 问 · [割线界](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md#main) · [微分](1687_anchoring_the_large_table_after_a_short_seed_construction.md#main) · [有限核验](../experiments/handbook_20261223/local_motion_rank_and_unequal_degrees.py) · [English proof](#english)

<a id="main"></a>

目的在于先从小图的旗方程排除大量自由度，不要求小图已经射影刚性。全篇可取实数或复数，均用欧氏范数。

**定理。** 简单二分图 $n$ 个顶点，最小度至少 $d\ge2$，任意两侧大小为 $u,v$ 的顶点间边数至多 $C((uv)^{2/3}+u+v)$。在每个顶点放一个二元向量 $w_i$。给每条边 $e=ij$ 配线性方程
$$
                  (Dw)_e=a_{ie} w_i+a_{je} w_j ,
$$
其中 $a_{ie}$ 是二元行。设 $B\ge2n$，各行范数至多 $B$，同一顶点任意两行组成的行列式模至少 $1/B$。存在绝对整数 $K$，使任一线性子空间 $F$ 满足
$$
         \|Dw\|_2\le B^{-n^K}\|w\|_2\quad(w\in F)
$$
时必有
$$
                  \dim F\le C'\frac{n}{d^3}\log(2d).              \tag{1}
$$
$C'$ 仅依赖 $C$。在两侧都固定了若干坐标或若干向量时，仍可对子空间应用本定理。

## 1　让相邻两个端点共同分配一条边的权重

$d$ 有界时直接计变量。其余情形先保留每个顶点任选 $\lfloor d\rfloor$ 条边的并集。以下用[正则子图的同余方法](https://www.cs.tau.ac.il/~nogaa/PDFS/Publications/Regular%20subgraphs%20of%20almost%20regular%20graphs.pdf)，给出所需的二次幂版本。取 $d/8<g\le d/4$ 为二次幂。

在任一最小度至少 $d-2$ 的非空余图，有非空边集使每个度数都是 $g$ 的倍数。确实，给每条边取零一变量。模二计算，第 $i$ 个顶点处已取边数的第 $j$ 个二进位（从零起）等于其邻边变量的 $2^j$ 次初等对称式。在取了 $s$ 条时，这是 $(1+X)^s$ 的 $X^{2^j}$ 系数，按 $s$ 的二进位分解即知。对全部顶点及 $0\le j<\log_2 g$，将各位加一后相乘。所得指示多项式次数至多 $(g-1)$ 乘余顶点数，严格小于边数。在全部零一输入上求和时，每个单项式都缺至少一个变量，故和为偶数。空集已计一次，必有非空解。

把所选边的端点标为已知，再反复标记有两个已知邻居的顶点。若仍有未知顶点，未知诱导图最小度至少 $\lfloor d\rfloor-1$，继续取边并标记。对每批所选边，将每个端点按每 $g$ 条一组拆为副本。各批副本图的并是 $g$ 正则图，共 $O(n)$ 个副本，边单射投回，继承关联上界。

将 $F$ 的向量限制并复制到这些副本。若复制结果范数为 $s$，用两条已知邻边解一个新向量，每步所需逆范数为 $B^{O(1)}$。按标记顺序，得到
$$
             \|w\|\le B^{O(n)}(s+\|Dw\|).
$$
因此映射单射，副本图输出范数至多 $B^{-n^K+O(n)}s$。下文在副本图上记 $d_i=g$。

取实数 $y_e$，令
$$
 G_i=\sum_{e\ni i} e^{y_e}a_{ie}^*a_{ie},\qquad
     q_{ie}=e^{y_e/2}a_{ie}G_i^{-1/2},\quad \lambda_{ie}=\|q_{ie}\|^2.
$$
有 $\sum_{e\ni i}q_{ie}^*q_{ie}=\operatorname{Id}_2$。断言可取 $|y_e|\le n^{O(1)}\log B$ 使
$$
                    \lambda_{ie}+\lambda_{je}=2/d_i+2/d_j .          \tag{2}
$$
考虑
$$
     \sum_i\left(\log\det G_i-\frac2{d_i}\sum_{e\ni i}y_e\right).
$$
由二阶行列式展开，$\det G_i$ 是各对 $e,f$ 上 $\exp(y_e+y_f)$ 的加权和，权在 $[B^{-2},B^4]$。括号内至少为该处最大两项和减全部两项和的平均，再减 $2\log B$。在函数值不超过零向量处函数值的集合上，故每个顶点的最大两项和与最小两项和相差至多 $n^{O(1)}\log B$。每顶点至少三条边，取共同第三条即控制任意两条邻边之差。每连通分量固定一条边的 $y$ 为零，等值下集有界闭，取得极小。因加分量常数不变，所有偏导都为零。逐项微分得到 (2)。矩阵 $G_i^{\pm1/2}$ 的范数均至多 $B^{n^{O(1)}}$，由一对行的行列式下界及总范数上界即可。

## 2　大坐标向两侧传递

令 $z_i=G_i^{1/2} w_i$。将原子空间变成 $z$ 的子空间 $F'$。由第 1 节，取 $K$ 充分大，任意 $z\in F'$、$\sum\|z_i\|^2=1$，均有
$$
       |q_{ie}z_i+q_{je}z_j|\le n^{-20}\quad(e=ij).
$$
写 $h_i=\|z_i\|^2/g$，则 $\sum_i g h_i=1$。由 (2) 及 $\sum_{e\ni i}\lambda_{ie}=2$，有
$$
          \sum_{e=ij\ni i}\lambda_{je}=2,\qquad 0\le\lambda_{je}\le4/g.
$$
这里用到了相同度数。若 $h_i\ge n^{-8}$ 且 $n^{-1}\le\delta\le1/2$，则至少 $\delta g/8$ 个邻居有 $h_j\ge(1-\delta)h_i/2$。确实小于此门槛的邻居合计贡献
$$
             \sum |q_{ie}z_i|^2
                 \le \tfrac12 (1-\delta)g h_i\sum\lambda_{je}
                        +3g n^{-20}\le (1-\delta/2)g h_i .
$$
总贡献为 $g h_i$，单项至多 $4h_i$，结论成立。

取 $k=\lceil\log_2\log_2(4d)\rceil+3$，第 $a$ 步用 $\delta_a=2^{a-k-1}$，$1\le a\le k$。从 $h_i$ 最大处 $h$ 出发，逐步换侧并将门槛乘 $(1-\delta_a)/2$。最终门槛至少 $c h/2^k$，因为 $\prod_{j\ge1}(1-2^{-j})>0$。$h\gtrsim n^{-2}$，故中途门槛都合格。

设第 $a$ 步有 $u_a$ 个合格顶点，$x_a=\min(1,u_a/g^3)$。由关联上界及 $\delta_a g\to\infty$ 一致成立，
$$
        x_a\ge c'\min\{1,\ \delta_a^{3/2}\sqrt{x_{a-1}},
                                  \ \delta_a g x_{a-1}\}.
$$
第一步由简单图得 $u_1\ge\delta_1 g/8$。第二步即有 $u_2\gtrsim g^2/(\log d)^2$，因为 $\delta_1,\delta_2\asymp1/\log d$。对 $a\ge3$，由 $x_{a-1}\gtrsim1/(g\log^2 d)$，最后一项可略，且此下界继续保持。对负对数迭代，得到
$$
        \log(1/x_k)\le 2^{2-k}\log(1/x_2)
                   +O\left(\sum_{a=3}^k 2^{a-k}(1+k-a)\right)=O(1).
$$
因此至少常数乘 $g^3$ 个顶点的 $h_i$ 达到 $c h/2^k$，由总和为一得
$$
                   \max_i\|z_i\|^2\lesssim\log(2d)/d^3 .
$$
对 $F'$ 上取第 $i$ 个向量的算子，其秩至多二，算子范数平方满足刚才的上界。因此 Hilbert–Schmidt 范数平方至多为上界两倍。对全部副本求和恰得 $\dim F'$，证明 (1)。$\square$

<a id="english"></a>

## A local numerical rank bound for two-dimensional edge coefficients

**Theorem.** Let a simple bipartite graph have $n$ vertices, minimum degree at least $d\ge2$ and at most $C((uv)^{2/3}+u+v)$ edges between sets of sizes $u,v$ on opposite sides. For real or complex two-vectors $w_i$ consider $(Dw)_e=a_{ie} w_i+a_{je} w_j$ at each edge $e=ij$. Assume $B\ge2n$, all coefficient rows have norm at most $B$ and every pair at the same vertex has determinant of modulus at least $1/B$. For an absolute integer $K$, any subspace on which $\|Dw\|\le B^{-n^K}\|w\|$ satisfies (1), with constant depending only on $C$.

**Balancing.** For bounded $d$ count variables. Otherwise retain the union of $\lfloor d\rfloor$ arbitrary edges per vertex. Take a power of two $d/8<g\le d/4$. We give the needed [congruence argument for regular subgraphs](https://www.cs.tau.ac.il/~nogaa/PDFS/Publications/Regular%20subgraphs%20of%20almost%20regular%20graphs.pdf).

In any nonempty remaining graph of minimum degree at least $d-2$, a nonempty edge subset has all degrees divisible by $g$. Use Boolean edge variables over the two-element field. Bit $j$ of a selected degree equals the elementary symmetric polynomial of order $2^j$ in incident edge variables, by factoring $(1+X)^s$ according to the bits of the selected degree $s$. Multiply one plus each bit for every vertex and every $0\le j<\log_2 g$. This indicator has degree at most $g-1$ times the vertex count, less than the edge count. Each monomial misses a variable, so its sum on the cube is even. The empty subset contributes once, giving a nonempty solution.

Mark the endpoints of such a subset, then repeatedly mark vertices with two marked neighbors. If any remain unmarked their induced graph has minimum degree at least $\lfloor d\rfloor-1$. Repeat. Within each selected edge subset split endpoints into groups of $g$ edges. The union is $g$-regular with $O(n)$ copies, retaining the incidence bound by edge injectivity. Restrict and duplicate the variables on the copies. If the resulting norm is $s$, solving two equations per additionally marked vertex in marking order gives $\|w\|\le B^{O(n)}(s+\|Dw\|)$. Hence the restriction is injective on the given subspace and the output norm on the copies is at most $B^{-n^K+O(n)}s$. Write $d_i=g$ on this graph.

For real $y_e$ use $G_i,q_{ie},\lambda_{ie}$ of Section 1. Then $\sum_{e\ni i}q_{ie}^*q_{ie}=\operatorname{Id}_2$. Minimize $\sum_i(\log\det G_i-(2/d_i)\sum_{e\ni i}y_e)$. Each determinant is a sum of $\exp(y_e+y_f)$ over unordered pairs at the vertex with weights in $[B^{-2},B^4]$. Each summand of the objective is at least the maximum pair sum minus the average pair sum minus $2\log B$. On the sublevel set through zero the difference between the maximum and minimum pair sum at any vertex is thus at most $n^{O(1)}\log B$. Using a third edge bounds differences of adjacent edge values. Normalize one value to zero per connected component. The sublevel set is compact, and all partial derivatives at a minimum vanish by invariance under componentwise translation. This gives (2) with $|y_e|\le n^{O(1)}\log B$. A single pair determinant and the norm upper bounds control both $G_i^{1/2}$ and its inverse by $B^{n^{O(1)}}$.

**Propagation.** Set $z_i=G_i^{1/2}w_i$. For sufficiently large $K$ every unit vector of the transformed subspace satisfies $|q_{ie}z_i+q_{je}z_j|\le n^{-20}$. Put $h_i=\|z_i\|^2/g$. By (2) the sum over edges at $i$ of the opposite leverages $\lambda_{je}$ is two, and each is at most $4/g$. If $h_i\ge n^{-8}$ and $n^{-1}\le\delta\le1/2$, at least $\delta g/8$ neighbors have $h_j\ge(1-\delta)h_i/2$. The smaller ones contribute at most $(1-\delta)g h_i+3g n^{-20}$ to the sum of $|q_{ie}z_i|^2$. That sum is $g h_i$ and each term at most $4h_i$.

Start at a maximum $h\gtrsim n^{-2}$, set $k=\lceil\log_2\log_2(4d)\rceil+3$ and take $\delta_a=2^{a-k-1}$ for steps $1\le a\le k$. Alternate sides multiplying the threshold by $(1-\delta_a)/2$. The final threshold is at least $c h/2^k$ since $\prod_{j\ge1}(1-2^{-j})>0$. All intermediate thresholds qualify. For $u_a$ vertices meeting threshold write $x_a=\min(1,u_a/g^3)$. The incidence bound gives $x_a\gtrsim\min(1,\delta_a^{3/2}\sqrt{x_{a-1}},\delta_a g x_{a-1})$. Simplicity gives $u_1\ge\delta_1 g/8$, so $u_2\gtrsim g^2/\log^2 d$. Thereafter $x_a\gtrsim 1/(g\log^2 d)$ persists and the last term can be ignored. The negative logarithm at step $k$ is bounded by $2^{2-k}\log(1/x_2)+O(\sum_{a=3}^k 2^{a-k}(1+k-a))=O(1)$. At least $c'g^3$ vertices clear the final threshold. Summing squared norms gives $\max_i\|z_i\|^2\lesssim\log(2d)/d^3$. Evaluation at each copy has rank at most two, so its squared Hilbert–Schmidt norm is at most twice this bound. Their sum equals the dimension. $\square$
