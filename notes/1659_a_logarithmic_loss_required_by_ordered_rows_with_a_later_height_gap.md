# 1659　具有后段高度间隙的有序表必须损失一个对数幂

2026-12-26 UTC · 手册第 2 问 · [早期与后段](1311_the_global_height_window_in_the_planar_weak_net_obstruction.md#main) · [七点的选择](1333_a_hereditary_height_obstruction_and_exact_incidence_saving_near_the_early_points.md#small) · [不平衡高度](1658_precision_for_unbalanced_incidence_tables_and_an_invariant_of_seven_points.md#main) · [English proof](#english)

<a id="main"></a>
## 1　所需的几何前提

用 $m\to\infty$ 表示原行长参数。在 $m^{3+o(1)}$ 个平面点标号上设有 $\rho>0$，使每个固定 $\delta>0$ 都有以下性质。取任意至少 $m^{2+\delta}$ 个标号，每点在最大范数下移动至多 $\rho$。对充分大 $m$，能在其中选有序标架 $F$ 和三点 $p,q,r$，满足
$$
                      0<D_F(p,q,r)\le\exp(-m^{1-o(1)}) .             \tag{1}
$$
这里 $D_F$ 是把 $F$ 送到三个坐标点与全一向量、再将三点分别按最大绝对分量归一后行列式的模。允许共享标号。右侧误差对给定 $\delta$ 一致。

若平面凸集弱网没有固定幂次的 $O(R^{3/2-\xi})$ 改进，第 1311 篇的点满足 (1)，取 $\rho=H_-B_0^{-10}$，$B_0=2n/\omega_0$ 为该篇的参数。确实，第 1333 篇第 2 节给出四点的全部三阶子式模至少 $\omega_0^3/2$，以及另组三点的行列式模在 $[\omega_0 H_-/64,H_+]$ 内。标架变换和各次归一只损失 $B_0$ 的固定次幂，而第 1311 篇的两段间隙保证 $B_0^{O(1)}H_+\le\exp(-m^{1-o(1)})$。以下结论仅用 (1)。

## 2　精确和近似关联

取 $N\ge m^{2+\delta}$ 个这样的标号，$J$ 行，写
$$
     I=(NJ)^{2/3},\qquad a=\min(I/N,I/J),\qquad M=\max(I/N,I/J),
     \quad d=1+\log\log(4a)+\log M/\log a .
$$
设 $a\ge(\log(4M))^{1000}$。

**定理 1。** 有绝对 $c>0$。对每个固定 $\delta>0$ 及充分大的 $m$，分别有以下结论。

1. 允许在半径 $\rho$ 内将点移动成互异实点，再任取 $J$ 条互异实直线。全部精确关联数小于
$$
                             I/(\log(4M))^c .                       \tag{2}
$$
2. 允许先移动至多 $\rho/2$，再指定任意实仿射行和部分旗。用 $B$ 控制仿射点、行坐标的绝对值，每条旗上 $|y-sx-b|\le\tau$。若在每行邻点中横距、在每个点的邻行中斜率差分别至少 $w\in(0,1]$，并且
$$
  B\ge 8(N+J)/w,\quad
  \tau\le B^{-2C d},\qquad B^{C d}\tau\le\rho/2,                      \tag{3}
$$
其中 $C$ 是足够大的绝对常数，则指定旗数也小于 (2)。
3. 将第 2 项的分散条件改为任意长 $w$ 的闭区间在相应邻居中至多含 $g$ 项，则上界乘以 $4g+1$。若另知指定图本身有两向割线区间表示且 $g\le(\log(4M))^c$，充分缩小同一个 $c$ 后可保持 (2)。

## 3　证明

若 (2) 不成立，取 $\Delta=(\log(4M))^{-c}$。第 1 项在一般仿射图中可取盘重数一，误差零，无需 (3)。第 2 项中 $4\tau<w^2$，故第 1305 篇第 2 节的割线表示适用，半径 $w/4$ 时盘重数为一。第 3 项有额外图条件时取同一半径，重数至多 $g$。

在三种情形中用第 1658 篇，令其常数为 $C_0$。先令 $C$ 足够大，再固定 $c$ 使 $2c C_0<1/2$。于是
$$
         P=(C_0 g/\Delta)^{C_0}\le(\log(4M))^{1/2},\qquad
         W=\exp(P+C_0d)=M^{o(1)}=m^{o(1)} .
$$
式中前两种取 $g=1$。这里 $M\le N\le M^3$，且 $d=o(\log M)$。所得点集大小至少 $(\Delta/C_0)^{C_0}N\ge m^{2+\delta/2}$。精确情形对实际点使用射影不变量即可。近似情形按该篇推论 2 回到原仿射图，总位移仍至多 $\rho$。于是 (1) 与所有非零检验值至少 $e^{-W}$ 矛盾。最后若仅有区间重数，每条旗在两端合计和至多 $4g$ 条旗有间距小于 $w$ 的冲突。贪心分为至多 $4g+1$ 色，各色分别用第 2 项。$\square$

第 1 项把[原来的双对数幂](1333_a_hereditary_height_obstruction_and_exact_incidence_saving_near_the_early_points.md#main)改为对数幂，第 2 项允许正的关联误差。弱网反设给出的旗数是 $m^{4-o(1)}$，可有比任意固定对数幂更大的损失，区间重数也可能比对数幂大。因此这一步尚未改进一般平面弱网的 $3/2$ 幂次。

<a id="english"></a>
# A logarithmic loss required by ordered rows with a later height gap

**Abstract.** A hereditary seven-point obstruction gives a power of a logarithm saving on exact incidences and on sufficiently accurate separated incidences. The result allows replacement of the original lines and an imbalance in the two degree parameters.

## 1. Geometric hypothesis

Let $m\to\infty$. Assume $m^{3+o(1)}$ planar point labels have a radius $\rho>0$ with the following property for each fixed $\delta>0$. Select any subset of at least $m^{2+\delta}$ labels and move each point by at most $\rho$ in maximum norm. For all sufficiently large $m$ there are an ordered frame $F$ and three points $p,q,r$ among these labels satisfying
$$
                      0<D_F(p,q,r)\le\exp(-m^{1-o(1)}) .             \tag{1}
$$
Here $D_F$ is the modulus of the determinant after sending $F$ to the three coordinate points and the all-ones vector and dividing each tested point by a largest component in modulus. Shared labels are allowed. The error is uniform for fixed $\delta$.

If planar convex weak nets admit no fixed power improvement $O(R^{3/2-\xi})$, the points of [Note 1311](1311_the_global_height_window_in_the_planar_weak_net_obstruction.md#english) satisfy (1) with $\rho=H_-B_0^{-10}$ and $B_0=2n/\omega_0$ in its notation. Indeed [Section 2 of Note 1333](1333_a_hereditary_height_obstruction_and_exact_incidence_saving_near_the_early_points.md#small) gives four points with all three-column minors of modulus at least $\omega_0^3/2$ and a triple with determinant of modulus in $[\omega_0 H_-/64,H_+]$. The frame change and normalizations cost only fixed powers of $B_0$. The two gaps in Note 1311 give $B_0^{O(1)}H_+\le\exp(-m^{1-o(1)})$. We use only (1) below.

## 2. Exact and approximate incidences

Take $N\ge m^{2+\delta}$ such labels and $J$ rows and put
$$
     I=(NJ)^{2/3},\qquad a=\min(I/N,I/J),\qquad M=\max(I/N,I/J),
     \quad d=1+\log\log(4a)+\log M/\log a .
$$
Assume $a\ge(\log(4M))^{1000}$.

**Theorem 1.** There is an absolute $c>0$ such that the following hold for each fixed $\delta>0$ and sufficiently large $m$.

1. Allow movements up to $\rho$ to obtain distinct real points. For any $J$ distinct real lines the full exact incidence count is less than
$$
                             I/(\log(4M))^c .                       \tag{2}
$$
2. Allow initial movements up to $\rho/2$, arbitrary real affine rows and prescribed edges. Bound all affine point and line coordinates by $B$ and require $|y-sx-b|\le\tau$ on edges. Require abscissae within each row and slopes in each pencil to have gaps at least $w\in(0,1]$. If
$$
  B\ge 8(N+J)/w,\qquad
  \tau\le B^{-2C d},\qquad B^{C d}\tau\le\rho/2                       \tag{3}
$$
for a sufficiently large absolute $C$, the prescribed count is also below (2).
3. If the gap requirement in Part 2 is relaxed to at most $g$ neighbors in each closed interval of length $w$ in the respective parameters, multiply (2) by $4g+1$. If the prescribed graph itself admits both secant representations and $g\le(\log(4M))^c$, then (2) itself holds for a sufficiently small choice of the same $c$.

## 3. Proof

Suppose the count is at least (2) and take $\Delta=(\log(4M))^{-c}$. In Part 1 choose a generic affine chart with disk multiplicity one and zero error, without a precision restriction. In Part 2 we have $4\tau<w^2$, so [the two secant representations](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#apply) are available and disk multiplicity is one at radius $w/4$. Under the additional graph assumption in Part 3 the same radius gives multiplicity at most $g$.

Apply [Note 1658](1658_precision_for_unbalanced_incidence_tables_and_an_invariant_of_seven_points.md#english) with its constant $C_0$. Choose $C$ sufficiently large and $c$ so that $2c C_0<1/2$. Then
$$
         P=(C_0 g/\Delta)^{C_0}\le(\log(4M))^{1/2},\qquad
         W=\exp(P+C_0d)=M^{o(1)}=m^{o(1)} .
$$
Use $g=1$ in the first two cases. Here $M\le N\le M^3$ and $d=o(\log M)$. The selected point subset has size at least $(\Delta/C_0)^{C_0}N\ge m^{2+\delta/2}$. In the exact case apply projective invariance to the actual points. In the approximate cases return the model points to the original affine chart by Corollary 2 there, keeping the total displacement within $\rho$. Now (1) contradicts the lower bound $e^{-W}$ for every nonzero test. Finally with only the interval multiplicity assumption each edge conflicts with at most $4g$ others at gaps below $w$ at its two ends. Greedy coloring into at most $4g+1$ classes and Part 2 give the claimed estimate. $\square$

Part 1 replaces the [previous power of a double logarithm](1333_a_hereditary_height_obstruction_and_exact_incidence_saving_near_the_early_points.md#english) by a power of a logarithm. Part 2 permits positive incidence errors. The weak-net obstruction has $m^{4-o(1)}$ edges, allowing losses larger than every fixed logarithmic power. Its local multiplicity can also exceed logarithmic powers. The planar weak-net exponent $3/2$ therefore remains unchanged by this result.
