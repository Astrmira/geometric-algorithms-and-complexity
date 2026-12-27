# 1816　用同一个平面深度装填量从两侧估计弱网

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [方向记录](1663_one_distribution_controlling_angular_overlap_and_all_inscribed_quadrilaterals.md#main) · [保留有序行](1817_carrying_depth_through_ordered_row_sampling.md#main) · [有限核验](../experiments/handbook_20261223/depth_packing_and_ordered_sampling.py) · [English proof](#english)

<a id="main"></a>

在一个平面标号表 $P$ 上，对非空子表 $T$ 及任意平面点 $z$ 令
$$
 d_T(z)=\min_{H\ni z}|H\cap T|,
$$
其中 $H$ 取闭半平面，重合的标号分别计数。等价地，这是要让剩余凸包避开 $z$ 所需删除的最少标号数。一个方向删去 $H$ 内全部标号，另一个方向将剩余有限凸包与 $z$ 严格分离。空凸包按空集计。

## 1　有限线性规划

令 $\tau(P,k)$ 为刺中所有 $k$ 元子表凸包所需的最少点数。允许在平面任意位置放点。定义
$$
 D(P,k)=\max_{\lambda_T\ge0}\left\{\sum_{|T|=k}\lambda_T:
                 \sum_{|T|=k}\lambda_T d_T(z)\le k
                              \quad(z\in\mathbb R^2)\right\}.
$$
**定理 1。** 对 $1\le k\le |P|$，记 $D=D(P,k)$，则
$$
 \boxed{\quad D/2\le\tau(P,\lceil k/2\rceil),\qquad
          \tau(P,k)\le C D\log^3(2D).\quad}                         \tag{1}
$$
右边的证明对任意非空有限行族也适用，只要求命中每行凸包。左边要允许每行中**所有**至少一半大小的子表。更一般地，行长至少 $m$，有 $J$ 行，若
$\sup_z\sum_i d_{T_i}(z)\le B$，则
$$
                   \tau(P,\lceil m/2\rceil)\ge Jm/(2B).             \tag{2}
$$

**证明。** 对一个网 $Y$，在每行中对每个 $z\in Y$ 分别取最优删除集，再删其并。若余下至少一半，这些点的凸包避开整个网。故每行在 $Y$ 上的深度和大于行长的一半。带权相加即得第一条和 (2)。

所有深度向量只有有限多种，可逐个取代表。对偶给出平面上的有限支撑正测度 $\nu$，总质量 $D\ge1$，每行有 $\int d_T\,d\nu\ge k$。令 $\mu=\nu/D$。下面只用
$$
                       \int (d_T/k)\,d\mu\ge1/D.                     \tag{3}
$$
对 $s=\lceil\log_2(2D)\rceil$，深度比例低于 $2^{-s}$ 的贡献至多 $1/(2D)$。把其余部分放入 $j=0,\ldots,s$ 的档 $[2^{-j},2^{1-j})$。对某个 $j$，
$$
                \mu\{d_T\ge k2^{-j}\}\ge 2^j/(4D(s+1)).
$$
在 $T$ 内取大小 $O(2^j(j+1))$ 的闭半平面强 $2^{-j}$ 网。其凸包包含整个上式深度区域，否则严格分离会给出漏掉的重半平面。剖分这个凸包，在 $\operatorname{conv}T$ 中得到一个 $\mu$ 质量至少 $c/(D\log^2(2D))$ 的闭三角形，允许线段与点。对 $\mu$ 统一取三角形强网即得第二条。两次强网只用固定 VC 维的 $O(\delta^{-1}\log(2/\delta))$ 界。$\square$

**有限化。** 所有平面点的约束可只查输入位置及由两条不平行输入点对直线给出的交点。事实上
$$
 \{z:d_T(z)\ge b\}=\bigcap_{|A|\le b-1,\ A\subseteq T}
                                     \operatorname{conv}(T\setminus A)
                              \qquad (b\ge1).
$$
对给定 $z$ 保持各行在它处的正深度下限，取所得非空紧交集的一个极点。每个参与凸包的边和退化线段都在输入点对直线上，孤立顶点本身是输入位置。若极点不在输入位置，就有至少两条不平行的边线在那里相交，否则可沿同一方向小幅双向移动。极点处各深度均不减少。此论证对任意删项后的子表仍用原来这份有限清单。

## 2　集中在原标号上的情形可交给较小参数

记 $F(R)$ 为有限支撑平面概率的最坏弱 $1/R$ 网大小。给有限多个非空 $t$ 元行 $T_i$，各行放在一个紧凸集 $Q_i\supseteq\operatorname{conv}T_i$ 中。每个行内标号 $p$ 还可指定一个任意平面位置 $z_{ip}$。令 $W\ge1,\ R\ge A\ge2$。

**定理 2。** 或者全部 $Q_i$ 有不超过
$$
                   F(R/A)+C W\log^3(2W)                            \tag{4}
$$
个刺点，或者有权 $\lambda_i\ge0$，$W/2\le\sum_i\lambda_i\le W$，同时满足
$$
\begin{aligned}
 &\sum_i\lambda_i d_{T_i}(z)\le t &&(z\in\mathbb R^2),\\
 &\sum_{i:p\in T_i}\lambda_i\le 2AW/R &&(p\in P),\\
 &\sum_j\lambda_j\#\{p\in T_j:z_{jp}\in B\}\le2t
           &&(\lambda_i>0,\ B\subseteq Q_i).
\end{aligned}                                                       \tag{5}
$$
末行取闭凸四边形，含退化情形。第二行按标号而非位置计。

**证明。** 对指定位置上的任意概率 $\rho$，令 $g_i(\rho)$ 是 $Q_i$ 内四边形能取得的最大质量。先用 $O(W\log(2W))$ 个点命中所有 $g_i\ge1/W$ 的凸集。只对剩余行，按 (5) 前两组约束最大化权和。若最优值小于 $W$，对偶给出测度 $\nu$ 和原标号上的非负权 $b_p$，满足
$$
 t\|\nu\|+(2AW/R)\sum_p b_p<W,\qquad
             \int d_{T_i}\,d\nu+\sum_{p\in T_i} b_p\ge1.
$$
收到至少 $1/2$ 标号权的行，用归一化的 $b$ 和 $F(R/A)$ 命中，因为总权小于 $R/(2A)$。剩下的行对 $2t\nu$ 满足定理 1 的对偶条件，总质量小于 $2W$。由 (3) 以后的证明可得 (4)。空族直接略去。

若 (4) 失败，则对每个 $\rho$ 都可取一份权 $\eta$ 满足 (5) 前两组约束、总量 $W$ 且 $\eta\cdot g(\rho)\le1$。这些等总量的权（暂不加点积条件）组成非空紧凸集 $K$。照 [1663](1663_one_distribution_controlling_angular_overlap_and_all_inscribed_quadrilaterals.md#main) 令
$$
  \rho_\eta=(Wt)^{-1}\sum_j\eta_j\sum_{p\in T_j}\delta_{z_{jp}}.
$$
由有限迹，$g$ 连续。取 $\eta\mapsto\operatorname{proj}_K(\eta-g(\rho_\eta))$ 的布劳威尔不动点 $\lambda$。投影条件给出 $\lambda\cdot g(\rho_\lambda)\le\eta\cdot g(\rho_\lambda)$ 对每个 $\eta\in K$ 成立，故左端至多一。清零所有 $g_i(\rho_\lambda)>2/W$ 的权，至多损失一半，得到 (5)。$\square$

定理 1 不含先验的幂次选择。定理 2 另外给出抽样需要的逐标号限制和有序行需要的平移限制。任何单个深度小的构型只有在行数和底表大小合适时才有下界意义。

---

<a id="english"></a>

# A two-sided depth packing test for planar weak nets

The halfspace depth $d_T(z)$ of a planar point in a finite labelled row is the minimum number of entries in a closed halfplane containing $z$. Multiplicities count. Strict separation identifies it with the minimum number to delete to make the remaining hull miss $z$.

**Theorem 1.** Write $\tau(P,k)$ for the transversal number of the hulls of all $k$-subsets of the labels of $P$. Let $D$ be the maximum total nonnegative weight on these rows subject to $\sum_T\lambda_T d_T(z)\le k$ everywhere. For $1\le k\le |P|$,
$$
             D/2\le\tau(P,\lceil k/2\rceil),\qquad
             \tau(P,k)\le C D\log^3(2D).
$$
In particular, for $J$ rows of length at least $m$ with total depth everywhere at most $B$, we have $\tau(P,\lceil m/2\rceil)\ge Jm/(2B)$.

*Proof.* For each net point delete an optimal set from one row. The union of these deletions must leave fewer than half the row, since its hull misses the whole net. Sum the depth costs over the rows.

For the upper bound, depth vectors take only finitely many values. Linear programming duality gives a probability $\mu$ with $\int (d_T/k)\,d\mu\ge1/D$ on every row. This works for any nonempty family of rows of common length. Set $s=\lceil\log_2(2D)\rceil$. The part below $2^{-s}$ contributes at most $1/(2D)$. One of the bins $[2^{-j},2^{1-j})$, $0\le j\le s$, gives $\mu\{d_T\ge k2^{-j}\}\ge2^j/(4D(s+1))$. A strong halfplane $2^{-j}$-net of $O(2^j(j+1))$ entries of $T$ has a hull containing this depth region by separation. Triangulation, allowing degeneracies, gives a triangle inside the row hull of mass at least $c/(D\log^2(2D))$. A single strong triangle net for $\mu$ suffices. Both strong nets use the bounded VC dimension bound. $\square$

It suffices to impose the constraints at input sites and at intersections of two nonparallel lines determined by pairs of input sites. Indeed the region of depth at least $b\ge1$ is the intersection of all hulls after deleting up to $b-1$ labels. At a given point impose all its positive row depths as lower bounds. An extreme point of the nonempty compact intersection is a site or lies on two nonparallel input lines, since otherwise it could move both ways along a common edge direction. All depths there are at least as large. This same finite list works after arbitrary row deletions and restrictions.

**Theorem 2.** Let $F(R)$ denote the worst weak $1/R$-net size for finitely supported planar probabilities. Take finitely many rows of size $t\ge1$ with hulls contained in compact convex sets $Q_i$ and arbitrary marks $z_{ip}$ for their entries. For $R\ge A\ge2$ and $W\ge1$, either the sets $Q_i$ admit a transversal of size at most $F(R/A)+C W\log^3(2W)$, or there are nonnegative weights of total in $[W/2,W]$ such that
$$
 \sum_i\lambda_i d_{T_i}(z)\le t,\qquad
 \sum_{i:p\in T_i}\lambda_i\le 2AW/R,\qquad
 \sum_j\lambda_j\#\{p\in T_j:z_{jp}\in B\}\le2t.
$$
These hold respectively at all planar points, at all original labels, and for all closed convex quadrilaterals $B\subseteq Q_i$ of positive-weight rows, allowing degeneracies.

*Proof.* For any probability $\rho$ on the marks let $g_i(\rho)$ be the maximum mass of such a quadrilateral in $Q_i$. Stab all sets with $g_i\ge1/W$ by a strong quadrilateral net of size $O(W\log(2W))$. Maximize the total row weight on the remaining sets under the first two constraints. If the optimum is less than $W$, duality gives a measure $\nu$ and nonnegative label weights $b_p$ with
$$
 t\|\nu\|+(2AW/R)\sum b_p<W,\qquad
 \int d_{T_i}\,d\nu+\sum_{p\in T_i}b_p\ge1.
$$
Normalize the label weights to stab all rows receiving at least $1/2$ from them at cost $F(R/A)$. The other rows have a feasible depth dual $2t\nu$ of mass below $2W$, so Theorem 1 supplies the rest of the transversal. Empty classes require no points.

If this alternative fails, for each $\rho$ there is a weight vector $\eta$ of total $W$ satisfying the first two constraints with $\eta\cdot g(\rho)\le1$. Let $K$ be the compact convex set of these feasible vectors without the dot product constraint. Put $\rho_\eta=(Wt)^{-1}\sum_j\eta_j\sum_{p\in T_j}\delta_{z_{jp}}$. As in [1663](1663_one_distribution_controlling_angular_overlap_and_all_inscribed_quadrilaterals.md#english), take a Brouwer fixed point $\lambda$ of $\eta\mapsto\operatorname{proj}_K(\eta-g(\rho_\eta))$. There are finitely many traces, so this map is continuous. Projection gives $\lambda\cdot g(\rho_\lambda)\le\eta\cdot g(\rho_\lambda)$ for all $\eta\in K$, hence the left side is at most one. Zeroing weights with $g_i(\rho_\lambda)>2/W$ loses at most half the mass and gives the third constraint. $\square$
