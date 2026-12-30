# 2091　同一旗两端的投影名次可按组任意指定，代价按指定的名次数计算

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [分段切分](2090_sampling_individual_segments_in_two_successive_cuts.md#power) · [七点](2087_a_parent_seven_point_test_after_propagation_from_either_side.md#main) · [English proof](#english)

<a id="main"></a>

## 1　在两个方向上比较名次

取 [2087](2087_a_parent_seven_point_test_after_propagation_from_either_side.md#main) 的母表或其中允许的重选旗。置 $L=\ln m$，固定 $0<\lambda\le1/100$。把两侧标号分别分组，每组至多 $k\le m^\lambda$ 项。可以只分所用的标号。点组 $C$ 的 $X_C$ 是本组横坐标的最小闭区间向两端各延长 $w/8$。行组 $D$ 同样用斜率得到 $S_D$。在旗 $(p,\ell)\in C\times D$ 上取以下名次，从小到大，平局按各侧固定标号序。
$$
  i=\operatorname{rank}_{q\in C}(y_q-s_\ell x_q)\ \text{取在 }q=p,\qquad
  j=\operatorname{rank}_{a\in D}(b_a+x_p s_a)\ \text{取在 }a=\ell .  \tag{1}
$$
对每个点组独立指定一份允许名次，每个行组也独立指定。两侧指定名次的总数分别记为 $U_0,V_0$。假设如下。

* 每组的平面凸包至多与 $m^{3-25\lambda}$ 个同侧其他组的凸包相交，行使用 $(s,b)$ 坐标。
* 每个固定点 $p$，任意实数 $t$，过 $p$ 且 $t\in S_{D(\ell)}$ 的旗至多 $m^{1-25\lambda}$ 面。固定行 $\ell$ 对 $X_{C(p)}$ 有对称的条件。

**定理。** 同时命中两侧指定名次的旗数至多
$$
 \boxed{\displaystyle C_1(UV)^{2/3} L^{-1/3},\qquad
         U=\max(U_0,m^{3-2\lambda}),\quad V=\max(V_0,m^{3-2\lambda}).}       \tag{2}
$$
常数 $C_1$ 绝对。若将点按横坐标、行按斜率分别切成连续等长块，且各侧首坐标互异，两个假设自动成立。实际上未延长的区间互不交。给定 $t$，包含 $t$ 的原区间至多一个，另有至多两个在 $[t-w/8,t+w/8]$ 的端点处伸出。完全在该小窗内的邻居按间距至多一个。因此第二条的计数至多 $3k+1$。

<a id="order"></a>

## 2　同一编号可以随参数改变标号

作辅助图时，将 $y,b$ 分别按给定平局序作任意小的一般扰动，所有原来用到的严格比较保持，平局均按该序实现。保住原来不交的凸包。可要求无两条同侧仿射函数相同、无三条有公共交点，旗误差至多 $w^2/10^4$。不改 $x,s$。这只用于计数，书写时省略扰动符号。

每个允许的 $(C,i)$ 给一条连续折线，取
$$
              f_{C,i}(t)=\text{第 } i \text{ 小的 } y_q-tx_q,\quad q\in C .
$$
对 $(D,j)$ 取第 $j$ 小的 $b_a+u s_a$，记为 $g_{D,j}(u)$。所有函数只保留在包含全部相应用到的闭区间的大窗上。每段的真实标号取提供该仿射函数的标号。全组至多 $\binom k2$ 个换序参数，每份名次切成至多 $1+\binom k2$ 段。

若两个点组凸包不交，它们的任意两条名次曲线至多相遇两次。取将前组与后组严格分开的线性函数 $\alpha x+\beta y$。交点处取前后组相应标号之差，则 $\Delta y=t\Delta x$，所以 $(\alpha+\beta t)\Delta x$ 有固定严格符号。在 $\alpha+\beta t$ 同号的每个区间内，曲线差在任一零点的导数 $-\Delta x$ 都有同一严格符号。一般性保证交点不在折点。故每区间至多一个，分界上不相遇。对行组用 $\Delta b=-u\Delta s$ 同理。

两组凸包相交或在同一组内时，每对不同名次曲线间至多 $O(k^2)$ 个段对相遇，直接计提供段的两条原函数即可。同一原函数在交点两侧换名次时，属于不同名次的两段只在换序点相接。一个编号内部的相邻段也只付 $O(k^2)$。由第一条假设，任取 $n$ 个编号，其交点对数为
$$
                 O(n^2+n(1+m^{3-25\lambda})k^3)
                     =O(n^2+n m^{3-20\lambda}).
$$

<a id="freeze"></a>

## 3　将每个查询区间保留到换序之外

若 $S_D$ 内有点组 $C$ 的任一换序参数，删去 $C,D$ 之间全部旗。对 $X_C$ 内有行组 $D$ 的换序参数也这样做。按每面旗的点标号和同组换序参数计费，再对偶，损失至多
$$
         (N_0+J_0) k^2 m^{1-25\lambda}\le m^{4-23\lambda+o(1)} .
$$
此后在同一组对上，(1) 选出的仿射段在所需的整个区间上有定义。对侧区间覆盖重数至多 $m^{1-25\lambda}$，因为一个段只用一个真实标号。

固定 $(C,i)$，取其两面不同的旗 $(p,\ell),(p',\ell')$。有 $|s_\ell-s_{\ell'}|\ge w/8$。否则两个 $S$ 区间重叠，固定名次在它们的并上没有换标号，故 $p=p'$。不同的两旗便违反同点斜率间距。又有
$$
             |b_\ell-f_{C,i}(s_\ell)|\le w^2/10^4
$$
及另一条同样的不等式。$f_{C,i}$ 的所有分段斜率均为本组横坐标的负数。故
$$
                 -\frac{b_\ell-b_{\ell'}}{s_\ell-s_{\ell'}}\in X_C .
$$
这正是两条所选行段在 $X_C$ 内相遇。固定行侧名次的论证完全对称，用 $g_{D,j}$ 的分段斜率均在本组原斜率范围内。于是 [2090 第 4 节](2090_sampling_individual_segments_in_two_successive_cuts.md#power) 适用，空编号可补到 $U,V$，每编号段数至多 $m^{3\lambda}$。加回删除量得到 (2)。$\square$

---

<a id="english"></a>

# Counting flags with independently prescribed projection ranks in each group

## 1. Two projection ranks

Use the parent of [2087](2087_a_parent_seven_point_test_after_propagation_from_either_side.md#english) or its allowed reselection. Write $L=\ln m$, fix $0<\lambda\le1/100$, and group the labels on each side into sets of at most $k\le m^\lambda$ members, omitting unused labels if desired. For a point group $C$, let $X_C$ be the range of abscissas extended by $w/8$ at both ends. For a row group $D$ similarly extend the slope range to $S_D$. For a flag $(p,\ell)\in C\times D$ use the increasing ranks
$$
      i=\operatorname{rank}_{q\in C}(y_q-s_\ell x_q)\text{ at }q=p,\qquad
      j=\operatorname{rank}_{a\in D}(b_a+x_p s_a)\text{ at }a=\ell.      \tag{1}
$$
Break ties by fixed label orders. Prescribe an arbitrary set of allowed ranks separately in each group. Let the total numbers of allowed ranks be $U_0,V_0$. Assume the following.

* Each group hull meets at most $m^{3-25\lambda}$ other group hulls on the same side, using $(s,b)$ for rows.
* For fixed $p,t$, at most $m^{1-25\lambda}$ flags at $p$ have $t\in S_{D(\ell)}$, and symmetrically for fixed $\ell,t$ and the intervals $X_{C(p)}$.

**Theorem.** The number passing both rank tests is at most
$$
             C_1(UV)^{2/3}L^{-1/3},\quad
       U=\max(U_0,m^{3-2\lambda}),\quad V=\max(V_0,m^{3-2\lambda}) .     \tag{2}
$$
Here $C_1$ is absolute. Consecutive groups in the global abscissa and slope orders satisfy both assumptions if the first coordinates on each side are distinct. The original ranges are disjoint. At most one contains $t$, at most two others extend past the ends of the $w/4$ window around $t$, and by the gap at most one neighbor lies in the remaining ranges inside the window. Thus $3k+1$ suffices for the second count.

## 2. The labels providing each rank may change

For the auxiliary construction, perturb $y,b$ generically by arbitrarily small amounts in the prescribed tie orders. Preserve all strict comparisons in (1) and all disjoint group hulls. Arrange that no two affine functions on one side coincide and no three meet, with flag errors at most $w^2/10^4$. Keep $x,s$ unchanged. These perturbations serve only for counting.

For each allowed $(C,i)$ take the continuous piecewise affine function $f_{C,i}(t)$ given by the $i$-th smallest $y_q-tx_q$ over $q\in C$. For $(D,j)$ use the $j$-th smallest $b_a+u s_a$, denoted by $g_{D,j}(u)$. Restrict to large closed windows containing all intervals used. Label each segment by the actual provider. Each group has at most $\binom{k}2$ order changes.

For disjoint point hulls any two rank functions meet at most twice. Strictly separate the groups by $\alpha x+\beta y$. At a crossing we have $\Delta y=t\Delta x$ for the two providers, so $(\alpha+\beta t)\Delta x$ has a fixed strict sign. On each interval of constant sign of $\alpha+\beta t$, the derivative $-\Delta x$ of the difference at a zero has a fixed strict sign. Genericity avoids breakpoints there. Thus there is at most one crossing per interval and none on the dividing parameter. For rows use $\Delta b=-u\Delta s$.

For intersecting hulls or within one group there are $O(k^2)$ meeting segment pairs per pair of distinct ranks by counting original function pairs. Segments of the same provider at different ranks can touch only at a switch. Adjacent pieces of one index also cost $O(k^2)$. Thus any $n$ indices have
$$
                O(n^2+n(1+m^{3-25\lambda})k^3)
                     =O(n^2+n m^{3-20\lambda})
$$
intersections counted by segment pairs.

## 3. Keeping the queries free of switches

Discard all flags between $C,D$ if $S_D$ contains an order change in $C$, or $X_C$ contains one in $D$. Charge each point label for each change in its group and do the same on the other side. The loss is at most $(N_0+J_0) k^2 m^{1-25\lambda}\le m^{4-23\lambda+o(1)}$. Each chosen segment now extends over the required opposite interval. The interval multiplicity bound holds per segment since it bears one label.

Fix $(C,i)$ and two distinct flags $(p,\ell),(p',\ell')$ using it. Then $|s_\ell-s_{\ell'}|\ge w/8$. Otherwise the two $S$ intervals overlap and the rank provider is constant on their union, giving $p=p'$ in violation of the slope gap. Since $|b_\ell-f_{C,i}(s_\ell)|\le w^2/10^4$ and similarly for $\ell'$, and the slopes of $f_{C,i}$ are negatives of group abscissas,
$$
                  -(b_\ell-b_{\ell'})/(s_\ell-s_{\ell'})\in X_C .
$$
Thus the chosen row segments meet over $X_C$. The other direction uses the slopes of $g_{D,j}$ in the original group slope range. Apply [2090](2090_sampling_individual_segments_in_two_successive_cuts.md#power) with at most $m^{3\lambda}$ pieces per index, padding by empty indices to $U,V$. Add back the loss to get (2). $\square$
