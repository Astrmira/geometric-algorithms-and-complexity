# 603　从一个起点认出所有贯穿上下界的弦

2026-12-18 · [English proof](#english) · [成对跨越](195_pairs_across_an_accessible_planar_gap.md#result) · [凸通道](255_exact_weights_for_continuous_gaps_between_sampled_segments.md#result) · [放回标签](267_inserting_crossings_in_convex_slice_channels.md#restore)

<a id="main"></a>

## 1　一个起点，两种方向

在 $(x,z)$ 平面上固定常复杂度凸框、常驻真段和 $n$ 条可抽真段。采用 267 的一般位置。每个可抽标签给一条段，各以概率 $p>0$ 独立加入 $R$。从常驻段和已抽段的自由端点向上、下切至首个障碍，真交点不发竖线。每个开通道是
$$
            D=\{a<x<b,\quad l(x)<z<u(x)\},
$$
$l$ 凸，$u$ 凹。在一条界上真段可连续换任意多次。

固定一点 $o=(x_0,z_0)$，在所取通道内向右看。允许用从 $o$ 发出的固定短射线的起始开段指明通道，这时 $o$ 可在边界。取在所有可能排列中均无歧义的起始方向，其 $x$ 分量为正。对每条未选真段，若它在 $D$ 里的开弦有如下性质，就计入 $B_+(R)$。

* 两端横标 $\xi,\eta$ 满足 $x_0<\xi<\eta<b$；
* 两端在一上一下两条真界，都是原段相对内部的横穿。

框边也是真界。把 $B_+$ 用于集合及其大小。

**定理 1。** 对所有 $k\ge1$，
$$
       \boxed{\displaystyle
           \mathbb E\binom{B_+}{k}
                  \le \left(\frac{2(1-p)}p\right)^k.}            \tag{1}
$$
因此存在绝对 $\lambda>0$ 使 $\mathbb E\exp(\lambda p B_+)\le2$。向左同理。起点可以由事先指定的常数个标签给定，先条件于这些标签的状态。

<a id="decode"></a>

## 2　第一次收缩到单点时必有一个新标签

固定 $R$，取任意非空 $J\subseteq B_+(R)$。将 $J$ 全部放回，记 $S=R\cup J$。从同一起点按同一方向取 $S$ 通道。它在右端收缩到一点，且两条相遇支撑中至少一条属于 $J$。

具体地，$J$ 中没有段在 $D$ 内有自由端点，每条段在 $D$ 内只出现于自己的开弦上。旧端点竖线只会缩短。没有新端点竖线能进入 $D$，因为在 $a<x<b$ 内从外进入要先穿过真界。沿 $x$ 递增跟踪起始空隙。每条弦从哪一边进入，就将它归于该边。进入前它不影响空隙，进入后上侧取小，下侧取大，直到第一次两界相碰。新的两界在此之前连续。若弦从上侧进入，在它的右端已降至原下界，故新上界至迟在这里碰到新下界。反向弦一样。因此第一次相碰不晚于最小的 $\eta$，严格早于 $b$。在该处两条旧界仍严格分开，故至少一条相遇支撑来自 $J$。一般位置保证这次封口由两条确定的支撑给出。这里允许两条新弦彼此相交。

只给 $S$、起点、方向和 $k$。若右端不收缩，或相遇二支撑中没有可移除标签，则无解。否则删去二支撑中的一个可移除标签，继续用同一条规则。对于每个有效的 $J$，至少有一条分支每步都只删 $J$ 的元素。因为删后仍是 $R$ 加上同一批弦中的一部分，刚才的证明可原样重用。深度 $k$ 的二叉树至多有 $2^k$ 个叶，故同一份 $S$ 至多有 $2^k$ 个不同的 $J$。不需指定恢复次序。

按 $S$ 求和。$R=S\setminus J$ 与 $S$ 的概率比为 $((1-p)/p)^k$，得 (1)。对 $p=1$ 结论直接成立。用 $(1+t)^{B_+}$ 展开，取 $t=p/4$，再用 $\log(1+p/4)\ge p/5$，即得指数矩。$\square$

<a id="target"></a>

## 3　可以另给一个固定的目标横标

给定 $X>x_0$。仅当 $X<b$ 时，数在 $x_0$ 与 $X$ 之间从一条真界进入、在 $X$ 处仍在 $D$ 开部的未选段，且从进入点至 $X$ 没有自由端点。在其他情况下计零，所得数为 $C_X$。则
$$
          \mathbb E\binom{C_X}{k}\le (2(1-p)/p)^k.               \tag{2}
$$

**证明。** 仍放回所选的 $k$ 条。若至 $X$ 已封口，读封口的两条支撑。若未封口，读 $X$ 处新上下界的两条支撑。后一情形下至少一条被更换，因为全部新段都在原开截面内部。新段在 $X$ 之后即使有端点也不影响所查开带。若恰在 $X$ 封口，按封口处理。继续逐条删除即可。$\square$

结合从固定起点所在列读出的两项几何尾，可以控制事先给定的目标列里所有能一路追溯到起始横标或途中真界的段。一般位置下，在固定列起点两侧逐一查到首个成功，各自的失败数由几何变量支配。若起点在真段上，按指定单侧的极限读同一张表。未选段还可能在开带内有自由端点，这一项需另计。尤其 (2) 要求 $X$ 在放回以后可以从同样的资料中读出。直接改成新通道自己的终点会改变这个读法。

<a id="english"></a>

## English proof

Work in a convex frame in the $(x,z)$ plane. Allow permanent segments and $n$ further segments independently present with probability $p$. Assume the genericity of [267](267_inserting_crossings_in_convex_slice_channels.md#setup). Extend verticals only from free endpoints to the first obstruction. In each open channel $D$ the floor $l$ is convex and the ceiling $u$ concave on an interval $(a,b)$. They may have many pieces.

Fix a seed $o=(x_0,z_0)$, using a prescribed germ with positive $x$ component if necessary to specify the channel at a boundary point. Assume the germ is unambiguous in every arrangement. Let $B_+(R)$ count absent segments whose open chord in $D$ runs between opposite true boundaries, meeting each transversely in the relative interior of the segment, at abscissae $x_0<\xi<\eta<b$. Frame edges are true boundaries. Then for $k\ge1$,
$$
         \mathbb E\binom{B_+}{k}\le (2(1-p)/p)^k,\qquad
         \mathbb E\exp(p B_+/5)\le 2.
$$
The same bound holds to the left. The seed may be specified by a fixed set of labels after conditioning on their states.

To prove this, insert any nonempty set $J$ of the counted chords and call the enlarged sample $S$. Inside the old channel there are no new free endpoints. Old verticals can only shorten, and new ones cannot enter from outside through a true boundary. By convexity each inserted segment meets the old channel only along its counted chord. Follow the gap from the same germ to the right. Assign each chord to the boundary where it enters. After entry a top chord cuts the ceiling down and a bottom chord raises the floor. Both boundaries stay continuous up to their first contact. This must occur by the smallest $\eta$, since the corresponding chord reaches the opposite old boundary there. The contact is strictly inside $(x_0,b)$, so at least one of its two defining supports belongs to $J$. Two inserted chords may meet each other.

Given $S$ and $k$, branch on the two supports at this first closure, removing a removable label in each branch. Stop unsuccessful branches when there is no closure or no such label. Every valid $J$ has a branch deleting just its members, since the remaining set of inserted chords has the same property above the original $R$. Hence at most $2^k$ distinct $J$ are possible. Sum over $S$, with probability ratio $((1-p)/p)^k$ for $R=S\setminus J$ against $S$. The case $p=1$ is immediate. Expand $(1+p/4)^{B_+}$ and use $\log(1+p/4)\ge p/5$.

There is a second version with a **fixed** abscissa $X>x_0$. Count zero if $X\ge b$. Otherwise count absent segments entering through either true boundary between $x_0$ and $X$, still inside the open section at $X$, with no free endpoint on the portion in between. The same factorial moment bound holds. Insert the chosen segments. If there is a closure by $X$, use its two supports. Otherwise use the two supports at $X$ itself. At least one has changed since all inserted segments are strictly inside the original section at $X$. Continue as before. Free endpoints past $X$ cannot interfere with this argument.

At a fixed initial column the two searches for the first sampled label on either side of the seed have geometric tails, also in the prescribed one-sided limit. These account for chords already there at the start. Free endpoints inside the swept strip require separate treatment. A sample-dependent stopping column need not be recoverable from the enlarged sample.
