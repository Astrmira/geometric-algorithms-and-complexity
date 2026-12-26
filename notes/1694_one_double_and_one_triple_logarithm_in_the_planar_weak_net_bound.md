# 1694　平面弱网的平方根对数上界只需各乘一次二重对数和三重对数

2026-12-26 UTC · 手册第 47.6 节第 2 问 · [秩块](1671_rank_blocks_from_two_mass_distributions_with_a_floor.md#main) · [配权抽样](1678_a_power_of_the_logarithm_below_three_halves_in_planar_weak_nets.md#main) · [前一上界](1691_an_explicit_iterated_logarithm_in_planar_weak_nets.md#main) · [生成](1692_quadratic_inverse_degree_cost_without_logarithms_in_secant_graphs.md#main) · [合并](1693_merging_points_and_rows_with_population_dependent_triangle_thresholds.md#main) · [English proof](#english)

<a id="main"></a>

**定理。** 令 $R\ge2$，$T=\lceil\log_2(2R)\rceil$，$b=\log(2T)$，$c=1+\log(2+b)$。任意有限支撑平面概率对全部凸集有大小至多
$$
                  \boxed{O(R^{3/2} T^{-1/2} b c)}                   \tag{1}
$$
的弱 $1/R$-网。主幂还是 $3/2$。这次先在没有按横档拆开的表上最大化。两种秩块的匹配只用共点角分离，因此可以在取得双向割线表示之前使用。

## 1　将秩块用于相对矩形上界

取 $p=11/20,\ \nu=1/16,\ \theta=2p-1-\nu p=21/320$。给定 $N$ 个点和 $J$ 行的旗表，满足 1671 定理 1 的正高度及共点斜率分离。对任意子矩形，用点行数 $N',J'$ 和旗数 $A'$ 定义
$$
                    M=\max \frac{A'}{(N'J')^p}.
$$
在原行名单上取 $2\le r\le J$，用该定理给每行列 $O(\log(2r))$ 个横档。名单外的旗数至多
$$
                         C M(NJ)^p r^{-\theta}.                      \tag{2}
$$
事实上，在每点将旗的两个秩块连边，极大匹配的两端给出至多 $C r^\nu$ 个块的覆盖。每旗分给一个覆盖块。记各块收旗时用到的不同点数为 $n_i$，则 $\sum n_i\le C N r^\nu$。每块至多 $2J/r$ 条行，即使把交叉矩形内所有旗都计入，合计也只需
$$
               M(2J/r)^p (2r)^{1-p}(\sum n_i)^p ,
$$
即 (2)。特别地，在达到 $M$ 的子表上重做一次，取**固定**的足够大 $r_0$，则名单内有至少四分之三的旗。

## 2　全部占用组共享一次预刺点

按 1673 第 2 节取 $n$ 个等权一般位置标号，$k=\lceil n/R\rceil$。可先等量复制使 $k$ 充分大再微扰。固定大常数 $P$，采用该篇分带、反射、横距集中及占用数分组。对每个二次幂 $B\le C_0 T$，令
$$
      t=\lfloor c_0 k B^{-1/4}\rfloor,\quad D=n/t,\quad m=\sqrt R .
$$
每个留下的包有一个组，内有至少 $2t$ 项，每档至多 $k/B$，用至多 $2B$ 档。测试取组内任意 $t$ 元子集。本篇固定 $m=\sqrt R$，故 $D\asymp m^2 B^{1/4}$，$L=\log(2m^2)\asymp T$。

取固定小常数 $\eta>0$，置
$$
             z=\frac{\eta\sqrt T}{bc},\qquad
             \pi=\frac{m^3}{zn},\qquad W_B=\frac{m^3}{z B^7}.         \tag{3}
$$
若 $\pi\ge1$，全取已够。否则每带及反射只用一次 1693 引理 1，**与 $B$ 无关**。具体地，对每个 $j\ge0$，预列人口至少 $2^{-j}n$ 的横档。另取命中人口至少 $2^{-j}n$ 的 1677 第 1 节布尔范围的辅助表。每一这样的横档和辅助表非退化有序三元组给出该节仿射图。由有界 VC 维，该级至多 $2^{O(1+j)}$ 张。辅助表只选图，不计为刺点。预刺点共 $O(m^3/z)$ 个。

断言在这些点未中的包上，采用 1672 定理 1 的第二种配权，梯形负载至多 $2Tt$ 时总权小于 $W_B/2$。反设减权至 $W=W_B/2$。按 1678 第 1 节以常数倍行权独立取行、以 $\pi$ 独立取点。仍按低高度前缀及角冲突删旗，最近对删除换为 1693 引理 2，所删期望不超过各入样行期望点数的百分之一。设 $u=\pi t$ 和 $d=W/D$，则
$$
               u\asymp m/(z B^{1/4}),\qquad u/d=2 B^7 .             \tag{4}
$$
因此可保留至少常数乘 $Wu$ 条旗，点、行数至多 $N_*=2\pi n,\ J_*=3W$，最大行长度至多 $2u$，且有以下性质。

* 1677 式 (1) 的人数转移保持。每行每档样本数至多 $2\pi k/B+O(L)$，由二项上尾对每个入样行原来的至多 $2B$ 档求和。
* 1678 的每梯形上限现在为 $O(Tu/d+L)=O(L^8)$。选定同档高度比 $1.005$ 以内的行段后，以最小高度排序所得的仿射带历史上界仍为 $O(m L/a+L)$，其中 $a$ 为所需历史次数。前者用 (4)，后者只用 $u\le m$ 和原梯形负载。
* 所有共点处角区间不交，且保留 1693 式 (2)。以上确定性删旗均可按最初样本计。其余失败概率趋零，初始旗数二阶矩为 $O(W^2 u^2)$，故可同时固定所需性质。

## 3　先利用占用，再取固定长度的名单

在点侧去掉度超过 $m L^{40}$ 的部分。按 1675 分 $O(L^8)$ 色及 1677 式 (2)，损失至多 $O(m^4 L^{24-80}+m^3 L^8)=o(Wu)$。对余图取第 1 节的 $M$。充分大的 $B$ 取 $r=\lceil B^{48}\rceil$，当 $R$ 大时小于行数。名单内旗数至多
$$
              C J_*\log(2B)(\pi k/B+L).
$$
除以 $Wu$ 后至多 $O(B^{-3/4}\log(2B))+o(1)$，故名单外仍有 $\Omega(Wu)$ 条。用 (2)，对有界的 $B$ 直接用全表，统一得到
$$
                M\gtrsim \frac{Wu}{(N_* J_*)^p}\,B^{48\theta}.      \tag{5}
$$

取达到 $M$ 的子表，再用第 1 节末尾的固定 $r_0$。每行取名单内旗数最多的一档，仍留固定比例。低于该档最高高度一半者每行至多 $O(L^8)$ 项，余下取常数个高度比为 $1.005$ 的段中最满者。再最大化一次，两侧均不跨档重用，故按 1677 第 2 节可只取一个横档。继续该篇五段选择、在辅助表上取上链及早段最大化，直至 1693 第 2 节所需的归一数据。

核对规模时，以上每次最大化所得比值均至少为 (5) 的固定倍数。按 $m^3,m^3,m^4$ 归一化后记两侧大小为 $a',b'$，旗数为 $e'$。该下界在归一后为
$$
     \frac{e'}{(a'b')^p}\gtrsim
       z^{-9/10}B^{-29/4+7p+48\theta}
        =z^{-9/10}B^{-1/4}\gg L^{-1}.
$$
在最大度截断后，1677 第 2 节的同一估计给出上界 $O(L^{40}(a'b')^{1/20})$。故各规模均在固定对数幂因子内，特别是行数足以取固定 $r_0$，每行 $O(L^8)$ 的删项可略。1677 第 3、4 节所用的 $m^{o(1)}$ 及固定幂节省均保持。具体地，历史上界未变，辅助凹链和分色只各损失固定对数幂，间距传播及方向冲突删除仍有固定幂余量，1676 的输入指数可统一取充分大的固定数。

## 4　合并仍保有足够密度

设归一早段点、行、旗数为 $N,J,A$，$x=N/N_*$，$y=J/J_*$。由 (5) 得
$$
 \frac{A}{(NJ)^{2/3}}\gtrsim
       \frac{Wu}{(N_* J_*)^{2/3}} B^{48\theta}(xy)^{p-2/3}
       \asymp z^{-2/3} B^{17/30}(xy)^{-7/60}.                       \tag{6}
$$
这里 $48\theta-7/3-1/4=17/30$。含至少 $N/2$ 个早段点的布尔范围在原输入中有至少 $c_1 x n$ 个标号，由人数转移且 $N\gg L^2$。第 2 节的名单取最小的 $j$ 使 $2^{-j}\le c_1 x$，即可按 1677 第 4 节取那三个辅助点并得到相同的图表变换界。因此 1693 命题 3 适用。其损失 $\sqrt{1+\log(1/x)}$ 被 (6) 中的 $x^{-7/60}$ 吸收。合并后相对密度可取
$$
                             \Delta=c_2 z^{-2/3}.                   \tag{7}
$$
此处 $c_2$ 为独立于 $\eta$ 的正常数，只需 $R$ 充分大，依次用 $1\le z\le\sqrt T$、(4) 和 (6)。

由 1692 式 (4) 有 $S=O(z^2 b),\ h=O(b c^2)$。在 1687 第 2 至 4 节，取坐标及倒间距界 $\mathcal B=16m^6/\xi$（有固定对数幂因子时仍足够）。合并后误差至多 $4\tau e^{G/2}$，$\tau\le\min(1,H_-)e^{-G}$。因 $h\log\mathcal B=o(G)$，模型移动至多 $H_-e^{-G/3}$。非零读数的模至少为 $\exp(-W_{\rm alg})$，其中
$$
          \log W_{\rm alg}\le C_3(1+S)(1+h)
                        \le C_4 z^2 b^2 c^2=C_4\eta^2 T .
$$
取 $\eta$ 充分小，使右端至多 $(\log m)/2$。代表点仍有原中段出现，按 1688 第 3 节用历史选三点。位移造成的误差仍为 $o(wH_-)$。标架化后行列式模非零而至多 $\exp(-G/2)$，因 $G\ge m^{1-o(1)}$ 得矛盾。总权断言得证。

## 5　费用

沿 1678 第 3 节用每组预算 $W_B$，梯形费用和方向记录转成刺点后的费用至多 $O(B^6 W_B)$。由 (3) 对二次幂 $B$ 求和为 $O(m^3/z)$，加上共用的预刺点及 $O(R^{5/4})$ 仍在此限内。原递归系数对主幂的和小于一半，子参数上限在 $[c'R/T^3,R/2]$，对数权之比一致趋一。归纳及去微扰、有限支撑概率逼近同 1673，即得 (1)。$\square$

<a id="english"></a>

## One double and one triple logarithm in the planar weak-net bound

**Theorem.** Set $T=\lceil\log_2(2R)\rceil$, $b=\log(2T)$ and $c=1+\log(2+b)$. Every finitely supported planar probability has a weak $1/R$-net for all convex sets of size (1), for $R\ge2$.

**Rank blocks before bin selection.** Put $p=11/20,\nu=1/16,\theta=2p-1-\nu p=21/320$. Assume the positive heights and slope separation of Theorem 1 of 1671. For $N$ points and $J$ rows let $M$ be the maximum flag count divided by the product of the two side sizes to power $p$ over subrectangles. For $2\le r\le J$ the lists of that theorem leave at most (2) flags outside. Indeed at each point a maximal matching between slope and intercept rank blocks gives a cover by $O(r^\nu)$ blocks. Assign unlisted flags to covering blocks. If $n_i$ distinct points are used in block $i$, then $\sum n_i\le C N r^\nu$. Each block uses at most $2J/r$ rows, hence the total is at most $M(2J/r)^p(2r)^{1-p}(\sum n_i)^p$. No secant hypotheses are needed here. On a maximizing subtable a sufficiently large fixed $r_0$ therefore puts at least three quarters of the flags on its lists.

**Shared preliminary piercing.** Use the equal-weight reduction, coarse slabs, reflections, horizontal concentration and dyadic occupancy groups of Section 2 of 1673. Write $k=\lceil n/R\rceil$ and use $t=\lfloor c_0 k B^{-1/4}\rfloor$ for each dyadic $B\le C_0 T$, taking equal replication first. Some group has at least $2t$ selected labels, at most $k/B$ per bin and at most $2B$ bins. Test all its $t$-subsets. Here $m=\sqrt R$, $D=n/t\asymp m^2 B^{1/4}$ and $L=\log(2m^2)\asymp T$.

Use (3) with a sufficiently small fixed $\eta$. Take all labels if $\pi\ge1$. Otherwise apply Lemma 1 of 1693 once per slab and reflection for every group together. At level $j$ list bins of population at least $2^{-j}n$ and take an auxiliary hitting list for the Boolean ranges in Section 1 of 1677 at this threshold. The bins and nondegenerate ordered triples from the list give at most $2^{O(1+j)}$ charts by bounded VC dimension. The preliminary cost is $O(m^3/z)$.

We claim that under the second packing of 1672 with trapezoid load at most $2Tt$, total weight on missed packets is below $W_B/2$. Suppose it is scaled to $W=W_B/2$. Follow Section 1 of 1678 with point rate $\pi$ and row rates a small constant times their weights. Keep the prefix and angular deletions, replacing nearest-pair deletion by Lemma 2 of 1693. This costs at most one percent of the expected sample per selected row. Formula (4) holds for $u=\pi t$ and $d=W/D$. Keep $\Omega(Wu)$ flags on at most $N_*=2\pi n$ sampled points and $J_*=3W$ rows of length at most $2u$.

The sample transfer of (1) in 1677 remains valid. Each selected row-bin has at most $2\pi k/B+O(L)$ samples by binomial tails summed over at most $2B$ bins per selected row. Trapezoid occupancy is now $O(Tu/d+L)=O(L^8)$. After taking a bin and a height interval of ratio $1.005$ per row, the history bound is still $O(mL/a+L)$ for $a$ earlier occurrences by the proof in 1678 and $u\le m$. These events hold simultaneously by the original second moment estimate $O(W^2u^2)$ for the initial flag count. The angular intervals are disjoint at each point and (2) of 1693 holds.

**Occupancy followed by a fixed list length.** Remove point degrees above $mL^{40}$. The $O(L^8)$ colors of 1675 and (2) of 1677 cost $O(m^4L^{24-80}+m^3L^8)=o(Wu)$. For large $B$ take $r=\lceil B^{48}\rceil$, less than the row count for large $R$. At most $C J_*\log(2B)(\pi k/B+L)$ flags lie on the lists. Relative to $Wu$ this is $O(B^{-3/4}\log(2B))+o(1)$. Hence (2) proves (5), also valid by the whole table for bounded $B$.

On a maximizing subtable now use the fixed $r_0$, retaining the heaviest listed bin per row. Discard entries below half the maximum height in that bin, at most $O(L^8)$ per row, then take one most populated height interval of ratio $1.005$. Maximize again. Both sides split disjointly among bins, so a single bin suffices by Section 2 of 1677. Proceed through its five intervals, auxiliary upper chains and early maximization.

For the scale check, normalize the side sizes and flag count by $m^3,m^3,m^4$ to $a',b',e'$. At each maximization (5) gives $e'/(a'b')^p\gtrsim z^{-9/10}B^{-1/4}\gg L^{-1}$. After degree trimming the corresponding upper bound is $O(L^{40}(a'b')^{1/20})$ by Section 2 of 1677. Thus the scales are within fixed powers of $L$ throughout. The fixed rank count is available, and losses of $O(L^8)$ per row are negligible. The history bound is unchanged, all auxiliary losses are at most fixed powers of $L$ and the gap and direction arguments in Sections 3–4 of 1677 retain their fixed power margins. The input exponent of 1676 can be chosen sufficiently large and fixed.

**Merging and the determinant.** Let $N,J,A$ count the normalized early table, $x=N/N_*$ and $y=J/J_*$. Formula (6) follows from (5) since $48\theta-7/3-1/4=17/30$. Any allowed Boolean range containing at least $N/2$ early points has original population at least $c_1 x n$ by sample transfer. Choose the first level with $2^{-j}\le c_1 x$. Section 4 of 1677 now supplies the three auxiliary points and the same chart bounds. Apply Proposition 3 of 1693. Its loss $\sqrt{1+\log(1/x)}$ is absorbed by $x^{-7/60}$ in (6). This gives (7) with a constant independent of $\eta$ once $R$ is sufficiently large.

By (4) of 1692 we have $S=O(z^2 b)$ and $h=O(bc^2)$. Take $\mathcal B=16m^6/\xi$ in Sections 2–4 of 1687. The merged error is at most $4\tau e^{G/2}$ with $\tau\le\min(1,H_-)e^{-G}$, so $h\log\mathcal B=o(G)$ gives movement at most $H_-e^{-G/3}$. Nonzero readings have modulus at least $\exp(-W_{\rm alg})$ with $\log W_{\rm alg}\le C_4\eta^2 T\le(\log m)/2$ for sufficiently small $\eta$. The representative points still have their original middle occurrences. As in Section 3 of 1688 the movement error is $o(wH_-)$, giving a nonzero normalized determinant at most $\exp(-G/2)$ in modulus. Since $G\ge m^{1-o(1)}$, this is a contradiction.

**Costs.** Use $W_B$ in Section 3 of 1678. The $O(B^6 W_B)$ costs sum to $O(m^3/z)$ over dyadic $B$, covering also the shared preliminary piercing and $O(R^{5/4})$ horizontal concentration. The original sum of recursive coefficients is less than one half at the main power. Upper parameters are in $[c' R/T^3,R/2]$ with logarithmic weight ratios tending uniformly to one. Induction and the finite-support reduction of 1673 prove (1). $\square$
