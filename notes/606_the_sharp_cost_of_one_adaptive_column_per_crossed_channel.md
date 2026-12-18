# 606　每条实穿通道任选一列的紧界

2026-12-18 · [English proof](#english) · [固定列](603_exponential_tails_for_all_floor_to_ceiling_chords_from_one_seed.md#target) · [仿射内核](604_uncut_slice_channels_have_affine_cores_with_exponential_conflict_tails.md#main) · [带内取样表](449_grounded_envelopes_with_relative_separation_after_inversion.md#main) · [通道扇形](450_sharp_relative_clearance_cost_in_crossed_convex_channels.md#fan)

<a id="main"></a>

## 1　列可提前列成短表，选择时机仍然重要

按 604 的平面模型，$n$ 条线段独立以概率 $p$ 入样，$r=np\ge1$，$\mathcal A(r)=1+\alpha(\lceil r\rceil+2)$。可另用该文的端点标记，也可不标记。对参考段 $e$ 碰到的每个开通道 $D$，以 $h_D(x)$ 计完整闭竖截面碰到的未选段数。对事先给定的横标集合 $Q$，置
$$
     M_D(Q)=\max\big(\{0\}\cup\{h_D(x):x\in Q\cap[a_D,b_D]\}\big).
$$

**定理 1。** 任取固定 $s\ge1$。对 $0<p\le1/2$，有
$$
 \boxed{\displaystyle
    \sup\mathbb E\sum_D(1+p M_D(Q))^s
       =\Theta_s\big(r(1+\log\mathcal A(r))^s\big).}              \tag{1}
$$
上界对所有 $0<p\le1$、$Q=\mathbb R$ 成立。下界对每个固定 $\delta>0$ 只需同一张 $|Q|\le r^\delta$ 的表，全部通道共用。常数和规模门槛可依赖 $\delta$。甚至可以只在 $e$ 的高度已不在该通道闭竖截面的位置取列。每个表项可换成一小段开区间，保留下界的严格见证。

这给 [199 式 (2)](199_weighted_columns_and_boundary_chords.md#columns) 的一种精确限制。若只按列数和相邻面指数尾估计，额外对数不能消掉。定理没有说两墙实际截停会在这张表中选最贵的位置，也没有给三维切割的下界。

<a id="upper"></a>

## 2　额外标记造成的分裂

先抹去额外标记。把原通道在每个上下界换线处分开，即作所在真段排列面的竖直梯形分解。只留原本开部遇到 $e$ 的面内的梯形。样本大小为 $u$ 时有 $O((1+u)\mathcal A(1+u))$ 只。确实，在 $e$ 横穿各真段处开短缝，所看面全部通到同一面，真真交点在该面边界上的见证仍在。按 188 的开缝计数，未由真真交点支付的部分只需 $O(1+u)$。用 [162 的梯形减半](162_sampled_slice_zones_and_false_supports.md#planar) 或 199 第 2 节得
$$
              \mathbb E\sum_P e^{c p w(P)}=O(r\mathcal A(r)),      \tag{2}
$$
$w(P)$ 计碰到闭梯形的原标签。这里 $e$ 不作障碍，删样只使所在开面扩大，保留上下支撑与两端竖线的定义标签即可保住梯形。对二项样本大小取期望时，可用 $u\le 4r$ 与其余指数尾分开。

恢复额外标记。有换线的所选通道 $D$，把最大列记给其在该通道一侧所用的原梯形，端点列用单侧闭包。每只原梯形至多被常数次使用。事实上在同一个开梯形内，额外竖线只切成左右排列的条带。一个还含换线的子通道必须一直走到该梯形的左端或右端。没有换线的子通道上下界各仿射，一条遇到其中任一闭列的未选段，必遇到左右端列，在开部有自由端点，或贯穿两真界。由 604 第 2 节的证明，这部分的指数和为 $O(r)$，不标记时也可直接按每只原梯形一次计算。因此缩小 $c$ 后
$$
          \mathbb E\sum_D e^{cp M_D(\mathbb R)}=O(r\mathcal A(r)).
$$
所选通道数期望为 $O(r)$。在 $pM=C_s(1+\log\mathcal A(r))$ 处分开，用指数尾支付上半部，得 (1) 上界。

<a id="lower"></a>

## 3　把同一批胜者用在很多带里

令 $\gamma=\min(1,\delta)/3$，$v=\lfloor r^\gamma\rfloor$，$a=\alpha(v)$。有界 $a$ 的下界用 $n$ 个不同的真横穿切开 $e$，故只需在 $a$ 足够大时处理。由 326 的递推，$a=\alpha(\lceil r\rceil+2)+O_\gamma(1)$。例如设 $A_i(3)\ge v$，$i\ge3$，则 $A_{i+1}(3)=A_i(4)=A_{i-1}(A_i(3))$，且 $A_{i-1}(t)\ge2^t$，一次提高下标即足以超过 $v$ 的任意预定固定次幂，取 $v$ 充分大。

用 449 的 $v$ 条段的表，取 $\Theta(va)$ 个严格取样点，所在水平带数 $O(v)$。同带内同一条仿射支撑的获胜集合是区间。若连续三次由同一支撑获胜，449 式 (1) 的严格弦比较不可能成立。故每段连续重复至多两次，删到每带内胜者互异仍有 $\Theta(va)$ 项。

写
$$
                 k=\lfloor (\log a)/8\rfloor,\qquad
                 b=\lfloor a/k\rfloor .
$$
按原带内次序，每 $b$ 项取一个更小的闭带，末尾不足 $b$ 项的舍去。丢弃总数至多 $O(v b)=o(va)$。所得 $\Theta(vk)$ 个小带两两分离，内部各有 $b$ 个不同的胜者。小带不含原端点高度，沿用原在场表。

按 450 第 2、3 节把**这些小带**接到同一条参考段。具体地，取 $C>2\max A_i$ 足够大，令
$$
        x=1/(C-X),\qquad z=-xY .
$$
在场段变成 $z=(1-(C-A_i)x)/B_i$ 的一段，小带 $[l,h]$ 上下界变成 $-lx,-hx$。把边界线的过零点按 450 式 (4) 稍微错开，取 $e$ 在 $z=0$ 上。由 450 的严格比较：

* 每个小带的两条界线间有 $e$ 上的出发点。从该点到本带最后取样列，贴着底线的开间隙连续且有正宽；
* 每个指定横标 $x_j$ 上，相应胜者的高度严格在带内，且低于其他在场段和顶线。没有原段的端点进入所用带内。未跨带的段在其外侧。

这里用的只是位置和严格胜者。无需小带仍满足原来的相对弦不等式。

<a id="packets"></a>

## 4　抽空一包

把每条非界线的原段换成 $d=\lceil k/p\rceil$ 条靠得极近的段，把每条界线换成 $h_0=\lceil1/p\rceil$ 条。每个小带只要求两包界线各有一条入样，概率至少 $(1-e^{-1})^2$。以最高的已选底线和最低的已选顶线为夹界，允许沿包内换线。扰动足够小，取样点的严格比较、整个所用区间的端点隔离和出发小区间均保留。此时一条开通道从 $e$ 通到该带的全部取样列。即使额外标记所有原端点也成立。别的小带是否成功无关。

本带的 $b$ 个胜者包互异，各自全空的概率为
$$
                 (1-p)^d\ge \exp(-2k-1)
$$
因为 $p\le1/2$。这些事件在本带内独立，且与界线事件独立。$b\exp(-2k-1)\to\infty$，故至少一包全空的概率趋于一。全空包的所有段都在相应列的开间隙内，于是 $p M_D(Q)\ge k$。不同成功小带的出发通道不同，因为在取样范围之前已有一列上的真实界线把它们隔开。每一份构造用了 $O(vk/p)$ 条段，期望提供 $\Omega(vk)$ 条这样的通道。

在同一份横标上重复 $\Theta(r/(vk))$ 份，所用段数不超过 $n$。可在上面的变换后给不同副本分别加 $\lambda_j x$ 到高度，令各份在 $x>0$ 上所需的有限斜率区间互不相交。这里非界线实际段的横标有正下界，故其 $z/x$ 也有界。全部底线和顶线一起重新按 450 式 (4) 错开，过零点都在非界线段开始之前。取同一条 $e$，所有出发间隙和共同取样列均保留。最后取一般位置微扰，余段放在所查范围外。见证均为有限个严格条件，指定取样横标不用跟着动。因此只需 $O(va)\le r^\delta$ 个横标。期望线性相加得 (1) 下界。$\square$

<a id="english"></a>

## English proof

In the planar model of [604](604_uncut_slice_channels_have_affine_cores_with_exponential_conflict_tails.md#english), with or without its extra endpoint marks, let $r=np\ge1$ and $\mathcal A(r)=1+\alpha(\lceil r\rceil+2)$. Take a set $Q$ of abscissae fixed before sampling. In each channel $D$ reached by the test segment $e$, let $M_D$ be the largest number of absent segments meeting a full closed section over $Q$, or zero if none. For each fixed $s\ge1$ and $0<p\le1/2$,
$$
         \sup\mathbb E\sum_D(1+pM_D)^s
              =\Theta_s\big(r(1+\log\mathcal A(r))^s\big).
$$
The upper bound allows all abscissae and all $p\le1$. For each fixed $\delta>0$ the lower bound needs just one shared list of size at most $r^\delta$, with constants allowed to depend on $\delta$. Its expensive sections can all be taken where the height of the test segment lies outside the channel. This is a lower bound for unrestricted selection of one section per channel. Actual wall stops have further constraints.

First erase additional marks and split channels at all changes of ceiling or floor support. The resulting vertical trapezoids in faces met by $e$ number $O((1+u)\mathcal A(1+u))$ for sample size $u$. As in 188, tiny slits at crossings with $e$ make all these faces accessible from one face, preserving the witnessed crossings, with linear endpoint costs. By the half-sample argument of 162 and 199,
$$
                    \mathbb E\sum_P e^{cp w(P)}=O(r\mathcal A(r))
$$
where $w(P)$ counts all labels meeting each closed trapezoid. The defining supports and vertical sources suffice, since deletion preserves access from $e$. For binomial sizes split at $4r$ and use the exponential upper tail above it.

Restore the extra marks. In a retained channel with a switch, charge its maximum to an original trapezoid on its own side at the column. Each trapezoid is used only constantly often. Indeed, within its open strip the markings create consecutive substrips, and a channel with a switch must reach one of the two ends. In a channel without switches the two boundaries are affine, so its entire closure lies in the hull of 604. Without extra marks it is itself a trapezoid. Thus $\mathbb E\sum_D e^{cp M_D}=O(r\mathcal A(r))$. Since the expected number of retained channels is $O(r)$, truncation at $p M_D=C_s(1+\log\mathcal A(r))$ proves the upper bound.

For the lower bound put $\gamma=\min(1,\delta)/3$, $v=\lfloor r^\gamma\rfloor$ and $a=\alpha(v)$. Bounded $a$ needs only $n$ crossings of $e$. In the normalization of [326](326_balanced_groups_and_unavoidable_envelope_switches.md#main), $A_{i+1}(3)=A_i(4)=A_{i-1}(A_i(3))$ for $i\ge3$, and $A_{i-1}(t)\ge2^t$. Thus $a=\alpha(\lceil r\rceil+2)+O_\gamma(1)$.

Use [449](449_grounded_envelopes_with_relative_separation_after_inversion.md#english) with $v$ segments and $\Theta(va)$ strict queries in $O(v)$ horizontal bands. Within each band the winners of a single affine function form an interval. Three successive wins by the same support would contradict the strict chord inequality there. Keep distinct winners in each band, retaining $\Theta(va)$ queries. With natural logarithms put $k=\lfloor(\log a)/8\rfloor$, $b=\lfloor a/k\rfloor$. Split into consecutive subbands of $b$ queries each. The discarded remainders have size $O(vb)=o(va)$. There are $\Theta(vk)$ subbands and each has $b$ distinct winners.

Apply [450, Sections 2–3](450_sharp_relative_clearance_cost_in_crossed_convex_channels.md#english) to these subbands. In detail, $x=1/(C-X)$, $z=-xY$ sends the active supports to $z=(1-(C-A_i)x)/B_i$ and each band to the space between two rays. Offset their zeros as in that construction. Between the boundary lines the gap along the bottom is reachable from $e$ at height zero, with positive width up to the last query. At each query the strict winner lies inside the band below all other active supports and the upper boundary. No free endpoints enter the strip in use. This uses the strict order and endpoint exclusions, with no relative chord inequality needed on the smaller bands.

Use $d=\lceil k/p\rceil$ close copies of each nonboundary segment and $h_0=\lceil1/p\rceil$ copies of each boundary. With probability at least $(1-e^{-1})^2$ both boundary bundles of a band are sampled. Between the highest selected bottom and lowest selected top, small perturbations preserve a starting interval on $e$, the endpoint exclusions, and all strict query inequalities. Deleting other segments can only enlarge the gap within these bounds. Even marks at every endpoint do not interrupt it. Each winning bundle is empty with probability $(1-p)^d\ge e^{-2k-1}$. Within this band the events are independent, also independent of the boundaries. Since $be^{-2k-1}\to\infty$, with probability tending to one some bundle is empty. Its entire packet then lies in the open section at its query, giving $pM_D\ge k$. Successful bands are distinct channels, separated by real boundaries at a common column before the queries. Each copy costs $O(vk/p)$ segments for $\Omega(vk)$ such channels in expectation.

Repeat $\Theta(r/(vk))$ copies within the input budget, sharing the same query list. Translate their sloping bands by adding $\lambda_j x$ to height so their needed intervals of $z/x$ are pairwise disjoint. All nonboundary segments have positive minimum abscissa. Offset all boundary zeros together as in 450, before the nonboundary segments begin. All copies now use the same $e$. Generic perturbation preserves the finitely many strict witnesses, including small open neighborhoods of the query abscissae. Unused segments go outside the working region. This takes $O(va)\le r^\delta$ abscissae and yields the claimed bound by linearity of expectation.
