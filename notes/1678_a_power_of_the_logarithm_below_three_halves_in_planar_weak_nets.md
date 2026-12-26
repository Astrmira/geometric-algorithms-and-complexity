# 1678　平面一般凸集弱网的大小比 $R^{3/2}$ 少一个对数幂

2026-12-26 UTC · 手册第 2 问 · [局部三角形](1675_local_triangle_nets_and_nearest_dominated_sites.md#main) · [排除早段表](1677_an_early_table_of_high_relative_density_and_a_finite_choice_of_coordinates.md#main) · [按占用数递归](1673_a_square_root_of_a_logarithm_in_the_planar_weak_net_bound.md#main) · [English proof](#english)

<a id="main"></a>

**定理 1。** 有绝对 $\delta>0$，每个有限支撑平面概率对全部凸集都有大小
$$
                       O\left(\frac{R^{3/2}}{(\log(2R))^\delta}\right)
$$
的弱 $1/R$-网，$R\ge2$。没有算出 $\delta$ 的数值，也未降低 $R$ 的主幂。下界见笔记 1508。

## 1　预先少量刺点后的方向配权

用笔记 1672 第二种配权。$D=n/t$，$L=\log(2D)$，无每档人数条件。行 $i$ 含基线、凸集 $Q_i$ 和 $t$ 个测试点 $T_i$。角区间在每点每方向覆盖总权至多一。每个正权行的每个规定梯形上，按行权累加的移位标号数至多 $Kt$，其中 $1\le K\le10\log_2(2D)$，移位是从标签向下走本行高度一半。

**命题 2。** 有绝对 $0<\alpha<1$，当 $D$ 充分大时，令
$$
                 m=\sqrt D,\qquad u=m L^{-\alpha},\qquad W_*=Du .
$$
仅依赖输入标号和 $t$，可以先选 $O(W_*\log(2L))$ 个标号，使任何未中行的上述配权总量 $W<W_*/2$。标号的选取在给出行权之前。梯形预算仍有一个完整对数。

**证明。** 固定 $C_d=1024$。若 $t\le C_du$，则 $n\le C_dW_*$，全取即可。否则取 $\pi=u/t$，$q_0=1/(C_d\pi)$，按笔记 1677 第 1 节预备图表及 1675 引理 1 的网。阈值指数 $105,1212$ 固定，故网的费用常数与 $\alpha$ 无关。若不存在所述 $\alpha$，可取 $\alpha\downarrow0$、$D\to\infty$ 及这样的网后仍有 $W\ge W_*/2$ 的例子。将权统一缩小到 $W=W_*/2$，两种约束保留。下文所有 $O$ 常数沿此序列一致。

按 $c\lambda_i$ 独立选行，$c=1/64$，另按 $\pi$ 对全体原始标号独立抽样。各行权 $\lambda_i\le1$。在原始 $T_i$ 上预标记 1675 引理 2 的最近支配对。用 1668 的高度前缀，$d=W/D=u/2$。低于当前或同高的总行权小于 $d/8$ 的关联不留，整组平局一起计，原权损失至多 $nd/8=Wt/8$。在入样点处若两入样行角区间相交就删去双方。再删去同时抽到的标记对的两端。所有损失按原样本计算。期望余旗数至少为
$$
                     cWu(1-1/8-4c-2/C_d).
$$
冲突项用相交区间中一方的端点在另一方内，按角负载收费。此处**不对全行取上链**。

要求同时具有以下三项性质。

* 1677 式 (1) 的相对人数界。若失败，固定一个坏范围，独立抽取第二份样本。记该范围的期望人数为 $\mu$，第一份、第二份实际人数为 $X,X'$。由方差至多 $\mu$，第二份以至少一半概率满足 $|X'-\mu|\le \mu/4+L^2/2$。此时 $|X-X'|\ge (X+X'+L^2)/20$。两份样本并集人数以趋一概率至多 $4W_*$。条件于并集和交集，对称差独立等概率分给两边。每个固定迹达到此差距的概率为 $O(\exp(-c'L^2))$，因差是至多 $X+X'$ 个独立符号之和。并集上的迹只有 $W_*^{O(1)}$ 个，求和足够。
* 每个入样行中由入样项或基线端点决定的梯形，至多含 $O(L)$ 个本行入样高前缀点。事实上原始高前缀点在梯形内时，向下至基线的竖段都在其中，因而每个贡献至少 $d/8$ 的移位权。原始个数至多 $8Kt/d$。条件于定义端点入样，额外入样均值至多 $8Ku/d=16K$。用伯努利尾界使失败概率至多 $m^{-30}$。
* 历史所需的统一计数。对上述梯形 $A$ 及本行标签 $p$，记 $M_A(p)$ 为原配权中该点移位落在 $A$ 内的总行权。$M_A(p)\ge a/4$ 的点至多 $4Kt/a$，条件于端点入样，除了概率 $m^{-30}$ 外，入样数为 $O(Ku/a+L)$。对 $M_A(p)<a/4$ 的点，条件于本行入样，作贡献的其他入样行数均值至多 $ca/4$。当 $a\ge C_1L$ 时，连本行达到 $a$ 次的概率至多 $m^{-30}$。只对入样端点和三元组使用，故对每个入样行先乘元组中不同标签的入样概率再求和。允许重复及固定基线端点。计入 $1\le a\le\lceil3W\rceil$ 及所有入样行，后二项总失败概率至多 $O(W(1+u)^3(1+W)m^{-30})=o(1)$。

点数及行数分别至多 $2W_*,3W$，各入样行至多 $2u$ 项，同样以趋一概率成立。初始旗数二阶矩为 $O(W^2u^2)$，因条件于行样本，各行入样数二阶矩为 $O(u^2)$，用柯西不等式及行数二阶矩。故可固定满足全部条件且留有 $\Omega(Wu)=m^4 L^{-o(1)}$ 旗的样本。

## 2　不预设每行占几个档

用 1675 引理 3 给保留旗分 $O(L)$ 色，各色分别满足 1662 引理 1 的割线条件。用**同一份入样行的参数表**及 $r=\lceil L^{32}\rceil$，在 1671 第 3 节取 $\xi=1/8$，各色允许空行。设 $N,J$ 是样本两侧大小。原角分离在各色都成立。每行只列 $O(\log(2L))$ 个二进横档，各色遗漏合计至多
$$
 O\big(L((NJ)^{2/3}r^{-1/4}+Nr^{1/8}+J)\big)
                =O(m^4 L^{-7}+m^3L^5).
$$
若 $r>J$ 用该篇的单行秩块情形。每行仅留所列最满一档，仍有 $m^4L^{-o(1)}$ 旗。高度低于本行此档最高点一半的项都被该点支配，因为横坐标以及到右端的距离之比分别在 $[1/2,2]$ 内。至多损失 $O(L)$ 项每行。再在常数个高度比为 $1.005$ 的区间内取最满者，令最小高度为 $H_i$，按 $H_i$ 排序。

现在给定仿射带半宽 $v$，取本行带内有至少 $a$ 次此前高度 $H_j\ge16v$ 的点，用其两端生成梯形。每次合格移位下落至少 $8v$，至多 $1.005H_i/2$。上弦与当前点相差至多 $2v$，下边为当前基线，故这些移位都在梯形内。第三项统一计数给出此类点至多 $O(mL/a+L)$ 个，$a<C_1L$ 时用行长。这正是 1677 的全部假设，发生矛盾。命题得证。$\square$

## 3　总费用与归纳

沿 1673 第 2、4 节，$k=\lceil n/R\rceil$，$T=\lceil\log_2(2R)\rceil$，按每个横档的人数选出一个二次幂 $B\le C_0 T$ 的组，$t=\lfloor c_0 k B^{-1/4}\rfloor$，$D\asymp R B^{1/4}$，$L\asymp T$。每档人数至多 $k/B$，组内至多 $2B$ 档。分带、反射的选择数均为常数。每个参数组分别给方向记录定价一、梯形项定价 $T$。由 1673 第 4 节，若对偶在 $K=2T$ 时总权小于预算的一半，可用预算同阶的刺点处理梯形，并以至多 $t$ 倍预算的总权得到方向记录。每个未中包逐点上截后仍有至少 $t/2$ 可用权。按该篇短区间论证，另付 $O(B^6)$ 倍预算。

若 $B\le(\log(2L))^2$，先用命题 2 的预刺点，再以 $W_*$ 为预算。所有这类费用合计
$$
                 O(R^{3/2}T^{-\alpha}(\log(2T))^{14}).
$$
若 $B>(\log(2L))^2$，不用预刺点。在 1672 式 (2) 取 $r=\lceil L^{32}\rceil,\ \xi=1/8$。每档门槛成立，因为 $B^{3/4}/\log(2r)\to\infty$。预算可取充分大常数乘
$$
                 R^{3/2}B^{3/8}L^{1/2-12}+R B^{1/4}L^4 .
$$
乘 $B^6$ 后对二次幂求和，得 $O(R^{3/2}T^{-41/8}+R T^{41/4})$。另有最初的横距集中 $O(R^{5/4})$。取 $\delta=\alpha/2$ 足够。

按 1673 取足够大的固定 $P,M$，使对 $R^{3/2}$ 的递归系数和小于 $1/2$。使用单调性在子参数上限 $200R/P$ 与 $2C B^2R/(P\lceil M B^5\rceil)$ 估算。它们一致在 $[cR/T^3,R/2]$ 内，故负对数权比为 $1+O_\delta(\log T/T)$，系数和仍小于一且有固定余量。小参数用二次上界。等量复制、一般位置微扰、有限个空交的保持及在 $2R$ 处作总变差小于 $1/(2R)$ 的有理逼近同 1673，得到定理 1。$\square$

<a id="english"></a>

# A planar weak net smaller than $R^{3/2}$ by a logarithmic power

**Theorem 1.** For some absolute $\delta>0$ every finitely supported planar probability has a weak $1/R$-net for all convex sets of size
$$
                         O(R^{3/2}/(\log(2R))^\delta),\qquad R\ge2 .
$$
The proof gives no numerical $\delta$. The main exponent is still $3/2$. For the lower bound see Note 1508.

## 1. Direction weights after a preliminary purchase

Use the second packing problem of Note 1672, $D=n/t$, $L=\log(2D)$, with no cap per bin. Each row has a baseline in a convex set $Q_i$ and $t$ test sites. Angular loads are at most one at every site and slope. With the shift halfway down to the baseline the weighted number of shifts in each prescribed trapezoid of a positive row is at most $Kt$, $1\le K\le10\log_2(2D)$.

**Proposition 2.** There is an absolute $0<\alpha<1$ such that for all sufficiently large $D$, writing
$$
                m=\sqrt D,\qquad u=mL^{-\alpha},\qquad W_*=Du,
$$
one can select $O(W_*\log(2L))$ input sites depending only on the original sites and $t$ so that every such packing on missed rows has weight $W<W_*/2$. The trapezoid allowance retains a full logarithm.

**Proof.** Fix $C_d=1024$. If $t\le C_du$ take all $n\le C_dW_*$ sites. Otherwise take $\pi=u/t$ and $q_0=1/(C_d\pi)$. Prepare the charts of Note 1677 §1 and the net of Note 1675 Lemma 1. The exponents $105,1212$ are fixed so the cost constant is independent of $\alpha$. If no such $\alpha$ exists, let $\alpha\downarrow0$ and $D\to\infty$ along failures with these nets. Scale the weights down to $W=W_*/2$. Constants below are uniform on this sequence.

Select rows independently with probabilities $c\lambda_i$, $c=1/64$, and independently sample all sites at rate $\pi$. Each $\lambda_i\le1$. Mark nearest dominated pairs as in Note 1675 Lemma 2 on each original row before sampling. With $d=W/D=u/2$ use the height prefix of Note 1668. Drop flags whose total original row weight at the same site up to and including this height is below $d/8$. Complete tie groups give total loss at most $nd/8=Wt/8$ in original occurrence weight. At every sampled site delete both flags of each angular conflict between selected rows. Also delete both ends of marked pairs sampled together. Count all losses against the original sample. Expected survivors number at least
$$
                         cWu(1-1/8-4c-2/C_d).
$$
The conflict cost uses angular loads at the two endpoints of an interval, as one intersecting interval contains an endpoint of the other. Do not take the upper chain of the whole row.

Require the following three events.

* The relative count estimate (1) of Note 1677. If it fails choose a bad range and take an independent second sample. Write $\mu$ for the expected count and $X,X'$ for the two counts. Since the variance is at most $\mu$, with probability at least one half we have $|X'-\mu|\le\mu/4+L^2/2$. Then $|X-X'|\ge(X+X'+L^2)/20$. With probability tending to one the union has at most $4W_*$ sites. Conditional on union and intersection the symmetric difference splits by independent fair signs. For a fixed trace such a discrepancy costs $O(\exp(-c'L^2))$ by the sign tail bound with at most $X+X'$ signs. There are only $W_*^{O(1)}$ traces on the union.
* Every selected row's trapezoid on sampled sites or baseline endpoints has $O(L)$ sampled entries passing the prefix test. Such an original entry contributes at least $d/8$ of shift weight, as the whole downward segment is in the trapezoid. There are at most $8Kt/d$ such entries. Conditional on sampling the defining sites the additional mean is at most $8Ku/d=16K$. Use a Bernoulli tail with failure probability at most $m^{-30}$.
* For a trapezoid $A$ as above and a site $p$ in this row put $M_A(p)$ equal to the weight of all original rows whose shift at $p$ is in $A$. At most $4Kt/a$ sites have $M_A(p)\ge a/4$. Conditional on sampling the endpoints at most $O(Ku/a+L)$ of these are sampled except with probability $m^{-30}$. Otherwise, conditional on selecting this row the expected number of other contributing selected rows at that site is at most $ca/4$. For $a\ge C_1L$ the probability of reaching $a$ including the row itself is at most $m^{-30}$. Only sampled pairs and triples matter. Multiply by the sampling probability of the distinct sites before summing, allowing repetitions and fixed baseline endpoints. For $1\le a\le\lceil3W\rceil$, including row selection, the last two events together cost $O(W(1+u)^3(1+W)m^{-30})=o(1)$ in failure probability.

Site and row counts are at most $2W_*,3W$ and each selected row has at most $2u$ sampled sites with probability tending to one. The initial flag count has second moment $O(W^2u^2)$ by conditioning on selected rows, using the $O(u^2)$ second moment per row and Cauchy–Schwarz, and taking the row count second moment. Hence we can fix a good sample with $\Omega(Wu)=m^4L^{-o(1)}$ surviving flags.

## 2. Locating bins without an occupancy assumption

Color the survivors with $O(L)$ colors by Note 1675 Lemma 3. Each color satisfies the secant hypotheses of Note 1662 Lemma 1. Use the **same list of selected row parameters** in every color, allowing empty rows. Take $r=\lceil L^{32}\rceil$ and $\xi=1/8$ in Note 1671 §3. The original angular separation persists. With $N,J$ the sample sizes we can list $O(\log(2L))$ bins per row, missing at most
$$
         O(L((NJ)^{2/3}r^{-1/4}+Nr^{1/8}+J))
                         =O(m^4L^{-7}+m^3L^5)
$$
flags over all colors. If $r>J$ use singleton rank blocks as there. Keep a most frequent listed bin per row, still with $m^4L^{-o(1)}$ flags. Entries below half the greatest height in that bin are dominated by a highest entry, as both ratios of abscissae and distances to the right end lie in $[1/2,2]$. This costs $O(L)$ entries per row. Keep a largest of constantly many height groups of ratio at most $1.005$. Order by the minimum $H_i$ of the group.

Consider the entries in an affine band of half-width $v$ with at least $a$ earlier uses at heights $H_j\ge16v$. Take the trapezoid on their extremes. Each counted shift drops at least $8v$ and at most $1.005H_i/2$. The chord differs by at most $2v$ from the entry and the lower boundary is the baseline, so these shifts are in the trapezoid. The last sampling event bounds this count by $O(mL/a+L)$, using the row cap when $a<C_1L$. These are precisely the hypotheses excluded by Note 1677, proving the proposition. $\square$

## 3. Total cost and induction

Use Note 1673 §§2,4 with $k=\lceil n/R\rceil$ and $T=\lceil\log_2(2R)\rceil$. Group the bins by occupancy for dyadic $B\le C_0T$. Take $t=\lfloor c_0 k B^{-1/4}\rfloor$, $D\asymp RB^{1/4}$, $L\asymp T$. Each bin contains at most $k/B$ selected sites and each group uses at most $2B$ bins. Slabs and reflections have constantly many choices. Price records at one and trapezoids at $T$. By Note 1673 §4, if all packings at $K=2T$ have weight below half the budget, the trapezoids cost the order of the budget in points and records cost at most $t$ times the budget in total weight. After capping at starts, each missed hull retains at least $t/2$ usable weight. Its short intervals cost $O(B^6)$ times the budget.

For $B\le(\log(2L))^2$ use Proposition 2 and then budget $W_*$. Total cost here is $O(R^{3/2}T^{-\alpha}(\log(2T))^{14})$. For larger $B$ omit the preliminary sites and take $r=\lceil L^{32}\rceil,\ \xi=1/8$ in Note 1672 (2). The bin cap applies since $B^{3/4}/\log(2r)\to\infty$. Use a sufficiently large multiple of
$$
                 R^{3/2}B^{3/8}L^{1/2-12}+R B^{1/4}L^4
$$
as budget. Multiplying by $B^6$ and summing dyadically gives $O(R^{3/2}T^{-41/8}+RT^{41/4})$. The initial horizontal concentration costs $O(R^{5/4})$. Take $\delta=\alpha/2$.

Choose the fixed $P,M$ of Note 1673 large enough that the relative recursive coefficient for $R^{3/2}$ is below $1/2$. By monotonicity use the upper arguments $200R/P$ and $2CB^2R/(P\lceil MB^5\rceil)$, all in $[cR/T^3,R/2]$. The negative logarithmic weight ratio is uniformly $1+O_\delta(\log T/T)$, still giving a coefficient bounded away from one. Use the quadratic bound on bounded parameters. Uniform replication, perturbation preserving all originally empty intersections and rational approximation within total variation $1/(2R)$ followed by the result at $2R$ are as in Note 1673. This proves Theorem 1. $\square$
