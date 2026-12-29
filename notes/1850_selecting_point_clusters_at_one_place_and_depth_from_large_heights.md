# 1850　从过大的点线高度选出同一位置和精度下的许多点簇

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [权重](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#main) · [分散性](1847_uniform_spread_of_incidence_drawings_without_local_degree_bounds.md#main) · [同线对](1848_from_large_heights_to_close_pairs_and_control_of_auxiliary_curves.md#main) · [行列式](1849_independent_sampled_columns_charge_balls_and_neighborhoods_of_lines.md#main) · [有限核验](../experiments/handbook_20261223/veronese_and_hessian_costs.py) · [English proof](#english)

<a id="main"></a>

## 1　两类曲线条件

取 [1848](1848_from_large_heights_to_close_pairs_and_control_of_auxiliary_curves.md#main) 中的图、单射数域画法、权与高度 $H$。设对每一侧都能任选下面一种条件，选择可以不同。所有曲线均在共同标架下讨论，允许在代数闭包上取系数。

* **A**　某个固定 $0<\eta<1/10$ 使每条次数至多 $k_+=\lfloor m^{1+\eta}\rfloor$ 的曲线都只有 $o(1)$ 边缘质量。
* **B**　除去 $o(1)$ 边缘质量，该侧标号都在总次数至多 $m^{1+o(1)}$ 的一批不可约曲线上，单条次数至多 $m^{1-\delta}$，$0<\delta<1/10$ 固定。

若都选 B，取同一较小的 $\delta$。如果没有 B，任取上述范围内的 $\delta$。总有一个 $k_0=m^{1-o(1)}$ 使每侧次数至多 $k_0$ 的曲线均只有 $o(1)$ 质量。确实，对侧标签除至多 $k_0$ 条直线分量以外，每条至多贡献 $k_0$ 面旗。结合 [1846](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#main) 的逐项权界，选 $m/k_0=m^{o(1)}$ 大到使 $k_0/m$ 乘这些误差因子仍趋零。

我们将证明 $H=m^{o(1)}$。本篇先给出反设的局部后果。

## 2　保留的点和线

反设取子列有 $H\ge m^\gamma$，其中 $0<\gamma<1/10$ 固定。用 1848 第 3 节的 $P_0,L_0$，必要时已经对偶。各侧按以下方式丢弃标号。

* 在 B 侧，丢弃曲线外的标号、属于至少两条曲线的标号，以及落在所用低高度标号数不超过 $2d^2$ 的 $d$ 次分量上的标号。后两类至多 $m^{2+o(1)}$ 项，由 Bézout 即知。保留分量均有 [1848 式 (4)](1848_from_large_heights_to_close_pairs_and_control_of_auxiliary_curves.md#curve) 的系数界。对每个一次分量，删掉对侧代表它的那个标号（若有）。特别是线侧一次分量的线束中心不能再作点。
* 两侧都用 [1849](1849_independent_sampled_columns_charge_balls_and_neighborhoods_of_lines.md#main) 的 $k_0$，在 A 侧另用 $k_+$，预先丢掉该篇要求的 $o(1)$ 质量。若先前丢弃使分量上的点数减少，仍用先前得到的系数界。
* 所有质量仍用原来的 $\mu,\nu,\lambda$。最后去掉到余线的旗质量小于 $\zeta\mu_x/10$ 的点 $x$，$\zeta$ 如 1848。记余点余线为 $P,L$。两者间仍有至少 $\zeta/3$ 的旗质量，由 1848 式 (3) 之前的旗计数即知。

对点组 $X\subset P$，写
$$
 a_X=\mu(X),\qquad
 \beta_X(l)=\frac{\lambda(X,l)}{\nu_l},\qquad
 c_X=\sum_{l\in L}\sum_{\substack{x,y\in X\\x\ne y}}
                         \frac{\lambda(x,l)\lambda(y,l)}{\nu_l}.
$$
用 $\int_* f$ 简记 $\sum_v w_v\int_0^\infty f(v,t)\,dt$，对集合即记其测度。

<a id="pick"></a>

## 3　选取结论

预先任给可测集合 $Z$，满足
$$
                      \int_* {\bf1}_Z\le m^{2-\delta+o(1)}H .        \tag{1}
$$
固定 $\rho=\gamma/20$。在子列上可选一个地方 $v$、深度 $t>0$、参数 $D\to\infty,\ D\le m^{2+o(1)}$ 及 $K$ 个不交点组 $X$，满足以下全部性质。

1. 各组质量在 $[1/(2D),1/D]$ 内，均在半径 $e^{-t}$ 的当地球中。各球心相互距离至少 $e^{-o(t)}$。无穷处 $t\ge m^\rho$，有限处排除了
$$
                     p\le D^{1/2+\rho}\quad\text{且}\quad t\le2\log p.
                                                                        \tag{2}
$$
2. 每个 $X$ 有线集 $L_X\subset L$，满足
$$
      \nu(L_X)=D^{-1/2+o(1)},\qquad
                \beta_X(l)=D^{-1/2+o(1)}\quad(l\in L_X).            \tag{3}
$$
每条这样的线都经过 $X$ 中的实际点。
3. 记 $W=KD^{-3/2}$。有
$$
                     m^{-2+\delta/2}{\bf1}_Z(v,t)\le D^{o(1)} W.    \tag{4}
$$
对任一 $1\le s\le D^{10}$，在 $v$ 处用半径 $e^{-t/s}$，无穷处只要求 $t/s\ge C_2\log(2m)$ 的情形。在任一侧任取不交组 $U$，各组质量 $b_U\ge D^{-10}$。在该侧的每个可用次数 $k$ 上有
$$
 \begin{aligned}
  \sum_U g_k(b_U)e(U)&\le sD^{o(1)} W &&\text{各组入球时},\\
  \sum_U b_U^2&\le sD^{o(1)} W &&\text{各组近线且 }b_U\ge 2C_1/k .
 \end{aligned}                                                       \tag{5}
$$
这里用 [1849](1849_independent_sampled_columns_charge_balls_and_neighborhoods_of_lines.md#main) 的记号，允许每组的球或近线条件不同。$D^{o(1)}$ 指关于 $D$ 的误差，纵使 $D$ 比 $m$ 的任意固定幂小也维持此约定。

## 4　去掉极小的点组

每个 $v,t$ 选一族不交的半径 $e^{-t}$ 球内点组，使 $\sum_X c_X$ 最大，平手按固定次序选。它至少是所有距离不超过 $e^{-2t}$ 的同线异点对贡献的常数倍。有限处直接用球分割。无穷处只需 $t\ge m^\rho$。取间距为 $e^{-t}/4$ 的极大网，网点半径 $e^{-t}$ 的球覆盖每一对。由单位投影的欧氏装填，这些球可分固定个颜色，同色互不相交。取最佳颜色即可。由 1848 式 (1)、(3) 的同一证明和第 2 节的剩余旗质量，
$$
                         \int_*\sum_X c_X\gg H .                    \tag{6}
$$
这里和下文丢弃无穷处以及 $p\le m^\rho$ 的有限处中 $t<m^\rho$ 的部分，代价 $O(m^{2\rho})=o(H)$。

取 $\epsilon=\epsilon_m\downarrow0$ 充分慢，$m^\epsilon$ 支配本节各次幂误差因子的任意固定次幂及 $(\log m)^{100}$。质量小于 $m^{-2-\epsilon}$ 的组在 (6) 中合计只贡献 $o(H)$。

点侧为 A 时，每个有序点对只有一条连线，故
$$
 c_X\le m^{1+o(1)}a_X^2 e(X),\qquad
             g_{k_+}(a_X)\ge m^{1+\epsilon/2}a_X^2 .
$$
分 $O(\log m)$ 个质量档用 1849 式 (1) 即得。

点侧为 B 时，同分量的点对可以全部忽略。每条所用线至多与该分量相交 $m^{1-\delta}$ 次，所以此类点对的总概率至多 $m^{-\delta+o(1)}$，每对按 1848 式 (2) 的接近积分为 $O(H)$。余下点对固定第二点 $y$ 和第一点的分量 $F$。此时 $F(y)\ne0$。若二者同组，则在当地标架上单位代表处，归一后的 $F$ 在 $y$ 的值至多 $e^{-t}$，无穷处可多乘 $m^{O(1)}$，由单项式作差即知。故由 [1848 式 (5)](1848_from_large_heights_to_close_pairs_and_control_of_auxiliary_curves.md#curve)，所有可用 $(v,t)$ 的测度至多 $C(\deg F)H$，不随第一点的选择变化。在每个 $(v,t)$，小组中的第一点选择至多 $m^{1-\epsilon+o(1)}$ 个，每个有序对权至多 $m^{-5+o(1)}$。对至多 $m^{3+o(1)}$ 个 $y$ 和总次数 $m^{1+o(1)}$ 的分量求和，得 $o(H)$。

## 5　选质量档和深度

按二的幂 $D$ 分组，$1/(2D)<a_X\le1/D$。由 [1847](1847_uniform_spread_of_incidence_drawings_without_local_degree_bounds.md#main) 和当前 $v,t$ 的限制，所有在用 $D$ 的最小值趋于无穷。由 1846 式 (3)，当 $b\ge m^{-1+o(1)}$ 时，取阈值的次幂损失足够大，有
$$
      \nu\{l\in L:\beta_X(l)\ge b\}
               \le D^{-2+o(1)}b^{-3}+m^{-1+o(1)}a_X/b              \tag{7}
$$
对 $b\ge D^{-1}$ 成立。确实以左端为 $y$，将 $by$ 与旗上界比较，吸收线性项中的 $y$，再分别解两个不等式。幂次 $2/3-o(1)$ 的影响在 $b\ge D^{-1}$ 时只需 $D^{o(1)}$。

因 $D\le m^{2+o(1)}$，(7) 的 $b$ 阈值可取不超过 $D^{-1/2+o(1)}$。低于这个量的二阶矩用 $\sum_l\nu_l\beta_X(l)\le a_X$，高于它的部分按二进档用 (7)。得
$$
                     c_X\le\sum_{l\in L}\nu_l\beta_X(l)^2
                                 \le D^{-3/2+o(1)}.                 \tag{8}
$$
这里线性项对二阶矩的贡献为 $O(m^{-1+o(1)}a_X)$，而 $m^{-1+o(1)}\le D^{-1/2+o(1)}$。同档组数至多 $2D$，所以排除 (2) 的总费用每档至多 $D^{\rho+o(1)}$，因为每个有理素数上方的权和为一。各档之和为 $o(H)$。

记同一档的 $\sum_X c_X$ 为 $C_D(v,t)$，只在余下范围内使用。由 (6)，某档
$$
                      \int_* C_D\gg H/(1+\log D)^2 .
$$
令 $V(v,t)$ 为 1849 两种估计的各档最大被积函数，按该篇末尾的 $(j+1)^{-2}$ 加权求和，再合并两侧和各可用次数。无穷处低于相应起点的项设为零。由 (1) 和 1849，
$$
 \int_*\left(m^{-2+\delta/2}{\bf1}_Z+
            \sum_{j\ge0}\frac{2^{-j}}{(j+1)^2}V(v,t/2^j)\right)\ll H .
$$
可取 $C_D>0$ 的 $v,t$ 使括号内至多为 $O((1+\log D)^2 C_D)$。把 $s$ 向上取到二的幂，在质量档上求和得到 (4)、(5)，暂用 $C_D$ 代 $W$。常数 $C_2$ 吸收无穷处的起点。

## 6　分离中心和选邻线

用 $k_0$ 的球估计。当前 $k_0\ge D^{1/2-o(1)}$，各组 $e(X)=1-o(1)$，因为最大单项质量为 $m^{-3+o(1)}$。所以同档组数至多 $D^{3/2+o(1)}C_D$。由 (8) 和总和 $C_D$，有 $D^{3/2+o(1)}C_D$ 个组达到 $c_X\ge D^{-3/2-o(1)}$。这里和以下的下界只需把 $D^{o(1)}$ 选得比已出现的损失因子充分大。

在这些组的球心中取间距至少 $e^{-t/s}$ 的极大子集，$s=\lceil\log(2D)\rceil$。将每个原组分到附近的所选中心，在深度 $t/(2s)$ 应用 (5)。若一个中心收到 $j$ 个组，合并后的球代价至少为 $j^{3/2}D^{-3/2-o(1)}$。有限处用超度量，无穷处用 $t\ge m^\rho$ 吸收半径上的常数。故 $\sum j^{3/2}\le D^{3/2+o(1)} C_D$。由 Hölder，所选中心数 $K=D^{3/2+o(1)} C_D$。每个只保留它自己原来的组，(4)、(5) 中便可换回 $W$。

取子列使 $\log D/\log m$ 收敛。若极限小于二，则 (8) 中线性项为 $o(D^{-3/2-\xi})$，某个 $\xi>0$ 固定。用 (7) 的第一项对 $b\ge D^{-1/2+\xi'}$ 的二阶矩求和，得 $D^{-3/2-\xi'+o(1)}$。$b\le D^{-1/2-\xi'}$ 的二阶矩至多 $D^{-3/2-\xi'}$，其中 $b$ 指实际条件质量。令 $\xi'\downarrow0$ 充分慢，由 $c_X$ 下界可取 (3)，质量上界由一阶矩给出。

极限为二时，个别线可以独自给出很大的二阶矩。改用第 2 节留下的
$$
                 \sum_{l\in L}\nu_l\beta_X(l)\ge\zeta a_X/10 .
$$
每条正条件质量都至少 $m^{-1-o(1)}=D^{-1/2-o(1)}$。按 (7) 对 $b\ge D^{-1/2+\xi'}$ 的一阶矩求和，至多为
$D^{-1-2\xi'+o(1)}+m^{-1+o(1)}a_X\log D=o(a_X)$，取 $\xi'\downarrow0$ 充分慢。余项给出 (3)。这也证明了每条所选线与点组有实际关联。$\square$

---

<a id="english"></a>

# Large heights select many point clusters at a common place and depth

## 1. Two curve hypotheses

Use the graph, injective number-field drawing, law and $H$ of [Note 1848](1848_from_large_heights_to_close_pairs_and_control_of_auxiliary_curves.md#english). Suppose that on each side one of the following holds. The choices may differ. Curves are in the common frame and may have coefficients in the algebraic closure.

* **A** For some fixed $0<\eta<1/10$, every curve of degree at most $k_+=\lfloor m^{1+\eta}\rfloor$ has marginal mass $o(1)$ uniformly.
* **B** Apart from mass $o(1)$ all labels on that side lie on a collection of irreducible curves of total degree at most $m^{1+o(1)}$ and individual degrees at most $m^{1-\delta}$ for some fixed $0<\delta<1/10$.

If both use B take the smaller $\delta$. If neither does, take any such $\delta$. We can always take $k_0=m^{1-o(1)}$ such that every curve of degree at most $k_0$ has mass $o(1)$ on both sides. Apart from at most $k_0$ linear components, each opposite label gives at most $k_0$ flags. Use the individual mass bounds of [Note 1846](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#english), choosing $k_0/m$ so its product with all loss factors still tends to zero.

We will prove $H=m^{o(1)}$. This note derives a local consequence of failure.

## 2. Retained points and lines

Suppose on a subsequence that $H\ge m^\gamma$ for fixed $0<\gamma<1/10$. Use $P_0,L_0$ of Note 1848, Section 3, after duality if needed. Make these deletions.

* On a side of type B delete uncovered labels, labels on multiple components and labels on degree $d$ components carrying at most $2d^2$ of the low-height labels in use. The last two groups have at most $m^{2+o(1)}$ labels by Bézout. Every retained component has the coefficient bound of [Note 1848, (4)](1848_from_large_heights_to_close_pairs_and_control_of_auxiliary_curves.md#english). For each linear component delete its opposite label if present. In particular the center of any pencil component on the line side is excluded as a point.
* Use [Note 1849](1849_independent_sampled_columns_charge_balls_and_neighborhoods_of_lines.md#english) with $k_0$ on both sides, also with $k_+$ on sides of type A. Discard the exceptional mass $o(1)$ in advance. A previously obtained coefficient bound remains valid if the point count on a component drops.
* Keep the original $\mu,\nu,\lambda$. Finally discard points $x$ for which the flag mass going to remaining lines is less than $\zeta\mu_x/10$, with $\zeta$ as in Note 1848. Denote the remaining sets by $P,L$. The flag mass between them is still at least $\zeta/3$ by the flag count preceding (3) there.

For $X\subset P$ put
$$
 a_X=\mu(X),\qquad
 \beta_X(l)=\frac{\lambda(X,l)}{\nu_l},\qquad
 c_X=\sum_{l\in L}\sum_{\substack{x,y\in X\\x\ne y}}
                         \frac{\lambda(x,l)\lambda(y,l)}{\nu_l}.
$$
Write $\int_* f$ for $\sum_v w_v\int_0^\infty f(v,t)\,dt$ and use the corresponding measure on sets.

## 3. Selection statement

Prescribe any measurable set $Z$ satisfying
$$
                      \int_* {\bf1}_Z\le m^{2-\delta+o(1)}H .        \tag{1}
$$
Fix $\rho=\gamma/20$. On a subsequence we can choose a place $v$, a depth $t>0$, a parameter $D\to\infty,\ D\le m^{2+o(1)}$ and $K$ disjoint groups $X$ of points with these properties.

1. The group masses are in $[1/(2D),1/D]$. Each group lies in a local ball of radius $e^{-t}$. The centers are separated by at least $e^{-o(t)}$. At infinity $t\ge m^\rho$. At finite places we exclude
$$
                     p\le D^{1/2+\rho}\quad\text{and}\quad t\le2\log p.
                                                                        \tag{2}
$$
2. Each $X$ has a set $L_X\subset L$ with
$$
      \nu(L_X)=D^{-1/2+o(1)},\qquad
                \beta_X(l)=D^{-1/2+o(1)}\quad(l\in L_X).            \tag{3}
$$
Each such line passes through an actual point of $X$.
3. Put $W=KD^{-3/2}$. Then
$$
                     m^{-2+\delta/2}{\bf1}_Z(v,t)\le D^{o(1)} W.    \tag{4}
$$
For $1\le s\le D^{10}$ use radius $e^{-t/s}$ at $v$, requiring $t/s\ge C_2\log(2m)$ at infinity. Take any disjoint groups $U$ on a given side of masses $b_U\ge D^{-10}$. For each available degree $k$ on that side,
$$
 \begin{aligned}
  \sum_U g_k(b_U)e(U)&\le sD^{o(1)} W &&\text{for balls},\\
  \sum_U b_U^2&\le sD^{o(1)} W &&\text{for line conditions with }b_U\ge 2C_1/k .
 \end{aligned}                                                       \tag{5}
$$
Use the notation of [Note 1849](1849_independent_sampled_columns_charge_balls_and_neighborhoods_of_lines.md#english). Each group can have its own ball or line condition. All $D^{o(1)}$ errors refer to $D$, even when it is smaller than every fixed power of $m$.

## 4. Removing tiny groups

At each $v,t$ take a disjoint family of point groups lying in balls of radius $e^{-t}$ maximizing $\sum_X c_X$, breaking ties in fixed order. This is at least a constant times the contribution of all pairs at distance at most $e^{-2t}$. At finite places partition into balls. At infinity we only use $t\ge m^\rho$. Take a maximal net of spacing $e^{-t}/4$. Balls of radius $e^{-t}$ around the net points cover every pair. Euclidean packing of the projectors gives a bounded coloring with disjoint balls in each color. Take the best color. By (1) of Note 1848, the proof of (3) there and the retained flag mass,
$$
                         \int_*\sum_X c_X\gg H .                    \tag{6}
$$
Here and below omit $t<m^\rho$ at infinity and at finite places over $p\le m^\rho$. This costs $O(m^{2\rho})=o(H)$.

Take $\epsilon=\epsilon_m\downarrow0$ slowly enough that $m^\epsilon$ dominates every fixed power of the subpower loss factors in this section and $(\log m)^{100}$. Groups of mass below $m^{-2-\epsilon}$ contribute only $o(H)$ to (6).

For points of type A, uniqueness of the join of each ordered pair gives
$$
 c_X\le m^{1+o(1)}a_X^2 e(X),\qquad
             g_{k_+}(a_X)\ge m^{1+\epsilon/2}a_X^2 .
$$
Apply Note 1849, (1), on $O(\log m)$ mass intervals.

For points of type B ignore pairs on a common component. Each line used intersects the component in at most $m^{1-\delta}$ points, giving these pairs total probability at most $m^{-\delta+o(1)}$. The integrated proximity per pair is $O(H)$ by Note 1848, (2). For the other pairs fix the second point $y$ and the component $F$ of the first. Now $F(y)\ne0$. When the points are in the same group, the normalized local equation at a unit representative of $y$ has absolute value at most $e^{-t}$, with an extra $m^{O(1)}$ factor at infinity, by differencing monomials. Hence [Note 1848, (5)](1848_from_large_heights_to_close_pairs_and_control_of_auxiliary_curves.md#english) bounds the measure of all eligible $(v,t)$ by $C(\deg F)H$, independently of the first point. At each $(v,t)$ there are at most $m^{1-\epsilon+o(1)}$ choices of that point in the tiny group, with weight at most $m^{-5+o(1)}$ per ordered pair. Sum over at most $m^{3+o(1)}$ choices of $y$ and components of total degree $m^{1+o(1)}$ to obtain $o(H)$.

## 5. Choosing mass and depth

Use dyadic $D$ with $1/(2D)<a_X\le1/D$. By [Note 1847](1847_uniform_spread_of_incidence_drawings_without_local_degree_bounds.md#english) and the restrictions on $v,t$, the smallest $D$ in use tends to infinity. By Note 1846, (3), for $b\ge m^{-1+o(1)}$ with sufficiently large subpower slack in the threshold, and $b\ge D^{-1}$,
$$
      \nu\{l\in L:\beta_X(l)\ge b\}
               \le D^{-2+o(1)}b^{-3}+m^{-1+o(1)}a_X/b .             \tag{7}
$$
Indeed write $y$ for the left side. Compare $by$ with the flag bound, absorb the linear term in $y$ and solve the two remaining inequalities. The exponent $2/3-o(1)$ costs only $D^{o(1)}$ since $b\ge D^{-1}$.

Since $D\le m^{2+o(1)}$, the threshold for $b$ in (7) is at most $D^{-1/2+o(1)}$. Bound the second moment below this last level by $\sum_l\nu_l\beta_X(l)\le a_X$ times the level. Above it sum dyadically using (7). This gives
$$
                     c_X\le\sum_{l\in L}\nu_l\beta_X(l)^2
                                 \le D^{-3/2+o(1)}.                 \tag{8}
$$
The linear term contributes $O(m^{-1+o(1)}a_X)$ with $m^{-1+o(1)}\le D^{-1/2+o(1)}$. There are at most $2D$ groups at this level. Excluding (2) therefore costs at most $D^{\rho+o(1)}$ per level because the weights over each rational prime sum to one. Summing over levels costs $o(H)$.

Write $C_D(v,t)$ for the sum of $c_X$ at this level, only on what remains. By (6) some level satisfies
$$
                      \int_* C_D\gg H/(1+\log D)^2 .
$$
Let $V(v,t)$ sum the maximal integrands in Note 1849 with the weights $(j+1)^{-2}$ there, over both sides and all available degrees. Set the summands to zero at infinity below their respective thresholds. By (1) and Note 1849,
$$
 \int_*\left(m^{-2+\delta/2}{\bf1}_Z+
            \sum_{j\ge0}\frac{2^{-j}}{(j+1)^2}V(v,t/2^j)\right)\ll H .
$$
Choose $v,t$ with $C_D>0$ such that the expression in parentheses is $O((1+\log D)^2 C_D)$. Round $s$ up to a power of two and sum over mass levels to get (4), (5) with $C_D$ in place of $W$ for now. The constant $C_2$ absorbs the lower limits at infinity.

## 6. Separated centers and neighboring lines

Use the ball bound for $k_0$. We have $k_0\ge D^{1/2-o(1)}$ and $e(X)=1-o(1)$ since the largest individual mass is $m^{-3+o(1)}$. Thus the number of groups at this level is at most $D^{3/2+o(1)}C_D$. By (8) and the sum $C_D$ there are $D^{3/2+o(1)}C_D$ groups with $c_X\ge D^{-3/2-o(1)}$, choosing the subpower factor sufficiently large compared with the preceding losses.

Among their centers take a maximal subset separated by at least $e^{-t/s}$ with $s=\lceil\log(2D)\rceil$. Assign each original group to a nearby selected center and apply (5) at depth $t/(2s)$. A center receiving $j$ groups costs at least $j^{3/2}D^{-3/2-o(1)}$ after merging. Use the ultrametric at finite places and $t\ge m^\rho$ at infinity to absorb constants in the radius. Thus $\sum j^{3/2}\le D^{3/2+o(1)} C_D$. By Hölder the number of selected centers is $K=D^{3/2+o(1)} C_D$. Retain just the original group of each selected center. We can now use $W$ in (4) and (5).

Pass to a limit of $\log D/\log m$. If the limit is less than two, the linear contribution in (8) is $o(D^{-3/2-\xi})$ for some fixed $\xi>0$. The first term of (7) contributes at most $D^{-3/2-\xi'+o(1)}$ to the second moment above $D^{-1/2+\xi'}$. The second moment below $D^{-1/2-\xi'}$ is at most $D^{-3/2-\xi'}$. Take $\xi'\downarrow0$ sufficiently slowly. The lower bound on $c_X$ now gives (3), using the first moment for the upper mass bound.

If the limit is two, a single line could account for a large second moment. Use instead the retained first moment from Section 2,
$$
                 \sum_{l\in L}\nu_l\beta_X(l)\ge\zeta a_X/10 .
$$
Each positive conditional mass is at least $m^{-1-o(1)}=D^{-1/2-o(1)}$. By (7) the first moment above $D^{-1/2+\xi'}$ is at most $D^{-1-2\xi'+o(1)}+m^{-1+o(1)}a_X\log D=o(a_X)$ with $\xi'\downarrow0$ sufficiently slowly. The remainder gives (3). Every chosen line is actually incident to the group. $\square$
