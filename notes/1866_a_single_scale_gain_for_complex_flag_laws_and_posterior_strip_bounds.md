# 1866　复射影关联律的单尺度增益与观测过程中所有复标架的带界

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [实尺度](1725_projective_ball_and_sector_bounds_from_discretized_furstenberg_incidence.md#main) · [复关联计数](1865_near_projective_planes_in_complex_space_and_nonconcentration_in_every_star.md#main) · [后验](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#main) · [有限核验](../experiments/handbook_20261223/complex_projection_and_frame_checks.py) · [English proof](#english)

<a id="main"></a>

## 1　复型和实型都适用

给定一列有限标号上的概率 $\lambda$，点、线法向为三维复单位列 $P,L$，边缘 $\mu,\nu$。用射影正弦距离，$M(t)$ 为两边缘任意 $t$ 球的最大质量。令 $r\downarrow0$，假设旗支撑上 $|P^*L|\le r$。固定 $0<d<2,\ 0<\eta<1/4$，$x=r^d$。用 $\lessapprox$ 吸收 $r^{-o(1)}$。假设对全部尺度和标号矩形一致有
$$
    M(t)\lessapprox t^d\quad(r\le t\le1),\qquad
    \lambda(A,B)\lessapprox (ab)^{2/3}+x^{1/2+\eta}(a+b)+x^{1+\eta},
                         \qquad a=\mu(A),\ b=\nu(B).                \tag{1}
$$

**定理 1。** 存在 $\epsilon(d,\eta)>0$ 使最终 $M(r)\le r^{d+\epsilon}$。另外对每个固定 $C$，每个 $r\le u\le1$ 都有
$$
           \nu\{L:|P_0^*L|\le Cr,\ d(L,L_0)\le u\}
                         \lessapprox (ru)^{d/2},                    \tag{2}
$$
这里 $d(L,L_0)$ 表距离，$P_0,L_0$ 为任意单位列。两边缘可互换。允许标号重合。

**证明第一步。** 重做 [1725 第 2 节](1725_projective_ball_and_sector_bounds_from_discretized_furstenberg_incidence.md#main) 的扇区估计。把 $B$ 限在宽 $Cr$ 的带内，质量 $y$。在 $P_0^\perp$ 的复射影直线上按投影分扇区，用间距 $r/t$ 的极大网，其中 $[t,2t]$ 是点到 $P_0$ 的壳。在壳上的点投影长度至少 $t$，与邻线的投影内积模为 $O_C(r)$。复二维空间中垂直方向唯一，故该点仅可达 $O_C(1)$ 个扇区。每区的原法向直径为 $O_C(r/t)$。

若每区的 $B$ 质量至多 $H_t\ge x^{1+\eta/2}$，将整区合并至质量在 $[H_t,2H_t]$，末组可较小。令 $a_t$ 为壳中全部可达点质量的上界。各组的点邻域总质量为 $O_C(a_t)$，组质量平方和至多 $2H_t y$。由 (1) 和 Hölder，壳贡献至多
$$
           \lessapprox a_t^{2/3}(H_t y)^{1/3}
                    +x^{1/2+\eta}(a_t+y)+x^{1+\eta}(1+y/H_t).       \tag{3}
$$
二进求和后含 $y$ 的线性项可吸收，其余给 $y$ 的界为
$\lessapprox\max_t(a_t H_t^{1/2}+x^{1/2+\eta}a_t+x^{1+\eta})$，另加壳外贡献的常数倍。取 $a_t\lessapprox t^d,\ H_t=r^{-o(1)}(r/t)^d$，内球贡献至多 $\lessapprox x$，得到全带界 $y\lessapprox r^{d/2}$。对 $q\in[r,1]$ 的全带也有 $\lessapprox q^{d/2}$，把尺度和 $x$ 一起换大即可，损失仍按 $r$ 计。

再限于半径 $u$ 的球。将球心改在 $B$ 内并加倍半径。用单位相位取最近代表，展开 $(P-P_0)^*(L-L_0)$，可达点必满足 $|P^*L_0|=O_C(r+u\,d(P,P_0))$。距离小于 $r/u$ 者在全带内，质量 $\lessapprox x^{1/2}$。对它们与 $B$ 整体用 (1)，贡献 $\lessapprox (x^{1/2}y)^{2/3}+x^{1/2+\eta}(x^{1/2}+y)+x^{1+\eta}$，吸收后给 $y$ 的界 $\lessapprox x$。余下壳用 $a_t\lessapprox(ut)^{d/2}$ 及原 $H_t$，得到 (2)。

<a id="heavy"></a>

## 2　由一只大球得到两侧许多大球

固定 $0<\beta<\eta/2$。在全带内只取自身 $2r$ 球质量小于 $x^{1+\beta}$ 的法向。对 $t\ge x^{\beta/8}$，每区用 $O_C(t^{-4})$ 个 $r$ 球就能覆盖，因为 $\mathbb{CP}^2$ 局部实维四，可用最大模分量归一的三个有界坐标片。每个含所取法向的球都在相应 $2r$ 球内。因此可取 $H_t=C' x^{1+\beta/2}$。更小的 $t$ 用原 $H_t$，此时 $a_t H_t^{1/2}\lessapprox x^{1/2}t^{d/2}$。代回 (3) 得这部分法向总质量
$$
                               \lessapprox x^{1/2+d\beta/16}.       \tag{4}
$$
内球和误差项也满足此界。

反设沿序列 $M(r)\gtrapprox x$。若没有统一的 $\epsilon$，对输入的次幂损失和结论的增益取同时趋零的对角序列即可。称一批标号为重，若自身 $2r$ 球质量一致 $\gtrapprox x$。有一侧至少 $\gtrapprox x$ 质量的重标号。对每个重标号将其 $2r$ 球作为 $A$，其中标号的邻居在以该中心定义的宽 $3r$ 带内。由 (4)、(1)，流向上述轻法向的质量为 $o(\mu(A))$，混合项除以 $\mu(A)$ 至多 $\lessapprox x^{d\beta/24}$。让 $\beta$ 充分慢地趋零，仍有同一小量结论，故有 $\gtrapprox x^{1/2}$ 质量的对侧重标号在带内。

若一侧重集质量 $\gtrapprox x^a,\ 0\le a\le1$，取它的极大 $r$ 分离网。对应 $2r$ 球覆盖且重叠有界，由定维装球即知。于是它们的并至少一半的流出质量落入对侧重集，(1) 给后者质量 $\gtrapprox x^{a/2}$。如 [1725 第 3 节](1725_projective_ball_and_sector_bounds_from_discretized_furstenberg_incidence.md#main)，迭代任意固定次，再沿子列让次数充分慢增加，得到一批重中心，质量 $\gtrapprox1$，每个带有对侧重标号质量 $\gtrapprox x^{1/2}$。这里 $\gtrapprox1$ 只指次幂下界。

对这些中心取极大 $r$ 分离子集，并对所用对侧重标号也取极大 $r$ 分离子集。每侧至多 $\lessapprox x^{-1}$ 项，由 $2r$ 球重叠有界及重的定义。第一侧至少 $\gtrapprox x^{-1}$ 项，每个带加宽到 $O(r)$ 后至少有 $\gtrapprox x^{-1/2}$ 个对侧代表，由 $M(r)$ 的上界。将这两批代表中满足该加宽带条件的对全部连边。在任一星中，取半径 $u\ge r$ 的球内的邻居。它们的 $2r$ 球仍在宽 $O(r)$ 的带与半径 $O(u)$ 的球内，重叠有界。因此由 (2)，两种星都有
$$
                \#\{\text{这些邻居}\}\lessapprox (ru)^{d/2}/x .
$$
令 $s=d/2,\ n=r^{-s}$，就得到两侧 $\lessapprox n^2$ 项、$\gtrapprox n^3$ 面旗、星上至多 $\lessapprox n u^s$ 个邻居的表，违反 [1865](1865_near_projective_planes_in_complex_space_and_nonconcentration_in_every_star.md#main)。这证明定理 1。$\square$

<a id="strips"></a>

## 3　还原为全部检查点的带界

**推论 2。** 对 [1858](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#main) 的好检查点及 [1862](1862_joint_flag_entropy_at_arbitrarily_split_polynomial_resolutions.md#main) 的固定初始权，所有实或复画法在点平衡或两侧共同平衡下，都有某个固定 $b>0$ 使两侧满足
$$
                  \Pr(|u^*x|\le t)\le C t^{1/2}
                  \qquad(\|u\|=1,\quad m^{-b}\le t\le1).          \tag{5}
$$

**证明。** [1858 第 3 节](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#main) 给出实均匀的酉像或复均匀两种极限。前者的复球质量也至多 $1-\sqrt{1-t^2}$ 于小半径。确实去掉酉变换，将复球心写作 $a+ib$，调整相位使 $a\perp b,\ |a|\ge|b|$。对实单位列 $x$，若 $|x^*(a+ib)|^2\ge1-t^2>1/2$，则沿 $a$ 的归一分量平方必须至少 $1-t^2$，由两个正交分量平方的加权平均得到。后者球质量为 $t^4$，可用三个独立复高斯归一得到。

取 $d=3/2,\eta=1/8$。按 1858 第 4 节从上往下找首次违反 $M(t)\le t^d$ 的尺度，保留到 $m^{-\kappa/20}$，初始权可取更小的固定幂次。若有违反，取接近违反半径上确界的 $r$，使所有两倍以上的小尺度均已满足。由极限 $r\to0$，且 $M(t)\lessapprox t^d$ 于所有 $t\ge r$。矩形边缘乘积 $ab\ge x^4$ 时，指数 $2/3-o(1)$ 在此只损失 $r^{-o(1)}$，更小时则混合项可吸收到 $x^{1+\eta}$。加法误差至多 $r^{20}$ 或初始权相应小量。定理 1 排除违反。

最后对任意趋零的所用尺度 $t$，在定理 1 取 $r=t,\ u=1$ 得整带质量至多 $t^{3/4-o(1)}$，从而有 (5)。复带内的方向有两维，此处直接用带估计。$\square$

---

<a id="english"></a>

# A single-scale gain for complex projective incidences and strip bounds throughout observation

## 1. Both real and complex types are allowed

Consider a sequence of probability laws $\lambda$ on finite pairs of labels, with three-dimensional complex unit point and normal columns $P,L$ and marginals $\mu,\nu$. Use projective sine distance and write $M(t)$ for the maximum mass of any $t$-ball on either side. Let $r\downarrow0$ and suppose $|P^*L|\le r$ on the support. Fix $0<d<2,\ 0<\eta<1/4$, put $x=r^d$ and absorb $r^{-o(1)}$ in $\lessapprox$. Assume uniformly for all scales and label rectangles
$$
    M(t)\lessapprox t^d\quad(r\le t\le1),\qquad
    \lambda(A,B)\lessapprox (ab)^{2/3}+x^{1/2+\eta}(a+b)+x^{1+\eta},
                         \qquad a=\mu(A),\ b=\nu(B).                \tag{1}
$$

**Theorem 1.** For some $\epsilon(d,\eta)>0$ eventually $M(r)\le r^{d+\epsilon}$. Moreover for each fixed $C$ and all $r\le u\le1$,
$$
           \nu\{L:|P_0^*L|\le Cr,\ d(L,L_0)\le u\}
                           \lessapprox (ru)^{d/2},                  \tag{2}
$$
where $d(L,L_0)$ denotes distance and $P_0,L_0$ are any unit columns. The sides are interchangeable. Labels can coincide geometrically.

**First step.** Repeat the sector argument of [Note 1725, Section 2](1725_projective_ball_and_sector_bounds_from_discretized_furstenberg_incidence.md#english). Restrict $B$ to a strip of width $Cr$ and denote its mass by $y$. For the point shell at distances $[t,2t]$ from $P_0$, partition the projected normals in the complex projective line of $P_0^\perp$ by a maximal $(r/t)$-net. Points in the shell project to length at least $t$, with inner product of modulus $O_C(r)$ against a projected neighbor. In complex dimension two the perpendicular direction is unique. Thus each such point reaches $O_C(1)$ sectors. The original normals in each sector have diameter $O_C(r/t)$.

If each sector has $B$-mass at most $H_t\ge x^{1+\eta/2}$, combine whole sectors to groups of masses in $[H_t,2H_t]$ with one possibly smaller remainder. Let $a_t$ bound the mass of all reachable points in the shell. Point neighborhoods of groups have total mass $O_C(a_t)$, while group masses have sum of squares at most $2H_ty$. By (1) and Hölder the shell contributes
$$
           \lessapprox a_t^{2/3}(H_t y)^{1/3}
                    +x^{1/2+\eta}(a_t+y)+x^{1+\eta}(1+y/H_t).       \tag{3}
$$
After dyadic summation absorb the linear terms in $y$. The rest bound $y$ by $\lessapprox\max_t(a_t H_t^{1/2}+x^{1/2+\eta}a_t+x^{1+\eta})$ plus a constant multiple of contributions outside the shells. Use $a_t\lessapprox t^d,\ H_t=r^{-o(1)}(r/t)^d$ and at most $\lessapprox x$ for the inner ball to obtain the full strip bound $y\lessapprox r^{d/2}$. The full strip at any $q\in[r,1]$ similarly has mass $\lessapprox q^{d/2}$ by increasing both the scale and $x$, with losses still relative to $r$.

Further restrict to a ball of radius $u$. Move the center into $B$ and double the radius. Choose nearest representatives by phases. Expanding $(P-P_0)^*(L-L_0)$ shows that reachable points have $|P^*L_0|=O_C(r+u\,d(P,P_0))$. Those at distance below $r/u$ are in a full strip of mass $\lessapprox x^{1/2}$. Apply (1) to them and $B$ together. The contribution $\lessapprox(x^{1/2}y)^{2/3}+x^{1/2+\eta}(x^{1/2}+y)+x^{1+\eta}$ gives $\lessapprox x$ in the bound for $y$ after absorption. On remaining shells use $a_t\lessapprox(ut)^{d/2}$ and the original $H_t$, obtaining (2).

## 2. Many large balls on both sides from one

Fix $0<\beta<\eta/2$. Inside the full strip keep only normals whose own $2r$-ball has mass below $x^{1+\beta}$. For $t\ge x^{\beta/8}$ each sector is covered by $O_C(t^{-4})$ balls of radius $r$ since $\mathbb{CP}^2$ has real dimension four in the three bounded charts normalizing a largest component. Each covering ball containing a retained normal lies in its $2r$-ball. Thus use $H_t=C'x^{1+\beta/2}$. At smaller $t$ use the original $H_t$, with $a_t H_t^{1/2}\lessapprox x^{1/2} t^{d/2}$. By (3) the mass of these normals is
$$
                               \lessapprox x^{1/2+d\beta/16}.       \tag{4}
$$
The inner ball and errors also satisfy this bound.

Suppose along a sequence that $M(r)\gtrapprox x$. Failure of uniform $\epsilon$ gives such a sequence by diagonalizing the input losses and conclusion gains to zero. Call a collection of labels heavy if their own $2r$-balls have mass uniformly $\gtrapprox x$. One side has heavy labels of mass at least $\gtrapprox x$. Use the $2r$-ball at each such label as $A$. Its neighbors lie in the corresponding strip of width $3r$. By (4) and (1), flow to the light normals above is $o(\mu(A))$, with mixed term divided by $\mu(A)$ at most $\lessapprox x^{d\beta/24}$. Let $\beta$ go to zero sufficiently slowly to retain this conclusion. Thus there are heavy labels of the opposite side of mass $\gtrapprox x^{1/2}$ in the strip.

Given a heavy set of mass $\gtrapprox x^a,\ 0\le a\le1$, take a maximal $r$-separated net in it. The corresponding $2r$-balls cover with bounded overlap by fixed-dimensional packing. Hence at least half the flow from their union reaches the other heavy set. By (1) this set has mass $\gtrapprox x^{a/2}$. As in [Note 1725, Section 3](1725_projective_ball_and_sector_bounds_from_discretized_furstenberg_incidence.md#english), iterate any fixed number of times, then increase the number sufficiently slowly along a subsequence. This gives heavy centers of mass $\gtrapprox1$, each with opposite heavy mass $\gtrapprox x^{1/2}$ in its strip. Here $\gtrapprox1$ denotes only a subpower lower bound.

Take maximal $r$-separated subsets of these centers and of the opposite heavy labels used. Each side has at most $\lessapprox x^{-1}$ members by bounded overlap of $2r$-balls and heaviness. The first side has at least $\gtrapprox x^{-1}$ members and each strip widened to $O(r)$ contains at least $\gtrapprox x^{-1/2}$ opposite representatives by the upper bound on $M(r)$. Join all pairs of representatives satisfying this widened strip condition. Take neighbors of any vertex in a ball of radius $u\ge r$. Their $2r$-balls lie in a strip of width $O(r)$ intersected with a ball of radius $O(u)$, with bounded overlap. By (2) on both kinds of stars,
$$
             \#\{\text{such neighbors}\}\lessapprox(ru)^{d/2}/x .
$$
With $s=d/2,\ n=r^{-s}$ this gives $\lessapprox n^2$ labels on either side, $\gtrapprox n^3$ flags and at most $\lessapprox nu^s$ neighbors per star in such a ball. This contradicts [Note 1865](1865_near_projective_planes_in_complex_space_and_nonconcentration_in_every_star.md#english), proving Theorem 1. $\square$

## 3. Strip bounds at every checkpoint

**Corollary 2.** At the good checkpoints of [Note 1858](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#english) and for the fixed initial weights of [Note 1862](1862_joint_flag_entropy_at_arbitrarily_split_polynomial_resolutions.md#english), all real or complex drawings in point or simultaneous balance satisfy on both sides, for some fixed $b>0$,
$$
                  \Pr(|u^*x|\le t)\le C t^{1/2}
                   \qquad(\|u\|=1,\quad m^{-b}\le t\le1).         \tag{5}
$$

**Proof.** [Note 1858, Section 3](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#english) gives a unitary image of the real uniform law or the complex uniform law in the limit. For the former a small complex ball has mass at most $1-\sqrt{1-t^2}$. Undo the unitary and write the center as $a+ib$ with phase chosen so $a\perp b,\ |a|\ge |b|$. If a real unit $x$ has $|x^*(a+ib)|^2\ge1-t^2>1/2$, then its squared component in the unit direction of $a$ is at least $1-t^2$, by the weighted average of the two orthogonal squared components. For the complex law the ball mass is $t^4$ by normalizing three independent complex Gaussians.

Take $d=3/2,\eta=1/8$. As in Note 1858, Section 4 look from above for the first violation of $M(t)\le t^d$ down to $m^{-\kappa/20}$, with a sufficiently small fixed exponent for the initial weights. Choose a violation near the supremum of violating radii so all small scales at least twice as large already satisfy the bound. By the limit $r\to0$, and $M(t)\lessapprox t^d$ for all $t\ge r$. For marginal product $ab\ge x^4$ the exponent $2/3-o(1)$ costs only $r^{-o(1)}$ here, and for smaller products absorb the mixed term into $x^{1+\eta}$. The additive error is at most $r^{20}$ or the corresponding small quantity for the initial weights. Theorem 1 rules out a violation.

Finally, for any allowed scale $t$ tending to zero, take $r=t,\ u=1$ in Theorem 1. The full strip mass is at most $t^{3/4-o(1)}$, giving (5). The directions in a complex strip have two real dimensions, so we used the strip estimate directly. $\square$
