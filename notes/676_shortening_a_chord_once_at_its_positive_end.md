# 676　只截一次正号端，允许传送路上有任意多次浅折返

2026-12-19 · [English proof](#english) · [旧图上的横贯](637_one_ending_column_pays_for_every_red_split_of_a_histogram.md#through) · [增加端线](652_trimming_both_ends_of_every_column_preserves_the_cutting_estimates.md#main) · [各端自选](653_weak_contacts_can_break_cycles_and_narrow_dominoes_can_be_removed.md#choice) · [缩短正端](654_transporting_a_negative_chord_end_along_a_true_fold.md#step) · [一个负端的价格](671_one_marked_price_per_selected_fold_for_all_opposite_ends.md#main)

<a id="main"></a>

## 1　端点附近的真行和横线

固定非负整数 $k,d$。允许从原列两端各自截去至多 $d$ 行，剩一行时也删为单格。仍用 633 的原格和排，选中端线包括新端线。长列上的每条外露红小边仍正对一只已删单格。以下只算实际纯标记。各结论同时计全部所取分支，$N=r^2+mp^3$。

**引理 1。** 在一条原排侧上给定选中端线记录 $q$。可以给它一个价格 $C_q$，同时支付同排上距它至多 $k+2$ 行的下列各项。

1. 这些折线的 671 名单 $J_Q$，以及在与长列相接处使用的普通真交整段的纯标记数。
2. 这些位置间每条真实红小边上的纯标记数。

有 $\mathbb E\sum_q e^{c C_q}=O_{k,d}(N)$，$c>0$ 只依赖 $k,d$。同一记录需保留其所在的格、排、侧和位置。

**证明。** 可另作一次 652 的全表估计，在未截的列上取半径 $d+k+5$。所用各线都在此表，所列各行在这份更密的表里是单格。确实走进另一条原列时先经过它的选中端。所需整段用 652、648，真实小边用 630 的单格图。每个原位置只给邻近 $O_{k,d}(1)$ 份记录使用。

为核对 $J_Q$，取离新位置 $v$ 最近的一条原端线 $q_0$，距离有上述固定界。若整条 $q_0$ 上严格偏低，则 $J_Q(v)$ 中该标签也在 $J_Q(q_0)$ 中，因另一条严格偏高的横线没有改变。否则从 $v$ 上的一端到 $q_0$ 上某个不低点，在这段排内沿真实屋面走，必有等高。等高处确为实际接触，因为 $J_Q(v)$ 要求平面在闭格内的截面完整。途经各行在更密表中均为单格，按这些图的总价支付。$v=q_0$ 时直接用 671。对固定项数用凸性即得。$\square$

给每条实际极大行 $\rho$ 也记价格 $B_\rho$。它包含整张行图的纯标记数，以及在行两端各取对岸单格的两条端线的上述价格。因此它也支付本行两条蓝边所在普通真交整段的实际接触。每一端按实际几何取相同的高度方向。由 630、652、653 和引理 1，
$$
                     \mathbb E\sum_\rho e^{c B_\rho}=O_{k,d}(N).       \tag{1}
$$

<a id="local"></a>

## 2　可以在矩形中间挑一条墙

设 $K$ 为完整矩形，行区间 $[s,t)$。$T_i$ 碰到 $V_K$ 却未碰两端的蓝整段。按 637，一端严格负、一端严格正。矩形里的任一整道列缝或外墙上，连接 $s,t$ 真实高度的红弦都有实际接触。

外墙由横贯给出。在内缝上取横贯折线的一点。那里 $g_i=V_K$ 不低于该墙端点弦。朝负端走，$g_i\le U$ 由凹性保持，而 $g_i$ 至迟在负端降到弦以下。到第一次碰弦为止都夹在弦和 $U$ 之间，因而在任一入射原列的 629 闭层内。全程是实际接触。

若 $s$ 在这条墙的一岸有选中端线 $q$，且 $s$ 为负端，可直接用 $C_q$。允许 $s$ 到 $q$ 相差至多 $k+2$ 行。这里要求该岸同排覆盖 $[s,t]$，共享真上沿。事实上按 671 引理 2 的开格进入论证，红弦上的横穿给出完整实际平面截面，排内两端如有等高就遇到整段，否则严格符号延至整条横线。实际接触于是属于 $J_Q(s)$。内缝情形只需刚证的弦接触。该岸可以取对岸的原排，见 641 第 3 节。

<a id="one"></a>

## 3　先将另一端退到全路都能通过的位置

设下端 $s$ 为负端。记 $\rho$ 为包含 $K$ 首行的极大行。假定从 $K$ 能向一侧保持
$$
                   [s,u),\qquad u=\max(s+1,t-k)
$$
一直延伸到 $\rho$ 的该侧末端。路程及沿途端点变化次数均可无界。若 $u<t$，取第 2 节的任一道墙，检查从 $u$ 到 $t$ 的至多 $k$ 条真实红小边以及 $u$ 的蓝整段。它们可以按两种方式支付。

* 该墙在 $t$ 或相邻一行有一岸记录，且同排覆盖 $[s,t]$。直接用这个 $C_q$。
* 在矩形内依次取所查各行的极大行，用相应 $B$。两种方式都包括 $u$ 的蓝整段。

**引理 2。** 除两端蓝整段和刚列出的费用外，这种负端的全部纯标记只需 $B_\rho$。上端为负时反转行方向。

**证明。** 在所取墙上有实际弦接触。沿弦的负端到正端方向，接点 $x$ 后至第一次 $g_i=U$ 的位置 $z$ 一直有弦高 $\le g_i\le U$，所以 $z$ 是实际接点，见 654。若 $g_i(u)\le U(u)$，则 $z\in[u,t)$，已付费。否则 $z<u$，由 $[s,u]$ 的弦不低于 $[s,t]$ 的弦，在 $[x,z]$ 有新弦的实际接触。$u=t$ 时原弦已经足够。

沿 $[s,u)$ 向指定的行端延长。若出发墙在矩形内部，取从该墙到行端的整只延伸矩形。由 637，或碰到两条蓝整段，或一直横贯到该行的外露红侧。后者用对岸单格在 $s$ 处的 $J_Q$，正是 671 的延长论证，已计入 $B_\rho$。延长长度为零时直接用第 2 节。$\square$

这里把所有截短集中到一处。若正号端附近的真行数有固定上界，后面跨再多道墙也不必逐次加入新的名单。

<a id="english"></a>

## English proof

Fix nonnegative integers $k,d$. Allow independent trims of at most $d$ rows at each end of every original column, removing a remaining singleton as well. Use the original cells and chains, including the new endpoints among the selected records.

**Nearby prices.** A selected endpoint record $q$ on a chain side has a price $C_q$ covering every position within $k+2$ rows on this chain. Include the lists $J_Q$ of Note 671, the ordinary full intersection runs used at contacts with long columns, and the actual red unit edges between these positions. Only pure marks are counted. Then $\mathbb E\sum_q e^{cC_q}=O_{k,d}(N)$.

For the estimate only, use the full table of Note 652 at radius $d+k+5$ from the untrimmed endpoints. All relevant lines are included and all intervening rows are singleton columns there. On entering another original column one passes a selected endpoint. Use Notes 652 and 648 for full runs and Note 630 for the singleton graphs. For the list at a new position $v$, take a closest original endpoint $q_0$. A label strictly below the roof on all of $q_0$ belongs to $J_Q(q_0)$ since its positive line is unchanged. Otherwise a path on the intervening true roof from the negative line to a nonnegative point of $q_0$ contains equality. This is actual contact by completeness of the section in $J_Q(v)$ and is paid by a singleton graph. For $v=q_0$ use Note 671 directly. All local multiplicities are bounded.

For an actual maximal row $\rho$ let $B_\rho$ include its full graph and the two endpoint prices of the opposite singleton at each exposed end. This covers the full runs of both blue edges. Notes 630, 652 and 653 give $\mathbb E\sum_\rho e^{cB_\rho}=O_{k,d}(N)$.

**A wall inside a rectangle.** Suppose a pure mark meets $V_K$ for a rectangle on rows $[s,t)$ and misses the two blue runs. By Note 637 it has one strictly negative end and one strictly positive end. It meets the red chord on any outer wall or full internal column seam. Indeed the through-going contact on the graph meets the seam at a point where the plane is at least as high as the endpoint chord. Move towards the negative end until meeting that chord. Concavity keeps the plane below the true roof and the closed layers of Note 629 keep the contact actual. At an outer wall this is immediate.

If the negative end $s$ is within $k+2$ rows of a selected record $q$ on either bank whose chain covers $[s,t]$ with the same roof, use $C_q$. The chord crossing gives a complete section by the open-cell argument of Note 671. Equality along either transverse line would meet its full run. Otherwise both signs persist and the label belongs to $J_Q(s)$. Note 641 supplies the opposite chain when needed.

**A single truncation.** Let $s$ be negative and let $\rho$ contain the first row of $K$. Suppose the rectangle can be extended to one end of $\rho$ keeping at least the interval $[s,u)$ where $u=\max(s+1,t-k)$. Apart from both endpoint runs and $B_\rho$, it suffices to pay the true units from $u$ to $t$ at any one of the above walls and the full run at $u$. For $u<t$ use either the price of a record at or one row from $t$ on a covering bank, or the maximal row prices of the intervening rows. For $u=t$ no new price is needed.

In fact start at the actual chord crossing $x$ and go towards $t$ until the first roof equality $z$. Between them the plane lies between the chord and the true roof, so the contact is actual. If $g_i(u)\le U(u)$ then $z\in[u,t)$ and is paid. Otherwise $z<u$. The shorter chord on $[s,u]$ lies above the old chord, so it meets the actual trace between $x$ and $z$. For $u=t$ use the original crossing. Take the entire rectangle from this wall to the designated row end. By Note 637 either there is a blue-run contact or the crossing travels to the exposed side. Apply Note 671 at the opposite singleton there, already included in $B_\rho$. When the extension has zero length apply the wall argument directly. Reverse the direction for a negative upper end. Neither distance nor the number of changes during the extension enters the estimate.
