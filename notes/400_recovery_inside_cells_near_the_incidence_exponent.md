# 400　接近关联上界时，每个小块只用约三分之一次幂的真实点

2026-12-17 · [English proof](#english) · [原行分区](380_crossings_and_partitions_for_separated_affine_rows.md#cells) · [早期方向](396_transverse_earlier_directions_from_nested_row_components.md#main) · [局部精度](398_stable_join_and_intersection_at_local_horizontal_radii.md#main) · [证明树](399_a_two_thirds_saving_in_alternating_join_and_meet_trees.md#main)

<a id="main"></a>

## 1　行表条件

沿一列 $m\to\infty$，取 $N$ 个实际点标号和 $J$ 行，每行有 $m$ 个横坐标互异的项，$I=Jm$。要求
$$
           J\ge N,\qquad J=m^{3+o(1)},\qquad N=m^{3+o(1)} .        \tag{1}
$$
各行给出正高度 $H_i$ 和实方向 $s_i$，满足
$$
 \left|\frac{y_v-y_u}{x_v-x_u}-s_i\right|\le10H_i\quad(u\ne v\in S_i),
 \qquad |s_i-s_j|>F\max(H_i,H_j)
                   \quad(i\ne j,\ S_i\cap S_j\ne\varnothing),       \tag{2}
$$
其中 $F$ 超过 $m$ 的每个固定次幂。另有 $B=m^{o(1)}$ 个公共横距区间 $[w,2w)$，各行未覆盖的无序对数 $b_i$ 满足
$$
                     (\log m)\sum_i\sqrt{b_i}=o(I).                \tag{3}
$$
不要求任一小块内的点对仍满足同比例的覆盖。

**定理 1。** 固定 $0<\xi<1/3$。可以去掉 $o(I)$ 次出现，将其余出现按标号分在 $m^{2+o(1)}$ 个以内的块。每块至多有 $m^{1+o(1)}$ 个标号，与至多 $m^{2+o(1)}$ 行相交。每个非空行块交至多有 $m^{o(1)}$ 项。

每块事先选定至多 $|{\rm block}|\,m^{-2/3+\xi}$ 个种子标号。对保留的每次出现 $(i,u)$，只用本块种子的真实点坐标，经有界轮数的两点连线、两线求交得到精度 $(m^C,W_{iu})$ 的估计，精度见 [398 式 (2)](398_stable_join_and_intersection_at_local_horizontal_radii.md#main)。这里 $C$ 和轮数只依赖 $\xi$，$W_{iu}$ 是在**原来整行**内第 $K$ 近的横距，其中 $K=o(m)$，$K=m^{1-o(1)}$。可将 $K$ 换成任意更大而小于 $m$ 的近邻数。方向、高度和排序只用来选择推导，计算估计坐标时不作为实数输入。

<a id="partition"></a>

## 2　先分块

记 $L=\log(2m)$。两行共享两项时由 (2) 得矛盾。以区间 $[s_i-10H_i,s_i+10H_i]$ 应用 380 定理 2，取 $s=\lfloor m/L^4\rfloor$。被抽行上的标号共损失至多 $s(m+J)=o(I)$ 次出现，每块大小至多 $U=\lceil N/s^2\rceil$，相交行数至多 $O((J/s)L)$。行块交小于 $L$ 项的部分合计 $O(L^2Js)=o(I)$ 次。

令 $a_{iD}$ 为行与块的交大小。因为每对标号至多共用一行，
$$
                   \sum_{i,D} a_{iD}^2\le I+NU .
$$
所以交大小超过 $c=\lceil L(1+NU/I)\rceil=m^{o(1)}$ 的出现总计至多 $I/L$。去掉这些大交和上面的小交，冻结剩下的行块交 $S_{iD}$，每个非空交有 $L$ 到 $c$ 项。每个标号只在一个块中。

<a id="induction"></a>

## 3　为几乎全部出现建立树

取 [399 定理 2](399_a_two_thirds_saving_in_alternating_join_and_meet_trees.md#sample) 的固定深度参数 $t$，取 396 的 $P=O(J^2)$，并令
$$
        T=\lfloor I/(NL)\rfloor,\qquad
                h=\lfloor T/((B+1)L^4)\rfloor=m^{1-o(1)}.
$$
在原行表的任意一次删项后，可对所余出现按标号任意排序。每标号最早 $T$ 次出现合计 $o(I)$，其余除 $o(I)$ 次外都有 396 式 (3) 的两组先前行，各有 $h$ 条。确实，取半径覆盖全部先前行，396 式 (2) 由 (1)、(3) 成立，删项不增其右侧。**此处仍用原来的 $J$ 个行，未将各行的不同块拆成不同行。**

按深度 $d=0,1,\ldots,t$ 归纳。初始冻结的每次出现都可用本标号作叶。已知上一步只缺 $o(I)$ 次出现。从小到大逐步放宽局部半径。具体地，选择 $\alpha_d\to0$，使 $\alpha_d\ge L^{-1/2}$，$\alpha_d\ge\alpha_{d-1}$，上一步缺失次数为 $o(\alpha_d I)$，其中 $\alpha_0=0$。这样的数可取前值、$L^{-1/2}$ 以及缺失比例平方根中的最大值。在每个非空 $S_{iD}$ 内取
$$
       k_{iD}=\lceil\alpha_d |S_{iD}|\rceil
$$
和相应的第 $k_{iD}$ 近横距 $w_{iu}$。上一步的精度仍适用，因为横距只增大。

放弃上一步缺失多于 $k_{iD}/8$ 项的行块交，共影响 $o(I)$ 次。其他交内去掉左右各 $2k_{iD}$ 项作为本步目标的资格，共影响 $o(I)$ 次。于是每个仍有资格的 $(j,u)$ 都可依 398 引理 1 固定两个子点 $v,z$，使 $(j,v),(j,z)$ 在上一步均有树。其候选组大小至少 $k_{jD}/2$，减去缺失仍有选择。

现在只在这些有资格的出现上，按各自的 $H_jw_{ju}$ 排序，使用本节开头的两组先前行结论。除 $o(I)$ 次外，每个目标 $(i,u)$ 都可以分别在两组中任选一行，通过该行固定的两个子点连线，再求交。所有后续子树均在 $u$ 所在块内，因为在同一标号换行不换块。各行孩子有两个不同的点孩子，均不同于 $u$。每次回到点结点时按该步的排序选择先前行，所以不可能立即返回父行。这正是 399 的树规则。

按 [398 推论 3](398_stable_join_and_intersection_at_local_horizontal_radii.md#meet)，当叶位给出真实点时，每一步的精度因子最多乘 $10^4P$，新的长度参数是本步的 $w_{iu}$。因深度固定、$F$ 超过每个固定多项式，全部中间步骤均有定义。归纳结束，应用 399 定理 2 得所需的块内种子数。

最后取 $K=\lceil m\sqrt{\alpha_t}\rceil$。用 [398 引理 4](398_stable_join_and_intersection_at_local_horizontal_radii.md#compare)，各行块交内局部半径大于整行第 $K$ 近横距的项至多
$$
             2m k_{iD}/K=O(\sqrt{\alpha_t}\, |S_{iD}|).
$$
删去它们只损失 $o(I)$ 次出现。删项只限制保证估计的目标，推导可继续使用本块已经指定的种子。$\square$

<a id="english"></a>

## English proof

Assume (1)–(3) on $J$ rows of length $m$, $I=Jm$, with distinct abscissae within rows. In (2), $H_i>0$, $s_i$ is real, and $F$ dominates every fixed power of $m$. In (3), $b_i$ counts uncovered pairs for a common list of $B=m^{o(1)}$ horizontal bands $[w,2w)$.

**Theorem.** For fixed $0<\xi<1/3$, all but $o(I)$ occurrences can be assigned by label to at most $m^{2+o(1)}$ blocks. A block has at most $m^{1+o(1)}$ labels and meets at most $m^{2+o(1)}$ rows, each in at most $m^{o(1)}$ retained labels. Preselect at most $|{\rm block}|\,m^{-2/3+\xi}$ seed points per block. Bounded-depth joins and intersections within the block recover each retained occurrence $(i,u)$ with accuracy $(m^C,W_{iu})$ as defined in [398](398_stable_join_and_intersection_at_local_horizontal_radii.md#main), where $W_{iu}$ is the horizontal distance to the $K$-th nearest other label on the full original row. Here $K=m^{1-o(1)}=o(m)$ may be increased up to $m-1$. The depth and $C$ depend only on $\xi$. Arithmetic uses only the seed coordinates.

Use [380, Theorem 2](380_crossings_and_partitions_for_separated_affine_rows.md#cells) with $L=\log(2m)$, $s=\lfloor m/L^4\rfloor$. Distinct rows share at most one label by (2), so removing sampled labels costs at most $s(m+J)=o(I)$ incidences. Each block has size at most $U=\lceil N/s^2\rceil$ and meets $O((J/s)L)$ rows. Intersections smaller than $L$ cost $O(L^2 Js)=o(I)$ incidences. The sum of squared intersection sizes is at most $I+NU$ by pair uniqueness. Thus intersections larger than $c=\lceil L(1+NU/I)\rceil=m^{o(1)}$ cost at most $I/L$. Freeze all remaining row-block intersections.

Take fixed depth $t$ from [399](399_a_two_thirds_saving_in_alternating_join_and_meet_trees.md#sample). Use $P=O(J^2)$ from 396, $T=\lfloor I/(NL)\rfloor$ and $h=\lfloor T/((B+1)L^4)\rfloor=m^{1-o(1)}$. After any restriction of occurrences, for any orders at the labels, all but $o(I)$ remaining occurrences have two predecessor groups of size $h$ satisfying (3) of [396](396_transverse_earlier_directions_from_nested_row_components.md#main). Indeed the first $T$ occurrences at each label cost at most $NT$, and the uncovered pair counts can only decrease. Use the original row identities throughout this argument.

Induct on the number of row levels from zero, when each frozen occurrence has a single leaf. At step $d$, choose $\alpha_d\to0$ at least $L^{-1/2}$, at least the preceding value and at least the square root of the preceding missing fraction. Take $k=\lceil\alpha_d |S|\rceil$ within each frozen intersection $S$. Thus the working radius $w_{iu}$ to the $k$-th nearest point only increases. Discard intersections missing more than $k/8$ preceding certificates, and temporarily exclude the first and last $2k$ labels of each other intersection as targets. The total loss is $o(I)$. Every eligible occurrence has a fixed joining pair from the preceding step by 398, Lemma 1.

Order eligible occurrences at each label by $H_i w_{iu}$. Except for $o(I)$ targets, choose any one row from each of the two predecessor groups, join its fixed pair and intersect the lines. Each row change stays at a shared label and hence inside the same block. A point child never returns immediately to its parent row. These are precisely the trees of 399. By 398, Corollary 3, each level multiplies the error factor by at most $10^4 P$. All operations are defined since the depth is fixed and $F$ dominates every polynomial. Theorem 2 of 399 selects the seeds.

Taking $K=\lceil m\sqrt{\alpha_t}\rceil$, Lemma 4 of 398 bounds exceptions to the desired comparison with the full-row radius by $2mk/K=O(\sqrt{\alpha_t}|S|)$ per intersection. Remove these $o(I)$ targets without changing the certificates or seed lists. $\square$
