# 1048　两条延长墙实际截停的位置，全体原输入有伸缩指数尾

2026-12-23 UTC · [整列出发](1047_a_monotone_firing_rule_using_only_original_edge_planes.md#main) · [候选表](1045_candidate_lists_with_separate_arrivals_and_firing_times.md#drift) · [预定列](1046_a_fresh_column_test_with_rim_stops.md#arrival) · [任意选列的损失](606_the_sharp_cost_of_one_adaptive_column_per_crossed_channel.md) · [English proof](#english)

<a id="main"></a>

## 1　只对真正截停的列求和

使用 1047。若一条延长片 $v$ 在另一条延长片的开部截停，登记该处**后片在截停时**的整根正长开列 $I$。同批两片横过时也登记一次。记 $W_I$ 为当时未到场而与 $I$ 相遇的原标签数，$J_I$ 为其中最终到场数。

**定理 1。** 对绝对常数 $c>0$，
$$
         \boxed{\displaystyle
          \mathbb E\sum_I
             \exp\!\left(c (pW_I+J_I)^{1/3}\right)=O(r^2).}       \tag{1}
$$
每根列在最终真面下分成 $1+J_I$ 个开间隙。故全部这些间隙的数目及其所遇未到场标签数乘 $p$ 的任意固定阶矩之和都有 $O(r^2)$ 的期望。只取后来的某一部分也可。这一结论不覆盖任意事后从每条延长带挑一列的操作。

<a id="list"></a>

## 2　候选有序表

条件于 $A$。固定 1047 第 3 节的一名 $v$，边为 $e$，边主为 $i$。指定 $i$ 和供芽标签最终都到场，再固定这至多两名的全部钟。$i$ 在 $t$ 出发。只有供芽者已经到场时才计实际费用。以下所有假想均可从过去判定。

对每个其他尚未出发的标签 $j$，每条边 $f$ 至多一项。投影支撑的交点在 $v$ 的延长带开部，且在 $P_f$ 中同一初始空隙内也是开延长带，才列项。这里说的同一空隙是正长交叠。两条实际边都不在相应开带内，故在交点高度上都读同一 $A$ 空隙。若实际边点在相关高度则是直接带情形，另算。按沿 $v$ 到这些位置的次序排好。

在 $s<t$，要求

* 按 1047 引理 2 单独假想 $i$ 此时出发，$v$ 的开片严格走过此位置。
* **另从同一份过去**单独假想 $j$ 现在到场并出发（已到场时只出发）。有一条从 $f$ 的近端发出的片严格走过此处，并在此位置与前一检验的开列有正长交。

不在第二项临时加入未到场的 $i$，第一项同理。如此定义的可用性只会消失。确实同一固定芽的开片只会缩小。即使某一近端以后多了新的间隙，它的开片也在此前某个近端间隙所发的开片之内，用新芽在此前的原位置检验即可。两个条件都只会减弱到不成立。一个位置能有多个 $f$ 方向的旧到达层时仍只作一项。

现在若 $j$ 发出，第二项的片实际放下。若 $v$ 此后仍能到这里，新开列必在该片中。原因是交点处 $i,j$ 的面在相应初始空隙里都没有实际边点，其余已到场截高在两项中相同，故原来的两个相交开列恰是同一个间隙。新增真面只能使其再分开。即使 $v$ 实际还没有出发，也不能再假想它穿到更远处。因此 1045 的删尾条件成立，$b=3$。同一标签三边有共点的强制关联只发生在同批或原顶点列，不会在此表中产生两个不同标签的并列位置。

<a id="recover"></a>

## 3　中点时刻以后不会漏掉的候选

在 $s=t/2$ 读表。如果实际截停来自此前已放的延长片，只可能是当时 $v$ 的第一次阻挡。走到更早位置就停的不会抵达更远的旧片，后来也不能穿过旧的第一次阻挡。若实际截停来自在 $(s,t)$ 放下的片，放下时第二项成立，且后来的实际到达保证 $v$ 在那一刻放片前的第一项也成立。这里截停点不会恰是旧片端点。给定两条不同原边支撑，第三支撑不会过交点，意外收缩也已排除。故该标签在 $s$ 时可用且最终到场。例外标签及同批横过的位置是常数个已知横标，按固定候选加入。直接带造成的截停不在 (1) 中。

对每个候选单独作 1046 的检验。定住该候选标签的时刻，其余未知者仍独立。用 $s$ 时 $v$ 的假想开片从起列到候选横标截出的凸带。若是本来已经存在的第一次阻挡，取其临界开列。没有正长候选列时略去。其余新到场原端点落在开带内会放下整个初始空隙的直接墙，实际不可能到达。否则新截线都是整弦。实际到达的间隙包含在从同一芽出发的试验间隙内。于是真正使用此候选时的 $pW_I$ 满足 1046 式 (2)，不用时取零。已知时刻的例外标签至多加常数。用 1045 式 (4)–(5) 给 $pW_I$ 定价，再用 1046 第 2 节的条件二项估计加上 $J_I$。同批的固定位置可分别使用。

最后把出发时刻平均掉时，供芽者晚到的费用已置零，没有对先后次序条件化。按真实名字求和，由 1047 式 (1) 得证。$\square$

## 4　截停和横穿的区别

这里的表只列**彼此可以截停**的后续候选。先放满一个旧间隙，使以后实际走到的任何子间隙都不能穿过它，是第 2 节的必要步骤。若每到一张新真面就把旧墙缩回到仍与出发列相连的那一块，旧阻挡会消失，删尾证明不能沿用。

<a id="english"></a>

## English proof

Use Note 1047. At a stop on another extension take the whole open section of the later shot at the time it stops. Count a simultaneous crossing once. Let $W_I$ be the number of still absent input labels meeting this section and $J_I$ the number of these that later arrive. Then (1) holds.

Condition on the initial sample and a possible launch name, including eventual presence of its owner $i$ and of the label supplying the germ. Fix those exceptional schedules and write $t$ for the owner's firing time. Give the name zero cost if the germ is not needed. At most three positions belong to each other label $j$, one per edge $f$, ordered along the launch direction. Only crossings in open extensions of the same initial gap are used.

At an intermediate time require that the hypothetical shot from the germ passes the crossing and that a shot from the other strip, in a separate hypothetical immediate firing of $j$, passes the crossing in an overlapping open section. Each test starts from the actual history, without prematurely installing the other absent label. Eligibility can only disappear. Even a newly created launch interval is contained in an earlier one, and its shot is nested by Note 1047. At a crossing neither owner contributes a height in the relevant initial gap. Thus overlapping sections agree. When $j$ fires, its installed shot blocks every future version of the observer reaching that position. This proves the weighted suffix condition of Note 1045.

Look at time $s=t/2$. An actual stop on a previously placed sheet can only be the first such blocker already visible then. A stop on a subsequently installed extension had to be eligible immediately before its installation and hence at $s$. Exceptional labels and simultaneous crossings give boundedly many fixed candidates. The general position conditions exclude a third support and accidental tip coincidences.

For each candidate restrict the hypothetical open shot at $s$ to the column in question, including the limiting section for an existing blocker. Fix that candidate label's schedule. Any fresh original endpoint in the strip introduces a direct barrier across its entire initial gap, preventing actual passage. Otherwise the fresh cuts are full chords. The actual section, when used, is contained in the test section from the same germ. Apply Note 1046 and then Note 1045. The number of later arrivals can be added by the conditional binomial estimate. Average the firing clock without imposing the order of the exceptional schedules and sum over the names of Note 1047. Keeping old walls intact until all firings is essential.
