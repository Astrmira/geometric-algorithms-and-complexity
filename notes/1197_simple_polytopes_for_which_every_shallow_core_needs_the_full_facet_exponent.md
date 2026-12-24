# 1197　即使按顶点均匀抽样，任意单个内体也可能需要完整的面数指数

2026-12-24 UTC · [内体条件](1196_the_core_facet_exponent_and_the_threshold_needed_for_flat_costs.md#condition) · [面数与顶点数](1183_counting_vertices_of_a_clipped_simple_polytope_by_old_faces_and_new_constraints.md#main) · [English proof](#english)

<a id="main"></a>

## 1　障碍

固定 $d\ge4$，$a=\lfloor d/2\rfloor$，$C>0$。有任意大的 $t$ 和满维简单凸多胞体 $P$，使顶点均匀概率 $\nu$ 满足如下性质。

**定理 1。** 每个满足
$$
     K\subseteq P,\qquad
     A\cap K=\varnothing\ \Longrightarrow\ \nu(A)\le C/t
                            \quad(A\text{ 为开半空间})            \tag{1}
$$
的闭凸多胞体 $K$ 至少有 $\Omega_{d,C}(t^a)$ 张面。可同时要求 $P$ 的面数 $h$ 和顶点数 $v$ 满足 $v\ge h^{a-\epsilon}$，其中 $\epsilon>0$ 任意预定。

这里允许 $K$ 添加任意新点，亦不限制它的顶点数。结论针对**单个**内体的面数。它不对填充所需的开穿越数给下界。

<a id="cyclic"></a>

## 2　一个极限体和局部点表

取矩曲线 $(z,z^2,\ldots,z^d)$ 上 $m$ 个严格递增参数的点 $p_i$，凸包记为 $Q$。有 $\Omega_d(m^a)$ 张面。若 $d=2a$，在互不交的连续对 $(1,2),(3,4),\ldots$ 中选 $a$ 对。以所选 $d$ 个参数为根的首一多项式在其余参数上严格为正，因为每一对根之间没有其他参数。若 $d=2a+1$，先取最左参数，再在余下参数中同样选择。把多项式读成仿射泛函，所选点仿射独立，遂给出不同的面。反向由 1190 式 (1) 的极体论证，面数为 $O_d(m^a)$。

再取同样的 $L$ 点凸包 $Z$，平移使原点在内部，点表记为 $z_j$。下设 $L\ge m^a$。对每个 $i$ 选泛函 $u_i$ 使它在 $Q$ 上唯一暴露 $p_i$。有符号 $\sigma_i=\pm1$，使 $\sigma_i Z$ 的至少一半面之外法向量 $w$ 满足 $\langle w,u_i\rangle\ge0$。因为关于原点反射将所有面法向量同时换号。

对足够小的 $\delta_i>0$，取
$$
                      n_{ij}=u_i+\delta_i\sigma_i z_j .
$$
所有 $n_{ij}$ 仍唯一暴露 $p_i$。并且 $N_i=\operatorname{conv}\{n_{ij}\}$ 有至少 $c_d L^a$ 张面的外法向量 $w$ 满足 $h_{N_i}(w)>0$，因为 $\sigma_i Z$ 含原点为内点。故
$$
                 \{y:\langle n_{ij},y\rangle\le1,\ j\le L\}
$$
有至少 $c_d L^a$ 个顶点。每张正支撑值的面给 $y=w/h_{N_i}(w)$，面上的仿射独立点因支撑不经过原点而线性独立。这些顶点都是简单的，矩曲线上任意 $d+1$ 个不同点仿射独立。

<a id="cluster"></a>

## 3　把大量简单顶点集中到每个原顶点附近

固定 $m,L$。把 $Q$ 的每道原面不等式按单位法向向外放松 $\sqrt{\rho}$，再对每个 $i$ 加上
$$
                       \langle n_{ij},x-p_i\rangle\le\rho
                                      \quad(1\le j\le L).
$$
所得体趋于 $Q$。对第 2 节每个固定 $y$，$p_i+\rho y$ 在同组内是简单顶点。其他组在 $p_i$ 处有严格余量，旧面放松量远大于 $O(\rho)$，故充分小的 $\rho>0$ 下所有这些顶点同时保留。不同组的紧面不会在体中相遇，否则取极限得到 $Q$ 中一个点同时等于两个不同的 $p_i$。让全部约束在更小量级上一般扰动，保持上述简单顶点、各组紧面之间的分离以及收敛，得到简单体 $P_\rho$。

每个顶点只可能用旧面及至多一组新约束。只留旧面及第 $i$ 组时，体仍有界，且面数至多 $O_d(m^a)+L$。可同时令这些有限子系统简单。按 1183 式 (1)，每个子系统只产生 $O_d(L^a)$ 个顶点。故
$$
           c_d m L^a\le v(P_\rho)\le C_d m L^a,
                   \qquad h(P_\rho)\le C_d m L .                 \tag{2}
$$
在每一 $p_i$ 的任意固定小邻域中，充分靠后至少有全部顶点的 $c'_d/m$。令 $L$ 是 $m$ 足够大的固定次幂，即由 (2) 得到 $v\ge h^{a-\epsilon}$。

<a id="force"></a>

## 4　内体不能漏掉任何一簇

取 $t=\lceil(2C/c'_d+1)m\rceil$。若沿 $\rho\downarrow0$ 有内体 $K_\rho$ 满足 (1)，则每个 $p_i$ 都必须由 $K_\rho$ 中的点逼近。确实，用 $u_i$ 的开上半空间使其在 $Q$ 中只圈到 $p_i$ 的任意小邻域，同时仍以严格余量包含 $p_i$。由第 3 节它的质量大于 $C/t$。于是 $K_\rho$ 必进入该开半空间。再由 $K_\rho\subseteq P_\rho\to Q$，得到 $K_\rho\to Q$。

在 $Q$ 的一个固定内点取极。充分靠后内体含有以该点为心的一只固定小球，故极体也收敛。$Q$ 的每张面对应极体的一个顶点，取暴露泛函可见逼近极体中须有相应不同顶点。故充分靠后 $K_\rho$ 的面数至少为 $Q$ 的面数。反证取列即知对所有合格内体同时如此。由 $t=\Theta_{d,C}(m)$ 得结论。$\square$

<a id="gates"></a>

## 5　两张旧面版本

在维数 $d-1\ge4$ 做上述构造再乘区间，指定两个端面为旧面。所得简单体的全部顶点都在旧面上。上述各簇在两个端面各占原来质量的一半，令 $t$ 的系数再乘二即可。极限体为 $Q\times[0,1]$，同一极体论证给出
$$
                 \Omega_{d,C}(t^{\lfloor(d-1)/2\rfloor})
$$
的内体面数下界。六维中这仍为二次，正好排除了 1196 第 3 节所需的严格次二次统一代换。但两端面互不相交，在这只体上没有所需二维截面。不能据此排除利用具体测试截面的改进方法。

<a id="english"></a>

## English proof

Let $Q$ be a cyclic polytope on $m$ points. The adjacent-pairs polynomial gives $\Omega_d(m^{\lfloor d/2\rfloor})$ facets. Near each vertex $p_i$ take $L$ normals in its strict normal cone. Use a translated small copy of a cyclic polytope on $L$ points as these normals, reflecting it if needed so at least half its facets have positive support. The associated unit halfspaces have $\Omega_d(L^{\lfloor d/2\rfloor})$ simple vertices.

Relax the old walls by $\sqrt\rho$ and add these local inequalities at offset $\rho$ from their respective vertices. The local vertices persist and no two different groups of new constraints can be active together. A generic smaller perturbation yields a simple polytope satisfying (2). Each cluster has uniform vertex mass $\Omega_d(1/m)$. For $t$ a sufficiently large constant times $m$, any admissible core must approach every original vertex and hence converge to $Q$. Polarity forces at least as many facets as $Q$ for sufficiently close approximations. Taking a product with an interval gives the two-gate version. This obstructs a universal reduction of the core facet exponent alone.
