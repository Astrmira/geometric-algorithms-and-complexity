# 1836　复平面点线关联的矩形界只允许全维密度和可数个实型分量

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [同线两次读取](972_entropy_of_two_separated_draws_from_the_same_real_line.md#main) · [平移论证](973_pairwise_absolute_continuity_for_additive_triples_on_the_real_line.md#main) · [实关联密度](974_diffuse_real_flags_at_the_critical_rectangle_exponent_have_density.md#main) · [尖锐情形的分类](1837_the_sharp_complex_flag_inequality_and_classification_of_diffuse_limits.md#main) · [English proof](#english)

<a id="main"></a>

## 1　允许集合估计中有任意有限常数

在复射影平面中，旗标为点及过它的一条复射影直线。设旗标概率 $\lambda$ 的两边缘 $\mu,\nu$ 均无原子，对一切 Borel 集满足
$$
              \lambda(A\times B)\le C\big(\mu(A)\nu(B)\big)^{2/3},
                       \qquad C<\infty .                            \tag{1}
$$
称通常实射影平面经复射影变换所得的点集为一个实型，它的直线集由同一变换给出。实型的旗标空间有自然的三维光滑测度类，复旗标空间有六维光滑测度类。

**定理。** $\lambda$ 可分解为一份对六维光滑测度绝对连续的测度，和至多可数份分别对某个实型的三维光滑测度绝对连续的测度。不同的非零分量在点侧也互相奇异，在直线侧也互相奇异。若 (1) 中 $C=1$，至多有一个非零分量。

这里仅用矩形界。把常数一的函数不等式加进来，才能按 [1837](1837_the_sharp_complex_flag_inequality_and_classification_of_diffuse_limits.md#main) 进一步确定密度。

## 2　两次取点和三条参考线

写 $\mu_L,\nu_P$ 为条件律。它们几乎处处均无原子。事实上若将点侧分成每格质量至多 $\eta$ 的有限分划，令 $a=\mu(A)$，对 $B=\{L:\mu_L(A)\ge t\}$ 用 (1) 得
$$
             \nu(B)\le C^3 a^2/t^3 .
$$
对各格加总得至多 $C^3\eta/t^3$，让 $\eta\to0$ 即排除质量不小于 $t$ 的条件原子。直线侧同理。因两条不同直线只有一个交点，$\mu$ 在每条固定复直线上为零。对偶地 $\nu$ 在每个固定点的线束上为零。

我们会限制到给定的正质量边集。先在其中交替删除当前边缘相对于原边缘密度小于 $\epsilon$ 的顶点。每侧的总删除量至多 $\epsilon$，因为每个顶点只删一次。可数次取交后由从上连续性得到两侧密度下界，故重新归一仍有常数有限的 (1)。取 $\epsilon$ 足够小便有正质量。后面这一节的字母表示删选后的概率。

各侧选一个实连续读数使其边缘无原子。例如在秩一投影的实分量中取随机线性式，先看两个独立样本再用 Fubini。用 [972 引理 2](972_entropy_of_two_separated_draws_from_the_same_real_line.md#trim) 的删点法，可再限于正概率部分，使两端的这些读数在几乎每个条件律中，任意长 $h$ 的区间质量小于 $1/6$，$h>0$ 固定。这里所用条件读数无原子由前段的分划法同样得到。具体可先删去条件律中长 $2h$ 的开区间质量超过 $1/40$ 的顶点，两端共损失小于 $1/8$，再交替删保留邻居质量低于原条件质量 $1/4$ 的顶点，两端再各损失至多 $1/4$。

给定 $L$，可联合取两点，各有律 $\mu_L$，两读数差至少 $h$，对条件乘积有有界密度。按读数分六个等概率块，均匀选起始块，独立在它和隔一块的块内取点，块号循环即可。给定 $P$ 有对偶取法。这些取法，或任意有同样分离和有界密度的取法，满足
$$
       \mathcal L(P_1,P_2)\ll\mu\otimes\mu,\qquad
                          \mathcal L(L_1,L_2)\ll\nu\otimes\nu.        \tag{2}
$$
符号 $\ll$ 在本篇表示绝对连续。以下核对 [972](972_entropy_of_two_separated_draws_from_the_same_real_line.md#pair) 在复数上的这一步。对秩一投影的实分量用网格 $2^{-j}$ 分箱，点和线的熵为 $p_j,q_j$，用二进对数。给定一格 $A$，在前述 $\nu(B)$ 界中取 $t=u\sqrt a$ 再代回 (1)，在给定点落入 $A$ 后，$\mu_L(A)/\sqrt a$ 超过 $u$ 的概率至多 $C^3/u^2$。积分对数正部得到
$$
                      H(P_j\mid L)\ge p_j/2-O(1).
$$
两个分离点确定的直线在此紧集上是光滑的，故从两点格子可知直线格子至多有常数种选择。给定直线，条件互信息被密度界的对数控制。因此两点格子的联合熵至少为 $q_j+2H(P_j\mid L)-O(1)\ge q_j+p_j-O(1)$。对偶同理，两边互信息之和有界。对成对格子的任意并，若联合概率为 $a'$、独立概率为 $b'$，互信息至少为 $a'\log(1/b')-1$。对紧集作外逼近即得 (2)。

照 [974 第 3 节](974_diffuse_real_flags_at_the_critical_rectangle_exponent_have_density.md#triple) 取三条参考线。先取 $L\sim\nu$，再随机轮换条件六块，分别在第一、三、五块独立取 $P_1,P_2,P_3$。给定这些资料，在各 $\nu_{P_i}$ 的六块中，独立从与 $L$ 相对的块取 $M_i$。每个 $(P_i,M_i)$ 都有律 $\lambda$。任意两个 $P_i$ 满足 (2)，每对 $L,M_i$ 也满足 (2)。对互异 $i,j,k$ 有
$$
      \mathcal L(P_i,M_i,P_j,M_j,M_k)\ll\lambda\otimes\lambda\otimes\nu.
                                                                         \tag{3}
$$
前四项由两点律及每次取线的有界密度得到。给定 $L,P_i,P_j$，第三点的律被 $6\mu_L$ 支配，前两条参考线不改变这个条件律。因此第三参考线的律被六倍的 $\mathcal L(M_k\mid L)$ 支配，后者对几乎所有 $L$ 绝对连续于 $\nu$。按截面积分即得 (3)。

于是三参考线的律绝对连续于 $\nu^{\otimes3}$，几乎必互异且不共点。给定几乎每个参考三元组，每个条件点对的律绝对连续于 $\mu_{M_i}\otimes\mu_{M_j}$，因而也绝对连续于实际的两个条件边缘之积。后一断言可将乘积限制到各实际边缘的密度为正处，在那里两种乘积等价。这个理由也适用于再限于任意正条件概率事件。

<a id="sum"></a>

## 3　复加法的奇异部分

**引理。** 设 $X+Y=Z$ 在 $\mathbb C$ 中成立，三边缘无原子，每对的律绝对连续于两边缘之积。若其中一份边缘有非零的面积奇异部分，则可限于一个正概率事件，使三者分别落在三条平行的实仿射直线上。

**证明。** 交换变量及变号后设 $Y$ 有奇异部分，先限制到 $Y$ 落在某一面积零集上。用 [973](973_pairwise_absolute_continuity_for_additive_triples_on_the_real_line.md#shifts) 的全变差论证。以 $d$ 表示集合概率差的上确界，以 $\tau_h$ 表示平移。给定 $X=x$ 后 $Y,Z$ 的律 $\alpha_x,\beta_x$ 在一个正概率紧集 $D$ 上按全变差连续，$\beta_x=\tau_x\alpha_x$，且 $\alpha_x$ 的像直径小于 $0.01$。确实由二元绝对连续性，截面密度是取值于可分 $L^1$ 的可测函数，用 Lusin 定理再缩小一次。现在条件于 $X\in D$。

对这一新律，在 $Y$ 概率大于 $0.99$ 的紧集 $E$ 上令 $X,Z$ 关于 $Y=y$ 的条件律 $\gamma_y,\delta_y$ 同样连续，恒有 $\gamma_y(D)=1,\ \delta_y=\tau_y\gamma_y$。对 $E$ 中相距充分近的 $y,y'$，
$$
 d(\tau_{y-y'}\gamma_y,\gamma_y)
        \le d(\delta_y,\delta_{y'})+d(\gamma_{y'},\gamma_y)<1.
$$
故 $E-E$ 中所有充分小的差都属于 $D-D$。选 $x_0\in D$ 使 $\alpha=\alpha_{x_0}$ 集中在上述零集且 $\alpha(E)>0.99$。若 $h=x-x'$，$x,x'\in D$，
$$
 d(\tau_h\alpha,\alpha)
       \le 2d(\alpha,\alpha_x)+d(\beta_x,\beta_{x'})+d(\alpha_x,\alpha_{x'}).
$$
故对某个 $\epsilon>0$，所有 $h\in (E-E)\cap B(0,\epsilon)$ 都有 $d(\tau_h\alpha,\alpha)<0.05$。两个这样的差之和的平移距离小于 $0.1$，所以该和仍在 $E-E$ 中。

闭集 $E-E$ 有非零差趋于零，取极限方向。沿趋零序列取整数倍，直至将要走出球，再取闭包，得到过零的一整段直线。若有任意小的差不在该直线上，减去它们在该线上的投影可得趋零的非零垂直差。重复即有两段正交直线，故有一只开球包含在 $E-E$ 中。此时对这只小球中的平移取平均，得到与 $\alpha$ 全变差距离至多 $0.05$ 的面积绝对连续测度，矛盾。因此所有充分小的差共线。用有限个小球盖住 $E$，其中正概率的一块落在一条实直线上。

限制到这一块。把 $X,Z$ 投影到该线的垂直方向，它们相差常数，联合律仍绝对连续于边缘之积。一张平移图在乘积测度下的质量只来自两边原子配对。故可再取正概率固定这一对投影，证明完毕。$\square$

<a id="circles"></a>

## 4　变化的极点排除螺线和不经过极点的圆

若点在给定直线上的条件律并非几乎处处面积绝对连续，就有一份正质量边集，在几乎每条直线的截面面积为零。这可对 $d\nu(L)$ 乘线上均匀面积作 Lebesgue 分解得到。先限制到这份边集，再作第 2 节。于是几乎每条参考线上的条件点律仍面积奇异。

固定合格的三条参考线 $M_1,M_2,M_3$，换到坐标三边。条件三点可写成
$$
                    (0,1,t_1),\quad(t_2,0,1),\quad(1,t_3,0)
$$
且 $t_j\ne0,\infty$，因为顶点是零质量的。每个 $t_j$ 是本线上把与另两线的交点分别送到零、无穷的射影坐标。三点共线给出 $t_1t_2t_3=-1$。取可测的复对数分支，按三个对数之和的离散取值再限于正概率事件。经平移和变号就是第 3 节的加法。分支局部可用可数个光滑图及整数倍 $2\pi\mathrm i$ 的平移覆盖，保留面积零集和无原子性。由 (3) 和引理，三条线各有一条如下曲线对 $\mu_{M_j}$ 有正质量，
$$
                    t_j=\exp(b_j+c_j t),\qquad t\in\mathbb R,
                                     \quad c_j\ne0 .               \tag{4}
$$

固定一条 $M$ 及其无原子的 $\mu_M$。另两条线按独立 $\nu$ 取时，在 $M$ 上的两个交点独立且无原子。以下把它们称为 (4) 的两个极点，指所用射影坐标的零点和无穷点。

* 若 $\operatorname{Re}c$ 和 $\operatorname{Im}c$ 均不为零，不同无序极点对给出的两条曲线只在至多可数个点相交。否则由实解析性它们有共同开弧。这里可将参数轴盖以可数个紧区间，先在两段内取得聚点。在第一份坐标 $z=\exp(b+ct)$ 中，第二条曲线的切向由无穷小分式线性变换 $A+Bz+Dz^2$ 给出，在共同弧上与 $cz$ 的比为实数。于是 $\alpha e^{-ct}+\beta+\gamma e^{ct}$ 在一段上为实。指数 $c,-c,\bar c,-\bar c$ 两两不同，线性无关性给出 $\alpha=\gamma=0$。故第二个向量场的两零点也为零和无穷，其极点对相同。这样可有正质量的极点对至多可数，独立取的两个交点几乎必避开。
* 若 $c$ 为纯虚，曲线是广义圆，在所用坐标中为 $|z|=\text{常数}$。广义圆指射影实直线在复分式线性变换下的像。不同圆至多交于两点，故可有正质量的圆至多可数。给定其中一个圆和第一个极点，第二个极点唯一。它是关于该圆的反射像，在 $|z|=r$ 坐标中反射为 $z\mapsto r^2/\bar z$。因此此种极点对也为零概率。

可以不对上述曲线作可测编号。用极点选择坐标时在有限个坐标图中按次序选取。对于每种被排除的方向类型，在复对数坐标中独立抽三点，检查它们是否相异且共一条该类实直线。此事件有正条件概率当且仅当该类中有一条正质量直线，反向可先固定两点。完整的指数曲线在单支对数下只需可数条平移直线。因此排除事件可测，可用 Fubini，再由 (3) 传到实际三元组。

剩下 $c$ 为实数。此时每条曲线都在一条经过两个极点的广义圆内。**于是正 $\nu^{\otimes3}$ 测度的三元组在每条参考线上都有正质量的圆，同时通过和其余两条线的交点。**

<a id="real"></a>

## 5　两条带圆的线确定实型

从 $\nu$ 取一条线，再从其 $\mu_M$ 独立取三点来标记它们确定的广义圆。任何正质量圆被选中的条件概率为正。取三次独立的这种带标记直线，由第 4 节，以正概率每个两线交点都落在两线各自所标的圆上。固定一对相容的带标记直线，使仍有正概率的第三条线相容且三线不共点。

将前两条线送到两个坐标轴，共同交点送到原点。两条圆都过原点，可分别用固定原点的分式线性变换送到实轴。两次变换可同时由一个平面射影变换实现。在共同点为 $[0:0:1]$ 的坐标中取
$$
                    [x:y:z]\longmapsto[ax:by:cx+dy+z],
                                  \qquad ab\ne0 .
$$
第三条线经过两个不同实点，必为此实型的直线。故原来的直线边缘在同一实型上有正质量。

在任何固定实型上，属于该型的点和属于该型的线之间没有向外的正质量边。确实，非实线至多含一个实点，非实点至多经过一条实线，再用条件无原子性。因此该实型给出一块无跨边的分量，归一后仍有常数有限的 (1)。在实坐标中用 [974](974_diffuse_real_flags_at_the_critical_rectangle_exponent_have_density.md#main)，它对实旗标光滑测度绝对连续。不同实型的点集交叠在各自面积下为零。否则交叠中可选出四点标架，任一把标准标架送到这个标架的变换把标准实型送到同一实型，因为在每一边都能用实变换选标架。对偶同理。故非零的此类分量至多可数。

取掉全部这些分量后若还有正质量，则剩余两向条件律都几乎处处在复直线和复线束上面积绝对连续，否则由第 2 至 5 节或其对偶又有实型分量。在仿射图中从 $P_0=(x_0,y_0)$ 依次抽一条线、线上一点、过新点的一条线。给定起点后三次参数 $(s,x_1,s_1)$ 在 $\mathbb C^3$ 中有面积乘积密度，末旗标为
$$
                   (x_1,y_0+s(x_1-x_0),s_1).
$$
实雅可比绝对值为 $|x_1-x_0|^2$，几乎必非零。末旗标的律就是余下分量，故为六维绝对连续。最后若 $C=1$，任一实型分量的正质量 $a$ 都满足 $a\le a^{4/3}$，只有 $a=1$。$\square$

---

<a id="english"></a>
# A rectangle bound on complex flags permits only full-dimensional density and countably many real forms

## 1. Statement

Let $\lambda$ be a probability on incident point-line pairs in the complex projective plane. Assume both marginals $\mu,\nu$ are diffuse and for all Borel sets
$$
                 \lambda(A\times B)\le C(\mu(A)\nu(B))^{2/3},
                             \qquad C<\infty .                      \tag{1}
$$
A real form is the image of the usual real projective plane by a complex projectivity, with lines transported by the same map. Its flags have a smooth measure class of real dimension three. The complex flags have a smooth measure class of dimension six.

**Theorem.** The law $\lambda$ is the sum of a measure absolutely continuous in dimension six and at most countably many measures each absolutely continuous on the flags of a real form in dimension three. The nonzero components are mutually singular on the point side and also on the line side. If $C=1$ there is at most one nonzero component.

Only rectangles are used here. The sharp function inequality allows the further determination of the density in [Note 1837](1837_the_sharp_complex_flag_inequality_and_classification_of_diffuse_limits.md#english).

## 2. Two draws and three reference lines

Write $\mu_L,\nu_P$ for the conditional laws. Both are almost surely diffuse. For a finite partition of the point space into cells of mass at most $\eta$, let $a=\mu(A)$ for one cell. Apply (1) to $B=\{L:\mu_L(A)\ge t\}$ to get
$$
                    \nu(B)\le C^3 a^2/t^3 .
$$
Summing over the cells gives at most $C^3\eta/t^3$. Send $\eta$ to zero to exclude conditional atoms of mass at least $t$. The dual argument applies to lines. As two distinct lines meet at just one point, $\mu$ gives every fixed complex line measure zero. Dually $\nu$ gives every fixed pencil measure zero.

We will restrict to a prescribed positive-measure edge set. Within it alternately delete vertices of current marginal density less than $\epsilon$ relative to the original marginal. This costs at most $\epsilon$ on each side because a vertex is deleted only once. Take the intersection after countably many steps. By continuity from above the lower bounds hold, so (1) holds with finite constant on renormalization. Choose $\epsilon$ small enough to retain positive mass. The notation in this section refers to the resulting probability.

Choose a continuous real reading on each side with diffuse marginal, for instance a generic linear functional of the real entries of the rank-one projection. This follows by considering two independent samples and using Fubini. As in [Note 972, Lemma 2](972_entropy_of_two_separated_draws_from_the_same_real_line.md#english), we may further restrict to a positive part so that every interval of length $h$ has mass less than $1/6$ for almost every conditional law of these readings on both sides, with some fixed $h>0$. Conditional diffuseness of the readings follows by the same partition proof. First delete vertices with conditional mass above $1/40$ in an open interval of length $2h$, losing less than $1/8$ in total. Then alternately delete those retaining less than $1/4$ of their old neighbor mass, losing at most another $1/4$ on each side.

Given $L$ we may draw two points, both of law $\mu_L$, with reading gap at least $h$ and bounded joint density relative to the conditional product. Partition by quantiles into six equal blocks, choose a uniform cyclic starting block and sample independently in this block and the one two steps later. Use the dual procedure given $P$. These choices, and any with the same separation and density bounds, give
$$
        \mathcal L(P_1,P_2)\ll\mu\otimes\mu,\qquad
                         \mathcal L(L_1,L_2)\ll\nu\otimes\nu.        \tag{2}
$$
Here $\ll$ means absolute continuity. We detail the transfer of [Note 972](972_entropy_of_two_separated_draws_from_the_same_real_line.md#english) to the complex setting. Bin the real entries of the projections on a mesh $2^{-j}$ and denote the two entropies by $p_j,q_j$, in bits. In the bound for $\nu(B)$ take $t=u\sqrt a$ and apply (1) again. Given that the point is in $A$, the probability of $\mu_L(A)/\sqrt a\ge u$ is at most $C^3/u^2$. Integrating the positive log gives
$$
                        H(P_j\mid L)\ge p_j/2-O(1).
$$
The line through two separated points depends smoothly on them on this compact set. Hence the two point cells determine the line cell up to a bounded number of choices. Conditional on the line, mutual information is bounded by the log density bound. The joint entropy of the two point cells is therefore at least $q_j+2H(P_j\mid L)-O(1)\ge q_j+p_j-O(1)$. The dual estimate bounds the sum of the two mutual informations. For any union of pairs of cells, with joint probability $a'$ and independent probability $b'$, mutual information is at least $a'\log(1/b')-1$. Approximating compact sets from outside gives (2).

Take three reference lines as in [Note 974, Section 3](974_diffuse_real_flags_at_the_critical_rectangle_exponent_have_density.md#english). Sample $L\sim\nu$, rotate the conditional six blocks randomly and sample $P_1,P_2,P_3$ independently from the first, third and fifth blocks. Given these data take $M_i$ independently from the block opposite $L$ in the six blocks of $\nu_{P_i}$. Each $(P_i,M_i)$ has law $\lambda$. Any pair of the $P_i$ satisfies (2), as does each pair $L,M_i$. For distinct $i,j,k$ we have
$$
       \mathcal L(P_i,M_i,P_j,M_j,M_k)\ll\lambda\otimes\lambda\otimes\nu .
                                                                         \tag{3}
$$
For the first four entries use the two-point law and the bounded density in the line draws. Given $L,P_i,P_j$, the third point has law dominated by $6\mu_L$, unchanged by drawing the first two reference lines. Hence the third reference line has conditional law dominated by six times $\mathcal L(M_k\mid L)$, which is absolutely continuous with respect to $\nu$ for almost every $L$. Integrate on sections to obtain (3).

The reference triple thus has law absolutely continuous with respect to $\nu^{\otimes3}$. Its lines are almost surely distinct and nonconcurrent. For almost every fixed triple each conditional point pair has law absolutely continuous with respect to $\mu_{M_i}\otimes\mu_{M_j}$ and hence also to the product of its actual conditional marginals. For the latter step restrict the reference product to the sets on which the actual marginal densities are positive. The two products are equivalent there. The argument also applies on further conditioning on any event of positive conditional probability.

## 3. The singular part of complex addition

**Lemma.** Let $X+Y=Z$ in $\mathbb C$ with diffuse marginal laws and each pair law absolutely continuous with respect to the product of its marginals. If any marginal has a nonzero part singular to area, there is a positive-probability restriction on which the three variables belong to three parallel real affine lines.

*Proof.* By permuting and changing signs take $Y$ to have a singular part. Restrict first to $Y$ in a fixed area-null set. Use the total variation argument of [Note 973](973_pairwise_absolute_continuity_for_additive_triples_on_the_real_line.md#english), writing $d$ for the supremum of probability differences on events and $\tau_h$ for translation. The conditional laws $\alpha_x,\beta_x$ of $Y,Z$ given $X=x$ are continuous in total variation on a compact set $D$ of positive probability, with $\beta_x=\tau_x\alpha_x$ and diameter of the family $\alpha_x$ below $0.01$. Indeed, the pair densities give measurable maps of sections into separable $L^1$ spaces. Apply Lusin's theorem and shrink once more. Now condition on $X\in D$.

For this new law take a compact $E$ of $Y$ probability above $0.99$ on which the conditional laws $\gamma_y,\delta_y$ of $X,Z$ given $Y=y$ are similarly continuous and satisfy $\gamma_y(D)=1,\ \delta_y=\tau_y\gamma_y$ throughout. For sufficiently close $y,y'\in E$,
$$
 d(\tau_{y-y'}\gamma_y,\gamma_y)
       \le d(\delta_y,\delta_{y'})+d(\gamma_{y'},\gamma_y)<1.
$$
Hence all sufficiently small differences of $E-E$ belong to $D-D$. Take $x_0\in D$ with $\alpha=\alpha_{x_0}$ supported on the given area-null set and $\alpha(E)>0.99$. If $h=x-x'$ for $x,x'\in D$,
$$
 d(\tau_h\alpha,\alpha)
       \le 2d(\alpha,\alpha_x)+d(\beta_x,\beta_{x'})+d(\alpha_x,\alpha_{x'}).
$$
Thus for some $\epsilon>0$ every $h\in(E-E)\cap B(0,\epsilon)$ satisfies $d(\tau_h\alpha,\alpha)<0.05$. The sum of two such differences has translation distance below $0.1$ and therefore belongs to $E-E$ as well.

The closed set $E-E$ contains nonzero differences tending to zero. Pass to a limiting direction. Taking integer multiples up to the boundary of the ball and using closure gives a full segment through zero in that direction. If arbitrarily small differences lie off the line, subtract their orthogonal projections on the segment to get nonzero perpendicular differences tending to zero. Repeating produces two perpendicular segments and thus a ball about zero in $E-E$. Averaging translations over a small such ball gives an area-absolutely-continuous measure within $0.05$ of $\alpha$ in total variation, impossible. All sufficiently small differences therefore lie on one line. A finite cover of $E$ by small balls gives a positive part of the law on a real line.

Restrict to that part. Project $X,Z$ onto the perpendicular direction. They differ by a constant and still have joint law absolutely continuous with respect to their marginal product. The graph of a translation has product mass only at pairs of atoms. Restrict once more to a positive-probability pair of fixed projections. $\square$

## 4. Moving the poles excludes spirals and circles missing the poles

If the point laws given the lines fail to be area-absolutely-continuous almost everywhere, there is a positive-measure edge set of area-null sections on almost every line. This follows by Lebesgue decomposition relative to $d\nu(L)$ times uniform area on the line. Restrict first to this edge set and then apply Section 2. The conditional point law on almost every reference line remains singular to area.

Fix a good reference triple $M_1,M_2,M_3$ and map the lines to the coordinate sides. The three conditional points have forms
$$
                       (0,1,t_1),\quad(t_2,0,1),\quad(1,t_3,0)
$$
with $t_j\ne0,\infty$ almost surely, since the vertices have zero conditional mass. Each $t_j$ is a projective coordinate sending the intersections with the other two lines to zero and infinity. Collinearity gives $t_1t_2t_3=-1$. Choose measurable logarithms and restrict to a positive-probability value of their discrete sum. After translations and sign changes we are in Section 3. A log branch can be covered using countably many smooth charts and shifts by multiples of $2\pi\mathrm i$, preserving area-null sets and diffuseness. By (3) and the lemma each line has a curve of positive $\mu_{M_j}$ mass of the form
$$
                       t_j=\exp(b_j+c_j t),\qquad t\in\mathbb R,
                                       \quad c_j\ne0.                \tag{4}
$$

Fix a line $M$ and its diffuse $\mu_M$. When the other two lines are drawn independently from $\nu$, their intersections with $M$ are independent and diffuse. Call these the poles of (4), meaning the zero and infinity of the projective coordinate in use.

* If $\operatorname{Re} c$ and $\operatorname{Im}c$ are both nonzero, two such curves with different unordered pole pairs meet in at most countably many points. Otherwise real analyticity gives a shared open arc, by first covering the two parameter axes by countably many compact intervals to get an accumulation point on two compact arcs. In the first coordinate $z=\exp(b+ct)$ the tangent of the second curve is given by an infinitesimal fractional linear transformation $A+Bz+Dz^2$. Its ratio to $cz$ is real on the common arc. Thus $\alpha e^{-ct}+\beta+\gamma e^{ct}$ is real on an interval. The exponents $c,-c,\bar c,-\bar c$ are distinct. Linear independence gives $\alpha=\gamma=0$. The second vector field thus has zeros at zero and infinity, giving the same poles. Consequently only countably many pole pairs can support positive mass and the independent intersections avoid them almost surely.
* For purely imaginary $c$ the curve is a generalized circle, of the form $|z|=\text{constant}$ in this coordinate. Generalized circles are images of the projective real line under complex fractional linear transformations. Two distinct circles meet at most twice, so only countably many have positive mass. The circle and one pole determine the other uniquely by reflection, which for $|z|=r$ is $z\mapsto r^2/\bar z$. These pole pairs also have probability zero.

No measurable enumeration of the curves is needed. Use a fixed order of finitely many charts in choosing a coordinate from the poles. For either excluded direction type draw three independent points in log coordinates and test whether they are distinct on a common real line of that type. This has positive conditional probability exactly when some such line has positive mass, as is seen by fixing the first two draws. A whole exponential curve needs only countably many translated lines under one branch of log. Thus the exclusions are measurable, and Fubini followed by (3) transfers them to the actual triples.

It remains that $c$ is real. Now the curve lies in a generalized circle through both poles. **A positive $\nu^{\otimes3}$ measure of triples therefore has a positive-mass circle on each line containing both intersections with the other two lines.**

## 5. Two lines marked by circles determine a real form

Draw a line from $\nu$ and mark it with the generalized circle through three independent draws from its $\mu_M$. Each positive-mass circle has positive conditional chance of being marked. Take three independent such marked lines. By Section 4 there is positive probability that each pairwise intersection belongs to both corresponding circles. Fix a compatible pair so that a third compatible line making a nonconcurrent triple still has positive probability.

Send the first two lines to the coordinate axes, with their intersection at the origin. Their circles contain the origin and each can be sent to the real axis by a fractional linear transformation fixing the origin. These two transformations can be realized simultaneously by a single plane projectivity. With the common point at $[0:0:1]$ use
$$
                  [x:y:z]\longmapsto[ax:by:cx+dy+z],\qquad ab\ne0.
$$
The third line contains two distinct real points and therefore belongs to this real form. The original line marginal gives positive mass to a single real form.

For any fixed real form there is no positive mass of edges from its points or lines to the outside. A nonreal line has at most one real point, and a nonreal point lies on at most one real line. Use conditional diffuseness. Thus we obtain a component with no crossing edges, still satisfying (1) with finite constant after normalization. In real coordinates [Note 974](974_diffuse_real_flags_at_the_critical_rectangle_exponent_have_density.md#english) gives absolute continuity for the smooth law of real flags. Distinct real forms have point intersections of zero area in each. Otherwise the intersection contains a projective frame of four points. Any map from the standard frame to these four points sends the standard real form to the same form, since one may use real frame changes in each. The dual argument is identical. There are thus at most countably many such components of positive mass.

After their removal, any positive remainder has both sets of conditional laws almost surely absolutely continuous for area on the complex lines and pencils. Otherwise Sections 2–5 or their dual would give another real form. In affine coordinates start from $P_0=(x_0,y_0)$ and draw successively a line, a point on that line and a line through the new point. Given the start, the three parameters $(s,x_1,s_1)$ have a density on $\mathbb C^3$, and the last flag is
$$
                      (x_1,y_0+s(x_1-x_0),s_1).
$$
The absolute real Jacobian is $|x_1-x_0|^2$, almost surely nonzero. The final law is the remaining normalized component and is absolutely continuous in dimension six. Finally if $C=1$, the positive mass $a$ of any real component satisfies $a\le a^{4/3}$, forcing $a=1$. $\square$
