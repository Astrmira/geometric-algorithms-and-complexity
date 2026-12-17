# 365　用斜率和截距的两份计数共同选择直线

2026-12-17 · [English proof](#english) · [端点引理](364_disjoint_intervals_with_two_endpoint_measures.md#main) · [有序带](366_local_slope_comparison_for_ordered_affine_bands.md#main) · [平面弱网](367_finitely_many_baselines_and_nets_for_dispersed_rows.md#main)

<a id="main"></a>

## 1　两类选择

令 $R$ 充分大，$L=\log(2R)$，$E=\exp(\sqrt L)$。约定一个正数的档号为其以二为底的对数的下取整。给定至多 $M\le R^5$ 个带编号的实仿射函数 $g_i(x)=a_i x+b_i$，标号坐标为 $(x_u,y_u)$，$x_u>0$。令
$$
      h_{iu}=y_u-g_i(x_u),\qquad
      I_{iu}=[a_i,(y_u-b_i)/x_u]\quad(h_{iu}\ge0).
$$
每个函数可对应许多行，每行使用一些不同的标号。只在 $h_{iu}\ge0$ 时使用该关联。以下集合依赖函数表，选择不需要预知同一个函数会用于哪些行。

**定理 1。** 对每个 $i$ 可列出三份档号表 $X_i,H_i,D_i$，各至多 $E^4$ 项。对每个标号 $u$ 可选至多 $E^{C}$ 对数 $(a,b)$，$C$ 为绝对常数，满足 $a x_u+b=y_u$。若
$$
  h_{iu}>0,\qquad [x_u]\notin X_i,\qquad
  [h_{iu}]\notin H_i,\qquad [h_{iu}/x_u]\notin D_i,                \tag{1}
$$
其中方括号表示档号，则至少一对所选数满足
$$
                             a\ge a_i,\qquad b\ge b_i.              \tag{2}
$$

**定理 2。** 仍用同一个 $X_i$。固定一个标号 $u$。在 $[x_u]\notin X_i$ 的那些关联中，若取一组函数下标满足
$$
          x_u|a_i-a_j|> 5\max(h_{iu},h_{ju})
                           \quad(i\ne j),                          \tag{3}
$$
则其个数至多 $E^C$。此处允许高度为零，不查另外两份档号表。

## 2　哪些档号要单列

取 $\theta=1/E$。在全部斜率的计数测度上记 $a_i$ 的活跃档号为 $A_i$，在全部截距的计数测度上记 $b_i$ 的活跃档号为 $B_i$，按 [364 式 (1)](364_disjoint_intervals_with_two_endpoint_measures.md#main) 定义，内外半径常数改为 $1/128,128$，计数按模十四进行。由该篇第 1 节的计数，各有 $O(EL)$ 项。置
$$
 \begin{aligned}
 X_i &= B_i-A_i+\{-1,0,1\},\\
 H_i &= B_i+\{-5,-4,\ldots,5\},\\
 D_i &= A_i+\{-5,-4,\ldots,5\}.
 \end{aligned}                                                     \tag{4}
$$
集合相加或相减遍历所有配对。对充分大的 $R$ 各表长至多 $E^4$。

固定 $u$，左端点用全体 $a_i$ 的计数，右端点用全体 $(y_u-b_i)/x_u$ 的计数。后者是截距分布经反射、平移及缩放所得。用放宽的半径处理缩放后的档号取整。若右端点在 364 原常数下于 $j$ 活跃，则 $j+[x_u]\in B_i$。确实，原右端内外半径乘 $x_u$ 后，内半径至少为新内半径，外半径至多为新外半径。左端若活跃也有 $j\in A_i$。于是 $[x_u]\notin X_i$ 排除了任何一档上同一区间两个端点同时活跃。

若某个不交子族的跨度为 $D$，$j=\lceil\log_2 D\rceil$，且 $|I_{iu}|\ge D/4$，则 $D/4\le h_{iu}/x_u\le D$。故 $[h_{iu}/x_u]$ 距 $j$ 至多三，$[h_{iu}]$ 距 $j+[x_u]$ 至多四。由 (4)，满足 (1) 的区间在此时两端均不活跃。

## 3　从不交到同时可用的数对

对固定 $u$，满足 (1) 的区间中任意两两不交子族均满足 364 的两个条件，故大小至多
$$
               \exp\big(O(1+\log M/\log E)\big)\le E^C.
$$
用最小右端点贪心刺穿全部区间，所用点数至多为上述最大不交数。每个刺点 $a$ 取 $b=y_u-a x_u$。落在 $I_{iu}$ 等价于 (2)。这证明定理 1。

在 (3) 下，任意两个区间的左端相距大于较大长度的五倍，所以间隙大于较大长度的四倍。若两个长度均为零，左端也不同。故 364 关于长区间的第二条件自动满足，第一条件只用 $X_i$。同一界证明定理 2。$\square$

<a id="median"></a>

## 4　让一行中的许多标号使用同一条线

**推论 3。** 可预定至多 $n E^{C'}$ 份记录，每份为一个标号 $u$ 与一条仿射直线 $g$，使得对于同一 $i$ 的任何一批 $m$ 个满足 (1) 的标号，都有一条 $g$ 至少带有 $m/O(\log^2(2M))$ 个这些标号的记录，并对每个这样的标号满足
$$
                         g_i(x_u)\le g(x_u)\le y_u.                 \tag{5}
$$

**证明。** 在不同的 $a_i$ 上建平衡二叉搜索树，每次取中位数。在 $b_i$ 上另建一棵。对任意实数 $v$，记按 $v$ 比较直到遇到相等或空孩子所经过的键为其路径。若键 $s\le v$，搜索 $s$ 和 $v$ 的路径必共用一个在 $[s,v]$ 中的键，取首次分叉处或先停止处即可。

对每个 $u$ 及定理 1 的每个 $(a,b)$，将两条搜索路径的所有键配对，记下相应直线及 $u$。给定 $i$，用 (2) 对两棵树各取一个公共键，它们分别介于 $a_i,a$ 和 $b_i,b$ 之间。因 $x_u>0$，给出 (5)。所用键对又在 $a_i,b_i$ 的固定路径积中，只有 $O(\log^2(2M))$ 种。按标号各取一份见证后抽屉即得结论。$\square$

<a id="english"></a>

## English proof

For large $R$ let $L=\log(2R)$ and $E=\exp(\sqrt L)$. Write $[z]=\lfloor\log_2 z\rfloor$ for $z>0$. Given $1\le M\le R^5$ affine functions $g_i(x)=a_i x+b_i$ and labels with $x_u>0$, let $h_{iu}=y_u-g_i(x_u)$. For nonnegative heights use the interval $I_{iu}=[a_i,(y_u-b_i)/x_u]$. The same functions may serve many different rows of labels.

Take $\theta=1/E$. Let $A_i,B_i$ be the active bins of $a_i,b_i$ for the two counting measures of slopes and intercepts. Use [364, (1)](364_disjoint_intervals_with_two_endpoint_measures.md#main) with radii constants $1/128,128$ and count modulo fourteen. Each list has $O(EL)$ entries. Define $X_i,H_i,D_i$ by (4), with all pairwise differences allowed. Each has at most $E^4$ entries for large $R$.

Fix $u$. Count left endpoints using all $a_i$ and right endpoints using all $(y_u-b_i)/x_u$. The latter measure is obtained by reflecting, translating and scaling the intercept measure. If the right endpoint is active in bin $j$ with the original radii of 364, then $j+[x_u]\in B_i$. Indeed, multiplying the two radii by $x_u$ gives an inner radius at least the modified inner one and an outer radius at most the modified outer one. Activity on the left likewise implies $j\in A_i$. Thus $[x_u]\notin X_i$ excludes simultaneous activity at both endpoints at any bin.

For a disjoint subfamily of span $D$ set $j=\lceil\log_2 D\rceil$. If $|I_{iu}|\ge D/4$, then $D/4\le h_{iu}/x_u\le D$. Hence $[h_{iu}/x_u]$ is within three of $j$ and $[h_{iu}]$ is within four of $j+[x_u]$. Under (1) neither endpoint is active at $j$. The two hypotheses of 364 now give an upper bound $\exp(O(1+\log M/\log E))\le E^C$ on any disjoint family of the intervals satisfying (1). Greedily piercing at the least remaining right endpoint uses at most this many points. For every piercing value $a$ set $b=y_u-a x_u$. Membership in $I_{iu}$ is equivalent to (2). Thus for each label we have at most $E^C$ pairs on its dual line, providing a coordinatewise upper bound for the parameters of every function satisfying (1).

For the second assertion take only $[x_u]\notin X_i$ and allow zero heights. Under (3) the left endpoints of every pair are separated by more than five times the larger length, so the gap exceeds four times that length. This includes distinct singleton intervals. The long-interval condition of 364 is vacuous and the same cardinality bound follows.

Finally build two balanced binary search trees on the distinct slopes and on the distinct intercepts, using a median at each step. For any real value $v$, record the keys visited until equality or an empty child. For a key $s\le v$, the paths for $s,v$ share a key in $[s,v]$ at their first divergence or the earlier stopping point. For each label and each previously chosen pair $(a,b)$ take all pairs of keys on the two search paths, recording the corresponding affine line together with the label. The total number of records is at most $n E^{C'}$. By (2) two common keys lie between $a_i,a$ and $b_i,b$, respectively. Since $x_u>0$ they give (5). These keys also lie on the two fixed paths for $a_i,b_i$, with only $O(\log^2(2M))$ pairs. Thus among any $m$ labels satisfying (1) for one function $g_i$, a single recorded line works in (5) for at least $m/O(\log^2(2M))$ distinct labels. $\square$
