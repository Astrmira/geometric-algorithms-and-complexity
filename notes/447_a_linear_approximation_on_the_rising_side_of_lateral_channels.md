# 447　真通道的侧向延长，弦上方的上升段只需线性总量

2026-12-18 · [English proof](#english) · [通道的定义](267_inserting_crossings_in_convex_slice_channels.md#setup) · [侧向部分](269_pricing_slice_channels_and_lateral_switches.md#application) · [两种分组](446_linear_relative_clearance_for_oppositely_ordered_gaps.md#groups)

<a id="main"></a>

## 1　窗口可以互相重叠

把参考段所在直线写成 $z=0$。考虑被参考段开部穿过、向右延续到参考线以上的凸通道。从下界离开零的横坐标 $b_i$ 起，至通道右端 $X_i$，写竖直开间隙为
$$
     L_i(x)<z<U_i(x),\qquad b_i<x<X_i.
$$
$L_i$ 凸，$U_i$ 凹，两者在闭区间连续，$L_i(b_i)=0$ 且开区间内 $0<L_i<U_i$。设 $b_i$ 严格递增。通道开内部两两不交，$n$ 条原截段均不进入任何通道的开内部，且上沿各片来自这些截段。外框支撑可一起列入。记通道数为 $k$。实际通道表有 $k=O(1+n)$。这里不含仅因参考段自身到头而终止与它相交的延长，后者每端只有常数条通道。

记
$$
 D_i=X_i-b_i,\qquad v_i=U_i(X_i)/D_i,\qquad
 F_i(t)=U_i(b_i+t)-v_i t,\qquad H_i=\max_{0\le t\le D_i} F_i(t).
$$
凸凹性给出 $L_i(b_i+t)\le v_i t\le U_i(b_i+t)$。给 $F_i$ 的每个有效上沿片取整条仿射延拓，仍是 $F_i$ 的上支撑。称斜率非负的支撑所取的最小值为 $F_i^+$，空表跳过。上沿本身的斜率在这里至少为 $v_i$。

**定理 1。** 给 $0<\epsilon\le1/2$。可从这些非负斜率支撑中每窗选取一批，总数按重复使用计为
$$
                         O((n+k)/\epsilon).
$$
各自的最小值 $\widehat F_i^+$ 满足
$$
                 F_i^+\le\widehat F_i^+\le(1+\epsilon)F_i^+ .     \tag{1}
$$
因而在 $F_i$ 从左端到最右极大点的非退化部分，可用同阶总片数作 $U_i$ 的弦插值，使每处至多损失真实间隙宽度的 $\epsilon$ 比例。这一段取 $F_i=F_i^+$。平段可只取一个支撑。定理中的选择用于近似，允许支撑按直线延拓。证明中穿过空带的限制只作用在实际原段上。

<a id="pass"></a>

## 2　沿同一条正斜率原段的次序

若 $i<j$，在开横区间重叠处总有
$$
                              L_i\ge U_j .                         \tag{2}
$$
确实，在 $b_j$ 右侧足够近处，$L_j$ 从零出发而 $L_i$ 已严格为正。两个正长开间隙不交，次序以后不能反转。

设一条斜率 $m>0$ 的原段 $\ell(x)=m(x-s)$ 分别在通道 $p,j$ 的上沿开片上出现，$p<j$。在两个开片内各任取横标 $q_p,q_j$。

**引理 2。** 对 $p\le i<j$，有 $q_j>X_i$。若 $b_i\ge b_p$，则在整个 $[b_i,X_i]$ 上 $\ell\ge U_i$，这里用仿射延拓。另有
$$
                 m(X_i-b_j)\le v_i D_i\qquad (b_j<X_i).          \tag{3}
$$

**证明。** 在 $p$ 上由凹性已有延拓上支撑。若 $q_j<X_p$ 会与 (2) 矛盾。若 $q_j=X_p$，在 $q_j$ 左边同一开片内也矛盾。所以 $q_p<X_p<q_j$。考虑 $p<i<j$。在 $[b_i,X_i]$ 中处于 $X_p$ 以前的部分，若有，由 $p$ 的上支撑和 (2) 得 $\ell\ge U_i$。若 $X_i\le X_p$，已证所需。

否则从 $\max\{b_i,X_p\}$ 到 $\min\{X_i,q_j\}$ 用**真实段**。若从 $b_i$ 开始，则 $\ell(b_i)>0=L_i(b_i)$。若从 $X_p$ 开始且 $b_i<X_p$，则 $\ell(X_p)\ge U_i(X_p)>L_i(X_p)$。空带保证该段始终在 $U_i$ 以上或与它接触，直到通道结束或走到 $q_j$。若 $q_j<X_i$，则 $\ell(q_j)=U_j(q_j)\le L_i(q_j)<U_i(q_j)$，矛盾。等号 $q_j=X_i$ 再用开片内左邻点排除。

最后若 $b_j<X_i$，由 $U_j$ 的弦下界，$x=X_i$ 处有
$$
    v_i D_i=U_i(X_i)\ge U_j(X_i)
       \ge \ell(q_j)\frac{X_i-b_j}{q_j-b_j}
       \ge m(X_i-b_j).
$$
末步用 $\ell(b_j)\ge U_j(b_j)\ge0$。$\square$

<a id="advance"></a>

## 3　一次出现迫使下次离开零的地点右移

常数支撑直接取一个。其余写成
$$
  S_i+(m-v_i)t,\qquad
   d_i=b_i-s,\qquad S_i=m d_i,\qquad r_i=\frac{m d_i}{m-v_i},\qquad m>v_i .
$$
$S_i\ge0$。$S_i=0$ 时取最小的余斜率。$r_i\ge D_i/128$ 时在 $D_i/r_i\in[0,128]$ 按 $\epsilon$ 分箱，各留最小 $S_i$ 即可，见 [446 §2](446_linear_relative_clearance_for_oppositely_ordered_gaps.md#groups)。只把
$$
                         0<d_i\le r_i<D_i/128
$$
的实际获胜开片列为记录。同一原段在单个通道只有一个连续获胜区间，重合支撑先择一。每段首条记录直接保留。设同段前一条记录在 $p<i$。

由 (3)，若 $b_i<X_p$，有 $m(D_p-(b_i-b_p))\le v_p D_p$。若 $b_i\ge X_p$ 更直接。因此
$$
       b_i-b_p\ge (1-v_p/m)D_p=\frac{d_p D_p}{r_p}>128d_p,
       \qquad b_i-b_p\le d_i<2(b_i-b_p).                        \tag{4}
$$
这里使用的是**上一次**记录处的斜率差。无须假定截段在过零处还存在。

<a id="charge"></a>

## 4　一个分岔格只需给一个通道付费

先取 $S_i\ge H_i/64$ 的记录。在实际获胜处 $F_i\ge S_i$，故这些 $S_i$ 都在 $[H_i/64,H_i]$。按常数个倍比组使用 446 的截距分箱即可。

其余记录用 [446 §3](446_linear_relative_clearance_for_oppositely_ordered_gaps.md#trees) 的两套格，对 $(b_p,b_i)$ 取分岔格。格长 $l$ 满足
$$
                   l/6\le d_i\le2l,\qquad D_i>128d_i .
$$
若同格收到 $i<j$ 两个目标，给 $j$ 记账的段写为 $\ell'(x)=m'(x-s')$，前一记录在 $p'$。因 $b_{p'}$ 在左子格、$b_i,b_j$ 在右子格，$p'<i$。引理 2 给出 $\ell'\ge U_i$ 以及
$$
     m'(D_i-(b_j-b_i))\le v_i D_i .
$$
这里 $b_j-b_i\le l<D_i/2$。所以 $m'\le2v_i$，且 $(m'-v_i)_+D_i\le m'l$。在整个 $i$ 窗口，
$$
     H_i\le m'(b_i-s')+(m'-v_i)_+D_i
          \le m'(d_j+l)\le6v_i l\le36 S_i ,
$$
违反 $H_i>64S_i$。每格只有一个目标。

在同一格、同一目标的记录中，$m\ge 2v_i$ 时 $d_i\le r_i\le 2d_i$，用常数个 $r_i$ 倍比组。$v_i<m<2v_i$ 时用 $S_i=m d_i$ 的常数个倍比组。每组只用 $O(1/\epsilon)$ 个支撑。分岔格共 $O(k)$ 个，得 (1)。按 446 在所选包络分点改取真值、补入极大点并插值，误差不超过 $\epsilon F_i\le\epsilon(U_i-L_i)$。$\square$

<a id="open"></a>

## 5　还留下什么

当 $0<m<v_i$，支撑的余斜率为负。(3) 仍成立，但 (4) 的右移下界变成负数。靠近 $X_i$ 的有效支撑可能恰在这个范围内。下沿也须控制。即使有两侧近似，还要把近似骨架变成四面体，并另查一般冲突门槛。本文没有把辅助近似直接计为切割。

<a id="english"></a>

## English proof

### 1. Overlapping projections are allowed

Make the reference line $z=0$. Take the portions of the convex channels of [267](267_inserting_crossings_in_convex_slice_channels.md#setup) extending rightwards above this line after the lower boundary leaves it. Write them as
$$
       L_i(x)<z<U_i(x),\qquad b_i<x<X_i,\qquad L_i(b_i)=0 .
$$
The $L_i$ are convex, the $U_i$ concave, both continuous on the closed intervals, and $0<L_i<U_i$ in the open intervals. Order by strictly increasing $b_i$. The open channels are disjoint. None of the $n$ original segments enters any open channel, and their sections supply the upper pieces. Frame supports may be included. Write $k$ for the number of channels, which is $O(1+n)$ in the section construction. An extension caused solely by reaching an endpoint of the reference segment is excluded here. There are only constantly many such channels per endpoint.

Set
$$
 D_i=X_i-b_i,\qquad v_i=U_i(X_i)/D_i,\qquad
 F_i(t)=U_i(b_i+t)-v_i t,\qquad H_i=\max_{0\le t\le D_i} F_i(t).
$$
Convexity and concavity give $L_i(b_i+t)\le v_i t\le U_i(b_i+t)$. Extend the active affine pieces of $F_i$ to supporting lines. Write $F_i^+$ for the minimum of those of nonnegative slope, ignoring empty lists.

**Theorem 1.** Given $0<\epsilon\le1/2$, one can select $O((n+k)/\epsilon)$ such supports in total, counting repeated uses, whose minima satisfy
$$
                 F_i^+\le\widehat F_i^+\le(1+\epsilon)F_i^+.     \tag{1}
$$
On the nondegenerate portion up to the rightmost maximizer of $F_i$ we have $F_i=F_i^+$. Thus one can interpolate $U_i$ there with chords, losing at most fraction $\epsilon$ of the actual gap width, with the same order of total pieces. The approximation uses supporting lines. Only the original segments are subject to the empty-channel constraint.

### 2. Passing earlier channels

For $i<j$ on an open overlap we have
$$
                               L_i\ge U_j.                       \tag{2}
$$
Just right of $b_j$ the new lower boundary starts at zero and the old one is positive. Disjoint positive intervals cannot reverse order.

**Lemma 2.** Suppose the same positive-slope segment $\ell(x)=m(x-s)$ occurs on open pieces of the upper boundaries of $p<j$. Pick $q_p,q_j$ arbitrarily inside those pieces. For every $p\le i<j$ we have $q_j>X_i$ and the extended line $\ell$ majorizes $U_i$ on $[b_i,X_i]$. Furthermore,
$$
                 m(X_i-b_j)\le v_i D_i\qquad (b_j<X_i).          \tag{3}
$$

The line supports $U_p$ by concavity. Hence $q_j<X_p$ contradicts (2), and equality is excluded by using a slightly earlier point of the same open piece. In particular $q_p<X_p<q_j$. For $p<i<j$, on the part of $[b_i,X_i]$ before $X_p$, if any, the same support and (2) give $\ell\ge U_i$. This suffices if $X_i\le X_p$.

Otherwise use the actual segment from $\max(b_i,X_p)$ to $\min(X_i,q_j)$. At a start $b_i$ we have $\ell(b_i)>0=L_i(b_i)$. At a start $X_p>b_i$ we have $\ell(X_p)\ge U_i(X_p)>L_i(X_p)$. Emptiness of the band forces the segment to stay on or above $U_i$ until the end of this interval. Thus $q_j<X_i$ contradicts $\ell(q_j)=U_j(q_j)\le L_i(q_j)<U_i(q_j)$. Again use the open piece to exclude equality.

If $b_j<X_i$, concavity gives
$$
 v_iD_i=U_i(X_i)\ge U_j(X_i)
        \ge\ell(q_j)\frac{X_i-b_j}{q_j-b_j}
        \ge m(X_i-b_j)
$$
since $\ell(b_j)\ge U_j(b_j)\ge0$. This proves the lemma.

### 3. A displacement forced by the preceding record

Keep one minimum constant support if present. The others have form
$$
 S_i+(m-v_i)t,\qquad d_i=b_i-s,\qquad S_i=m d_i,\qquad
              r_i=\frac{m d_i}{m-v_i},\qquad m>v_i .
$$
Here $S_i\ge0$. For zero intercept take the least residual slope. For $r_i\ge D_i/128$, bin $D_i/r_i\in[0,128]$ in steps of $\epsilon$ and minimize $S_i$ in each bin, as in [446 §2](446_linear_relative_clearance_for_oppositely_ordered_gaps.md#groups). Call the remaining active occurrences with
$$
                        0<d_i\le r_i<D_i/128
$$
records. Use one actual representative per coincident supporting line in a channel. Keep the first record of each segment. If its preceding record was at $p<i$, use (3) for $b_i<X_p$, or simply $b_i-b_p\ge D_p$ otherwise. We obtain
$$
       b_i-b_p\ge (1-v_p/m)D_p=\frac{d_pD_p}{r_p}>128d_p,
       \qquad b_i-b_p\le d_i<2(b_i-b_p).                        \tag{4}
$$
This uses the slope excess at the preceding record. The actual segment need not reach its extended zero.

### 4. One target channel per branching cell

Each record has $H_i\ge S_i$ by attainment. Records with $S_i\ge H_i/64$ fit constantly many factor-two groups of intercepts per channel. For the others use the two grids of [446 §3](446_linear_relative_clearance_for_oppositely_ordered_gaps.md#trees) on the $b_i$. Charge the branching cell of $b_p,b_i$. Its length $l$ satisfies
$$
                        l/6\le d_i\le2l,\qquad D_i>128d_i .
$$
Suppose one cell receives targets $i<j$. Let the segment charged at $j$ be $\ell'(x)=m'(x-s')$ with preceding record $p'$. Because $b_{p'}$ is in the left child while $b_i,b_j$ are in the right child, $p'<i$. Lemma 2 gives $\ell'\ge U_i$ and
$$
                 m'(D_i-(b_j-b_i))\le v_iD_i .
$$
Here $b_j-b_i\le l<D_i/2$. Thus $m'\le 2v_i$ and $(m'-v_i)_+ D_i\le m'l$. Throughout the window this gives
$$
 H_i\le m'(b_i-s')+(m'-v_i)_+D_i
      \le m'(d_j+l)\le 6v_i l\le36 S_i ,
$$
contradicting $H_i>64S_i$.

At this unique target, records with $m\ge2v_i$ have $d_i\le r_i\le2d_i$ and fit constantly many factor-two groups of $r_i$. For $v_i<m<2v_i$ use factor-two groups of $S_i=m d_i$. Each group costs $O(1/\epsilon)$ by 446. There are $O(k)$ branching cells, proving (1). At the breakpoints of the chosen minimum and the maximizer take true values and interpolate. As in 446 the loss is at most $\epsilon F_i\le\epsilon(U_i-L_i)$ on the indicated part. $\square$

For $0<m<v_i$ inequality (3) still holds but the displacement bound used in (4) becomes negative. Such supports can occur near the far endpoint. The lower boundary also requires analysis. Approximations alone would still need a tetrahedral filling and conflict control for general thresholds.
