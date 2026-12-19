# 793　沿同一面外墙退到前一条弦

2026-12-19 · [English proof](#english) · [外链与轻段](792_a_partition_of_the_outer_chain_by_actual_exits_through_the_roof.md#main) · [四角图](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#sweep) · [端点价格](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#graph) · [实际横贯](740_red_side_parity_and_the_price_of_the_opposite_blue_edge.md#two) · [邻排](641_sharp_cuttings_for_rooted_trees_of_nested_columns.md#ends)

<a id="main"></a>

## 1　新行先在剩余的列上合并

沿用 792。对一串有共同区间的块 $D$ 写 $V_D(v,w)$ 为两道蓝端 $v,w$ 之间的真实四角上壳，$Y_D(v,w)=[V_D(v,w),U]$。令
$$
        Y_i=Y_{X_i}(s_i,d_i),\qquad x_i=x(Y_i)
               =p\,\#\{a:\partial T_a\cap Y_i\ne\varnothing\}.
$$
下标零用根。$C_i$ 合计止块 $u_i$ 在 $d_i$ 的两条极端原列端价，单列可重复计。取轻段中**任意**非空连续区间 $I=[l,r]$，用
$$
         v=d_{l-1},\qquad w=d_r,\qquad
         A_I=V_{X_{r+1}}(v,w).
$$
这是该区间留给右方所有列的一张图。$v=w$ 或 $X_{r+1}$ 为空时略去。相应空项算零。

**引理 1。** 对所有这些选择同时有
$$
  \boxed{\displaystyle
        \omega(A_I)\le 1+x_{r+1}+x_r+x_{l-1}+C_r+C_{l-1}.}         \tag{1}
$$
$C_i$ 按 710 取各项之和，可把各项加常数倍。不必向 $s_{r+1}$ 或 $d_0$ 的见证反复收费。

<a id="back"></a>

## 2　两个相反的方向

**证明。** 只看非空情形。设 $g$ 为一张接触 $A_I$ 的非真三角形的平面高度。先去掉原边碰 $Y_{r+1},Y_r,Y_{l-1}$ 的标签，按 629 的闭层性质恰有 $p$ 权。沿蓝向扩展区间只会降低四角图，所以 $Y_{X_{r+1}}(v,w)\subseteq Y_{r+1}$。再去掉碰到 $\widehat v,\widehat w$ 的标签。两道普通真交整段上的接触由 $C_{l-1},C_r$ 支付，因为从相应止块经过其余子块一直到外墙都在同一折线上。

由 740 第 2 节，余下的实际等高线横贯两红侧，在两道蓝边各自严格同号，两端异号。若 $w$ 负，用紧靠 $X_{r+1}$ 左边的 $u_r$。其邻排在共享墙上延续过整个 $[v,w]$，见 641 第 3 节。按 710 第 3 节，实际横贯进入见证格，原边进入该格或完整截面上的负端名单以及两头整段已足够，故这部分也由上述端价支付。

余下的方向为 $v$ 负、$w$ 正。记 $[a,b]_U$ 为 $W$ 上两真高度间的仿射弦。在 $W$ 上有实际接点 $c\in(v,w)$，满足 $g(c)=[v,w]_U(c)$。行号和 $c$ 的比较都用 $W$ 的顺序。由凹性，
$$
   [s_r,w]_U\le [v,w]_U\le U\quad\text{在 }[v,w]\text{ 上}.
$$
$g-U$ 的负区间含 $v$，正端在 $w$。故穿出点 $\theta$ 在 $[c,w)$ 内。从 $c$ 到 $\theta$，$g$ 不低于 $[v,w]_U$ 且不高于 $U$，整段在 $Y_r$ 中。没有该标签的原边，故穿出处确有实际接触。若 $g(d_0)<U(d_0)$，已由 792 的第一类支付。若 $v=d_0$，只会是这种情形。

现在设 $d_0<v$，且 $g(d_0)\ge U(d_0)$。在 $[d_0,v)$ 有唯一 $c'$ 使
$$
                   g(c')=[d_0,v]_U(c').
$$
两点 $c',c$ 的高度都介于 $[s_r,w]_U$ 和 $U$ 之间。下沿为同一仿射弦，上沿凹，故从 $c$ **退到** $c'$ 的整段仍在 $Y_r$ 中。于是 $c'$ 也是实际接点。$c'=d_0$ 时已属第二类，普通角约定下不会发生。

<a id="previous"></a>

## 3　退到的是完整前图的侧弦

$c'$ 落在 $V_{X_{l-1}}(d_0,v)$ 的右侧。这里使用的是原中位树上一个仍包含 $u_{l-1}$ 的节点。其整层包含于 $Y_{l-1}$。如果实际遇到这张图的 $d_0$ 边，按 792 的第二类支付，因为穿出 $\theta$ 已经证实且属于本区间。碰 $v$ 边已付。否则从 $c'$ 在该图上应用 740 第 2 节，得到实际横贯，整道 $v$ 为负，整道 $d_0$ 为正。

取 $u_{l-1}$ 在图内的一条极端原列。它的两条横线都完全在前图的两条蓝边内，故在本排上已有严格符号。按 710 第 3 节，横贯线进入此格，或有原边进入开格，或有完整闭截面，后一种直接列入 $v$ 的负端名单。这里只用 $C_{l-1}$，没有再计整个 $\widehat{d_0}$。两类穿出的总权至多 $\sum_{i=l}^r M_i\le1$。这证明 (1)。$\square$

退行时不用 $A_I$ 所在的新行层作为保护。该层在 $v$ 截止。真正保护从 $c$ 到 $c'$ 的是更宽的 $X_r$ 的全高中位矩形在同一面外墙上的截面。

<a id="english"></a>

## English proof

### 1. Merging the fresh rows on the remaining columns

Use the notation of 792. For a sequence $D$ of blocks with a common interval, write $V_D(v,w)$ for the upper hull of the four true corners between blue ends $v,w$ and $Y_D(v,w)=[V_D(v,w),U]$. Set
$$
        Y_i=Y_{X_i}(s_i,d_i),\qquad x_i=x(Y_i)
               =p\,\#\{a:\partial T_a\cap Y_i\ne\varnothing\}.
$$
Index zero refers to the root. Let $C_i$ sum the prices at $d_i$ for the two extreme original columns of the stop $u_i$, with repetition allowed. For **any** nonempty subinterval $I=[l,r]$ of a light part put
$$
         v=d_{l-1},\qquad w=d_r,\qquad
         A_I=V_{X_{r+1}}(v,w).
$$
This is the graph left by the interval on all later columns. Omit it when $v=w$ or $X_{r+1}$ is empty. Use zero for empty terms.

**Lemma 1.** Simultaneously for all these choices,
$$
  \boxed{\displaystyle
        \omega(A_I)\le 1+x_{r+1}+x_r+x_{l-1}+C_r+C_{l-1}.}         \tag{1}
$$
Use sums of the entries of 710 for the prices, increasing their absolute constants if needed. There is no repeated charge to the witness of $s_{r+1}$ or $d_0$.

### 2. The two directions

**Proof.** Assume the graph is present. Let $g$ be the plane height of a nontrue triangle meeting $A_I$. Remove labels whose original edges meet $Y_{r+1},Y_r,Y_{l-1}$. Their weights are exactly $p$ by the closed layer property of 629. Extending the row interval lowers the four-corner graph, so $Y_{X_{r+1}}(v,w)\subseteq Y_{r+1}$. Also remove contacts with $\widehat v,\widehat w$. These full ordinary true intersection segments are charged to $C_{l-1},C_r$. The fold continues from the corresponding stop through all intervening blocks to the outer wall.

By Section 2 of 740 the remaining actual level trace crosses both red sides. Each blue end has constant strict sign and the signs are opposite. If $w$ is negative use $u_r$ immediately to the left of $X_{r+1}$. Its run continues on the shared wall throughout $[v,w]$ by Section 3 of 641. Section 3 of 710 extends the crossing into the witness cell. An original edge entering that cell, the negative terminal list of full sections and the two full segments suffice, all charged to the stated prices.

The remaining direction has $v$ negative and $w$ positive. Write $[a,b]_U$ for the affine chord between true heights on $W$. There is an actual contact $c\in(v,w)$ on $W$ with $g(c)=[v,w]_U(c)$. We compare fold indices with $c$ using the order on $W$. By concavity,
$$
   [s_r,w]_U\le [v,w]_U\le U\quad\text{on }[v,w].
$$
The negative interval of $g-U$ contains $v$ and the sign at $w$ is positive. Thus the exit $\theta$ lies in $[c,w)$. From $c$ to $\theta$, $g$ lies above or on $[v,w]_U$ and below or on $U$. This segment lies in $Y_r$ and avoids the original edges of the triangle. The exit is therefore actual. If $g(d_0)<U(d_0)$ we have the first class of 792, which always applies when $v=d_0$.

Suppose $d_0<v$ and $g(d_0)\ge U(d_0)$. There is a unique $c'\in[d_0,v)$ with
$$
                   g(c')=[d_0,v]_U(c').
$$
Both heights at $c',c$ lie between $[s_r,w]_U$ and $U$. The lower bound is the same affine chord and the upper bound is concave, so the entire return segment from $c$ to $c'$ stays in $Y_r$. Thus $c'$ is an actual contact as well. Equality $c'=d_0$ would be in the second class and is excluded at ordinary corners.

### 3. The preceding graph

The point $c'$ lies on the right side of $V_{X_{l-1}}(d_0,v)$. This original median node still contains $u_{l-1}$. Its indicated layer lies in $Y_{l-1}$. If the triangle meets the $d_0$ edge of this graph, charge it to the second class of 792. Its exit $\theta$ has already been verified inside the interval. Contacts with the $v$ edge have been paid. Otherwise apply Section 2 of 740 starting at $c'$ on this graph. There is an actual crossing with all of $v$ negative and all of $d_0$ positive.

Choose an extreme original column of $u_{l-1}$ inside this graph. Both of its transverse segments lie entirely in the corresponding blue ends, so the strict signs already hold throughout the run there. By Section 3 of 710 the crossing enters the cell. Either an original edge enters the open cell or the full closed section exists. The latter goes directly on the negative list of $v$. This uses only $C_{l-1}$ without charging the entire $\widehat{d_0}$ again. The two exit classes together have weight at most $\sum_{i=l}^r M_i\le1$. This proves (1). $\square$

The fresh layer of $A_I$ ends at $v$. The section protecting the return from $c$ to $c'$ comes from the full-height median rectangle of the wider $X_r$ on that same wall.
