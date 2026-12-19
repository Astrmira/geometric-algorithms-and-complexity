# 681　非等距列的两斜率标记法

2026-12-19 · [English proof](#english) · [四指标等差列](293_four_direction_indices_in_planar_weak_nets.md#mark) · [数位的安排](682_four_fine_indices_on_a_shared_set_of_binary_positions.md#main) · [平面下界](684_planar_weak_nets_beyond_the_arithmetic_progression_bound.md#main)

<a id="main"></a>

## 1　模型与费用

在有限维实空间中取 $N$ 个不同标号点和 $D$ 个两两不平行的方向。每个方向 $v$ 取一批不同直线，每条列出
$$
                   p_0+t v,\quad t\in T_v\subset[0,1],
                      \qquad |T_v|=q
$$
这 $q$ 个标号点。$q$ 为偶数。同方向的列合起来至少覆盖 $\delta N$ 个标号，$\delta>0$。令 $g$ 为所有时刻表中最小的表内间距。假定
$$
  D\le q,\quad
  |T_v\cap I|\le q(|I|+\eta)
  \quad\text{对每个闭区间 }I,\qquad 0<\eta\le1 .                 \tag{1}
$$
下文只在少数方向上用第二项估计。方向依赖的时刻表和短区间计数采用 [Keller，§§2–3](https://hexagonmath.org/pdf/2612.03333v1#page=2) 的思路。这里两平面坐标均可有二次项，需同时控制横向速度与斜率。

给两个线性形式 $S,W$，两个齐次二次式 $Q_1,Q_2$，记
$$
 F=(S+\rho Q_1,W+\rho Q_2),\quad
 s_v=dF_1(p)v,\quad w_v=dF_2(p)v,\quad m_v=w_v/s_v,\quad
 E_v=Q_2(v)-m_vQ_1(v).
$$
要求对标号点的整个凸包和全部方向有 $s_v,E_v>0$。可先在 $\rho=0$ 验证带严格余量的有限组条件，再对 $(S,W)$ 作一般小扰动，最后取充分小的 $\rho>0$。

**引理 1。** 给任意实点 $p$ 在上述凸包内，任意实数 $U,V$ 和任意一组方向 $\mathcal A$ 满足
$$
                      0\le R_v=\frac{V-m_v U}{E_v}\le1 .          \tag{2}
$$
若总能删掉若干 $R_v<g^2/4$ 的方向，使余下的 $\mathcal B$ 满足
$$
           \sum_{v\in\mathcal B} \sqrt{R_v}\le C,\qquad
                              \eta|\mathcal B|\le C,              \tag{3}
$$
则在上面的一般投影与小弯曲下，每列每个半数子集像的凸包组成的族，其横截数至少为
$$
                       \frac{\delta ND}{2q\max(2,1+3C)}.          \tag{4}
$$
这里对最终映射要求 (2) 蕴含 (3) 及所述删除性质。

<a id="proof"></a>

## 2　公共源点及二阶矩

先使线性投影在标号点上单射，异向不平行，同方向的列落在不同直线上。三条不同方向的原线若不共点，还可要求其像也不共点。[293 §4](293_four_direction_indices_in_planar_weak_nets.md#concurrence) 的微分论证适用于任意有限直线表。具体地，若在一个投影开集中总共点，取交点的三原像 $p_i$ 和像线法向 $u_i$。对任意线性增量 $B$，对交点微分给 $u_i^\top y'=u_i^\top Bp_i$。三个法向的唯一关系各项非零，对 $B$ 的各列分别使用此关系，得三个 $p_i$ 的每个坐标都相等。排除的条件因此都是有限个非零多项式的零集。

线性阶段全列像线段中任何空的二重、三重交，在小弯曲后的全列像凸包间仍空。事实上只有有限组，且每个线段紧。保留点的单射性。任给刺点 $z$，只在全列像凸包含 $z$ 的列上标记。这样的列若至多两条，全标。否则其方向各异，原空间的整列线段全经过同一实点 $p$。这是因为线性阶段每个三元组相交，由上段和在线上的单射性还原，固定其中两线时原交点唯一。

写 $(U,V)=(z-F(p))/\rho$，在每条列上写 $p=p_0+t_0 v$。$t_0$ 可依列变化，介于该列最早与最晚的时刻之间。若 $z$ 是某些像点的凸组合，精确展开
$$
 F(p+\lambda v)=F(p)+\lambda(s_v,w_v)
                               +\rho\lambda^2(Q_1(v),Q_2(v))
$$
并用第二坐标减去第一坐标的 $m_v$ 倍，知 (2) 的 $R_v$ 是 $\lambda^2=(t-t_0)^2$ 的同一加权平均。因而 (2) 成立。标记 $|t-t_0|\le\sqrt{R_v}$ 的项就碰到每个这样的表示。删去的每条列至多一项，余下用 (1)、(3)，总计至多 $D+3Cq$。横截集在每列上的标记并必须超过 $q/2$ 项，否则未标记项中可选一个半数子集。列数至少 $\delta ND/q$，得 (4)。

<a id="two"></a>

## 3　两条参考列

对同一 $p,U,V$，若 $v_1,v_2\in\mathcal A$ 的斜率不同，令
$$
    B_v=\frac{\max\{|m_v-m_1|,|m_v-m_2|\}}{|m_1-m_2|}.
$$
将 $V-m_v U$ 按斜率作仿射插值，允许外推。由 (2)
$$
          R_v\le 2B_v\,\frac{\max(E_1,E_2)}{E_v}.                 \tag{5}
$$
参考列可在每组当前出现的方向中任意选。若组内按整数编号递增，任意 $a<b<c$ 满足 $B_c\le B$（取 $a,b$ 作参考），且 $E_a,E_b\le C_0 2^{b-c} E_c$，就有
$$
        \sum_{\text{组内出现的 }v}\sqrt{R_v}
                  \le 2+\sqrt{2BC_0}\sum_{j\ge1}2^{-j/2}.        \tag{6}
$$
取出现的前两个编号即可。证明只用三点间的斜率比，允许所有斜率同时加上极大的常数。

<a id="english"></a>

## English proof

Let $N$ distinct labels lie in a finite-dimensional real space. In each of $D\le q$ pairwise nonparallel directions $v$, distinct lines carry rows $p_0+tv$, $t\in T_v\subset[0,1]$, of even length $q$ covering at least $\delta N$ labels in total for that direction. Let $g$ be the smallest positive within-row spacing in time. Suppose every closed interval $I$ contains at most $q(|I|+\eta)$ times of any one row. The idea of using different time sets and counting times in short intervals comes from [Keller, §§2–3](https://hexagonmath.org/pdf/2612.03333v1#page=2).

For linear forms $S,W$ and homogeneous quadratics $Q_1,Q_2$ put $F=(S+\rho Q_1,W+\rho Q_2)$. At any point $p$ of the convex hull of the labels put $(s_v,w_v)=dF(p)v$, $m_v=w_v/s_v$ and $E_v=Q_2(v)-m_vQ_1(v)$. Require $s_v,E_v>0$. Strict inequalities at the linear stage can be preserved first by a generic small linear perturbation and then by sufficiently small $\rho>0$.

Suppose that for arbitrary $p$ as above and real $U,V$, from any set of directions satisfying
$$
                           0\le R_v=(V-m_vU)/E_v\le1
$$
we can delete some with $R_v<g^2/4$, leaving $\mathcal B$ with both $\sum_{\mathcal B}\sqrt{R_v}$ and $\eta|\mathcal B|$ at most $C$. We claim that the images of all half-rows, each replaced by its convex hull, require at least $\delta ND/(2q\max(2,1+3C))$ piercing points.

Take the linear map injective on labels, preserving distinct parallel lines and nonparallel directions, and creating no new concurrence of triples of distinct directions. For the last condition, if concurrence persists in an open set of maps, differentiate the intersection $y$ along an arbitrary increment $B$. With $u_i$ the image normals and $p_i$ the three preimages, $u_i^\top y'=u_i^\top Bp_i$. The unique dependence up to scale among the three normals has all coefficients nonzero. Varying one column of $B$ at a time shows that all three preimages agree in every coordinate. Thus finitely many nonzero polynomial exclusions suffice, as in [293 §4](293_four_direction_indices_in_planar_weak_nets.md#concurrence). By compactness, injectivity and all empty pair and triple intersections of projected row segments persist for the full row hulls at small positive $\rho$.

For a point $z$ mark only on rows whose full hulls contain it. With at most two such rows mark all their labels. Otherwise the directions are distinct and the source segments have a common real point $p$, by the triple condition, injectivity along lines and uniqueness of the intersection of a fixed pair. Set $(U,V)=(z-F(p))/\rho$. In any one row write $p=p_0+t_0v$. For a convex representation of $z$ on this row, the exact quadratic expansion at $p$ followed by subtracting $m_v$ times the first coordinate from the second shows that $R_v$ is the same weighted mean of $(t-t_0)^2$. It belongs to $[0,1]$. Marking all $|t-t_0|\le\sqrt{R_v}$ meets every such representation. Each deleted row costs at most one mark. The remaining rows cost at most $3Cq$ in total by the interval bound. The union of marks over a piercing set must exceed $q/2$ on each of at least $\delta ND/q$ rows. This proves the claim.

With two reference directions of different slopes, affine interpolation of $V-m_vU$, including extrapolation, gives
$$
 R_v\le 2B_v\max(E_1,E_2)/E_v,\qquad
 B_v=\frac{\max(|m_v-m_1|,|m_v-m_2|)}{|m_1-m_2|}.
$$
In an integer-indexed group, suppose every $a<b<c$ has $B_c\le B$ using $a,b$ and $\max(E_a,E_b)\le C_0 2^{b-c}E_c$. Use the first two present indices as references. The sum of square roots over present indices is at most $2+\sqrt{2BC_0}\sum_{j\ge1}2^{-j/2}$. This test is invariant under a common translation of slopes.
