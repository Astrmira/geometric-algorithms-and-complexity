# 578　指定重数的交换可以局限在同一叶室

2026-12-18 · [English proof](#english) · [分割树](540_a_tree_of_constant_degree_edge_partitions_with_short_leaf_descriptions.md#main) · [原边测试](415_plane_section_tests_and_fractional_separation_of_spatial_folds.md#main) · [重数选择](577_counting_red_assignments_with_prescribed_multiplicities_by_polynomial_capacity.md#main)

<a id="main"></a>

## 1　对真实图册上的两色同时加缺口

记 $N=1+n^2+m$，取 540 的深度 $k\ge1$，叶室 $C$ 有 $s_C$ 个活跃标签。取充分大的绝对常数 $c>1$，设
$$
              D=\lceil c^k\rceil,\quad P=\mathcal A(\min(n,D)),
                       \qquad M=N+n^2P .
$$
在 [575](575_inserting_red_intervals_and_charging_only_blue_prefix_records.md#main) 的两端好面区上，每条原边另可任意给定至多 $D$ 个 415 中的平面符号测试。取 516 的名单 $B_D$。

**引理 1。** 可以增加 $O(n^2P)$ 个缺口，保留原来的全部好面。只看开部还有横穿的红蓝间隔。每个间隔都可指定给一只叶室，其全部内部横穿都在该室，且红、蓝的指定在交点处相同。每个这样的横穿还有以下性质。

* 两个定义标签同在该室活跃，并且该对在 $B_D$ 中。
* 对该墙的原边给出的全部测试，两张支撑的符号都相同。

若 $q_C$ 为室内有向蓝表数、$r_C$ 为室内非空红间隔数，则
$$
       \sum_C(q_C+r_C)=O(M),\qquad \sum_C 2^k s_C^2\le n^2 .       \tag{1}
$$
还可另在任意 $O(M)$ 个普通横穿处增设缺口，此时用 $O(M)$ 计全部新增费用。结论只将横穿和排序分到室内，不将四面体限制在半代数室里。

<a id="changes"></a>

## 2　两种颜色的室号变更

先在以下横穿增设缺口。其一为 540 未选者，由 [543 第 2 节](543_an_unrestricted_triple_count_in_the_reduction_to_fixed_degree_inner_zones.md#degree) 的固定因子处理和 557，合计 $O(n^2P)$。其二是标签对不在 $B_D$ 的横穿，用 524 和 557 付同阶。其三是被任一给定测试区分者，由 415 的静态估计付同阶。每个缺口同时打断两色，后续同样处理。

**红方向。** 一条间隔中相邻两内部横穿之间是一条原红小段。若室号不同，按 540 定理 1 第 3 项只能是其 $O(n^2)$ 条例外之一。在每处改变的一个端点加缺口即可。加缺口后两侧从此分开，不会让原先不相邻的两项变成同一间隔中的相邻项。

**蓝方向。** 在固定上端和固定真实标签对 $f$ 上，每条蓝间隔都沿同一条空间真交线单调前进。不同间隔在这条线上的开部不重叠。确实，若有重叠，取非事件的一般位置点。在它正下方充分近的同一开竖段只能属于一只凸格的内部，因而上端的这条折棱在该处只有一份。原墙只在孤立点横穿，不能沿整段重合。下端用上方开竖段，同样成立。

在该线上按序数室号改变。从室 $C$ 的横穿走向另一室的下一个横穿，必离开该真交段在 $C$ 中的一段。在所有间隔上先把方向统一，才数每段的远端。不同改变占用的开路段不交，且室号不在开部未横穿时重复计费。按 [540 第 4 节](540_a_tree_of_constant_degree_edge_partitions_with_short_leaf_descriptions.md#format)，每对活跃标签每室至多给 $O(1+k)$ 个这样的离开点。两端合计
$$
                      O\left((1+k)\sum_C s_C^2\right)=O(n^2).
$$
在每次改变的一个横穿端点加缺口，所有间隔都已按室分开。间隔数由缺口数和原边界长控制。$\square$

<a id="room"></a>

## 3　一室的定量必要条件

在各室任意指定 577 的位置，要求 $\sum_W h_W=O(M)$，例如全部取一。每室单独计算指定重数选择数 $Z_C$。由 575–577 有
$$
             \boxed{\displaystyle
                   \tau_0=O\left(M+\sum_C\ln Z_C\right).}         \tag{2}
$$
确实，不同室没有共同红间隔，每张表只看本室的相对次序。将各室的好排列任意串接，所有纪录计数不变。仍在原图册上作 575 的切开与合并。

**定理 2。** 假如沿一列一般位置实例 $G=\tau_0/N\to\infty$，可以取任意 $k$ 使 $P=o(G)$，例如 $k=\lceil G^2\rceil$。在上述任意测试、增设的缺口及位置选择下，都有一室满足
$$
             \frac{\ln Z_C}{q_C+r_C+2^k s_C^2}
                 =\Omega(G/P)\longrightarrow\infty.             \tag{3}
$$
室号允许依赖选择。还可以取同一室的一个子表，选择数的对数仍为 $\Omega((G/P)(q_C+r_C+2^k s_C^2))$，剩余列重数全部固定。设 $b>0$ 为充分小的常数，$t=\lfloor\exp(bG/P)\rfloor$。子表中的每个可用项都避开原表的前后各 $t$ 项。每张余表至少有 $t$ 个真正可用的选择，每个余下红间隔至少在 $t$ 张余表中真正可用，因而横穿至少 $t/2$ 对不同的活跃标签。

**证明。** 由 $M\le 2NP=o(NG)$，(1) 和 (2) 给加权平均 (3)。例子的 $P=o(G)$ 由 $\alpha(x)=O(1+\log^* x)$ 得到。写 $H=q_C+r_C+2^k s_C^2$。在这室固定是否用了首尾各 $t$ 项及所取的具体位置，保留最多一类，损失的对数至多 $q_C\ln(2t+1)$。

再按 577 第 4 节删低度顶点。每删一张低度表损失至多 $\ln t$。删一条度小于 $t$、剩余需求为 $u$ 的红间隔时，使用它的整组表至多有 $\binom{t}{u}\le t^u$ 种。被固定的这 $u$ 张表随它删除，今后不再付费。零需求直接去掉。故这一步的全部损失至多 $q_C\ln t$。取 $b$ 足够小，合计只用掉 (3) 中对数下界的一半。这也保证子表非空。不同标签对数仍用 577 的单墙平面性质。$\square$

同一室的结论保留了 $2^k s_C^2$ 这一项。因此若能在每室选定总位置费用 $O(M)$ 的方案，并证明 $\ln Z_C=O(q_C+r_C+2^k s_C^2)$，在**固定深度**就足以得到 $O(N)$ 的精确分割。活跃标签的数量本身还不能控制 $Z_C$。过该室的竖直墙可以来自室外，不能擅自把所有红间隔的来源也算入 $s_C$。

<a id="english"></a>

## English proof

Use depth $k\ge1$ in Note 540. Leaf $C$ has $s_C$ active labels. Let $N=1+n^2+m$, $D=\lceil c^k\rceil$ for a sufficiently large absolute $c$, $P=\mathcal A(\min(n,D))$ and $M=N+n^2P$. Give each original edge any at most $D$ tests of Note 415, and use the list $B_D$ of Note 516.

**Localization.** Add $O(n^2P)$ notches in the good-face atlas of Note 575 without removing any good faces. Each red or blue interval with interior crossings can be assigned to a single leaf containing all its interior crossings, with the two assignments agreeing at each crossing. Both defining labels are active there, the pair is in $B_D$, and all tests prescribed for the source edge give identical signs on the two supports. If $q_C,r_C$ count oriented blue lists and nonempty red intervals respectively, then
$$
            \sum_C(q_C+r_C)=O(M),\qquad \sum_C2^k s_C^2\le n^2.
$$
A further arbitrary $O(M)$ notches are allowed, with total cost $O(M)$.

First mark all switches missed by Note 540, those outside $B_D$, and those distinguished by any prescribed test. These cost $O(n^2P)$ by Notes 543 and 557, Notes 524 and 557, and the static part of Note 415, respectively. A notch breaks both colours. In a red interval any two consecutive interior crossings with different leaves bound an exceptional red segment of Note 540. Mark one endpoint for each such change, at cost $O(n^2)$. Marking cannot make previously nonadjacent entries consecutive within a single interval.

On a fixed upper end and true pair, all blue intervals advance along one spatial intersection line and have disjoint relative interiors there. Otherwise a generic non-event point of overlap would have the same short open vertical segment just below it in two original cells. For the lower end look just above. Orient all these intervals in the same direction. Each change from leaf $C$ uses a departure from a component of the true segment in $C$. These departures are distinct, as the open paths between consecutive crossings are disjoint. Each active pair has $O(1+k)$ components per leaf by Note 540. Mark one endpoint of every change, at total cost $O((1+k)\sum_Cs_C^2)=O(n^2)$. This proves localization. No tetrahedron is required to stay within a semialgebraic leaf.

**Single-leaf obstruction.** Give each list any designated position as in Note 577 with total position cost $O(M)$, and compute $Z_C$ separately. Concatenating the leaf orders preserves every list's relative order, so
$$
                      \tau_0=O\left(M+\sum_C\ln Z_C\right).
$$
If $G=\tau_0/N\to\infty$ along a generic sequence, take any depth with $P=o(G)$, for example $k=\lceil G^2\rceil$ since $\alpha(x)=O(1+\log^*x)$. For every choice of tests, extra notches and positions as above, some leaf has
$$
                \ln Z_C=\Omega\left((G/P)(q_C+r_C+2^k s_C^2)\right)
$$
by weighted averaging, since $M\le2NP=o(NG)$. The leaf may depend on the choices.

Set $t=\lfloor\exp(bG/P)\rfloor$ for a sufficiently small constant $b>0$. Freeze the most frequent pattern of choices in the first and last $t$ positions, flagging the rest. This loses at most $q_C\ln(2t+1)$ in the logarithm. Peel vertices of degree less than $t$ in the graph of actually available choices. A list costs at most $\ln t$ to freeze. For a symbol of remaining demand $u$ there are at most $\binom{t}{u}\le t^u$ possible sets of lists taking it. Freeze a most frequent set and delete its $u$ lists at the same time, charging each list only once. Zero demands cost nothing. The peeling loss is at most $q_C\ln t$. Choose $b$ so these losses use at most half the lower bound. The remaining assignments have identical remaining multiplicities. All remaining choices avoid the first and last $t$ entries, and both sides have degree at least $t$. A red interval crosses at least $t/2$ distinct active pairs by the single-wall property of Note 577. $\square$

A uniform bound $\ln Z_C=O(q_C+r_C+2^k s_C^2)$ with a linear total position budget at fixed depth would suffice for a linear exact subdivision cost. The original edges producing walls through the leaf need not be active labels there.
