# 532　同一批端点组能同时在任意多条长串中重现

2026-12-18 · [English proof](#english) · [单组构造](519_one_endpoint_group_can_recur_with_arbitrarily_many_prior_and_later_uses.md#main) · [余表约定](525_two_kinds_of_repetition_on_the_laminar_contact_forest.md#fork) · [逐层精确复算](../experiments/verify_inner_zone_layers.py)

<a id="main"></a>

## 1　一个组改成一整条串

**定理 1。** 给定正整数 $m,q,h$，可以在抛物线上用
$$
                           m(q+2+4hq)
$$
条一般位置弦实现 $m$ 个不同接触。每个接触有同一条上链上的 $q$ 个连续内部记录。按中心左端点递增排为 $1,\ldots,q$，每一列都固定属于 510 引理 2 的同一个组，不同列的组互异。每个指定中心在这个接触之前、之后各至少还有 $h$ 条内部记录。这里 $K=256$，全部指定记录均可取 $t-a_j>100d$。

**推论 2。** 经 525 第 2 节删减后，对任意给定 $m,q$，仍可使同色的 $q$ 个不同组在 $m$ 个指定接触的长串中全部出现。这里允许在串内跳过未选的列。还可让这些记录各自在原表中有任意多的前后复用。

事实上取 $4q$ 列、$(m+1)4^{4q}$ 层及足够大的 $h\ge2$。按每层指定记录在各自原表中的序号模四组成向量，先选 $m+1$ 层向量相同，再选其中 $q$ 列同色。保留这批层中接触较晚的 $m$ 层。每个组的第一条已不会落在所保留的记录上。每个中心的末两次删减是在原表中做的，也不影响指定记录。

这个结论排除了限制长串之间共同端点组数的办法。不同层使用不同中心，定理并未给出记录数除以弦数无界的例子。

<a id="mainrow"></a>

## 2　每层的主弦

取充分大的二的整数次幂 $V$，写 $B_i=2+i,\ W_i=V^{B_i}$，$0\le i\le q+1$。各层分别选
$$
             3/2<c_{q+1}<\cdots<c_0<3/2+2^{-16}.
$$
同一列的 $c_i$ 随层号严格增加。可以预先给每个常数指定足够小的开选取区间，所有上述严格间隔均有正下界。先固定 $V$，然后每层在前面各层固定后再选本层的充分大参数 $U$。放入主弦
$$
         J_i=[a_i,UW_i],\qquad a_i=-c_i/W_i,\qquad t_0=\sqrt U .
$$
相邻主弦的交点横坐标趋于
$$
              z_i=(c_i-c_{i+1})/(W_{i+1}-W_i),\qquad 0\le i\le q .
$$
这是把支撑除以 $U$ 后在有界区间上趋于 $W_i x+c_i$ 的结果。$z_0>z_1>\cdots>z_q>0$，因为 $V$ 可预先选得充分大。实际相邻交点也按此排序。斜率严格递增，故主弦的整个下包络依次为 $J_{q+1},\ldots,J_0$，各交点其余主弦严格在上。相邻宽度比超过 $256$，交点都在左半段。

同一列的点对 $(a_i,a_{i+1})$ 除以 $1/W_i$ 后成为 $(-c_i,-c_{i+1}/V)$。无偏移网格的最小共同祖格为 $[-2,0)$，向下十层的两个子格固定。复原尺度后组名与层无关，且列不同则祖格宽度不同。

<a id="flanks"></a>

## 3　每一列两侧的复用

对于 $1\le i\le q$，以下坐标全都相对 $a_i$ 书写。中心弦是 $[0,UW_i-a_i]$。令 $-h\le r\le h,\ r\ne0$，$w=4^{-r}$。各对的长邻弦右端取 $\lambda U^3$，其中 $\lambda$ 是互异正整数。写 $H,T,C,G$ 为依次从同一数减去 $w,3w/4,2w/3,w/3$ 的四个指数，总有 $H<T<C<G<H_{\rm next}$，最后一项只在同侧还有下一个 $r$ 时使用。

**负下标。** 从 $1$ 减。加弦和接触为
$$
        [U^H,\lambda U^3],\qquad [-2W_i U^C,U^G],\qquad U^T .
$$
$H,C,G,T$ 均负。与中心的进入、退出横坐标分别为 $(1+o(1))U^H$ 和 $(2+o(1))U^H$，进入严格在长邻弦起点以后。可用 519 第 2 节的交点计算，短邻弦的左移多乘 $W_i$，正好与中心长的系数抵消。两端中心高差同阶于 $W_i U^{1+H}$，趋于零。较早长邻弦在上，较晚长邻弦尚未开始。较晚短邻弦的高差同阶于 $2W_i U^{1+H_{\rm later}}$，较早短邻弦已经结束。

这些接触和换线都趋于 $a_i$。其他列的负下标短邻弦在各自起点附近收缩，远离此处。其他列的主弦和负下标长邻弦按起点在左或在右，分别在场且严格在上，或不在场且严格在下。所有正下标短邻弦在场且高差趋于正无穷，正下标长邻弦尚未开始。

**正下标。** 从 $B_i$ 减。加弦和接触为
$$
          [UV^H,\lambda U^3],\qquad [-2UV^C,UV^G],\qquad UV^T .
$$
把相对横坐标除以 $U$。当 $U$ 趋于无穷，进入坐标从上方趋于 $V^H$，退出坐标趋于
$$
                \frac{2V^{C+G}}{V^{B_i}-V^G+2V^C}
                        =(2+o_V(1))V^H.
$$
第二式用 $C+G=B_i+H$。故预先取 $V$ 充分大，再取 $U$ 充分大，便有正长中间段。高差除以 $U^2$ 后，中心在两端的量级均为 $V^{B_i+H}$。较早列的主弦已经结束，较晚列的主弦严格在上。按 $(i,r)$ 字典序，所有较早的正下标短邻弦已经结束，较晚者高差除以 $U^2$ 后量级为 $V^{B_{i'}+H'}$，严格高于中心。这里用到 $B_{i-1}<H<T<C<G<B_i$。长邻弦中，负下标及较早的正下标都在场且严格在上，较晚的尚未开始。所有负下标短邻弦已结束。

两侧各有长邻、中心、短邻依次缩短超过 $256$ 倍的两个左半段换线，且 $t-a_i>100d$，由上述指数间隔即得。回看 $t_0$ 的主串，负下标长邻弦和正下标短邻弦在场，在每个主交点的高差分别为 $U^3$ 和 $U^2$ 量级。负下标短邻弦已结束，正下标长邻弦尚未开始，它们在交点处都低于抛物线。故辅助弦未挡住主串。

<a id="layers"></a>

## 4　逐层加入

新层先微调 $c_i$，避开全部旧端点。各层的负下标指定位置可预先限制在各自列的小邻域，列间严格分离。同列新 $a_i$ 严格小于所有旧 $a_i$。因此对于旧负下标的每组三个位置（两换线与接触），新主弦和负下标长邻弦的起点都在三者的同一侧。在旧主串和正下标的所有指定位置，它们的起点都在左侧。凡在场者在旧换线处的高差都趋于正无穷。新负下标短邻弦收缩离开旧指定位置，正下标长邻弦向右远离，正下标短邻弦则横跨旧数据且高差趋于正无穷。

反过来，对新层负下标记录，旧支撑在 $a_i$ 处高差非零，而新中心高差趋零。对于新主串，旧弦在 $t_0$ 全退，主交点处旧支撑有界而新高差趋于正无穷。对于新层正下标，整个指定部分最终都在旧弦右端以外。

由此得到每个交点处的严格上下比较。和 519 一样，支撑差仿射，故各段都在对应面上链。层内的负下标接触可由对应列只在局部在场的短邻弦及依次开始的长邻弦区分。正下标接触则由正下标长邻弦依次开始而相互区分，且主串接触还没有正下标长邻弦在场。跨层时，新负下标名单可由新层相应的短邻弦区分，新主串及正下标名单不含任何旧弦，而旧名单各含旧弦。最后作一般位置微扰，保持全部有限严格比较与分组。$\square$

四组[精确复算](../experiments/verify_inner_zone_layers.py)以 $U_m,\ldots,U_1,V$ 顺序比较非零 Laurent 多项式的最高项。在 615 条弦、284 个不同名单上，检查 132,018 次严格上下比较，恢复 319 条指定记录，其中 47 条在 12 个同时承载多列的主串中。复算检验具体参数和符号，任意规模由上面的构造给出。

<a id="english"></a>

## English proof

**Theorem.** For positive $m,q,h$ one can realize $m$ distinct contacts on the parabola with $m(q+2+4hq)$ chords in general position. Each contact has $q$ consecutive internal records on one ceiling. In order of increasing left endpoints, each column has the same dyadic group of Note 510 throughout, and different columns use different groups. Every designated centre has at least $h$ earlier and $h$ later internal records. All the designated records satisfy $t-a_j>100d$, with $K=256$.

For an array surviving §2 of Note 525, start with $4q$ columns, $(m+1)4^{4q}$ layers and sufficiently large $h\ge2$. Select $m+1$ layers with the same vector of original ranks modulo four, then $q$ columns with the same residue. Keep the latest $m$ of these layers. Neither the last two deletions per centre nor the first deletion per coloured group removes the selected entries. This gives a common set of groups even in the retained table, allowing gaps within a run. The different layers use different centres, so this does not give superlinear complexity.

**Main chords.** Fix a sufficiently large power of two $V$. Put $B_i=2+i$, $W_i=V^{B_i}$ for $0\le i\le q+1$. In each layer choose
$$
              3/2<c_{q+1}<\cdots<c_0<3/2+2^{-16},
$$
increasing strictly down each column. Prescribe small open ranges in advance with positive lower bounds on all required gaps. In each layer take $U$ sufficiently large after fixing the preceding layers. Use
$$
         J_i=[a_i,UW_i],\qquad a_i=-c_i/W_i,\qquad t_0=\sqrt U .
$$
On bounded sets the supports divided by $U$ tend to $W_i x+c_i$. The limiting consecutive crossings $(c_i-c_{i+1})/(W_{i+1}-W_i)$ are positive and strictly decreasing in $i$. Thus the increasing slopes give the full chain $J_{q+1},\ldots,J_0$ with strict comparisons at every crossing against the remaining main chords. The width ratios exceed $256$ and the switches lie on the left halves. Normalizing $(a_i,a_{i+1})$ by $1/W_i$ gives $(-c_i,-c_{i+1}/V)$ with smallest unshifted common dyadic cell $[-2,0)$ and fixed descendants ten levels below it. Restoring the scale gives distinct groups for distinct columns.

**Flanking records.** Fix $1\le i\le q$ and translate to origin $a_i$. The centre is $[0,UW_i-a_i]$. For $-h\le r\le h$, $r\ne0$, set $w=4^{-r}$. Subtract $w,3w/4,2w/3,w/3$ from a common base to obtain $H,T,C,G$, respectively. They increase strictly and $G$ is smaller than the next $H$ on the same side. Take distinct positive integers $\lambda$ for the long neighbours.

For negative indices the base is $1$. Use the two chords and contact
$$
          [U^H,\lambda U^3],\quad [-2W_i U^C,U^G],\quad U^T .
$$
All four exponents are negative. As in §2 of Note 519, entry and exit are $(1+o(1))U^H$ and $(2+o(1))U^H$, with entry strictly after the long chord starts. The factor $W_i$ in the left shift compensates for the length coefficient of the centre. Its excess at either switch has order $W_i U^{1+H}$ and tends to zero. Earlier long neighbours are higher and later ones have yet to start. Later short neighbours have excess of order $W_i U^{1+H_{\rm later}}$ and earlier ones have ended. The switches and contact approach $a_i$. Short negative-index neighbours of other columns shrink away. Their main and long chords either start to the left and are strictly higher or start to the right and are strictly lower. All positive-index short neighbours span these locations with diverging excess, and their long counterparts have yet to start.

For positive indices use base $B_i$ and
$$
         [UV^H,\lambda U^3],\quad [-2UV^C,UV^G],\quad UV^T .
$$
Divide the relative coordinate by $U$. Entry tends to $V^H$ from above. Exit tends to
$$
          \frac{2V^{C+G}}{V^{B_i}-V^G+2V^C}=(2+o_V(1))V^H,
$$
since $C+G=B_i+H$. Fixing $V$ large and then taking $U$ large gives a genuine middle piece. At both ends its excess divided by $U^2$ has order $V^{B_i+H}$. Earlier main chords have ended and later ones are higher. In lexicographic order of $(i,r)$, earlier positive-index short chords have ended and later ones have normalized excess of order $V^{B_{i'}+H'}$, strictly larger. Here $B_{i-1}<H<T<C<G<B_i$. The negative-index long chords and the earlier positive-index long chords are active and higher. The later long chords have yet to start. All negative-index short chords have ended.

These exponent gaps also give both left-half conditions, both width ratios and $t-a_i>100d$. At the main contact, negative-index long and positive-index short chords are active, with excess of orders $U^3$ and $U^2$ at the main crossings. The other auxiliaries are inactive and below the parabola there.

**Adding layers.** Avoid all old endpoints when choosing the new $a_i$. Negative-index witnesses can be kept in small disjoint column neighbourhoods. The new start in the same column lies strictly to the left of the old one. Consequently for each old negative-index contact and its two switches, a new main or negative-index long chord starts on the same side of all three positions. At old main and positive-index positions all these chords have started. Whenever active they have diverging excess at the old switches. New negative-index short chords shrink away, positive-index long chords recede to the right, and positive-index short chords span the old data with diverging excess.

Conversely, near a new $a_i$ old excesses have fixed nonzero signs while the new negative-index centre excess tends to zero. At the new main contact old chords have expired and their supports stay bounded at the main switches, where the new excess diverges. All new positive-index witnesses eventually lie beyond the old endpoints.

Affine support differences extend the comparisons from the switches to the intervening pieces. The negative-index contacts are distinguished by their local short chords and successive long starts. The positive-index contacts are distinguished by successive positive-index long starts, none yet present at the main contact. Across layers the new negative-index contacts have local short chords absent at all older contacts, and the other new contacts retain no old chord. A small generic perturbation preserves all strict comparisons and dyadic groups. $\square$

The exact check orders the leading terms of Laurent polynomials by $U_m,\ldots,U_1,V$. Four finite instances give 132,018 strict comparisons for 615 chords at 284 distinct active sets, recovering 319 designated internal records including 47 centres on 12 simultaneous main runs.
