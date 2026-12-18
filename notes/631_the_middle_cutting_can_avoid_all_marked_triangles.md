# 631　中间部分可同时避开全部标记三角形

2026-12-18 · [English proof](#english) · [凸体的切割费用](626_cost_of_any_number_of_additional_crossbars_with_one_priced_end.md#cut) · [加权名单](630_exponential_conflict_moments_on_both_end_states_of_the_roof_sweep.md#ends) · [长列](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#closed)

<a id="main"></a>

## 1　从纯边标记改为中间部分的完整障碍

沿用 628 的凸包 $P_Q$ 和 630 的分布。$R$ 为原来作真面的标签，$G$ 为纯边标记，$L=R\sqcup G$。$p=r/n$，$N=r^2+mp^3$。给所有输入统一地赋权
$$
                 \mu_i=p+{\bf1}_{i\in L},\quad
                 W=\sum_i\mu_i,\quad
                 M=\sum_{\{i,j,k\}\ {\rm 实交}}\mu_i\mu_j\mu_k .
$$
各标签独立入 $L$，概率不超过 $2p$，所以 $\mathbb E(1+W^2+M)=O(N)$。

**定理 1。** 每只 $P_Q$ 都满维。可以把它们分别切成闭四面体，取其总表 $\mathcal T$，同时达到
$$
 \begin{aligned}
                  \mathbb E|\mathcal T|&=O(N),\\
       \Delta^\circ\cap T_i&=\varnothing
                      &&(\Delta\in\mathcal T,\ i\in L),\\
       \#\{i:\Delta^\circ\cap T_i\ne\varnothing\}&\le1/p
                      &&(\Delta\in\mathcal T).
 \end{aligned}                                                   \tag{1}
$$
更强地，对任何这样切成的四面体有
$$
                \sum_{i:\Delta\cap T_i\ne\varnothing}\mu_i=O(1).
                                                                    \tag{2}
$$
(2) 是原输入的一般位置结论，用闭接触，允许任意选择的四面体面和输入重合。

<a id="dim"></a>

## 2　不能只剩一张图

若某只 $P_Q$ 不满维，它覆盖整个投影，必为一个仿射函数的图。$Q$ 满维，故至少一端有正厚余部，取上端。由 629，余部来自一条长列。长列的两端点都落在一条原投影边的相对内部，这里取长列的任一条红侧，使用其避开分点的结论。在这两个位置 $P_Q$ 的上沿等于 $U_Q$。它与 $U_Q$ 之差取成 $U_Q-b$，沿整条投影边是非负凹函数，若在开边上取零就全为零。于是这条长列的侧边高度仿射，与至少一次内部真换面矛盾。

<a id="weighted"></a>

## 3　先用权重数截面和相交对

记 $S_Q=\sum_{i\in I_Q}\mu_i$，$Z_f$ 如 630，这里写 $z_f=\sum_{i\in Z_f}\mu_i$。两表都没有 $R$ 标签。$k_Q$ 仍是本格新增横线数。令
$$
       B=\sum_Q\left((1+S_Q)^3+k_Q(1+p u_Q)^2+
                                           \sum_{f\in F_Q}(1+z_f)^2\right).
$$
由 627、628 和 630 式 (3)，$\mathbb EB=O(N)$。对每个 $P=P_Q$，用 $a_P$ 计所有进入 $P^\circ$ 的标签权重之和，$I_P$ 计其中实际在 $P^\circ$ 相交的无序对的权重积之和。则
$$
 \begin{aligned}
        a_P&\le S_Q+\sum_{f\in F_Q}z_f,\\
        \sum_P\left(v(P)+I_P+
             \sum_{i:T_i\cap P^\circ\ne\varnothing}\mu_i v(T_i\cap P)
             +p u_Q(1+k_Q+a_P)+(p u_Q)^2+(p u_Q)^3\right)&=O(B+M). \tag{3}
 \end{aligned}
$$

沿用 626 的逐项归类即可验证。新项在其见证线上给 $Z_f$。同一小排的两端付新新对的乘积。旧区间端点所登记的标签按权相加仍至多为 $O(S_Q)$，混合对的平方和估计不变。被真实三重交截停的公共段，使用了一个 $R$ 标签，其权至少一，故所付的两项乘积不超过相应三项乘积。重数由 624 的局部入射界给出。截面顶点用 626 式 (3)，按实际相交的横线数计。原边进入 $Q^\circ$ 的标签全部不属 $L$，故每张只带 $p$，所用的粗顶点数界与原估计相同。最后
$$
             2p u_Q\sum_{f\in F_Q}z_f
                        \le k_Q(pu_Q)^2+\sum_{f\in F_Q}z_f^2.
$$

<a id="copies"></a>

## 4　如何实现这些权重

每张三角形保留一份，另给每个 $i\in L$ 添 $\lceil1/p\rceil$ 份。令 $m_i$ 为份数，$\bar n=\sum_i m_i$。有
$$
           \mu_i\le p m_i\le2\mu_i,\qquad
                   p\le p'=\lceil p\bar n\rceil/\bar n\le2p .
$$
先在每只父体内向内移面，取严格包含于原开体的近似闭体。禁入的原边、三角形和没有相交的原对在这些小闭体内仍禁入或不相交。再对每组副本作互不相交的近邻平移，例如沿法向错开。平移足够小后再取较之更小的一般扰动，保持同组不交。异组在原小闭体上没有的接触不增加，做这步时对全部小闭体同时取足够小的扰动。原输入没有的三重交由紧性仍不出现。故三重交的 $p'^3$ 倍为 $O(M)$，没有三张来自同组或两张来自同组的费用。

用 [592 式 (3)](592_absorbing_full_and_short_slice_costs_by_the_growth_of_a_fixed_partition.md#local) 的局部切割，只在这些内框中求和。取内框时还使每个面收敛到其原面或原面的一部分。对原来不遇某闭面的标签，这种不接触仍保留。故 626 第 3 节的接触面数界仍可用于各副本，按 $p'm_i=O(\mu_i)$ 相加。体顶点由面数和欧拉公式控制。每个开格实际入边不超过 $3u_Q$ 条，因为所有有副本的组都没有原边进入。每次截面的总段数乘 $p'$ 至多 $O(a_P)$，有真端点的短段至多 $3u_Q$，短段对至多 $O(u_Q^2)$。合并 (3) 和 $(p'\bar n)^2=O(W^2)$，所需四面体总数为 $O(1+B+M+W^2)$。

使内框及副本扰动一同趋于零。逐份样本固定，取收敛子列，舍弃退化单形。有限闭并仍覆盖各父体，开部两两不交。若原三角形遇一只极限开单形，则它的全部近邻副本最终都进入。每只近似单形容许至多 $1/p'\le1/p$ 个冲突，而 $L$ 中每一标签的份数严格大于 $1/p$，得 (1)。

<a id="touch"></a>

## 5　从开冲突转成闭接触

原输入的一般位置还可要求任意一点至多在三张支撑面上，任意平面至多含三个不同标签的原顶点，任一直线至多与四个不同标签的原边支撑直线相遇。末项可在射影空间中要求。给定一条直线，与它相遇的直线族至多三维，故有共同截线的五直线组维数至多 $4+5\cdot3=19<20$。也可先任选四条一般直线，其共同截线至多两条，再要求第五条都避开。每组各来自五个不同标签，所有这些一般性要求可以同时满足。

固定任一满维四面体。只碰闭体、不进开体的三角形若有顶点在四面体面所在的平面上，或含有四面体顶点，或有一条原边碰到一条四面体棱，按上段各为常数个标签。否则若接点在四面体面相对内部，只可能三角形支撑面与它重合，或三角形一边沿该面所在平面，后者已有原顶点在此平面。若在四面体开棱上且为输入三角形相对内点，支撑面必包含这条棱的直线，否则沿棱两侧已有异号，故能在开体内取到三角形点。面面重合或包含棱的支撑也只有常数张。每个例外权至多二，与 (1) 合并即得 (2)。$\square$

一般位置的附加要求只为闭接触所用。退化原输入的最后目标仍按开内部取极限，不能把 (2) 直接传给任意多重共面的输入。

<a id="english"></a>

## English proof

Use the hulls $P_Q$ of 628 and the distribution in 630. Put
$$
          \mu_i=p+{\bf1}_{i\in L},\quad W=\sum_i\mu_i,\quad
          M=\sum_{\{i,j,k\}\ {\rm meeting}}\mu_i\mu_j\mu_k.
$$
Membership in $L$ is independent over labels with probability at most $2p$, so $\mathbb E(1+W^2+M)=O(N)$.

**Theorem.** All hulls are full-dimensional. Together they admit a cutting into an expected $O(N)$ closed tetrahedra whose interiors avoid **every** triangle of $L$ and meet at most $1/p$ input labels. For the original generic input the sum of the $\mu_i$ of all closed contacts with any one such tetrahedron is $O(1)$.

**Proof.** A lower-dimensional hull would be an affine graph over the entire projection. One end would have positive residual volume, hence a long column by 629. Its red side ends are interior to a projected side and both have equality to the true height. There the true height minus the hypothetical affine graph is nonnegative and concave along the full side, so vanishing inside forces equality throughout. This contradicts an internal change.

Let $S_Q$ and $z_f$ be the weights of $I_Q$ and $Z_f$ of 630. Write
$$
          B=\sum_Q\left((1+S_Q)^3+k_Q(1+pu_Q)^2+
                                  \sum_{f\in F_Q}(1+z_f)^2\right).
$$
By 627, 628 and 630, $\mathbb E B=O(N)$. For $P=P_Q$ let $a_P$ count entering triangles with these weights and $I_P$ actual pairs meeting in the open body with product weights. Then
$$
 \begin{aligned}
        a_P&\le S_Q+\sum_f z_f,\\
        \sum_P\left(v(P)+I_P+\sum_{i:T_i\cap P^\circ\ne\varnothing}
           \mu_i v(T_i\cap P)+pu_Q(1+k_Q+a_P)+(pu_Q)^2+(pu_Q)^3\right)
           &=O(B+M).
 \end{aligned}
$$
Indeed 626 assigns new labels to selected ends, and pairs of new labels to adjacent ends. Old labels charged to interval ends still have total weight $O(S_Q)$. A mixed pair stopped by a true triple uses a real label of weight at least one, so the pair product is paid by the triple product with bounded multiplicity. Use the contact-facet bound of 626 for complete sections. Labels with entering edges have weight exactly $p$. Finally $2pu_Q\sum_f z_f\le k_Q(pu_Q)^2+\sum_f z_f^2$.

Use one copy of each label and $\lceil1/p\rceil$ additional copies of each marked label. If $m_i$ is the multiplicity and $\bar n=\sum_i m_i$, then $\mu_i\le pm_i\le2\mu_i$ and $p\le p'=\lceil p\bar n\rceil/\bar n\le2p$. First move the facets of all parent bodies slightly inwards to take compact subsets of their interiors. Then move copies by tiny distinct parallel translations normal to their planes, followed by still smaller generic perturbations preserving disjointness within groups. Choose perturbations small enough not to introduce any missing edge, triangle or pair contact in the finitely many inner bodies. No originally absent triple appears by compactness. Thus the triple charge times $p'^3$ is $O(M)$.

Apply the local cutting estimate (3) of 592 on the disjoint inner bodies. Facets may be chosen to approach subsets of their original closed facets. A label originally missing a closed facet still misses its perturbation, so the contact version of 626 bounds all section sizes, with $p'm_i=O(\mu_i)$. Euler's formula bounds the vertex counts. Each body has at most $3u_Q$ entering edges since copied groups have none. At each such edge the total number of traces times $p'$ is $O(a_P)$, short traces number at most $3u_Q$ and their pairs $O(u_Q^2)$. With $(p'\bar n)^2=O(W^2)$ this costs $O(1+B+M+W^2)$. Take limits, discard degenerate cells and use finite closed coverage. Every original open hit makes all its nearby copies hit eventually. A marked multiplicity exceeds $1/p\ge1/p'$, so no marked label can enter.

For closed contacts require additionally that each point lies on at most three input planes, each plane contains vertices of at most three distinct labels, and each line meets edge lines of at most four distinct labels. The last condition is generic even projectively. A line has four parameters and lines meeting it have three, giving at most $4+5\cdot3=19<20$ parameters for five lines admitting one transversal. Independent labels allow all finitely many requirements.

A triangle touching a tetrahedron without entering it costs boundedly many possible labels if an input vertex lies on a facet plane, the triangle contains a tetrahedron vertex, or an input edge meets a tetrahedron edge. At a facet interior any remaining contact forces coplanarity, since an input edge along the facet plane would already give a vertex on that plane. At an edge interior with the input point relatively interior the triangle plane must contain the edge line. Otherwise nearby tetrahedron points have both signs, giving an open hit. Both remaining incidences have bounded multiplicity. Thus at most constantly many closed-only labels are possible, each of weight at most two. $\square$

Only the open-hit conclusion is intended to pass to degenerate inputs by limits.
