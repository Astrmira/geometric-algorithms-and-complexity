# 977　区间的秩、乘法尺度及两端的加法约束

2026-12-23 · [观察坐标](976_one_diffuse_projection_suffices_for_the_real_flag_limit.md#setup) · [English proof](#english)

<a id="interval"></a>

## 1　另一端任意选择的短区间

沿用 976。原关联等权律 $\lambda$ 的实际边缘为 $\mu,\nu$，故
$$
             \lambda(U\times V)\le C(\mu(U)\nu(V))^p,\quad p>1/2 .  \tag{1}
$$
以下允许以固定常数倍支配的边子测度作估计。为使所有有限选择的极限可同时使用，固定指标集上的非主超滤，正质量指其极限严格为正，$o(1)$ 也沿此超滤。只用有限表的计数与紧空间中概率测度的极限。需要转成通常子列时，对有限或可数项趋近要求依次取对角子列。

**引理 1。** 令 $T$ 为线侧某子集上的实数表。给每个点 $P$ 任意指定一个实区间 $I_P$，只在上述线子集内计数。若对每个 $P$ 都有 $\nu\{T\in I_P\}\le\delta$，则
$$
               \lambda\{T(L)\in I_P\}\le C'\delta^{p-1/2}.          \tag{2}
$$
双方可以互换。线侧还可用任意固定全序中的连续段。

**证明。** 取 $0<\delta\le1$。按 $T$ 排列线标号，相等时任意打破平局。去掉单独质量超过 $\delta$ 的标号，因为没有合格区间能用到它们。余下按次序贪心凑足 $\delta$ 就分组，最后一组可不足。每组质量至多 $2\delta$，每个合格区间至多碰三组。若第 $j$ 组质量为 $b_j$，指定区间碰它的点质量为 $a_j$，则 $\sum a_j\le3,\sum b_j\le1$。求和 (1)，提取 $(2\delta)^{p-1/2}$ 后用柯西即得。$\square$

特别地，若正质量的点各有至少 $\eta>0$ 的原条件线质量在其指定区间中，则除去任意预定小质量的点，这些区间的**全局**线质量都有正常数下界。事实上只把质量不足 $\delta$ 的区间留给 (2)，坏点的质量至多 $C'\delta^{p-1/2}/\eta$。

<a id="bins"></a>

## 2　同一批点上两段相隔的斜率

设可用边为原表中一份正质量边，斜率坐标为 $s$。对任意长 $\omega$ 的区间，$\nu$ 质量为 $o(1)$，这是逐点短区间界的积分。

**引理 2。** 可以选两个斜率区间 $S_0,S_1$、一个常数 $\eta>0$ 及一份正质量点集 $D$，使每个 $P\in D$ 通往每个区间的可用边原条件概率至少 $\eta$。还可要求
$$
          g=\operatorname{dist}(S_0,S_1)\ge\omega,\qquad
          \operatorname{diam} S_0\le g .                            \tag{3}
$$

**证明。** 按 $\nu$ 的斜率次序取 $K$ 个相邻分位组，等值不分，每组质量 $1/K+o(1)$。$K$ 为充分大的固定数。每个点去掉它可用条件质量最大的十组。由 (2) 总损失至多 $10C'(2/K)^{p-1/2}$，可令其小于可用质量的四分之一。故有正质量的点，在去掉十组后仍各有固定正条件质量。对这些点至少十一组各有固定正条件质量，因为 $K$ 固定。固定其中十一组的编号仍可取正质量点。隔一组取一次，取五组，有序记为 $J_1,\ldots,J_5$，中间各留至少一整组。相邻所取组间的距离至少 $\omega$，否则中间组质量为 $o(1)$。这里用每组实际值的闭包区间。

设 $D_0$ 是 $J_1,J_5$ 间距离，中间三组至少一组长不超过 $D_0/3$。取它为 $S_0$，距它较远的外组为 $S_1$，距离至少 $D_0/3$。这就给出 (3)。$\square$

若 976 推论 2 的假设成立，则还可取 $c_0\in S_0$ 使每个所留 $P$ 在 $|s-c_0|\le o(g)$ 内有固定正条件质量的可用边。确实在 $S_0$ 内以 $g$ 为单位取有界坐标，其极限有原子。取趋零足够慢的半径保留一份正质量，中心可截到 $S_0$ 中。再按条件质量下限选点，去掉部分点不影响其通往 $S_1$ 的质量下限。原来若有其他通往各固定组的逐点要求，也一并保持。

<a id="product"></a>

## 3　一个乘积不能在每个固定倍率区间内都很少

以下形式也适用于变换过的坐标。设有一份正质量点集 $D$，在两组线 $B_0,B_1$ 上，每个 $P\in D$ 各有至少 $\eta>0$ 的原条件线质量为可用边。只要求在这些边上
$$
      Y(P)-Z(L)=t(P)u(L)+e_{PL},\qquad
      |t(P)|\ge d,\qquad
      \sup_{B_0}|u|=o(g),\quad \inf_{B_1}|u|\ge g,\quad
      \max |e_{PL}|=o(dg),                                        \tag{4}
$$
其中 $d,g>0$ 可以随表变化。$Y,Z,t,u$ 各只依赖一侧。$B_0,B_1$ 不必各为区间。可用边也不必取满这两个矩形。

**引理 3。** 写 $R(P)=|t(P)|$。则
$$
             \sup_{r>0}\mu\{P\in D:r\le R(P)\le 2r\}\ne o(1).       \tag{5}
$$

**证明。** 假定左侧趋零。可取 $M\to\infty$ 充分慢，使对 $[r,Mr]$ 的同一上确界仍趋零。以下记 $\Gamma$ 为 $D$ 到 $B_1$ 的可用边，全程使用原条件概率与原边缘。

对每个 $P\in D$，由 $B_0$ 可知 $Y(P)$ 附近半径 $o(gR(P))$ 的区间内有至少 $\eta$ 条件质量的 $Z$。由引理 1，除任意小固定质量的点外，该区间有至少 $\delta>0$ 的全局 $Z$ 质量。

反向固定 $L\in B_1$。取小常数 $\theta>0$。若 $\Gamma$ 在此线的条件质量小于 $\theta$，丢掉这些关联，总损失至多 $\theta$。否则令 $r_L$ 是使其中 $R\le r_L$ 的原条件质量至少 $\theta$ 的最小值。丢掉 $R<r_L$ 的关联又至多损失 $\theta$。由假定及引理 1，$r_L\le R\le Mr_L$ 的 $\Gamma$ 关联总量是 $o(1)$。而 $Z(L)$ 附近半径 $|u(L)|r_L+\max|e|$ 的区间内有至少 $\theta$ 条件质量的 $Y$。再用引理 1，除了任意小固定质量的线外，这一区间在全局 $Y$ 律下也有质量至少 $\delta$，取两边较小的常数。

先选足够小的 $\theta$ 及两次允许的例外，再选 $\delta$。还剩正质量的关联。对每条剩余关联令 $w=R(P)|u(L)|$，则 $|Y(P)-Z(L)|=(1+o(1))w$，两只区间的半径均为 $o(w)$。独立用全局点律与线律抽取 $\widetilde Y,\widetilde Z$。由两只区间，
$$
               \Pr\{w/2\le|\widetilde Y-\widetilde Z|\le2w\}
                         \ge\delta^2 .                             \tag{6}
$$
这里只对独立抽取用乘积。故这些 $w$ 落入至多 $4/\delta^2$ 个二进倍率段。确实对每个用到的 $[2^j,2^{j+1})$，扩大为 $[2^{j-1},2^{j+2}]$ 后独立概率至少 $\delta^2$，重数至多四。

另一方面，每一段对固定 $L$ 都给出 $R$ 的一个倍率二的区间。由反设和引理 1，任何这样一段的关联质量均为 $o(1)$，估计对段的选取一致。与剩余正质量矛盾。$\square$

<a id="scalar"></a>

## 4　对移动中心的应用

假定 976 所需图不存在。任取正质量点集 $D$ 和移动实中心 $c$，$x$ 到 $c$ 的绝对距离在某个倍率二的区间中有正质量。先去掉 $|x-c|<\omega/2$ 的点，损失 $o(1)$。用第 2 节在这些点的边上取两组及 $c_0$，再用第 3 节，其中
$$
          t=x-c,\quad u=s-c_0,\quad
          Y=y-c_0(x-c),\qquad Z=b+sc .
$$
由 (3) 及窄化，(4) 成立。对偶地，任取正质量线集及中心，$|s-c|$ 在某个倍率二的区间中也有正质量。此处可令所得尺度至少为 $\omega/4$。中心在原坐标范围内时尺度也有常数上界。

<a id="english"></a>

## English proof

Work along a nonprincipal ultrafilter, using only limits of finite masses and weak limits in compact sets. The endpoint laws satisfy (1). If a point independently specifies any interval in a line observable of marginal mass at most $\delta$, the total probability of meeting the specified interval is $O(\delta^{p-1/2})$. Remove atoms too heavy for any such interval. Order the remaining labels and greedily group them into masses between $\delta$ and $2\delta$ except possibly the last. Each interval meets at most three groups. Sum (1) by Cauchy. The dual estimate also holds. Consequently a conditional mass bounded below on such intervals forces a marginal mass bounded below outside an arbitrarily small fixed exceptional set.

Divide the slopes into a sufficiently large fixed number of quantile groups. Marginal slope masses of intervals of length $\omega$ tend uniformly to zero. Discard the ten most populated groups at each point by the interval bound. A positive set of points must have eleven common groups, each with a positive lower bound on the usable original conditional mass. Take five with gaps, the shortest of the three inner ones and the farther outer one. This proves (3). In the absence of the diffuse chart in 976, the first group after scaling by the gap has an atom. Narrow it accordingly and retain points with a fixed positive conditional mass there.

For (4), suppose $R=|t|$ has vanishing mass in every factor-two interval on $D$, uniformly. The same holds for a slowly growing factor $M$. At a point use $B_0$ to find marginal $Z$ mass at least $\delta$ within $o(gR)$ of $Y$ except for few points. At a line in $B_1$ use the bottom $\theta$ of the original conditional law on usable edges, ordered by $R$. Discard lines with insufficient mass, edges below the threshold and then those within a factor $M$ of it. The latter have negligible total mass by the interval bound. Thus on a positive fraction of edges the marginal law of $Y$ gives mass at least $\delta$ within $o(|u|R)$ of $Z$, again by the interval bound. Independent marginal draws now give (6). Only boundedly many dyadic scales of $|u|R$ are possible there. Each has vanishing mass by conditioning on the line and applying the interval bound to $R$, a contradiction. Section 4 applies this to either original scalar and any moving center after subtracting the relevant affine terms.
