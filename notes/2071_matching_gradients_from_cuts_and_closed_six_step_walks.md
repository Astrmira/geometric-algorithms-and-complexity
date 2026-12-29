# 2071　逐行配对的梯度空间，由点图的割和原关联图的六步闭路控制

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [六次矩](1899_a_sixth_singular_moment_bound_for_strip_incidences_with_spaced_stars.md#main) · [短横坐标](2018_unscaled_one_point_spectral_gap_and_all_prime_ultrametric_shells.md#main) · [两端插值](2042_zero_trickle_one_dimensional_bootstrap_universal_planar_stiffness_and_slope_collapse.md#main) · [有限核验](../experiments/handbook_20261223/matching_gradients_cuts_and_leverages.py) · [English proof](#english)

<a id="main"></a>

## 1　点图上的差，逐行允许一个子空间

给简单二部图，点集 $P$，行集 $J$，零一关联矩阵 $M$ 的行下标为 $i\in J$。每行将部分邻点任意配成若干不交对 $E_i$。每对定向。不同的行可以给出相同的点对，按重边计。用 $E=\bigsqcup_i E_i$ 作点图的边集，令
$$
 (Bu)_e=u_{e^+}-u_{e^-},\qquad
   \mathcal V=\bigoplus_i V_i,\quad V_i\subset\mathbb R^{E_i},\qquad
                   \mathcal Z=\operatorname{im} B\cap\mathcal V .
$$
$\mathcal Z$ 只记录各边上的差。点图每个分量都可任意平移，均不计为自由度。

记 $D$ 为点图最大度，假设每个非平凡连通分量内，任意至多占半数顶点的集合 $S$ 都有至少 $h|S|$ 条边通向其补集，$h>0$。令 $r=\max_i\dim V_i$，$\lambda$ 为各 $V_i$ 的正交投影矩阵中最大的对角元，亦即各坐标最大的杠杆值。

**定理。** 有
$$
 \boxed{\quad
       \dim\mathcal Z\le
       \left(\frac{2D r\lambda}{h^2}\right)^3
                    \operatorname{tr}\big((MM^{\mathsf T})^3\big).
        \quad}                                                     \tag{1}
$$
右端的迹用**配对前**的点行关联图。逐行给定的空间可以随所有输入改变，甚至由所测量的实际差来确定。没有有理性要求。

**证明。** 先在点图中逐分量减去平均值。用计重的边范数，有
$$
                 \|u\|_2^2\le \frac{2D}{h^2}\|Bu\|_2^2.             \tag{2}
$$
确实，在一个分量先减去中位数，正负部分各自的支撑均至多占一半。对其中任一个非负部分 $f$，将 $f^2$ 的各超水平集的割界积分，得
$$
 h\|f\|_2^2\le\sum_{e=pq}|f_p^2-f_q^2|
   \le\left(\sum_{e=pq}(f_p-f_q)^2\right)^{1/2}\sqrt{2D}\|f\|_2 .
$$
两部分的边能量之和至多为原能量。平均值使减常数后的平方和最小，得 (2)。孤立点分量的中心化值为零。

取列正交归一的 $A_i$ 张成 $V_i$，记 $A=\bigoplus_i A_i$。对于任意 $z\in\mathcal Z$，用逐分量中心化的唯一 $u$ 使 $Bu=z$。在这个 $\dim\mathcal Z$ 维的输入子空间，
$$
                   \|A^{\mathsf T}Bu\|=\|z\|
                        \ge h\|u\|/\sqrt{2D}.
$$
所以 $K=A^{\mathsf T}B$ 至少有 $\dim\mathcal Z$ 个奇异值达到 $h/\sqrt{2D}$。一行中的点最多出现在一个配对里，故
$$
                      |K_{(i,j),p}|\le\sqrt\lambda\, M_{ip}.
$$
展开 $\operatorname{tr}((K K^{\mathsf T})^3)$，每一项在原图上给出一条六步闭游走。三个行位置各最多 $r$ 种副下标选择，六个因子的模相乘至多 $\lambda^3$。于是该迹至多为 $r^3\lambda^3\operatorname{tr}((M M^{\mathsf T})^3)$，即得 (1)。空配对情形直接成立。$\square$

<a id="near"></a>

## 2　有误差的同一估计

在点图各分量中心化的 $u$ 中，若某个线性子空间的所有向量都满足
$$
           {\rm dist}(Bu,\mathcal V)\le\eta\|Bu\|,\quad 0\le\eta<1,
$$
则这个子空间的维数至多为 (1) 右边除以 $(1-\eta^2)^3$。只须把 $\|A^{\mathsf T}Bu\|=\|Bu\|$ 换成 $\|A^{\mathsf T}Bu\|\ge\sqrt{1-\eta^2}\|Bu\|$。

**平面尺度。** 若两侧均有 $T^{3+o(1)}$ 个顶点，最大度 $T^{1+o(1)}$，且满足 [1899](1899_a_sixth_singular_moment_bound_for_strip_incidences_with_spaced_stars.md#main) 的平面旗间距和带宽条件，星内重数和共度为 $T^{o(1)}$，则原迹至多 $T^{6+o(1)}$。因此
$$
  D\le T^{1+o(1)},\quad h\ge T^{1-o(1)},\quad
               r=T^{o(1)},\quad\lambda\le T^{-1+o(1)}
        \quad\Longrightarrow\quad
                   \dim\mathcal Z\le T^{o(1)}.                     \tag{3}
$$
例如每个 $V_i$ 是由本行一列指定的非零长度张成的直线时，杠杆值就是该项平方与整列平方和的比。各行系数可互不相同。

(3) 不控制点图的分量数。若实际横、纵两列的差都可这样读取，同一配对上的两差之比却与各分量的平移无关。这使后续可以先读行斜率。

---

<a id="english"></a>

# Gradient spaces of row matchings controlled by cuts and six-step incidence walks

## 1　Differences on a point graph with one subspace per line

Consider a simple bipartite graph on points $P$ and lines $J$ with zero-one incidence matrix $M$ indexed by $i\in J$ on the rows. On each line match some of its neighbors in disjoint pairs $E_i$. Orient each pair. Different lines may give parallel edges, counted with multiplicity. The point graph has edges $E=\bigsqcup_i E_i$. Put
$$
 (Bu)_e=u_{e^+}-u_{e^-},\qquad
   \mathcal V=\bigoplus_i V_i,\quad V_i\subset\mathbb R^{E_i},\qquad
                  \mathcal Z=\operatorname{im} B\cap\mathcal V .
$$
Only edge differences enter $\mathcal Z$. Translations on the separate components of the point graph incur no dimension cost.

Let $D$ be the maximum degree of the point graph. Assume within each nontrivial component that each set $S$ occupying at most half the vertices has at least $h|S|$ edges to the complement, $h>0$. Let $r=\max_i\dim V_i$, and let $\lambda$ be the largest diagonal entry among the orthogonal projections onto $V_i$, the maximum coordinate leverage.

**Theorem.** We have
$$
 \boxed{\quad
       \dim\mathcal Z\le
       \left(\frac{2D r\lambda}{h^2}\right)^3
                    \operatorname{tr}\big((MM^{\mathsf T})^3\big).
        \quad}                                                     \tag{1}
$$
The trace uses the original incidence graph before matching. The spaces may depend on all the data, including the actual differences being measured. No rationality hypothesis is needed.

**Proof.** Subtract the mean on each point component. Counting edges with multiplicity gives
$$
                 \|u\|_2^2\le \frac{2D}{h^2}\|Bu\|_2^2.             \tag{2}
$$
Indeed, first subtract a median on one component. Each of the positive and negative parts is supported on at most half the vertices. For either nonnegative part $f$, integrate the cut bound for the superlevel sets of $f^2$ to obtain
$$
 h\|f\|_2^2\le\sum_{e=pq}|f_p^2-f_q^2|
   \le\left(\sum_{e=pq}(f_p-f_q)^2\right)^{1/2}\sqrt{2D}\|f\|_2 .
$$
The two edge energies sum to at most the original energy. The mean minimizes the squared norm after subtraction of a constant, proving (2). An isolated vertex is centered to zero.

Choose orthonormal columns of $A_i$ spanning $V_i$ and put $A=\bigoplus_i A_i$. Each $z\in\mathcal Z$ has a unique componentwise centered $u$ with $Bu=z$. On this $\dim\mathcal Z$ dimensional input subspace,
$$
                   \|A^{\mathsf T}Bu\|=\|z\|
                        \ge h\|u\|/\sqrt{2D}.
$$
Hence $K=A^{\mathsf T}B$ has at least $\dim\mathcal Z$ singular values reaching $h/\sqrt{2D}$. Each point on a line occurs in at most one pair, so
$$
                      |K_{(i,j),p}|\le\sqrt\lambda\, M_{ip}.
$$
Expand $\operatorname{tr}((K K^{\mathsf T})^3)$. Each term projects to a six-step closed walk of the original graph. The three row positions have at most $r$ choices of secondary index each. The product of the six moduli is at most $\lambda^3$. The trace is bounded above by $r^3\lambda^3\operatorname{tr}((M M^{\mathsf T})^3)$, proving (1). The empty matching case is immediate. $\square$

## 2　Allowing error

For any linear subspace of componentwise centered vectors $u$ satisfying
$$
           {\rm dist}(Bu,\mathcal V)\le\eta\|Bu\|,\quad 0\le\eta<1,
$$
its dimension is at most the right side of (1) divided by $(1-\eta^2)^3$. Replace $\|A^{\mathsf T}Bu\|=\|Bu\|$ by $\|A^{\mathsf T}Bu\|\ge\sqrt{1-\eta^2}\|Bu\|$.

**Planar scale.** Suppose each side has $T^{3+o(1)}$ vertices, maximum degree $T^{1+o(1)}$ and the planar star spacing and strip hypotheses of [1899](1899_a_sixth_singular_moment_bound_for_strip_incidences_with_spaced_stars.md#english), with star multiplicities and codegrees $T^{o(1)}$. Then the original trace is at most $T^{6+o(1)}$. Thus
$$
  D\le T^{1+o(1)},\quad h\ge T^{1-o(1)},\quad
               r=T^{o(1)},\quad\lambda\le T^{-1+o(1)}
        \quad\Longrightarrow\quad
                   \dim\mathcal Z\le T^{o(1)}.                     \tag{3}
$$
For example, if each $V_i$ is the line spanned by a prescribed list of nonzero lengths on this row, leverage is the square of an entry divided by the sum of squares on its row. The coefficients may differ on every row.

The component count is uncontrolled by (3). If both horizontal and vertical differences can be read, their ratio on the same pair is independent of component translations. This allows recovery of slopes first.
