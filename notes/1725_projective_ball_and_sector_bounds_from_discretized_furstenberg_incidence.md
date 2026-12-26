# 1725　用离散 Furstenberg 定理排除射影关联律的低维临界尺度

2026-12-26 UTC · 手册第 2 问 · [上一精度界](1724_projective_ball_mass_by_a_quantile_recursion_and_local_incidence_conflicts.md#main) · [平衡权重](1551_two_probability_ranges_and_near_quadratic_logarithmic_spectral_dimension.md#main) · [同行与同点间距](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#main) · [English proof](#english)

<a id="main"></a>

## 1　单尺度增益

两侧有限标号位于实射影平面，容许重合。用单位代表 $P,L$，距离为秩一正交投影的算子范数距离，即夹角的正弦。概率 $\lambda$ 的边缘为 $\mu,\nu$，支撑满足 $|P^\top L|\le r$。令 $M(t)$ 为任一侧任意闭 $t$ 球的最大边缘质量。

**定理 1。** 固定 $0<d<2,\ 0<\eta<1/4$，沿 $r\to0$ 令 $x=r^d$。假定一致地有
$$
 \begin{split}
 M(t)&\le r^{-o(1)}t^d\quad(r\le t\le1),\\
 \lambda(A,B)&\le r^{-o(1)}\big((ab)^{2/3}+x^{1/2+\eta}(a+b)+x^{1+\eta}\big),
                 \qquad a=\mu(A),\quad b=\nu(B).                   \tag{1}
 \end{split}
$$
则对某个 $\epsilon(d,\eta)>0$，最终 $M(r)\le r^{d+\epsilon}$。另对任意固定 $C$ 和 $r\le u\le1$，
$$
 \nu\{L: |P_0^\top L|\le Cr,\ \operatorname{dist}(L,L_0)\le u\}
                      \le r^{-o(1)}(ru)^{d/2}.                     \tag{2}
$$
两侧可互换。这里 $r^{-o(1)}$ 可随估计改变。证明中 $A\lessapprox B$ 表示 $A\le r^{-o(1)}B$，反向用 $\gtrapprox$。

外部输入只用 [Orponen 与 Shmerkin，定理 1.3、定义 2.1、2.2、2.10](https://arxiv.org/pdf/2106.03338)。其所需形式如下。对 $0<s<1,\ s<t\le2$ 存在 $\epsilon_*>0$。在充分小的二进尺度 $\delta$，给定 $[0,1)^2$ 内一族非空 $\delta$ 方格，每格配一族与它相交的非空二进 $\delta$ 管。管是参数格 $(a,b)$ 中各直线 $Y=aX+b$ 的并，$-1\le a<1$。若任一边长 $R\in[\delta,1]$ 的二进方格占点格总数的比例至多 $\delta^{-\epsilon_*}R^t$，并且每个点格所配管族在参数平面满足相同条件、指数改成 $s$，则不同管总数至少 $\delta^{-2s-\epsilon_*}$。

## 2　窄带与扇区

取带 $|P_0^\top L|\le Cr$ 中任意线集 $B$，记 $y=\nu(B)$。取点壳 $t\le \operatorname{dist}(P,P_0)\le2t$，$r\le t\le1$。在 $P_0^\perp$ 中按投影方向模 $\pi$ 划扇区，角宽与 $r/t$ 同阶。每区直径 $O_C(r/t)$。壳上每点只可向 $O_C(1)$ 个区送质量，因为投影长至少 $t$ 且投影内积为 $O_C(r)$。

设每区的 $B$ 质量至多 $H\ge x^{1+\eta/2}$。合并整区至各组质量在 $[H,2H]$，至多一组偏小。设壳上可向 $B$ 送质量的点的总质量至多 $a_t$。各组的壳上邻域质量和为 $O_C(a_t)$。若组质量为 $b_j$，则 $\sum b_j^2\le2Hy$。逐组用 (1) 和 Hölder，壳的贡献至多
$$
 r^{-o(1)}\left(a_t^{2/3}(H y)^{1/3}
       +x^{1/2+\eta}(a_t+y)+x^{1+\eta}(1+y/H)\right).              \tag{3}
$$
求和只用 $O(\log(1/r))$ 个二进壳，含 $y$ 的线性小项可吸收。于是混合项对 $y$ 的上界给出 $\max_t a_t H_t^{1/2}$ 乘 $r^{-o(1)}$，其余项给出 $x^{1/2+\eta}\max_t a_t+x^{1+\eta}$ 乘同类损失。未由壳覆盖的部分单独计入。

先取 $a_t\lessapprox t^d,\ H_t=r^{-o(1)}(r/t)^d$，小于 $r$ 的内球直接计 $M(r)$，得全带 $y\lessapprox r^{d/2}$。同一证明在每个尺度 $q\in[r,1]$ 给出宽 $O(q)$ 的带质量 $\lessapprox q^{d/2}$，误差统一相对 $r$ 计。固定大宽度用平凡界。

现在 $B$ 再限于半径 $u$ 的球，可把球心改到 $B$ 中并加倍半径。取符号使邻近代表的欧氏距离至多正弦距离的 $\sqrt2$ 倍。若一点向 $B$ 送质量，则
$$
                  |P^\top L_0|\le O_C(r+u\operatorname{dist}(P,P_0))
$$
由展开 $(P-P_0)^\top(L-L_0)$ 得到。距离小于 $r/u$ 的点因而在宽 $O_C(r)$ 的带内，质量 $\lessapprox x^{1/2}$。对该部分与整个 $B$ 一次用 (1)，给 $y$ 的上界贡献 $\lessapprox x$，因 $(x^{1/2}y)^{2/3}$ 与 $y$ 平衡在 $y=x$。余下从 $t=r/u$ 开始分壳，用 $a_t\lessapprox (ut)^{d/2}$ 及原 $H_t$，于是 $a_t H_t^{1/2}\lessapprox(ru)^{d/2}$，线性项也满足此界。这证明 (2)。

最后令 $B$ 为全带中自身 $2r$ 球质量小于 $x^{1+\beta}$ 的线，固定 $0<\beta<\eta/2$。当 $t\ge x^{\beta/4}$，每区只需 $O_C(t^{-2})$ 个半径 $r$ 的球覆盖，凡有 $B$ 标号的球均被相应 $2r$ 球包含。故可用 $H_t=C' x^{1+\beta/2}$。当 $t<x^{\beta/4}$，原估计给 $a_t H_t^{1/2}\lessapprox x^{1/2}t^{d/2}$。连同内球及线性项，
$$
                      y\lessapprox x^{1/2+d\beta/8}.                 \tag{4}
$$

## 3　换边后产生许多大球

若增益结论不成立，抽取使 $M(r)\gtrapprox x$ 的序列即可，包括在假定损失与增益指数都趋零时取对角序列。取质量 $\gtrapprox x$ 的 $r$ 球，其内标号自身 $2r$ 球质量也 $\gtrapprox x$。称一批标号合格，若其自身 $2r$ 球质量一致 $\gtrapprox x$。

若某侧已有合格集质量 $\gtrapprox x^a$，$0\le a\le1$，对每个合格中心取其 $2r$ 球 $A$。邻居在宽 $O(r)$ 的带。对固定 $\beta$ 用 (4) 和 (1)，从 $A$ 送到自身 $2r$ 球质量低于 $x^{1+\beta}$ 的邻居的质量为 $o(\mu(A))$。确实 $\mu(A)\gtrapprox x$，混合项除以 $\mu(A)$ 至多 $r^{-o(1)}x^{d\beta/12}$，线性及常数项也趋零。令 $\beta\downarrow0$ 充分慢，仍一致成立。于是每个中心的带内都有质量 $\gtrapprox x^{1/2}$ 的对侧合格标号，再用一次 (1) 即得。

在原合格集取极大 $r$ 分离子集，各 $2r$ 球覆盖它且重叠有界。故这些球之并至少一半的流出质量进入对侧合格集。由 (1)，后者质量 $\gtrapprox x^{a/2}$。从 $a=1$ 起迭代任意固定 $k$ 次，并按需要交换点线。得到质量 $\gtrapprox x^{2^{-k}}$ 的合格点集，且每个这样的点有质量 $\gtrapprox x^{1/2}$ 的合格线在其宽 $O(r)$ 的带内。

## 4　离散化及矛盾

用 $s=d/2,\ t=d$ 取外部定理的 $\epsilon_*$，取 $k$ 使 $d\,2^{-k}<\epsilon_*/2$。用有限个正交坐标架覆盖所有近垂直对，使
$$
 X=1/2+P_1/P_3,\quad Y=1/2+P_2/P_3,\qquad
 a=-L_1/L_2,\quad b=(1-a)/2-L_3/L_2
$$
满足 $X,Y\in[1/4,3/4]$，$|a|\le1/2$，两个分母绝对值有固定正下界。对每个精确垂直对可使 $P,L$ 为第三、第二轴，由紧性可行。在每个点选保留最多合格线质量的架，再选保留最多点质量的架。两次只损失常数。点和线参数在该片均双 Lipschitz，带内 $|Y-aX-b|=O(r)$。

取二进 $\delta\in[r,2r)$。每个含所选合格点的 $\delta$ 格取一个代表。对代表的每条所选合格线，把截距调到 $Y-aX$，取新参数所在的 $\delta$ 格，得到确实通过代表的管。调幅为 $O(r)$。去掉重数。

点格数 $\gtrapprox x^{2^{-k}}/x$，因单格质量 $\lessapprox x$。边长 $R$ 的格内点格数 $\lessapprox R^d/x$，因代表的 $2r$ 球质量 $\gtrapprox x$，重叠有界且都在一个 $O(R)$ 球中。所有管总数 $\lessapprox 1/x$，因为逐个不同参数格取一条原合格线，其 $2r$ 球仍重叠有界，截距改动只增加常数倍。对每个点格，管数 $\gtrapprox x^{1/2}/x$，每个新参数格的原线质量 $\lessapprox x$。在边长 $R$ 的参数格内，所配管数 $\lessapprox(rR)^{d/2}/x$，由 (2) 应用于这些原线的 $2r$ 球之并，它们都在宽 $O(r)$ 的带与半径 $O(R)$ 的球之交中。

因此两种比例分别 $\lessapprox x^{-2^{-k}} R^d$ 与 $\lessapprox R^{d/2}$。外部定理迫使管总数至少 $\delta^{-d-\epsilon_*}$，矛盾。$\square$

---

<a id="english"></a>

# Ruling out low-dimensional critical scales for projective flags

Take a law $\lambda$ on pairs of finite label sets in the real projective plane with marginals $\mu,\nu$. Locations may coincide. Use unit representatives $P,L$ and the sine metric, the operator-norm distance of the rank-one projections. Suppose $|P^\top L|\le r$ on the support. Let $M(t)$ be the largest marginal mass of any closed ball of radius $t$ on either side.

**Theorem 1.** Fix $0<d<2,\ 0<\eta<1/4$. Put $x=r^d$ along a sequence $r\to0$. Suppose uniformly
$$
 \begin{split}
 M(t)&\le r^{-o(1)}t^d\quad(r\le t\le1),\\
 \lambda(A,B)&\le r^{-o(1)}\big((ab)^{2/3}+x^{1/2+\eta}(a+b)+x^{1+\eta}\big),
                 \qquad a=\mu(A),\quad b=\nu(B).                   \tag{1}
 \end{split}
$$
Then eventually $M(r)\le r^{d+\epsilon}$ for some $\epsilon(d,\eta)>0$. Also for any fixed $C$ and $r\le u\le1$,
$$
 \nu\{L: |P_0^\top L|\le Cr,\ \operatorname{dist}(L,L_0)\le u\}
                      \le r^{-o(1)}(ru)^{d/2},                     \tag{2}
$$
and dually. Write $\lessapprox$ for an upper bound up to $r^{-o(1)}$, changing from line to line.

Use [Orponen and Shmerkin, Theorem 1.3 and Definitions 2.1, 2.2, 2.10](https://arxiv.org/pdf/2106.03338). For $0<s<1,\ s<t\le2$ take $\epsilon_*>0$ from that theorem. At sufficiently small dyadic scale $\delta$ consider a nonempty family of $\delta$-squares in $[0,1)^2$, each with a nonempty family of dyadic $\delta$-tubes meeting it. Tubes are unions of lines $Y=aX+b$ from a parameter square with $-1\le a<1$. Suppose the fraction of the point squares in any dyadic square of side $R\in[\delta,1]$ is at most $\delta^{-\epsilon_*}R^t$, and for the tube family at each point square the analogous condition holds in parameter space with exponent $s$. There must be at least $\delta^{-2s-\epsilon_*}$ distinct tubes in all.

**Strips and sectors.** Take $B$ in the strip $|P_0^\top L|\le Cr$ with $y=\nu(B)$. On a shell $t\le\operatorname{dist}(P,P_0)\le2t$, $r\le t\le1$, consider sectors in the strip defined by angles modulo $\pi$ of projections to $P_0^\perp$, with widths comparable to $r/t$. Their diameters are $O_C(r/t)$. Each point of the shell can send mass to only $O_C(1)$ sectors since its projection has length at least $t$ and the projected inner product is $O_C(r)$.

Suppose each sector has $B$ mass at most $H\ge x^{1+\eta/2}$. Merge whole sectors to masses in $[H,2H]$ with at most one smaller group. If the shell neighbors of $B$ have total mass at most $a_t$, the sum of the shell neighbor masses of the groups is $O_C(a_t)$. The group masses $b_j$ have $\sum b_j^2\le 2Hy$. By (1) and Hölder the contribution from this shell is at most
$$
 r^{-o(1)}\left(a_t^{2/3}(Hy)^{1/3}
      +x^{1/2+\eta}(a_t+y)+x^{1+\eta}(1+y/H)\right).                 \tag{3}
$$
Sum over $O(\log(1/r))$ dyadic shells. Absorb the small linear terms in $y$. The mixed term then gives an upper bound contribution $\lessapprox\max_t a_t H_t^{1/2}$ to $y$, and the rest $\lessapprox x^{1/2+\eta}\max_t a_t+x^{1+\eta}$. Treat any unaccounted inner region separately.

First take $a_t\lessapprox t^d,\ H_t=r^{-o(1)}(r/t)^d$, charging the inner ball to $M(r)$. This gives $\lessapprox r^{d/2}$ for the entire strip. Repeating at every $q\in[r,1]$ bounds strips of width $O(q)$ by $r^{-o(1)}q^{d/2}$ uniformly, using the trivial bound for fixed large widths.

Restrict $B$ also to a ball of radius $u$. Recenter it in $B$ and double the radius. Choose signs so nearby representatives are within $\sqrt2$ times their sine distance. Expanding $(P-P_0)^\top(L-L_0)$ shows that each neighbor satisfies
$$
                   |P^\top L_0|\le O_C(r+u\operatorname{dist}(P,P_0)).
$$
Neighbors at distances below $r/u$ thus have mass $\lessapprox x^{1/2}$ by a strip bound. Use (1) once on them and all of $B$. Their contribution to the resulting upper bound for $y$ is $\lessapprox x$, since $(x^{1/2}y)^{2/3}$ balances $y$ at $x$. On shells starting at $r/u$ use $a_t\lessapprox(ut)^{d/2}$ and the original $H_t$. Thus $a_t H_t^{1/2}\lessapprox(ru)^{d/2}$, and the linear terms also suffice. This proves (2).

Finally take $B$ to be the lines in the strip with their own $2r$-ball mass below $x^{1+\beta}$, for fixed $0<\beta<\eta/2$. When $t\ge x^{\beta/4}$ cover each sector by $O_C(t^{-2})$ balls of radius $r$. Each meeting $B$ lies in a corresponding $2r$-ball. Use $H_t=C'x^{1+\beta/2}$. For smaller $t$ the first bounds give $a_t H_t^{1/2}\lessapprox x^{1/2}t^{d/2}$. Including the inner ball and linear terms,
$$
                          y\lessapprox x^{1/2+d\beta/8}.              \tag{4}
$$

**Many heavy centers.** If the asserted gain fails take a sequence with $M(r)\gtrapprox x$, using a diagonal sequence if both the hypothesis loss and the proposed gain exponent tend to zero. Call a set of labels eligible if each label has its own $2r$-ball mass uniformly $\gtrapprox x$. An $r$-ball of mass $\gtrapprox x$ supplies an initial eligible set.

Suppose an eligible set has mass $\gtrapprox x^a$, $0\le a\le1$. Take the $2r$-ball $A$ about each such point. Its neighbors are in a strip of width $O(r)$. By (4) and (1), mass from $A$ going to lines with their own $2r$-ball mass below $x^{1+\beta}$ is $o(\mu(A))$. Indeed $\mu(A)\gtrapprox x$, so the mixed term divided by $\mu(A)$ is $\lessapprox x^{d\beta/12}$, and the other terms also vanish. Let $\beta\downarrow0$ sufficiently slowly to retain this uniformly. By (1) each such strip now contains eligible lines of total mass $\gtrapprox x^{1/2}$.

Take a maximal $r$-separated subset of the eligible points. The $2r$-balls cover that set of eligible points with bounded overlap. At least half the outgoing mass of the union reaches the eligible lines. By (1) their mass is $\gtrapprox x^{a/2}$. Starting at $a=1$ iterate any fixed $k$ times. Interchange sides if necessary. We have eligible points of mass $\gtrapprox x^{2^{-k}}$ and, for each, eligible lines of mass $\gtrapprox x^{1/2}$ in its strip of width $O(r)$.

**Discretization.** Use $s=d/2,\ t=d$ in the cited theorem and take $k$ so $d\,2^{-k}<\epsilon_*/2$. Cover the near-orthogonal pairs by finitely many orthogonal frames in which
$$
 X=1/2+P_1/P_3,\quad Y=1/2+P_2/P_3,\qquad
 a=-L_1/L_2,\quad b=(1-a)/2-L_3/L_2
$$
have $X,Y\in[1/4,3/4]$, $|a|\le1/2$ and both denominators bounded away from zero. For an orthogonal pair we may take $P,L$ as axes three and two, so compactness suffices. At each point choose the frame retaining most eligible line mass and then the frame retaining most point mass. Both losses are bounded factors. Both coordinate maps are bi-Lipschitz on this patch and $|Y-aX-b|=O(r)$.

Take dyadic $\delta\in[r,2r)$ and one representative per occupied point square among the selected points. For each of its selected lines adjust the intercept to $Y-aX$, changing it by $O(r)$. The resulting parameter square gives a tube passing through the representative. Drop repetitions.

There are $\gtrapprox x^{2^{-k}}/x$ point squares since each has mass $\lessapprox x$. At most $\lessapprox R^d/x$ lie in a square of side $R$ by the bounded overlap of the representatives' $2r$-balls of mass $\gtrapprox x$ in an $O(R)$-ball. The total number of tubes is $\lessapprox1/x$ by the same packing with one original eligible line per resulting parameter square. Intercept adjustment increases overlap by a bounded factor. At each point square the tube count is $\gtrapprox x^{1/2}/x$ since each adjusted square comes from lines of total mass $\lessapprox x$. In a parameter square of side $R$ the count there is $\lessapprox(rR)^{d/2}/x$ by (2) applied to the original lines' $2r$-balls, contained in both a strip of width $O(r)$ and a ball of radius $O(R)$.

Thus the two proportions are $\lessapprox x^{-2^{-k}}R^d$ and $\lessapprox R^{d/2}$ respectively. The cited theorem forces at least $\delta^{-d-\epsilon_*}$ tubes, a contradiction. $\square$
