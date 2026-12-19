# 652　每条长列从两头各截去固定层数，仍有整套切割估计

2026-12-19 · [English proof](#english) · [起点表](627_recovering_the_first_roof_changes_from_boundary_points.md#main) · [竖列截短](628_pricing_unmatched_sides_across_two_different_vertical_intervals.md#window) · [两端的矩](630_exponential_conflict_moments_on_both_end_states_of_the_roof_sweep.md#ends) · [端线保留](633_preserving_a_long_column_and_charging_both_extended_blue_ends.md#keep) · [离外缘若干步](651_recovering_a_fold_a_fixed_number_of_steps_inside_a_regular_chain.md#main)

<a id="main"></a>

## 1　同时截，不按新边界反复截

固定非负整数 $k$。用 633 的选择。对每条原来的长列，从两头各取前 $k$ 只小格，把它们各自的两道蓝线都选作端线。长度不足时取并集。只执行一次。按 626 将新增横线的本端角点加入中间凸包。长度一的小列已无余层，全部略去。原来长为 $h$ 的列至多剩一条，长度为 $h-2k$，若小于二就不留。原来的红接触只在两岸都留下的位置保留，仍按扇区解读。

**定理 1。** 经过这次选择，629–633、635 和 640 使用的原边避让、终态图、真实交段、查表保留及中间凸包切割仍成立，常数可以依赖 $k$。特别地，设新的端线表为 $F_Q^{(k)}$，在原排外缘以外计。可以为各端线指定 628 的本端，使
$$
  \mathbb E\sum_Q\sum_{f\in F_Q^{(k)}} e^{c_k\omega(Z_f)}=O_k(N),
 \qquad
  \mathbb E\sum_{Q,f}e^{c_k\omega(\widehat f)}=O_k(N) .          \tag{1}
$$
第二项只需在普通真交段上使用，端点在三面点时用开弦所在间隔的闭包。$Z_f$ 为 630 的截短名单及实际交到 $f$ 的非真面。仍用 $N=r^2+mp^3$。

<a id="source"></a>

## 2　纯标记所需的三个来源

新横线数逐格至多 $2k$ 倍原长列数。原长列数为 $O(1+|F_Q|)$，所以 630 第 3 节给出
$$
           \mathbb E\sum_Q(1+|F_Q^{(k)}|)e^{c p u_Q}=O_k(N) .    \tag{2}
$$
只对新增横线证明 (1)，原端线仍用 630、633 及 648 第 2 节。每根新线 $f$ 由一条旧长列的一端 $f_0$ 出发，在这条列中向内走 $j\le k$ 步得到。从两头到达同一处时任选其一。先数纯标记。

* 若 $f_0$ 是本格原外缘，用 651。对 $f$ 的任一端点，截短名单除去 $I_Q$ 后，若在 $f$ 上有等高则有真实接触。否则只可能是上方完整截面在整条 $f$ 上严格低于 $U$，计入 651 的 $J_f$。下方余项严格低于原角列凸包下沿，已由截短排除。每只格这种来源只有 $O(k+1)$ 份。故用 623 和 651 式 (1)。
* 若 $f_0$ 从起点的前两次换面产生，用同一起点、同一侧。$f$ 在至多 $k+2$ 次换面内，沿这一侧的真实换面都横贯本列。若向内走的方向和原来相反，可以越过起点再从反方向计。用 627 的有界读法和竖列估计，同时从所读点沿定义对走向两头，给出 633 的整段估计。
* 余下的 $f_0$ 从未配对小边而来。因本列长且闭侧没有分点，按 628 第 2 节，在给出这条小边的侧上，对岸 $Q'$ 的相应片是特殊片。沿本列方向，对岸各小边又都在常规片上，否则本列也会有未配对小边。紧靠上沿的对岸在整个闭区间上相同。故 $f_0$ 在该点延至对岸的一条外缘，$f$ 延至对岸从此外缘走 $j$ 步的折线 $f'$。两处接头都没有第三真面。因此 $\widehat f$ 的估计由 651 在对岸给出。每条对岸外缘只能在两端发出这类连续记录，按小边局部入射计每个方向有常数种，一次至多 $k$ 步。

带格若需从原投影角出发，用第二种。以上给出全部新增横线所用真实交段的纯标记矩。第三种来源的截短名单还需跨一次竖墙。

<a id="opposite"></a>

## 3　沿同一面板将名单传回来

在第三种情形，取含有本列红侧的原分点间隔 $[a,b]$，本端真高度在两侧相同。$t$ 为 $f$ 和 $f'$ 交接位置，$\lambda$ 为 $a,b$ 真高度的线性插值。对落入本格截短名单的纯标记 $i$，写仿射高度 $h_i$。

若 $h_i(t)\ge\lambda(t)$，对岸凸下沿不高于 $\lambda$，所以也有实际的对岸接触。按 628 第 3 节，除常数个局部入射标签外，该标签进入 $Q'^\circ$。若不在 $I_{Q'}$，下方余项因在 $a,b$ 都低于真上沿而不可能达到 $\lambda(t)$。上方余项在 $f'$ 处有等高时给真实交段，否则在整条 $f'$ 上严格偏低。故除了 $I_{Q'}$，只需 651 的两项。这里 $t$ 在常规片之间，可以出现上方余项。

若 $h_i(t)<\lambda(t)$，至少在 $a,b$ 中一端低于真上沿。若该端仍不低于本格下沿，计入该分点整列的接触。否则按 628 式 (3)，在该端至 $t$ 之间遇到原角列凸包下沿。这样的标签在 $I_Q$ 中。给定一张标签，每格每侧至多两个分点间隔发生这种跨越，因 $\{h_i\ge l_Q^*\}$ 是区间。

同一分点间隔中给出原特殊片见证的未配对小边只有常数条，新增检查点至多 $O(k+1)$ 个。每只 $Q'$ 的特殊片数有绝对界。故分点的费用按 627，例外项按 630 式 (2) 分给各记录，$I_{Q'}$ 及 651 的名单只重复 $O(k+1)$ 次。得到所需纯标记指数矩，允许缩小指数。

<a id="retain"></a>

## 4　转回原输入与重建中间凸包

不动真面，只减半纯标记。保住 $Q$、$f_0$ 和本排，$f$ 的相对次序不变。即使中间出现其他选中的线，新规则仍然选到 $f$。这是因为新增选择等价于把所有到任一原端线距离至多 $k$ 的排内横线都列入。读到的 $f$ 固定后，两种端点都可列入小表。对固定大样本的实际指派只取已付费的一端。应用 619 的二项下尾时，小表候选只须有固定名单，使用的纯标记矩只在大样本取，见 639。于是 (1) 成立。

保住一条截短后的长列时，先按 633 保住原长列为至多九份连续小列之并。再选择后，所求两端仍在，原区间内的端线数至多 $O(k+1)$，故新的长列可由小表中至多 $O(k+1)$ 份相邻列读到。保住外露单位时，也只需保住对岸被删单格列的两端。允许在表中列所有这些有界长度的相邻并，期望表长仍为 $O_k(N)$。

原边避让由旧闭层的子集性得到。每条新外露红边仍然正对删去的单格列。由 (1)、(2) 和 623，用 631 第 3 节、626、628 的同一权重估计，得到全部新中间凸包的切割。由 630 第 3、4 节，逐列、逐行的终态和起态指数矩仍成立。见证和粗弦只用 (1)、$I_Q$ 和实际端点，故 635、640 和 648–650 的用法不变。$\square$

这里 $k$ 在抽样前给定。若让它随输入规模增长，表的代价和指数常数都需要另算。

<a id="english"></a>

## English proof

Fix $k\ge0$. Starting with 633, select both blue ends of the first $k$ units from each end of every original long column, taking the union if these overlap. Do this once. Raise the middle convex body at all these terminals as in 626 and omit every resulting singleton. A column of length $h$ leaves its middle $h-2k$ units if this is at least two and otherwise leaves nothing. Restrict the red contacts to the surviving units.

**Theorem.** The closed edge avoidance, endpoint moments, retention and middle cutting arguments of 629–633, 635 and 640 apply with constants depending on $k$. With $F_Q^{(k)}$ the resulting internal terminal set, a choice of ends in 628 gives
$$
  \mathbb E\sum_{Q,f\in F_Q^{(k)}} e^{c_k\omega(Z_f)}=O_k(N),
  \qquad
  \mathbb E\sum_{Q,f}e^{c_k\omega(\widehat f)}=O_k(N).
$$
Here $Z_f$ includes the actual fold contacts and the truncated vertical list of 630. A run uses the interval of the open fold when an endpoint is a triple.

There are at most $2k$ new folds per original long column. Thus 630 §3 gives $\mathbb E\sum_Q(1+|F_Q^{(k)}|)\exp(cpu_Q)=O_k(N)$. Retain the old estimates, including 648 §2 when using singleton endpoints. Consider the ghosts at a new fold $f$ at distance $j\le k$ inward from an old terminal $f_0$.

If $f_0$ is an original outer fold, use 651. Outside $I_Q$ a truncated contact either gives equality somewhere on the fold and hence actual contact, or is an upper complete section strictly below the entire fold, counted by $J_f$ of 651. Lower residual sections are below the corner hull. There are $O(k+1)$ such records per cell.

If $f_0$ comes from the first two switches at a register, $f$ is within $k+2$ switches on the same side in one of the two directions. Use 627 and scan in both directions on the real pair from that point as in 633. A band corner also uses this case.

Otherwise $f_0$ came from an unmatched unit against a special piece in the opposite cell $Q'$. The long column avoids registers along its closed side. The opposite cell just below the roof stays the same and its units inside the long column are regular since all are matched. Thus $f_0$ continues into an opposite outer fold and $f$ into a fold $f'$ at distance $j$ from it. Neither junction has a third real face. Apply 651 there for the run. Each opposite special piece supplies $O(k+1)$ records by bounded local incidence.

For this last case let $[a,b]$ be the register interval containing the closed side, $t$ the junction and $\lambda$ the interpolation of the common true heights at $a,b$. If a truncated ghost has $h_i(t)\ge\lambda(t)$, it reaches the opposite cell by convexity of its floor and enters its interior up to bounded incidences as in 628 §3. Outside $I_{Q'}$ the lower residual case is excluded by strict inequality below the true heights at $a,b$. An upper residual section either meets $f'$ or lies below the entire fold and is counted in 651. If $h_i(t)<\lambda(t)$, one endpoint has height below the true roof. Either the ghost reaches that register column or it crosses the bottom of the corner hull on its way to $t$ as in 628 (3). Each label can make such a crossing in at most two intervals per side because $\{h_i\ge l_Q^*\}$ is an interval. There are $O(k+1)$ new tests of this kind per register interval since the opposite special pieces there are bounded in number. Use 627, 623 and 630 (2) to distribute the costs. This proves the ghost estimates.

Now thin only $G$. Retaining $Q$, its chain and $f_0$ keeps $f$ selected since the new rule includes all folds within $k$ steps of any old terminal even when other intervening terminals are selected. List both ends in the small table. Only the paid end is assigned in the large sample. As in 619 and 639 the small readings need fixed lists and the ghost estimate is on the large sample. This gives the two actual moments. Retaining a shortened column first preserves its old column as a union of at most nine by 633. The new endpoints survive and there are only $O(k+1)$ short parts in that interval. Include their possible consecutive unions in the small table. For an exposed side unit also retain both terminals of the deleted opposite singleton.

The new layers lie in the old closed layers. Newly exposed units are still matched to omitted singletons. Apply 631 §3 with 626 and 628 using the new estimates, then 630 §§3–4 for the column and row graphs. This gives the stated cutting and moment conclusions and the same uses of 635, 640 and 648–650. $\square$

The constants here are for a fixed $k$ chosen before sampling.
