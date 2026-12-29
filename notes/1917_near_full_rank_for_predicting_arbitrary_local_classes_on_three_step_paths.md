# 1917　任意局部分类下，三步路径的第一步需要接近满秩的矩阵才能预测

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [细长格](1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md#main) · [三步路](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#paths) · [实参数](1918_predicting_one_slope_from_any_fixed_number_of_reals_per_terminal.md#main) · [有限核验](../experiments/handbook_20261223/thin_cells_terminal_projections_and_path_information.py) · [English proof](#english)

<a id="main"></a>

## 1　末端允许任意分组

在 [1916](1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md#main) 的图上，点集为 $P$，行集为 $J$。考虑全部三步路
$$
                        p\to i\to q\to j .                          \tag{1}
$$
对每个点 $p$ 独立给邻行分类，记 $i$ 的类为 $c_p(i)$。不要求各点使用相同的分类，也不要求按斜率排成区间。每类至多有 $C_0gma$ 项，$1/m\le a\le1$。取原旗权均为 $1/m$，定义
$$
       S_{(p,c),j}=m^{-3}\#\{\text{式 (1) 的路}: c_p(i)=c\}.
$$
保留所有回退。写 $L_a=1+\ln(1/a)$，$H=g^4D |E|/m^4$。

**定理。** 对任意秩至多 $d\ge1$ 的末端正交投影 $Q$，
$$
 \boxed{\qquad
   \|S Q\|_{\rm HS}^2\le C\left(
       \frac{g^2 H^{2/3}d^{1/3}}{m}
          +H(a L_a^2)^{1/3}\log(2d)\right).\qquad}                 \tag{2}
$$
这也控制 $S$ 最大 $d$ 个奇异值的平方和。

特别地，设 $|P|,|J|\le m^{3+o(1)}$，$g,D=m^{o(1)}$。给每对 $(p,j)$ 猜测至多 $K$ 个类，形成 $0,1$ 矩阵 $A_{(p,c),j}$。若它距某个秩至多 $d$ 的矩阵的 Hilbert–Schmidt 距离至多 $\eta m^3$，则猜中的**路径数**至多
$$
         m^{6+o(1)}
          \left(\sqrt K\big((d/m^3)^{1/6}+a^{1/6}\big)+\eta\right). \tag{3}
$$
这里 $d$ 可截到 $|J|$。把末端任意分为 $d$ 组，只给起点和末端组号，再查一张任意表，就是 $\eta=0$ 的情形。每组可给每个点一份完全不同的猜测。

固定 $\epsilon>0$。若每类至多 $m^{1-\epsilon}$ 项，则用至多 $m^{3-\epsilon}$ 组及 $K=m^{o(1)}$ 个候选，只能命中 $m^{6-\epsilon/6+o(1)}$ 条路（$0<\epsilon\le1$）。反过来，若有 $m^{6-o(1)}$ 条路被猜中，则即使容许 $\eta\le m^{-\epsilon}$，也须有 $d\ge m^{3-o(1)}$。在 [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#paths) 的图上三步路本来就有 $m^{6+o(1)}$ 条。按末端逐一编号能用 $m^{3+o(1)}$ 组，每对只猜一项便命中 $m^{6-o(1)}$ 条，因为有这么多不同的可达端点对。故组数及秩的门槛在主幂上都紧。

<a id="copies"></a>

## 2　拆点后同一个谱估计可用两次

原矩阵记为 $T$，以行为第一下标。将 $p$ 拆成同坐标的 $(p,c)$，把旗 $(p,i)$ 只保留在 $(p,c_p(i))$。新矩阵记为 $U$。同行的横坐标计数不变，同点的斜率计数只减不增。来自不同点的两副本共行至多 $D$ 次，同点异副本没有共行。故新图满足 1916 的全部条件和点度上界 $C_0gma$。

记 $B=UU^*,\ C'=TT^*$，则 $S=U^* C'$。以 $\beta_k,\gamma_k$ 记 $B,C'$ 的降序特征值。由 [1916 式 (1)](1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md#main)，
$$
    \beta_k\le Cg^2/m+C(HaL_a^2/k)^{1/3},\qquad
    \gamma_k\le C(H/k)^{1/3}.
$$
由于 $0\le C'Q C'\le (C')^2$ 且秩至多 $d$，
$$
     \|SQ\|_{\rm HS}^2=\operatorname{tr}(B C'Q C')
                 \le\sum_{k\le d}\beta_k\gamma_k^2 .               \tag{4}
$$
具体地，把 $B$ 和 $C'Q C'$ 分别写成有序谱投影的非负线性组合。两个投影的乘积迹至多为两秩的较小者，便得两列特征值同序配对的上界。再用极小极大原理控制第二列。将估计代入 (4)，分别求和 $k^{-2/3}$ 和 $k^{-1}$ 就得 (2)。这一步把 $1/m$ 量级的贡献限制到 $d$ 个方向。

## 3　从正交投影到命中数

设近似矩阵为 $A_0$。取 $Q$ 为 $A_0$ 的行空间投影，有 $A_0 Q=A_0$。于是
$$
 \big|\langle S,A\rangle_{\rm HS}\big|
    \le \|SQ\|_{\rm HS}\|A\|_{\rm HS}
               +\|S\|_{\rm HS}\|(A-A_0)(1-Q)\|_{\rm HS}.
$$
由 (2) 的全秩情形 $\|S\|_{\rm HS}\le m^{o(1)}$，且 $\|A\|_{\rm HS}^2\le K |P||J|$。将上式乘 $m^3$ 即得 (3)。也可先任意指定所要计数的路径子集，因为猜中其中的路径不会多于在全图中猜中的路径。$\square$

**两个方向。** 若另有不同两行至多共 $m^{o(1)}$ 个点，对偶图也能用同一结论，从末行 $j$ 出发猜 $q$ 在 $j$ 内的局部类别。真实早段的两侧共邻数都至多一。本结论只用图、带宽及间距，精确直线也适用。它没有给出某种必定能成功的低秩猜测。

---

<a id="english"></a>

## Predicting the first step of a three-step path requires almost full rank under arbitrary local classifications

Use the graph of [1916](1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md#english) with point and line sets $P,J$. For each point $p$ independently classify its neighbors, writing $c_p(i)$ for the class of line $i$. There is no order requirement. Each class has at most $C_0gma$ members, $1/m\le a\le1$. Count all walks, including backtracking, by
$$
     S_{(p,c),j}=m^{-3}\#\{p\to i\to q\to j:c_p(i)=c\}.
$$
Write $L_a=1+\ln(1/a)$ and $H=g^4D |E|/m^4$.

**Theorem.** For any orthogonal projection $Q$ on the terminal labels of rank at most $d\ge1$,
$$
 \|S Q\|_{\rm HS}^2\le C\left(
     g^2 H^{2/3}d^{1/3}/m+H(a L_a^2)^{1/3}\log(2d)\right).
$$
This also bounds the sum of squares of the largest $d$ singular values.

Suppose $|P|,|J|\le m^{3+o(1)}$ and $g,D=m^{o(1)}$. At each $(p,j)$ guess at most $K$ classes, giving a binary matrix $A_{(p,c),j}$. If some matrix of rank at most $d$ lies within Hilbert–Schmidt distance $\eta m^3$ of $A$, the number of successful paths is at most
$$
          m^{6+o(1)}
       \left(\sqrt K\big((d/m^3)^{1/6}+a^{1/6}\big)+\eta\right).
$$
We can cap $d$ at $|J|$. Any partition of the terminals into $d$ groups followed by arbitrary lookup using just $p$ and the group gives $\eta=0$.

For $0<\epsilon\le1$, classes of size at most $m^{1-\epsilon}$, at most $m^{3-\epsilon}$ groups and $m^{o(1)}$ guesses give at most $m^{6-\epsilon/6+o(1)}$ hits. Conversely, $m^{6-o(1)}$ hits require $d\ge m^{3-o(1)}$ even for $\eta\le m^{-\epsilon}$. In [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#english) there are $m^{6+o(1)}$ paths with $m^{6-o(1)}$ distinct reachable endpoint pairs. Using $m^{3+o(1)}$ singleton terminal groups and one guess per pair reaches the latter count, giving the sharp leading exponent for groups and rank.

**Proof.** Take the line-by-point flag matrix $T$ with entries $1/m$ on flags. Split each point into copies $(p,c)$ at the same coordinates, assigning the flag with line $i$ only to $(p,c_p(i))$. Call the new matrix $U$. The abscissa counts on lines are unchanged and slope counts at points cannot increase. Copies of different points share at most $D$ lines and different copies of one point share none. We can apply 1916 to both matrices, with the extra point degree condition for $U$.

Set $B=UU^*$ and $C'=TT^*$, so $S=U^* C'$. Their decreasing eigenvalues satisfy
$$
   \beta_k\le Cg^2/m+C(HaL_a^2/k)^{1/3},\qquad
   \gamma_k\le C(H/k)^{1/3}.
$$
Now $0\le C' Q C'\le(C')^2$ with rank at most $d$, so
$$
     \|SQ\|_{\rm HS}^2=\operatorname{tr}(B C'Q C')
                    \le\sum_{k\le d}\beta_k\gamma_k^2.
$$
Indeed expand both positive matrices in the trace as nonnegative combinations of nested spectral projections. The trace of a product of two projections is bounded by the smaller rank. This pairs the eigenvalues in decreasing order, and the min-max principle bounds the second sequence. Summing $k^{-2/3}$ and $k^{-1}$ gives the claim. In particular the contribution at scale $1/m$ is charged to only $d$ directions.

For an approximant $A_0$ let $Q$ project onto its row space, so $A_0Q=A_0$. Then
$$
 |\langle S,A\rangle_{\rm HS}|\le
 \|SQ\|_{\rm HS}\|A\|_{\rm HS}
   +\|S\|_{\rm HS}\|(A-A_0)(1-Q)\|_{\rm HS}.
$$
The full-rank case gives $\|S\|_{\rm HS}\le m^{o(1)}$ and $\|A\|_{\rm HS}^2\le K|P||J|$. Multiply by $m^3$ to count hits. The bound continues to hold on any prescribed subset of paths by inclusion. $\square$

If each pair of distinct lines shares at most $m^{o(1)}$ points, duality allows the prediction of the class of $q$ at $j$ as well. The actual early configuration has both codegrees at most one. Exact straight lines satisfy the same theorem. The estimate supplies no successful low-rank predictor.
