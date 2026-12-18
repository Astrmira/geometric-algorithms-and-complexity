# 527　任意有限的有序组树都能用真实抛物线弦实现

2026-12-18 · [English proof](#english) · [整组入隙](526_whole_group_intervals_in_separate_gaps_and_ordered_branching.md#tree) · [单组构造](519_one_endpoint_group_can_recur_with_arbitrarily_many_prior_and_later_uses.md#one) · [最高项复核](../experiments/verify_inner_zone_branching.py)

<a id="main"></a>

## 1　必要条件能单独实现到任意深度

**定理 1。** 给定任意有 $N$ 个结点的有限非空有序根树。用 $29N-15$ 条一般位置抛物线弦，可选一张 517 的左半段内部记录子表，在这张子表上按 525 §2 的顺序删减并保留第零色，恰有 $N$ 个端点组和 $3N-2$ 条记录。各组恰按给定树满足 526 定理 2 的父子关联与整组入隙，根组和非根组的最后一条都不向下传递。因而即使只在这些接触上建包含森林，525 的分叉秩也可任意大。

这里先选记录，再从零起编各中心的序号。518 与 525 的比较只用所列的前后记录及其真实相邻换线，允许先选子表。没有要求子表之外的换线消失。指定表每个接触只选一条内部记录，每个中心在删减后至多出现两次。定理没有实现 526 末段的同时高重数条件，也没有给出超线性内区。

<a id="block"></a>

## 2　一个块

用大参数 $U$，最终取充分大的二次幂，使下列有限多个有理指数乘 $\log_2 U$ 都为整数。每块取起始指数 $e>0$ 和峰值指数 $B>e$，中心弦 $j=[c,U^B]$，$0<c<U^e/1024$。对 $r=0,1,2$，或对 $r=0,\ldots,6$，各取两弦与一个接触。置
$$
\begin{aligned}
 w_r&=(B-e)4^{-r},&
 H_r&=B-w_r,&T_r&=B-3w_r/4,\\
 C_r&=B-2w_r/3,& G_r&=B-w_r/3,&t_r&=U^{T_r},\\
 k_r&=[\lambda_r U^{H_r},(r+1)U^{2B-e}],&&&
 i_r&=[-2U^{C_r},U^{G_r}].
\end{aligned}
$$
取 $5/4<\lambda_r<5/4+1/4096$。同一 $H_r$ 若用多次，按接触先后严格递减。后文给出的次序独立于这些系数。

在 $t_r$ 处，块内在场者是 $j$、$k_s$ 中的 $s\le r$ 和 $i_s$ 中的 $s\ge r$。利用弦 $[a,b]$ 的高差 $(x-a)(b-x)$，解两条支撑的交点得
$$
 y_r=(\lambda_r+o(1))U^{H_r}>\lambda_r U^{H_r},\qquad
 x_r=c+(2+o(1))U^{H_r}.
$$
确实，第一式用 $2B-e>B$，第二式用 $C_r+G_r=B+H_r$。两处中心高差均为 $\Theta(U^{B+H_r})$。较早的 $k_s$ 在两处有更大阶，较晚的 $k_s$ 高差为负。较晚的 $i_s$ 高差是 $\Theta(U^{B+H_s})$，较早的 $i_s$ 高差为负。故 $k_r\to j\to i_r$ 是真实的左半段连续记录，只须检查别块的符号。两次宽度比都趋于无穷。这里以及下文，比较只在指定的两个交点做，整个中间段靠仿射差插值。

<a id="schedule"></a>

## 3　排定全树的块

根组取指数 $e=1$。先放一块 $e=1,B=2$ 的短块作根的预备块。这里短块指三条记录，长块指七条。把变量 $P$ 初始化为 $2$。主块的 $c$ 取互异的小正常数，预备块用 $c=U^e/4096$。递归访问指数为 $e$ 的结点。

* 按次序对每个孩子，令 $P\gets1024P$，放主长块 $(e,B=P)$。其 $r=0$ 属本组，$r=4$ 属孩子组。孩子的指数为 $d=H_4=B-(B-e)/256$。
* 放孩子的预备短块 $(d,B_*=d+(B-d)/100)$。放完马上递归访问该孩子。$P$ 只随主块递增，不在返回时回退。
* 全部孩子访问完后，令 $P\gets1024P$，放主短块 $(e,B=P)$，其第零次给本组收尾。

每个孩子的预备块在接触次序中插在相应主长块的 $r=3$ 和 $r=4$ 之间，因为 $G_3<d$ 且 $2B_*-d<T_4$。其余主块按访问次序完全分开。每个新主块的 $T_0$ 超过所有旧块的最大端点指数。各主块新产生的正下标 $H_r$ 超过所有更早主块的端点指数。预备块的正下标 $H$ 严格处在 $d$ 与 $T_4$ 之间，根预备块的正下标在 $1$ 与 $2$ 之间。因此重复的 $H$ 只来自同组预备块的第零次、入边主长块的第四次（根无此项）及本组主块的第零次。

<a id="signs"></a>

## 4　别块不会遮住指定记录

**主块及根预备块彼此之间。** 较早块在较晚块的每个接触均已退出。任一旧弦的高差不超过旧弦宽度的平方，至多是 $O(U^{4P_{\rm old}})$，低于新交点的中心高差阶。反过来，新主块的中心和全部 $i_s$ 在旧接触在场，交点高差更大。新 $k_s$ 的起点指数若小于或等于旧记录的 $H$，它也在场且更高。同指数时用严格递减的 $\lambda$。如果大于旧 $H$，它就超过旧 $T$，故不在场且高差为负。最后一步用到日程中旧组的指数至多为该旧块的 $e$，新组的指数若来自该块更晚的下标，便超过旧 $T$。

**孩子预备块和它所在的主长块。** 在主块 $r\le3$ 时，预备块中心和全部 $k$ 均未开始，全部 $i$ 在场且有更大阶的高差，因为 $2d>B+H_3$。在 $r\ge4$ 时，预备块已全部退出，其任一高差至多为 $O(U^{2(2B_*-d)})$，且 $2(2B_*-d)<B+d$。

在预备块的接触处，主块中心、各 $k_s$（$s\le4$）和各 $i_s$（$s\ge4$）在场且更高。对 $k_4$ 用预备块先到，故其第零次的 $\lambda$ 更大。对 $i_4$ 用 $B+d>2B_*$。较早的 $i$ 已结束，较晚的 $k$ 未开始，在两处交点的高差均为负。

**其余组合。** 较晚主块对较早孩子预备块的比较与第一段相同。较晚孩子预备块的 $d$ 超过所有较早主块（不含它所在的主块）及这些主块内预备块的端点指数。故在那些旧接触处，新预备块中心与全部 $k$ 都未开始，$i$ 都在场且更高。反方向全退且高差更低。这样覆盖了每对块。

在指定交点处，除两定义线外，在场支撑严格高于交点，其余严格低于交点。下方角与指定接触都在同一开凸面的闭包上。各接触的名单互异，块内由 $k_s$ 的加入区分，跨主块由旧中心退出区分，同一主块内的预备块与主块接触由预备中心的在场区分。

<a id="count"></a>

## 5　删减和复核

在每组的尺度 $U^e$ 下，第零次及入边第四次的起点对归一后，左起点严格在 $(0,1/1024)$，右起点在 $(5/4,5/4+1/4096)$。510 引理 2 用无偏移网格，最小共同格为 $[0,2)$，下十层的格号为 $0,640$。各组尺度不同。所有用到的比较和归组在足够小的一般扰动下保持，可取有理端点并避开三线共点。

各中心删末两条，按原序号模四分色。第零色只剩短块的第零次和长块的第零、四次。每组第一条恰为预备块的第零次，删去后得到所需的组树。每条树边给一个主长块，每个结点另有两个短块。弦数 $15(N-1)+14N$，保留记录数 $2(N-1)+N$。由 526 的整组入隙，分叉秩至少为给定树的秩。

[复算程序](../experiments/verify_inner_zone_branching.py)把所有指数换成整数，以稀疏多项式最高非零项的符号比较支撑。不需要把 $U$ 近似成浮点数。七棵树共 1,896 条弦，848 条指定记录的两个交点共做 678,304 次严格上下比较，复算了 193 条删减后记录与 62 次整组入隙。

<a id="english"></a>

## English proof

### 1. Arbitrarily deep trees

**Theorem 1.** Every nonempty finite ordered rooted tree on $N$ nodes is realised by a selected table of genuine left-half records of $29N-15$ parabola chords in general position. On this table apply the deletions of 525 §2 and keep colour zero. There are exactly $N$ endpoint groups and $3N-2$ remaining records, with the prescribed parent-child incidences and whole groups inside the corresponding gaps as in Theorem 2 of 526. The rank in 525 can therefore be arbitrarily large even on these contacts.

Select the table before numbering each centre from zero. The arguments of 518 and 525 use only the listed records and their genuine adjacent switches, so this is allowed. We do not suppress unlisted switches. Each selected contact carries only one designated record and each centre survives at most twice. The construction does not meet the simultaneous high multiplicities at the end of 526 or give a superlinear lower bound.

### 2. Blocks

Let $U$ tend to infinity through powers of two for which all rational exponents used below give integral powers of two. A block with $0<e<B$ has centre $j=[c,U^B]$, $0<c<U^e/1024$. For $r=0,1,2$ in a short block or $r=0,\ldots,6$ in a long block take
$$
\begin{aligned}
 w_r&=(B-e)4^{-r},&
 H_r&=B-w_r,&T_r&=B-3w_r/4,\\
 C_r&=B-2w_r/3,&G_r&=B-w_r/3,&t_r&=U^{T_r},\\
 k_r&=[\lambda_r U^{H_r},(r+1)U^{2B-e}],&&&
 i_r&=[-2U^{C_r},U^{G_r}].
\end{aligned}
$$
Take $5/4<\lambda_r<5/4+1/4096$, strictly decreasing in contact order for equal $H$ across the construction. This order is independent of these coefficients.

At $t_r$ the active chords of the block are $j$, the $k_s$ for $s\le r$, and the $i_s$ for $s\ge r$. Equating the excesses $(x-a)(b-x)$ for the respective chords gives
$$
 y_r=(\lambda_r+o(1))U^{H_r}>\lambda_r U^{H_r},\qquad
 x_r=c+(2+o(1))U^{H_r},
$$
using $2B-e>B$ and $C_r+G_r=B+H_r$. The excess of $j$ at both positions is $\Theta(U^{B+H_r})$. Earlier $k_s$ have larger order while later ones are negative. Later $i_s$ have excess $\Theta(U^{B+H_s})$, earlier ones negative. Both width ratios diverge. It remains to check the signs from other blocks. Affine differences extend the endpoint comparisons over the middle edge.

### 3. Scheduling

Give the root exponent one and start with its preliminary short block $(1,2)$. Initialise $P=2$. Main blocks use distinct small positive constants $c$, preliminary blocks use $c=U^e/4096$. At a node of exponent $e$ proceed as follows.

* For each child in order multiply $P$ by 1024, place a main long block $(e,B=P)$, and use its records zero and four for the current group and the child's group, respectively. The child has exponent $d=H_4=B-(B-e)/256$.
* Place its preliminary short block $(d,B_*=d+(B-d)/100)$ and immediately recurse into the child. Never restore $P$ upon return.
* After the children, multiply $P$ by 1024 and place a main short block $(e,P)$ to finish the current group.

The preliminary contacts at a child occur strictly between records three and four of the parent block since $G_3<d$ and $2B_*-d<T_4$. Main blocks are separated in traversal order. Each new main $T_0$ exceeds all earlier blocks' endpoint exponents. The positive-index $H$ in a new main block exceed all earlier main blocks' endpoint exponents. Positive-index $H$ of an inserted preliminary block lie strictly between $d$ and $T_4$, and those of the root preliminary block lie between one and two. Thus repetitions of $H$ occur only at the designated group scales.

### 4. Cross-block signs

Compare main blocks and the root preliminary block first. At a later block's contacts all earlier chords have expired. Their excesses are bounded above by the squares of their widths, hence by $O(U^{4P_{\rm old}})$, smaller in order than the new centre excesses. At earlier contacts a later main centre and all its $i_s$ are active and higher. A later $k_s$ with start exponent at most the earlier record's $H$ is active and higher, using the strict order of $\lambda$ in a tie. A larger exponent exceeds the earlier $T$ and gives negative excess. Indeed a group scale inherited from an ancestor does not exceed the old block's $e$, and a new scale arising from a later index of the old block exceeds its earlier $T$.

For a child's preliminary block and its enclosing long block, at main indices through three the preliminary centre and $k$ have not started and all its $i$ are active and higher since $2d>B+H_3$. From index four on the preliminary chords have expired, with excesses at most $O(U^{2(2B_*-d)})$ and $2(2B_*-d)<B+d$.

At the preliminary contacts the main centre, the $k_s$ through index four and $i_s$ from index four on are active and higher. For $k_4$ use the larger $\lambda$ of the earlier preliminary record zero. For $i_4$ use $B+d>2B_*$. Earlier $i$ have ended and later $k$ have not started, all with negative excess at the designated crossings.

A later main block compares with an earlier inserted preliminary block as in the first comparison. A later child's preliminary exponent $d$ exceeds all endpoint exponents of earlier main blocks other than its enclosing block, and of their preliminary blocks. At those earlier contacts the new preliminary centre and $k$ have not started, all its $i$ are active and higher. In reverse all earlier chords are inactive and lower.

Hence at each crossing all other active lines lie strictly above it and inactive lines below. The lower sector belongs to the convex face of the prescribed contact. Masks are distinct by the added $k_s$ within a block, the expiration of earlier centres between main blocks, and the presence of the preliminary centre at its own contacts alone within the enclosing block's schedule.

### 5. Groups and checks

At scale $U^e$ the normalised left starts of the designated pairs are in $(0,1/1024)$ and the right starts in $(5/4,5/4+1/4096)$. Lemma 2 of 510 uses the unshifted grid with smallest common cell $[0,2)$ and depth-ten indices $0,640$. The scales of the groups are distinct. All comparisons and group memberships persist under sufficiently small generic rational perturbations avoiding triple concurrence.

Remove the last two records per centre and colour by original ordinal modulo four. Colour zero retains the short blocks' record zero and the long blocks' records zero and four. Removing the first record of each group removes precisely its preliminary record zero. Each tree edge gave one main long block and each node two short blocks, yielding $15(N-1)+14N$ chords and $2(N-1)+N$ retained records. Whole-group containment from 526 implies that the forest rank is at least the tree rank.

The [exact check](../experiments/verify_inner_zone_branching.py) clears exponent denominators and compares signs by the highest nonzero coefficients of sparse polynomials. Seven trees with 1,896 chords gave 848 designated records and 678,304 strict comparisons at their two crossings. The check recovered 193 retained records and 62 inclusions of whole groups in gaps.
