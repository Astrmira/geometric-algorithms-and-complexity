# 716　相反方向的失败数相减，控制长列中任意位置的截深

2026-12-19 · [English proof](#english) · [单向例子](625_linear_depth_even_at_a_prescribed_rank_on_a_sampled_roof.md#main) · [完整截面](671_one_marked_price_per_selected_fold_for_all_opposite_ends.md#transfer) · [读两头](705_starting_an_interior_scan_from_each_end_of_a_whole_column.md#main) · [换截线](706_pricing_new_row_graphs_without_a_row_repetition_term.md#main) · [未查名单](715_a_uniform_fresh_list_on_coherent_transversals.md#scan)

<a id="main"></a>

## 1　真正需要计的深度

取 633 未截短的长列 $D$，高 $h$，真折线依次为 $q_0,\ldots,q_h$。在任一红侧 $w$ 上，仍用 $q_j$ 表示与该侧相接的位置。令 $g$ 表示所检纯标记的仿射高度。对 $0<i<h$，以 $K_i^+(w)$ 记满足下列条件的纯标记集合。

* $g(q_i)<U(q_i)$，$g(q_h)>U(q_h)$。
* 在该墙从 $q_i$ 到 $q_h$ 的真高度等高点处，确有实际三角形接触。

该零点唯一，因为 $g-U$ 凸。$K_i^-(w)$ 用另一头。定义不要求标记在 $q_i$ 的位置高于真下沿。

**定理 1。** 有每列一个非负量 $Z_D$，$\mathbb E\sum_D e^{cZ_D}=O(N)$。令 $L_D=\log(2+h)+Z_D$，则同时对全部 $i,w$ 有
$$
 \boxed{\displaystyle
 |K_i^+(w)|\le C\big(\sqrt{(h-i)L_D}+L_D\big),\qquad
 |K_i^-(w)|\le C\big(\sqrt{iL_D}+L_D\big).}                    \tag{1}
$$
用的是从**两头**可读到的整列长度。625 的例子只要求从一头数到指定秩，整列的另一头可能极远。

<a id="counts"></a>

## 2　同一批支撑的两种读法

用 705 的同一小真面表及本列两份成功起步。$\alpha$ 从 $q_0$ 走向 $q_h$，$\beta$ 反向。两条横截线可不同，各自可在 705 允许的对岸。两次主扫描各自独立地记账，试验结果用同一份恢复位，不共享查找记录。

令 $F$ 为 $\alpha$ 走完 $i$ 次换面后至走完 $h$ 次换面的**新失败标签集**，$B$ 为 $\beta$ 从起步走完 $h-i$ 次换面的新失败标签集。这里 $B$ 仅为局部记号。真支撑在两条截线上按同一顺序反向出现，故这两段中新恢复成功数之差至多二。具体地，若支撑 $P_j$ 占 $[q_j,q_{j+1}]$，进入的支撑分别为 $P_{i+1},\ldots,P_h$ 和 $P_{h-2},\ldots,P_{i-1}$（后者倒序）。共同部分的可恢复成功身份逐张相同。$P_h$ 只需在终线另一侧紧接，$P_{i-1}$ 同理。

715 式 (3) 可用于从第 $i$ 次换面以后开始的任意 $b$ 次换面。条件于前 $i$ 次历史，从此时尚未查过的标签重新用同一证明，再在尾参数加 $3\log(2+i)$ 对 $i$ 求和。故用两次起步各自的余项之和 $Z$，令 $L=\log(2+h)+Z$，得到
$$
                    \big||B|-|F|\big|
                      \le C\big(\sqrt{(h-i)L}+L\big).           \tag{2}
$$
同一支撑在普通前缀中不会重复，起步支撑已在保留表中。这里仅用每一份起步自身的偏差，未要求两次试验独立。

<a id="coherence"></a>

## 3　截线不同带来的单侧误差

对 $\beta$ 的这段前缀，用 715 式 (2)。从各个 $q_j$（$i\le j\le h$）的 $\beta$ 点向 $\alpha$ 点及两条本列红侧延伸。每个方向的所需并在同一普通真交间隔内。确实这些蓝线在本列和借用的对岸直通，经过的接缝没有三面点，截线端取相对内点。若两条扫描线都在同一岸，也将抵达本列的那一段算入。只需常数条直线。所有这些蓝段上未在 $\beta$ 前缀查过的纯标记，合计至多 $CL$，把 715 的余项加入 $Z$。同样对 $\alpha$ 的前 $i$ 次换面使用这一结论，尤其计入 $q_i$ 上到两条红侧的部分。

下面反复使用一个延续事实。一张纯标记在某个常规片上与真高度相交，沿等高直线从一道横截边走向另一道。若未遇相邻蓝段，就会到达另一道横截边，并保持从哪一侧穿入的方向。因为单片的相应投影为两道蓝线之间的四边形，片上等高线为直线，不会在内部被原边截停。原列闭层用 629，对岸投影内部用 628 第 2 节，接缝仍是本列红侧。可依次先到本列红侧，再去另一条横截线，必要时反向。两条截线相交时也可在各自四边形内向同一接缝走。接点在蓝段上的情形先按蓝段处理。普通横穿附近有实际开截面，进入相应开格后即有完整截面，见 671。因而同一处蓝端的符号可以沿所过格的完整横线检查。

**引理 2。** 设 $C_D$ 含 710 中本列两端的价格，则
$$
                    |F\setminus B|\le CL+C_D,\qquad
                    |K_i^+(w)\setminus(B\setminus F)|\le CL.   \tag{3}
$$

**证明。** 取 $F\setminus B$ 中一张。它是未恢复标签，未在 $\beta$ 前缀查过。若它触碰上述 $q_i,\ldots,q_h$ 中任一蓝段，交给 $\beta$ 的未查名单。否则在 $\alpha$ 从上方穿入的那一行，可以把接触传到本列及 $\beta$。在该行起点严格为正，终点严格为负。

若在本列所取红侧的 $q_h$ 为正，在 $\beta$ 的 $q_h$ 也为正。确实接触横贯后各所用格都有完整实际截面，沿终线变号必产生上段已排除的蓝段接触。于是从 $\beta$ 起步到所指负点之间有向下穿入，按 704 必在 $B$ 内，矛盾。若在 $q_h$ 取等，已有蓝段接触。若在 $q_h$ 为负，在所穿行起点为正，完整截面给出 710 在 $q_h$ 的负号名单或两横线上的等高。所穿行起点的蓝段等高已排除，终线也已检查。由此得第一式。

再取 $K_i^+(w)$ 中一张。若不在 $B$ 中，从实际穿出真高度的行向 $\beta$ 延续，或遇一条蓝段，或给出 $\beta$ 从上方穿入的实际接触。前者在 $\beta$ 的未查名单中，后者不可能。若原接点就在蓝线上，直接用前者。

若它在 $F$ 中，则在 $\alpha$ 的 $q_i$ 位置严格为正。确实在后面从正到负，凸函数的负区间不能在此前已经开始。它在 $w$ 的 $q_i$ 位置严格为负。两处之间必有实际蓝段等高。本列因墙上的实际横穿有完整截面，若 $\alpha$ 在对岸，那里由 $F$ 中的实际穿入也有完整截面。该标签在 $\alpha$ 的前 $i$ 次换面中尚未被查过，故这次用 $\alpha$ 的未查名单。两项合计给第二式。$\square$

<a id="sum"></a>

## 4　相减与总余项

用集合恒等式
$$
           |B\setminus F|=|B|-|F|+|F\setminus B|.
$$
由 (2)、(3) 得到所需上界，反向同理。每个小表起步给自己的 715 余项，条件指数矩统一有界。按 705 第 3 节，每条原列在所有同时成功的小表及两头读法中取这两笔余项之和最小者。常数成功概率下界、有界使用重数及小表期望长度 $O(N)$ 使这些最小值的指数和可求和。具体可用 $e^{c(z_1+z_2)}\le(e^{2cz_1}+e^{2cz_2})/2$，只按起步分别求和。再合并 $C_D$ 得 (1)。$\square$

这里仅用未查过的横向接触作误差。若把一列内所有蓝段上的接触数逐条相加，715 的对数界没有这样的含义。

<a id="english"></a>

## English proof

Use an original long column $D$ with $h$ rows and folds $q_0,\ldots,q_h$. At a red side $w$, let $K_i^+(w)$ consist of ghosts whose affine height minus the roof is negative at $q_i$ and positive at $q_h$, with an actual contact at the unique zero between them. Define $K_i^-$ towards $q_0$. No lower bound by the floor at $q_i$ is required. There are remainders with $\mathbb E\sum_D e^{cZ_D}=O(N)$ such that, for $L_D=\log(2+h)+Z_D$, simultaneously
$$
 |K_i^+(w)|\le C\big(\sqrt{(h-i)L_D}+L_D\big),\qquad
 |K_i^-(w)|\le C\big(\sqrt{i L_D}+L_D\big).
$$
The length of the entire chain enters this estimate. The one-sided example of Note 625 allows a very distant other end.

Take the two successful starts of Note 705 with the same thinned true table. Scan $\alpha$ from $q_0$ and $\beta$ from $q_h$, each keeping its own query history on the common restoration bits. They may use different transversals and the permitted opposite cells. Let $F$ be the new failures of $\alpha$ after change $i$ through change $h$, and $B$ those in the first $h-i$ changes of $\beta$. If $P_j$ supports the row from $q_j$ to $q_{j+1}$, the new supports entered are $P_{i+1},\ldots,P_h$ and $P_{h-2},\ldots,P_{i-1}$ in reverse order. Their restored success counts differ by at most two. Common supports have the same restoration status. Ordinary supports cannot recur. Apply Note 715 also to every suffix from a specified change $i$, conditioning on the history at $i$ and adding $3\log(2+i)$ to the tail parameter. For $L=\log(2+h)+Z$ with the two starts' remainders,
$$
                         \big||B|-|F|\big|\le C(\sqrt{(h-i)L}+L).
$$

For the $\beta$ prefix apply the fresh-list estimate of Note 715 on $q_i,\ldots,q_h$ from the scanned positions to the positions of $\alpha$ and both red sides. These are a constant number of transversal lines and the segments stay in ordinary true runs, including when both scans use the same opposite bank. All ghosts touching these blue segments but unqueried by this prefix number at most $CL$. Use the same estimate for the first $i$ changes of $\alpha$, in particular at $q_i$. Include all these remainders in $Z$.

On a regular panel an actual equality with the roof continues to a transverse side or a blue segment, retaining its crossing direction in the former case. The equality is a line and no ghost original edge stops it, by Note 629 in the column and Section 2 of Note 628 in the interior of an opposite panel. The joint side still belongs to the original closed layer. One can move via a red side, reversing direction if necessary, also for intersecting scan lines. Ordinary crossings give open sections and hence full closed plane sections in the cells traversed by Note 671.

Take a label in $F\setminus B$. Any contact on the indicated blue segments is fresh for the $\beta$ prefix. Otherwise the downward crossing at $\alpha$ propagates through the column to $\beta$. The starting and ending folds of that row carry positive and negative signs respectively. A positive sign at $q_h$ on the column side persists to $\beta$ because the traversed cells have complete sections. It forces a downward entry from the reverse start before or at the indicated negative row end, contrary to Note 704 and exclusion from $B$. Equality is already paid. A negative sign at $q_h$ puts the label in the list of Note 710 for this end, since the positive row start and the negative end have no blue contacts in the column. Hence $|F\setminus B|\le CL+C_D$, with $C_D$ the prices of the two column ends.

A member of $K_i^+(w)$ outside $B$ has an actual upward exit on the wall. Continue it to $\beta$. It must meet one of the blue segments, fresh for that prefix, since reaching $\beta$ would give a reverse downward entry. An exit on a fold is charged directly. A member of $K_i^+(w)$ in $F$ has positive sign at the $\alpha$ position on $q_i$ by convexity of the difference and the later downward crossing. Its negative sign on $w$ forces an actual contact along $q_i$. The column has a complete section by the wall crossing, and any opposite cell used by $\alpha$ has one by the crossing in $F$. This contact is fresh for the first $i$ changes of $\alpha$. Thus $|K_i^+(w)\setminus(B\setminus F)|\le CL$.

Now use $|B\setminus F|=|B|-|F|+|F\setminus B|$ and reflect. As in Note 705, minimize the sum of start remainders over successful paired readings. Constant success probability and bounded use per small record give summable exponential moments by convexity, counting the starts separately. Include $C_D$ to finish.
