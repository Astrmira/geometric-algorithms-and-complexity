# 1285　把精确降秩维数变成同一尺度的覆盖数，不损失幂次

2026-12-24 UTC · 手册第 2 问 · [梯度降秩集合](1284_a_rank_locus_for_spaces_of_affine_gradients_and_its_equality_case.md#bound) · [English proof](#english)

<a id="main"></a>

## 1　估计与核的方向无关

沿用 1284 的 $k,r,t,\mathcal H_k,K,W_p$。设 $\dim K\ge d_k-d_{t+1}+1$。用 $\sigma_r(W_p)$ 记从大到小的第 $r$ 个奇异值，不足补零。令
$$
             u=t\quad\text{或在 }\dim K>d_k-d_{t+1}+1
                                 \text{ 时取 }u=t-1 .
$$
给定固定有界闭盒 $P$，记 $N_\lambda(A)$ 为用半径 $\lambda$ 的欧氏球覆盖 $A$ 所需的最小个数。

**定理 1。** 对 $0<\lambda\le L\le1$，任意中心 $a$，一致有
$$
    N_\lambda\{p\in P\cap \overline B(a,L):\ \sigma_r(W_p)\le\lambda\}
                              \le C_{k,P}(L/\lambda)^u .            \tag{1}
$$
不要求核在不同精度保持不动。固定常数倍的半径与阈值变化只改变常数。

这里不能仅用一份固定的多项式零集距离界。那会把 $\lambda$ 换成某个小于一次的幂。关键在于把参数小球放大后，仿射梯度族仍是同一类空间，且维数不变。

<a id="cells"></a>

## 2　用有界斜率片逐层降维

下文的半代数集均来自固定的半代数族。可把规定次数与个数的多项式系数都看成参数。用到的基本事实是光滑柱状分解、参数放在前面时的逐纤维分解、半代数投影不升维和 $\dim(\overline A\setminus A)<\dim A$ 对非空集成立。参见 [Starchenko，命题 2.24、定理 3.6、断言 3.9、定理 5.10](https://www.fields.utoronto.ca/programs/scientific/08-09/o-minimal/geometry/Starchenko2.pdf)。

每个这样的集合可一致地分成有界多片。每片维数 $b>0$ 时，经坐标置换是开放域 $D\subset\mathbb R^b$ 上的 $C^1$ 图，图函数的导数范数有只依赖环境维数的界。这里不声称整个定义域凸。证明如下。

* 先取光滑胞腔。对每个 $b$ 维胞腔的切空间取一组坐标，使投影的 $b$ 阶子式绝对值最大。比较不依赖切基的选择，是半代数条件。按有限个选择分片。该投影在每一点局部可逆。用主子式解图的切向量，导数的每个坐标均为子式比，绝对值至多一。
* 对每个选择把所取坐标放在前面重新作光滑柱状分解。投影纤维离散，故半代数性使它有限，分解出的满维片在这些坐标上是图。低维片按维数归纳。参数始终放在所有空间坐标之前，导数、切空间也可逐纤维定义，故复杂度和片数有统一界。

这还给出一个覆盖事实。固定有界盒中的此类集合若维数至多 $b$，则可用 $O(\lambda^{-b})$ 个半径 $\lambda$ 的球覆盖。对 $b$ 归纳，有限集直接成立。图的定义域内距补集大于 $2\sqrt b\,\lambda$ 的点，用边长 $\lambda$ 的网格。每个有关小格都在域内，导数界给出像的直径 $O(\lambda)$。其余点沿最短路到补集，开线段仍在域内，导数界给出图上到该片 $\overline A\setminus A$ 的距离 $O(\lambda)$。用低维归纳，并把常数倍的球细分。每片的这一差集逐纤维仍属固定半代数族。

<a id="zoom"></a>

## 3　大于目标维数的片没有大内球

先取 $L=1$，只需考虑整盒。小奇异值集是固定半代数族，例如用 $K$ 的标准正交基作参数，并用特征值的有序多项式条件。该集闭。对其中任一维数 $b>u$ 的上述有界斜率图，定义域内球半径至多 $C\lambda$，常数与 $K$ 无关。

否则有一列半径 $l$ 的内球使 $l/\lambda\to\infty$。记其中心在图上的提升为 $p_0$。考虑变换
$$
            T(H,h)=\big(H,(h-Hp_0)/l\big),\qquad
            \widetilde K=T K .
$$
逆变换 $(H,g)\mapsto(H,lg+Hp_0)$ 的范数有一致上界，因为 $p_0$ 与 $l$ 有界。它保持 $H_{00}=0$。在 $p=p_0+l q$ 处有
$$
       W^{\widetilde K}_q=\frac1l W^K_{p_0+l q}\,(T|_K)^{-1},
       \qquad
       \sigma_r(W^{\widetilde K}_q)
                    \le (C/l)\sigma_r(W^K_{p_0+l q}).               \tag{2}
$$
第二式可用秩小于 $r$ 的最佳算子范数逼近立即得到。

通过子列，图用的坐标、核的维数都固定，放大后的核有一组收敛的标准正交基。对每个单位半径开球中的底坐标，取放大图上相应的点 $q$。沿从中心出发的线段用导数界，$\|q\|=O_k(1)$。逐个底坐标选取聚点，由 (2) 和奇异值连续性，它属于同一个极限核的精确降秩集合。因而这个降秩集合的坐标投影含 $b$ 维开球。与 [1284 定理 1](1284_a_rank_locus_for_spaces_of_affine_gradients_and_its_equality_case.md#bound) 矛盾。不同底坐标不必共用点的收敛子列，核的极限已经固定。

将所有维数 $>u$ 的片按第 2 节的最短路送到各片的低维边缘，距离 $O(\lambda)$。因为原集合闭，边缘仍在小奇异值集内，故可以重新分解并重复至多 $k$ 次。最后用第 2 节的覆盖事实，得到整盒 $O(\lambda^{-u})$ 的界。

对一般 $L$，交集非空时 $a$ 有界，用 $l=L,p_0=a$ 的同一变换及 (2)，在单位球上运用整盒界，再缩回去即可。若 $C\lambda/L\ge1$，只需常数个球。$\square$

<a id="fixed"></a>

## 4　固定投影若达不到取等维数，再省一个正幂

**推论 2。** 固定 $K$ 和盒 $P$。若 $Z_P=\{p\in P:\operatorname{rank}W_p<r\}$ 维数小于 $u$，则存在 $\alpha>0$，使整盒的 (1) 右端可用 $O_{K,P}(\lambda^{-u+\alpha})$。

空集时紧性给出奇异值正下界。否则小奇异值集合到 $Z_P$ 的最大距离 $b(\lambda)$ 是非负半代数函数，由紧性趋零。存在 $0<\alpha<1$ 使 $b(\lambda)=O(\lambda^\alpha)$。一个直接论证是函数图没有内部，消去量词后由有限个非零多项式的零集覆盖。乘起来再除去 $\lambda$ 的公因子得到 $F(\lambda,b)=0$，其中 $F(0,\cdot)$ 不恒为零。若其在零处的阶为 $m\ge1$，则对小 $\lambda$ 有 $b^m\le C|F(0,b)|\le C'\lambda$。

先以半径 $L=C''\lambda^\alpha$ 覆盖 $Z_P$，只需 $O(L^{-(u-1)})$ 个球。每个球加倍后用 (1)，合计 $O(L\lambda^{-u})$，即得结论。$\square$

<a id="english"></a>

## English proof

Use the notation of 1284. Suppose $\dim K\ge d_k-d_{t+1}+1$. Put $u=t$, or $u=t-1$ if the hypothesis is strict. For a fixed bounded closed box $P$ and $0<\lambda\le L\le1$, the subset of $P\cap\overline B(a,L)$ where the $r$-th largest singular value of $W_p$ is at most $\lambda$ has a cover by $O_{k,P}((L/\lambda)^u)$ balls of radius $\lambda$, uniformly in $K$ and $a$.

We use smooth semialgebraic cell decomposition with parameters first, dimension under projection, and the strict dimension drop for $\overline A\setminus A$ of a nonempty semialgebraic set. See [Starchenko, Proposition 2.24, Theorem 3.6, Claim 3.9 and Theorem 5.10](https://www.fields.utoronto.ca/programs/scientific/08-09/o-minimal/geometry/Starchenko2.pdf). Any fixed semialgebraic family admits partitions of its fibers into uniformly boundedly many graphs over open coordinate domains with uniformly bounded first derivatives, including points as zero-dimensional pieces. On each smooth cell select a maximal absolute coordinate minor on the tangent space. The projection is locally invertible and the derivatives of its graph have entries of magnitude at most one by Cramer's rule. Partition by this choice. Put the chosen coordinates first after the parameters and decompose again. Fibers over the chosen coordinates are discrete and semialgebraic, hence finite. Top-dimensional pieces are graphs and lower dimensions follow by induction.

In a bounded box, a set of dimension at most $b$ from such a family has covering number $O(\lambda^{-b})$. In the domain of each graph take cubes of side $\lambda$ meeting the part at distance greater than $2\sqrt b\,\lambda$ from the complement. They lie inside the domain and have image diameter $O(\lambda)$. For every remaining point take the shortest segment to the complement. The open segment stays in the domain, so the graph point is within $O(\lambda)$ of the lower-dimensional frontier. Apply induction to these frontiers. Constant enlargements of balls have bounded covering cost.

For the small singular value set on the whole box we claim that no such graph of dimension $b>u$ in it can have a domain ball of radius $l$ with arbitrarily large $l/\lambda$. Otherwise rescale about the point $p_0$ above the center, transforming the kernel as in (2). The inverse has bounded norm, giving the singular value inequality in (2) by approximation with maps of rank below $r$. On a subsequence the coordinate choice is fixed and orthonormal bases of the transformed kernels converge. Over each point of the open unit ball of base coordinates the rescaled graph points stay bounded by the derivative bound along the radius. Any limit point belongs to the exact rank locus of the fixed limiting kernel. The projection of this locus therefore contains a $b$-dimensional ball, contradicting 1284.

Consequently the pieces of dimension greater than $u$ can be moved to their lower-dimensional frontiers within distance $O(\lambda)$. The frontiers are in the same closed set. Iterate at most $k$ times and then apply the preceding covering estimate. This proves the whole-box bound. Rescale about $a$ by $L$ using (2) again to obtain the local assertion.

For fixed $K$, if the rank locus in $P$ has dimension below $u$, one saves a positive power in the whole-box bound. For an empty locus use compactness. Otherwise the maximal distance $b(\lambda)$ to the locus is semialgebraic and tends to zero. Its graph is covered by finitely many polynomial zero sets by quantifier elimination and empty interior. Multiply the polynomials and remove factors of $\lambda$, obtaining $F(\lambda,b)=0$ with $F(0,\cdot)$ nonzero. If its vanishing order at zero is $m$, then $b^m=O(|F(0,b)|)=O(\lambda)$. Cover the exact locus at radius $L=C\lambda^\alpha$ with $0<\alpha<1$ small enough. The local bound on doubled balls costs $O(L^{-(u-1)}(L/\lambda)^u)=O(\lambda^{-u+\alpha})$.
