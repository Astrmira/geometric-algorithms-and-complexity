# 678　沿每条行向外突起有界时，折返次数不限的三维切割

2026-12-19 · [English proof](#english) · [终态拆分](635_all_red_splits_of_aligned_full_columns_have_summable_conflicts.md#main) · [截短](653_weak_contacts_can_break_cycles_and_narrow_dominoes_can_be_removed.md#choice) · [两次阶梯](675_reading_the_actual_triangles_after_arbitrary_reversals_of_a_strip.md#schedule) · [只退一次](676_shortening_a_chord_once_at_its_positive_end.md#one) · [按行看突起](677_packing_rows_after_compressing_shallow_changes_of_both_ends.md#main)

<a id="main"></a>

## 1　结论

**定理 1。** 在 633 的分解中，取所有从一侧入另一侧出的列路径分支。若每条路径在**有公共行的子段上**满足
$$
       b_j\le\max(b_i,b_l)+k,\qquad
       a_j\ge\min(a_i,a_l)-k\qquad(i\le j\le l),                \tag{1}
$$
其中 $k$ 固定，则所取余层和中间部分合计有期望
$$
                          \boxed{O_k(r^2+mp^3)}
$$
只四面体的切割，开内部两两不交、避开 $L$ 且各遇至多 $1/p$ 张输入。$p=r/n$，$m$ 计输入相交三元组。折返次数、每步端点位移、一次接触的长度、从一头走到另一头的距离均可任意。

允许先按 653 从原列两端各自截去另一个固定上限内的行数，再对形成的路径检查 (1)，常数也可依赖此上限。因此原分支可以有分叉和环，只要初次截短使余下分支满足条件。整份分解只支付一次中间部分。结论对所取分支合计，未要求其余分支一并满足 (1)。

<a id="setup"></a>

## 2　要给哪些旧图计费

用 677 的贪心段和截短。后续路径满足 (1) 的 $2k$ 版，以下记 $K_0=2k$。在新块上用 673 的分组、随机凭据、公共折线 $f$，执行 675 的两次阶梯。各表都允许初次截短加本次截短的总步数，因这仍是原列两端各自的一次有界选择。按 653 的保留证明，673 的候选列只需从九列之并改成有界多列之并。一个单位上的候选重数仍有界，673 的高度加权、675 的实际接触估计不变。

记 $N=r^2+mp^3$，给一条实际极大行 $\rho$ 和一个选中端点 $q$ 分配 676 的 $B_\rho,C_q$，使用该篇参数 $K_0$ 与总截短界。只需证明
$$
                       \mathbb E\sum_X e^{c g_X}=O_k(N),       \tag{2}
$$
其中 $g_X$ 是 675 的闭集上纯标记数。由 629，每次只需支付至多两张旧图。上半的旧图除新添的真行外，均有形状 $[f,t)$，下半反向。第一行可单独计真行。

上半添加 $y$ 行时，这道行段的每一头或是组边界，或为实际行端。若至少一头在组内，指定一处组内行端，取这里对岸单格的一条端线 $q$。这份记录在 $y$ 或 $y+1$。剩下的情形，行段等于整组。红拆则在当次拆线处取一条止块极端原列的上端 $q$。归并时分别取本块上下端。下半对称。

<a id="payment"></a>

## 3　一次费用的两种来源

**有指定记录的添行。** 真行上的实际接触若未遇蓝边，必横贯到所选侧，因为等高直线在仿射行片上不能在标记原边上终止。故用 $C_q$，这也包括两条蓝整段。旧图若非空，行区间为 $[f,y)$，其上端在 $q$ 近旁。

**有指定记录的旧图。** 统一看添行的非空旧图、红拆母图或归并前半图 $[f,t)$。记录所在的墙跨过这个区间，可以是内墙。上端蓝整段和上端为负的横贯接触均由 676 第 2 节交给 $C_q$。下端蓝整段用含行 $f$ 的极大行 $\rho$。下端为负时，由 677 引理 1，沿 $\rho$ 向一侧能一直保住 $[f,\max(f+1,t-K_0))$，因为原矩形各列上端都至少是 $t$。用 676 引理 2。所截掉的至多 $K_0$ 行与相应蓝整段都已在 $C_q$ 的范围内。因此只需 $C_q+B_\rho$。归并的下半图分别支付。

**没有指定记录的添行。** 这条真行占满整组，直接按其极大行图计。非空旧图 $[f,t)$ 也占满整组。它的两条蓝整段各用紧邻内行的 $B$。负端在下时仍按上段延长，所截至多 $K_0$ 条行都在当前矩形内，用各自的 $B$。负端在上时按含 $t-1$ 的极大行反向应用 677 和 676，截的是 $f$ 附近至多 $K_0$ 条行。故此项仅用 $f$ 附近和新行附近固定距离内、实际经过本组的行价。

<a id="sum"></a>

## 4　同组内许多分支也只需一次均匀取线

先给定大样本。各次指定 $q$ 的费用有界重用。添行按一条外露红小边的对岸单格计，每个单位只添一次。红拆的每条项间墙在该次分项中只打开一次，每块的这个止端至多向两侧各供一次。归并每块一次。故这些费用的指数矩可按 676 求和。

给定分组，每组有 $O(H)$ 步。对一条实际极大行，若要在本组使用它来付 $f$ 附近的费用，则 $f$ 至多有 $O(K_0+1)$ 种。即使给全组每一步使用，条件期望也至多 $O_k(1)$。其余行价只出现在**占满整组**的添行中，按新行附近的固定距离计，每条实际行在同组中至多使用 $O_k(1)$ 次。这里若对所有短行段都这样付，许多不同分支可能反复使用同一条邻行。第 3 节使用组内单格的地方正是为了排除这一重数。

因此每条 $\rho$ 被使用的期望重数至多 $C_k(1+A_\rho)$，见 677。由
$$
              (1+A_\rho)e^{c B_\rho}
                    \le (1+A_\rho)^2+e^{2c B_\rho}
$$
和 677 的平方和、676 式 (1)，全部行价的加权指数矩合计 $O_k(N)$。每份旧图只取有界多项，按凸性得 (2)。合并 675 式 (1) 得 $p w_X+g_X$ 的可求和指数矩。每步按 635 的局部切割支付，再由该篇切到整列，用 631 和 652 支付最后的中间凸体，得定理。$\square$

例如上端沿全带先下降后上升，下端先上升后下降，两处转折任取。只要每一步仍有公共行，(1) 对 $k=0$ 成立。还可以把两条端点序列独立作任意多次幅度有界的扰动，并保留任意长的同向平移段。反之三列 $[0,H),[0,2H),[0,H)$ 已经需要 $k\ge H$，虽另有 638 可用。这说明 (1) 是一项充分条件。

<a id="english"></a>

## English proof

**Theorem.** In the decomposition of Note 633 take all chosen opposite-side path components satisfying
$$
          b_j\le\max(b_i,b_l)+k,\qquad
          a_j\ge\min(a_i,a_l)-k\quad(i\le j\le l)
$$
whenever an actual row goes from $i$ through $l$. For fixed $k$ these residual layers and the middle together admit an expected $O_k(N)$ tetrahedra, $N=r^2+mp^3$, with disjoint open interiors avoiding $L$ and meeting at most $1/p$ input triangles each. Reversals, jumps, contact lengths and distances may be unbounded. The paths may be obtained by a further preliminary bounded trim as in Note 653, with constants also depending on this bound. Thus branches and cycles are allowed before trimming if the resulting components qualify.

Apply the greedy compression of Note 677. The surviving paths satisfy the condition with $K_0=2k$. Use Note 673 and the two histogram sweeps of Note 675. All trims amount to one bounded choice at each original end. The table of Note 653 replaces nine consecutive small columns by a bounded number, preserving bounded candidate multiplicity per unit. Thus the mass and reading proofs of Notes 673 and 675 apply. It remains to show $\mathbb E\sum_X e^{c g_X}=O_k(N)$ for the pure marks on the closed pieces in Note 675. By Note 629 at most two old graphs suffice for each step. Use the prices $B_\rho,C_q$ of Note 676 at radius parameter $K_0$ with the total trim bound.

**Records.** Above $f$, consider an addition of row $y$. If an end of this run lies strictly inside the group, designate an endpoint $q$ of the opposite deleted singleton there. It lies at $y$ or $y+1$. Otherwise the run spans the full group. For a split take the terminating block at the splitting wall and its extreme column's top endpoint $q$. For a final join take the two ends of the block separately. Reflect the arguments below $f$.

For an addition with a designated record, use $C_q$ for the new true row. A contact missing its two blue runs must cross to the designated end since an equality line on this affine graph cannot end on a marked edge. The old graph, if present, spans $[f,y)$.

In all cases with a record, an old upper graph on $[f,t)$ has $q$ at or within one row of $t$ on a wall of this rectangle, possibly internal. The upper run and a crossing negative at the upper end are paid by $C_q$ by Note 676. The lower run is paid by $B_\rho$ for the maximal row at $f$. A crossing negative at $f$ can extend to one end of $\rho$ on $[f,\max(f+1,t-K_0))$ by Note 677. By Note 676, the omitted rows and the new run are covered by $C_q$, leaving only $B_\rho$.

For an addition without a record, pay the true row by its maximal row price. The old graph if present spans the whole group. Pay both blue runs by their inner adjacent rows. Use the same extension in either direction according to the negative end. In both cases the discarded rows use their own maximal row prices. Only rows of this rectangle within bounded distance of $f$ or the new row are needed.

**Summing uses.** A designated singleton is charged only for its own exposed unit. Each splitting wall opens once in that item partition and each terminating block supplies at most one on either side. Each block has one join. These are bounded uses of $C_q$. Given the partition, a specified row can pay near $f$ for only $O(K_0+1)$ choices of $f$ per group. Even billing every one of the $O(H)$ steps then costs $O_k(1)$ uses in conditional expectation. Other row prices occur only for full-width additions, each maximal row paying for a bounded number of neighboring heights per group. The singleton charges above prevent the same neighboring row from being used by many short runs.

Hence each row has expected multiplicity at most $C_k(1+A_\rho)$ given the large sample. Use $(1+A_\rho)e^{cB_\rho}\le(1+A_\rho)^2+e^{2cB_\rho}$ and Notes 676 and 677. Bounded sums by convexity prove the pure-mark estimate. Together with Note 675 this gives a summable exponential moment of $pw_X+g_X$. Apply Note 635 locally and for the final block splits, and Notes 631 and 652 for the middle. This proves the theorem.

For instance the upper ends may first decrease and then increase while the lower ends first increase and then decrease, with independent turning points and arbitrarily many bounded perturbations. Conversely $[0,H),[0,2H),[0,H)$ needs $k\ge H$ here, although Note 638 covers it separately.
