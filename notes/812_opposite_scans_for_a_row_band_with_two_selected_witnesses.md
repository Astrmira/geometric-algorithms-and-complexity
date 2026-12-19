# 812　从一批新行的两份选线起步，允许两条截线相隔任意多列

2026-12-19 · [English proof](#english) · [下降扫描](704_reading_crossings_by_two_descents_or_a_first_closure.md#main) · [未查名单](715_a_uniform_fresh_list_on_coherent_transversals.md#scan) · [相减](716_a_square_root_bound_for_intermediate_depth_by_subtracting_scans.md#counts) · [截线](742_reading_a_transversal_in_every_opposite_run_even_at_a_singleton.md#main) · [抽薄](770_deletion_certificates_for_posts_with_unknown_sources.md#main) · [候选表](782_two_independent_reserves_and_direct_signals_at_corners.md#two) · [新行](811_counting_intersecting_pairs_in_the_new_rows_of_a_column_piece.md#main)

<a id="main"></a>

## 1　条件于原来的入样集合

沿用 811。将一份非空 $E$ 上的普通真折线从 $v$ 到 $w$ 依次记为 $q_0,\ldots,q_h$。从 $v$ 的见证排出发朝 $w$ 读，称为 $\alpha$。从 $w$ 的见证排出发朝 $v$ 读，称为 $\beta$。两份见证均可在矩形内部或用外侧紧邻排。取 782 第 3 节允许的实际排内微移截线，沿本排读取。由 641 第 3 节及 742 第 3 节，每条截线都见到同一组折线，端线也在普通真交段内。越过最后一条线只需紧接的一小段。

在每条截线上单独运行 704 的主扫描。第三个真面在折线开段发生实际交点就会进入该处的正厚间隙，故所有所经的横段都在同一普通真交间隔内。端点有三面点时只取到其前，纯标记在该三面点实际取等由一般位置排除。

**引理 1。** 有非负量 $Z_E$，满足 $\mathbb E\sum_E e^{c Z_E}=O(N)$。记 $L=\log(2+h)+Z_E$。在任一截线上同时有以下性质。

* 扫完任意前缀后，取起步及前缀中每条折线，从所扫位置延到固定常数条共同的横截直线，限于同一普通真交间隔。所有这些段上主扫描尚未问过的不同纯标记总数至多 $CL$。
* 在任意连续 $b$ 次换面中，首次问到的失败数 $D$ 与可恢复成功数 $S'$ 满足
$$
                  |D-2S'|\le C(\sqrt{bL}+L).                    \tag{1}
$$
这里可用一份同时成功的删样来解释“可恢复”。两次扫描互不交付查找记录。

**证明。** 用 770 的同时抽薄和 782 的第一种候选表。先给定 $A,T_*,K$，再给定原来的 $S$，即除 $A$ 外在大表中入样的全部标号。对 $S$ 中在 $T_*$ 未保真者，原来是真面的条件概率一律是 $1/3$。确实小表状态为 $0$ 或 $g$ 时，原来的纯标记和真面在该状态的联合质量分别均为 $p/4,p/8$。这些恢复位在上述条件下独立。$K$ 独立生成，候选不看其余选择。恢复实验只需读 $A\cup S$ 的实际截段。微移位置和入射由固定候选给出，起步真对都保留。无需预告此候选能否走完所需长度。

对每个固定候选用 715 式 (2)、(3)。第二项在前 $a$ 次换面后的新试验上再用一次，条件于到此时的历史，在尾参数加 $3\log(2+a)$，对 $a$ 求和。于是两项在所有合格前缀同时成立，所需的单份余项有统一条件指数尾。第一项的横截线只在所有折线上的目标都属于普通间隔时使用。对某一外端三面点可先将该侧平行微移，保留此前全部实际纯标记。

<a id="select"></a>

## 2　事后匹配不枚举候选对

每份 $E$ 用自己的两份见证。给定大表的全部资料，按 782 要求这两份起步同时成功，概率至少为绝对常数。以所有同时成功实现中两笔余项的最小和为 $Z_E$。可将余项取为实际各项偏差扣去对数项后的所需最小参数，故不需要额外的随机化。

若 $Z_E>z$，每个同时成功实现至少有一笔余项超过 $z/2$。取 $j=\lceil\delta z\rceil$。成功但未列入候选的记录数期望至多 $Ce^{-c_1j}N$，其余逐个候选应用条件尾，期望至多 $Ce^{C_1j-c_2z}N$。给定 $S$ 只为推导每项的条件尾，候选表的期望长度仍按 782 无条件计算。固定截线、起点和局部方向只给有界多份实际起步，见 742 第 3 节。由 811 引理 1，一份起步在 $E$ 中使用有界次。取 $\delta$ 充分小，除以共同成功概率的下界，积分即得所需指数和。$\square$

<a id="balance"></a>

## 3　相反次序

令 $0\le i<h$。记 $F$ 为 $\alpha$ 的第 $i$ 次换面之后至第 $h$ 次换面的新失败标签集，$B$ 为 $\beta$ 从起步至第 $h-i$ 次换面的新失败标签集。可恢复成功都在同一份删样上判定。支撑 $P_j$ 占 $[q_j,q_{j+1}]$ 时，进入的支撑分别是 $P_{i+1},\ldots,P_h$ 及逆序的 $P_{i-1},\ldots,P_{h-2}$。各自内无重复，相同身份的可恢复位相同，两成功数之差至多二。因此
$$
                   \big||F|-|B|\big|
                           \le C(\sqrt{(h-i)L}+L).                \tag{2}
$$
交换两头也成立。只对实际成功的两次读法相减，未对选定的一对子表再次要求条件独立。

<a id="english"></a>

## English proof

For a nonempty batch $E$ of 811 let $q_0,\ldots,q_h$ be the folds from $v$ to $w$. Read forward on the slightly displaced transversal of the witness run at $v$, denoted by $\alpha$, and backward on the one at $w$, denoted by $\beta$. Use the choices in Section 3 of 782. Sections 3 of 641 and 742 give the same ordinary folds in reverse order, including the ends, with a short continuation beyond each final fold. Witnesses may be internal or on an adjacent bank.

There are nonnegative $Z_E$ with $\mathbb E\sum_E e^{c Z_E}=O(N)$. Put $L=\log(2+h)+Z_E$. In either main scan of 704 the following hold simultaneously.

* After any prefix, take the initial and all prefix folds and extend from the scanned points to any bounded number of common transversal lines within the ordinary true intersection intervals. At most $CL$ distinct pure marks on these segments are still unqueried by this scan.
* In any window of $b$ changes the new failures $D$ and new recoverable successes $S'$ satisfy
$$
                         |D-2S'|\le C(\sqrt{bL}+L).
$$
Use a common successful thinning to interpret recoverability, keeping the two query histories separate.

Indeed use 770 and the first candidate table in Section 3 of 782. Condition on $A,T_*,K$ and also on the original $S$ of sampled labels outside $A$. Each member of $S$ that was not kept true in $T_*$ independently recovers as true with probability $1/3$. For each of the two smaller states $0,g$, the joint masses from an original pure mark and an original true label are respectively $p/4,p/8$. The reserves $K$ are independent. The candidate gives the line, incidence and retained starting pair. Use just the actual segments of $A\cup S$, without conditioning on the existence of any long prefix.

Apply (2) and (3) of 715 to each fixed candidate. For the window estimate condition on the history after each initial $a$ changes and reuse the bound on fresh trials, adding $3\log(2+a)$ to the tail parameter and summing over $a$. The required single-record excess has a uniform conditional exponential tail. Along the transversal extensions a third true sheet in the open fold would enter the positive gap. At an outer triple point move the limiting side slightly inward to include all earlier pure contacts. General position excludes a fourth incidence there.

For each $E$, conditional on its original data the two required starts succeed jointly with probability bounded below by a positive constant. Take $Z_E$ to be the minimum sum of their two excesses over simultaneous successes, using the least parameters for the actual observed deviations. If $Z_E>z$, every simultaneous success has one excess above $z/2$. Take $j=\lceil\delta z\rceil$. The expected number of omitted successful records is at most $Ce^{-c_1 j}N$ by 782. For the included records sum the individual tails over the candidates to get at most $Ce^{C_1j-c_2z}N$. The extra conditioning on $S$ was only used for individual tails. Use bounded incidence at a fixed start from Section 3 of 742 and bounded use of witnesses from 811. Choose $\delta$ sufficiently small, divide by the lower bound on simultaneous success and integrate. This avoids enumerating pairs.

For $0\le i<h$ let $F$ be the new failures in the forward scan after change $i$ through change $h$, and $B$ those in the first $h-i$ changes of the reverse scan. If $P_j$ spans $[q_j,q_{j+1}]$, the entered supports are $P_{i+1},\ldots,P_h$ and the reverse of $P_{i-1},\ldots,P_{h-2}$. There are no repetitions along either scan, and common supports have identical recoverability. Thus the success counts differ by at most two. Subtraction gives
$$
                  \big||F|-|B|\big|\le C(\sqrt{(h-i)L}+L).
$$
The estimate works in both orientations and uses no independence between the chosen histories. $\square$
