# 943　蓝接触与实际相交线段各付一次对数的条件

2026-12-23 · [蓝接触的原判据](937_a_nearly_second_log_moment_for_unrestricted_spatial_cycles.md#main) · [终点与红缝表](940_counting_only_segments_crossing_a_whole_merge_from_side_to_side.md#route) · [每排或每带的价格](941_tracing_a_preserved_band_through_a_smaller_table.md#price) · [回到原交点](942_returning_to_the_same_crossing_before_changing_the_old_endpoint.md#climb) · [English proof](#english) · [交段核验](../experiments/handbook_20261223/through_segments.py)

<a id="main"></a>

## 1　两种线段各数什么

沿用 782 的几何抽样。在看红缝次序前记 $N=r^2+mp^3$，$L(s)=1+\log(1+s)$，$J(s)=1+\log L(s)$。$w_b$ 是一条原蓝接触的内部红缝数。对非真标签实际相交段，在第三真面处截断为 $\chi$，权 $\mu_\chi=\mu_i\mu_j$。记 $\ell_\chi$ 为 940 §3 的红接触数。上下端可分别求和。

**定理 1。** 三维的一般位置输入有满足开冲突配额的普通四面体切割，规模
$$
   \boxed{\displaystyle
      O\left(N+
          \mathbb E\sum_b L(w_b)J(w_b)^3+
          \mathbb E\sum_\chi \mu_\chi L(\ell_\chi)\right).}          \tag{1}
$$
对退化输入，若右边在趋近它的一列一般位置输入上有统一上界，可以按 151 取极限。作为达到手册目标阶的充分条件，对某个固定 $\eta>0$，只须对所有 $a\ge0$ 同时有
$$
   \mathbb E\#\{b:w_b\ge2^a\}+
   \mathbb E\sum_{\chi:\ell_\chi\ge2^a}\mu_\chi
              \le C_\eta N/(1+a)^{1+\eta}.                        \tag{2}
$$

这不是对 937 的无条件替换。它降低了蓝接触所需的矩，同时引入第二项真实相交段门槛。此处 $LJ^3=o(L^2J)$。一般输入上两份表的零次矩都是 $O(N)$，不等于 (2)。有长线穿过很多细分时尤其要区分不同定义对、连续蓝接触和按第三真面切分的实际交段。

<a id="uses"></a>

## 2　按实际交点登记，不按能选的端线数登记

使用 940 的子树和 942 的分类。固定一只任务 $\sigma$，固定屋面方向、指定墙和岸。考虑 942 第 4 类中的一个实际无序对。它在目标墙上的公共点 $y$ 只由实际三角片和墙决定，在还没有选红次序时已经确定。不取微移后的点作定位；微移只用于定价。$y$ 的投影在某个真屋面单位内，真实高度严格在两端弦与屋面之间。原两面相交线不平行于该墙，避开墙上的真换面竖列和投影角。这里的墙由几何抽样决定，两个非真标签中至少有一个未入样。身份以外的意外等式可逐一排除。非真面若为墙的纯标记来源，须注意 629 排除了其原边进入闭层，因而它沿自身原边墙的整段接触在出发夹层内不可能。对实际相交在 $Q$ 侧面开部的方向亦可用紧靠内侧的极限。

设到达 $y$ 所用端线为 $u$。给这一次收费登记宽度
$$
               w=D+\delta_u,\qquad a=\lfloor\log_2 w\rfloor .
$$
外端取 $\delta_u=0$。若内部端 $u$ 已在树上用过多次，仍只用它当初作为分界的宽度，不用当前节点的宽度。

**引理 2。** 固定几何大表和上述实际对。在同一宽度档 $W=2^a$ 内，按红次序取期望，这个任务中该对的第 4 类收费次数为 $O(1)$。常数与本排有多少选线无关。

**证明。** 从 $y$ 所在的实际墙单位，朝 $e,f$ 看。若原见证在已删单格上，就在相接的长列单位中看。若在延长矩形的内部，就用该处相连的两行单位。这里说的是含该点的**一条原极大行**，而非沿空间两面交线前进。墙侧、进入方向、上下端给出有界种选择。各列的红分隔从这条行上的实际配对逐个读出。因为 $y$ 在 $J_A$ 所用的行区间中，$e,f$ 分别在这条行上，所需位置距离至多 $2W$。即使 $u$ 是看过红次序后才选，$e,f$ 的有序位置对也只有 $O(W^2)$ 个。

若 $u$ 是内部被撤分界，见证墙至 $e$ 有 $\delta_u$ 列。该处至 $f$ 之间所有严格内部红缝，除 $e$ 外都晚于 $e$，而 $f$ 早于 $e$。这是 839 延长的旧块条件，见 942 §5。$w$ 个互异的红缝位置中，$f,e$ 依次最早，概率为 $1/(w(w-1))$。若 $u$ 为原批外端，$y$ 所在墙在 $e,f$ 之间或其端上，$D+1$ 个位置中同一事件的概率为 $1/(D(D+1))$。$D=1$ 可直接计。两者均为 $O(W^{-2})$。

给定这条行上的 $e,f$ 及其岸，任一实际次序只在至多一批中用到这条行。多个选中区间即使投影到不同位置，在 $e$ 处也以不交的行区间出现。由见证点所在单位读回 $e$ 处的单位，不会给同一个 $y$ 两个开行区间。故固定位置对只收常数次，绝不能再乘一遍可能的 $u$ 数。求和即得。$\square$

## 3　合计

按 940 式 (2) 只需计 $T_B$。用 942 §6 处理并表、短名单和层的原边项，期望 $O(E_0)$。真正到达终点者用 940 式 (6)，期望 $O(E_1)$。

先处理 939 第三节的逐起步价格 $M_\alpha$。每道原分界在一批内最多用在两侧，根外端亦有界。同一 $u$ 及接头、方向的所收对均是同一张名单的一部分。按 937 §2 的登记法，在宽度档 $a$ 有
$$
          \mathbb E\sum_{\text{登记的 }\alpha}e^{c\sqrt{M_\alpha}}
                         \le C N.                                 \tag{3}
$$
事实上给定大表时每份 $M_\alpha$ 都已知。按 $D+\delta_u$ 与 $D$ 登记的次序概率分别正是上段两式，这次从给定端线的相邻行数起。每个实际端线按有界入射使用，故可用 939 式 (4)。取 $b_a=1+\log(2+a)$。对每份出现先付 $C(b_a)^2$，余下部分用 (3) 积分，大常数选到每档期望至多 $C'N/(2+a)^2$。登记数按分界归到相应蓝节点，外端归到批根且批根步宽不小于 $D$。这项共 $O(E_0)$。

对 941 的任务，把价格 $R_\sigma\le C(b_a)^2$ 的情形按 $u$ 收。具体地，同一批中固定 $u$、方向和岸，所有相交对至多付 $R_\sigma$ 一次，子树从两边用它至多乘二。于是仍只需 $O(E_0)$。若 $R_\sigma>C(b_a)^2$，改把**每一个实际对**固定，用引理 2。该档的期望至多为
$$
         C'\mathbb E\sum_\sigma
              R_\sigma{\bf1}_{R_\sigma>C(b_a)^2}
                    \le C''N/(2+a)^2,                            \tag{4}
$$
最后由 941 式 (2) 取 $C$ 足够大。由此，选择的端线很多时仍不必给每道线复制一份大价格。合并得 (1)。

最后对二进档作分部求和，$L(2^a)J(2^a)^3$ 的一阶差为 $O((1+\log(2+a))^3)$，$L(2^a)$ 的一阶差为 $O(1)$。用 (2) 得 $O_\eta(N)$。$\square$

<a id="english"></a>

## English proof

Note 940 leaves only through pairs. Note 942 charges them to squares of ordinary lists, endpoint probes, rim charges per run or band, and real ends. The ordinary squares cost $O(E_0)$ and the real ends $O(E_1)$. For any fixed endpoint probe its expected number of registrations per dyadic width is bounded by the two-wall order probabilities. The square-root exponential moment of Note 939 pays all but a squared double logarithm per registration.

For a rim charge fix the actual pair at the wall before exposing priorities. The intersection point identifies a row on which the two red walls $e,f$ can have only $O(W^2)$ ordered positions within a dyadic range $[W,2W)$. At these positions $f,e$ must be the two earliest contacts, in that order. Each choice has probability $O(W^{-2})$. The row identifies a unique batch and a bounded number of incident intervals even if many candidate terminals are available. This proves Lemma 2. Below a squared double logarithm pay the price by the selected terminal. Above that threshold switch to counting the actual pairs by Lemma 2 and apply the moment of Note 941. The two summable tails give (1). Dyadic summation gives (2) as a sufficient condition. Neither tail is asserted unconditionally.
