# 448　原边穿过的凸通道，两侧净空一起保留到最后一根最宽竖截线

2026-12-18 · [English proof](#english) · [侧向上沿](447_a_linear_approximation_on_the_rising_side_of_lateral_channels.md#main) · [分箱和分岔格](446_linear_relative_clearance_for_oppositely_ordered_gaps.md#groups) · [真实切片](268_cuttings_from_the_channels_met_by_input_edges.md#first)

<a id="main"></a>

## 1　用实际间隙宽度来划分

用 [447 §1](447_a_linear_approximation_on_the_rising_side_of_lateral_channels.md#main) 的 $k$ 个通道、$n$ 条段和横区间 $[b_i,X_i]$。每段延长都从参考线出发，向右进入参考线以上。写
$$
 W_i(x)=U_i(x)-L_i(x),\quad H_i=\max W_i,\qquad
       c_i=\max\{x:W_i(x)=H_i\}.
$$
设 $0<\epsilon\le1/2$，$0<\eta\le1$。从 $b_i$ 起保留到 $c_i$，再保留下降部分中 $W_i\ge\eta H_i$ 的全部列。

**定理 1。** 这些区间上可以用上下两条真值插值折线夹出较窄的开带，共用
$$
                      O\left(\frac{n+k(1+\log(1/\eta))}{\epsilon}\right)   \tag{1}
$$
片。逐列有
$$
          L_i\le\widetilde L_i\le\widetilde U_i\le U_i,\qquad
     \widetilde U_i-\widetilde L_i\ge (1-\epsilon)W_i .            \tag{2}
$$
上下沿可用相同分点。即使取 $\eta=1$，也包括全部上升部分和极大值平台。若继续到末端，每通道还可各自加上
$$
 O\left(\min\left\{1+X_i^{\rm tail},\
        1+\epsilon^{-1}\log^+\frac{\eta H_i}{W_i(X_i)}\right\}\right)         \tag{3}
$$
片，$X_i^{\rm tail}$ 是剩余开尾部的真实上下沿折点总数，$\log^+ t=\max\{0,\log t\}$。末宽为零时第二项取无穷。若直接丢掉尾部，其水平长度至多 $\eta(X_i-c_i)$，面积至多为整个对应侧向通道面积的 $2\eta^2$ 倍。

核心是 (1) 的 $n$ 项没有乘宽度尺度数。先把通道截在 $c_i$。若 $c_i=b_i$，这个通道在上升部分只需一个端点。其余仍满足 447 的所有空带和次序条件。下面先对未指定截断位置的一般表证明下沿引理，再用于这个截短的表。

<a id="bottom"></a>

## 2　下沿的通行次序与上沿相反

此节暂用 $D_i=X_i-b_i$ 和 $v_i=L_i(X_i)/D_i>0$。令
$$
                 G_i(t)=v_i t-L_i(b_i+t)\ge0 .
$$
取下沿实际有效片的仿射延拓。令 $G_i^+$ 为其中给 $G_i$ 的非负斜率上支撑的最小值，空表略去。

**引理 2。** 只用总计 $O((n+k)/\epsilon)$ 个这样的支撑，就能用它们的最小值从上方近似 $G_i^+$ 到 $1+\epsilon$ 倍。

**证明。** 下沿片有正斜率，因为 $L_i$ 从零出发、凸且在开部严格正。记同段 $\ell(x)=m(x-s)$ 在通道 $p<j$ 的下沿开片内各有位置 $q_p,q_j$。由下支撑性 $s\ge b_j$，故 $q_p>s\ge b_j$。若 $q_p<X_j$，则
$$
               L_p(q_p)=\ell(q_p)\le L_j(q_p)<U_j(q_p)\le L_p(q_p),
$$
矛盾。等号用开片内左邻点排除。因此 $q_p>X_j$。

对 $p<i\le j$ 有
$$
      q_p>X_i,\qquad \ell\le L_i\quad\text{在 }[b_i,X_i]\text{ 上}.          \tag{4}
$$
确实，$b_j$ 以前用 $s\ge b_j$，从 $b_j$ 到 $X_j$ 的重叠部分用 $\ell\le L_j$ 及 447 式 (2)。若 $X_i>X_j$，从 $X_j$ 到 $\min(X_i,q_p)$ 是真实段。它在 $X_j$ 处不高于 $L_i$，不能穿越通道开部，因此一直不高于 $L_i$。若 $q_p<X_i$，它在 $q_p$ 却等于 $L_p\ge U_i>L_i$，矛盾。等号仍用左邻点排除。再由 $L_p$ 的凸性，
$$
  v_iD_i=L_i(X_i)\le L_p(X_i)
        \le\ell(q_p)\frac{X_i-b_p}{q_p-b_p}\le m(X_i-b_p).      \tag{5}
$$

略去可直接处理的常数支撑和零截距。其余上支撑为
$$
 S_i+(v_i-m)t,\qquad d_i=s-b_i,\qquad
             S_i=m d_i,\qquad r_i=S_i/(v_i-m),\qquad 0<m<v_i .
$$
$m\le v_i/2$ 时余斜率相差至多两倍。$r_i\ge D_i/128$ 时按 $D_i/r_i$ 分箱。各自只需 $O(1/\epsilon)$ 个支撑，由 [446 §2](446_linear_relative_clearance_for_oppositely_ordered_gaps.md#groups)。仅将
$$
                 v_i/2<m<v_i,\quad 0<d_i<r_i<D_i/128
$$
的有效片记作记录。每段保留最右一条记录。对其他记录 $i$，设同段下一条记录为 $j>i$。用 (5) 得
$$
           b_j-b_i\ge (v_j/m-1)D_j=d_jD_j/r_j>128d_j,\qquad
                        b_j-b_i\le d_i<2(b_j-b_i).               \tag{6}
$$

记 $M_i=\max G_i$。在实际获胜处有 $M_i\ge S_i$。$S_i\ge M_i/64$ 的记录每窗只需常数个截距倍比组。其他记录按 $(b_i,b_j)$ 记入 [446 §3](446_linear_relative_clearance_for_oppositely_ordered_gaps.md#trees) 的分岔格，长度 $l$ 满足 $l/6\le d_i\le2l$。若同一格收了两个左端目标 $p<i$，则为 $p$ 记账的段 $\ell'(x)=m'(x-s')$ 在 $i$ 右方还有记录。由 (4)、(5)，
$$
  m'(D_i-(s'-b_i))\le v_i D_i\le m'(D_i+b_i-b_p).
$$
这里 $0\le s'-b_i\le s'-b_p=d_p\le2l$ 且 $D_i>128l/6$，故 $m'\le v_i/(1-12/128)<(4/3)v_i$，$(v_i-m')_+D_i\le m'l$。将 (4) 代入得
$$
      M_i\le m'(s'-b_i)+(v_i-m')_+D_i\le4v_i l\le48 S_i .
$$
这与 $M_i>64S_i$ 矛盾。

故每格只收一个目标。对同格各段，$m$ 相差至多两倍且 $d_i$ 都与 $l$ 可比，截距分箱即得引理。$\square$

<a id="tangent"></a>

## 3　把两条弦换成同一条斜率

现在在 $[b_i,c_i]$ 上工作，省略下标。写 $D=c-b>0$，在 $c$ 取左导数。由于宽度非减，$L'_-(c)\le U'_-(c)$。任选
$$
                 L'_-(c)\le v\le U'_-(c).
$$
则
$$
   A(t)=U(b+t)-vt,\qquad C(t)=vt-L(b+t),\qquad 0\le t\le D
$$
均凹、非负且非减，和为 $W$。另有 $L(c)/D\le v\le U(c)/D$。

对 $A$，先用 447 选取上沿斜率 $m\ge U(c)/D$ 的部分。这部分在减去 $U(c)t/D$ 后已获乘法近似。给每条候选和目标同时加上非负函数 $(U(c)/D-v)t$，近似因子不变。还余 $v\le m<U(c)/D$。其对 $A$ 的上支撑为 $S+Mt$，满足
$$
              0\le M\le A(D)/D,\qquad 0\le S\le A(D),\qquad
                             S+MD\ge A(D).
$$
中间的不等式来自实际获胜和 $A$ 非减。若 $A(D)=0$，整段已平。否则 $S\ge A(D)/2$ 或 $M\ge A(D)/(2D)$，故每通道只多两个倍比组。

对 $C$ 先用引理 2 处理下沿斜率 $m\le L(c)/D$，共同加上 $(v-L(c)/D)t$。其余 $L(c)/D<m\le v$ 同样满足上式，只把 $A$ 换成 $C$。各取所选支撑的最小值。在全部分点处同时改取真值并插值。两函数的弦损失之和至多 $\epsilon(A+C)=\epsilon W$，还原上、下界即得 (2)。共用分点不会增加误差，因为凹函数的插值在细分后只会上升。

<a id="tail"></a>

## 4　下降部分

从 $c_i$ 起，每当宽度降至上次的 $1-\epsilon$ 倍，就加一个分点，到指定末列为止。每小段上 $W_i$ 的弦值不小于右端值，故不小于真宽度的 $1-\epsilon$ 倍。对 $U_i,L_i$ 用同一组横坐标插值，差恰为这条弦。分点数给 (1) 及 (3)。也可在剩余尾部直接保留真上下沿。

凹性给 $W_i(x)\ge H_i(X_i-x)/(X_i-c_i)$，这里 $c_i<X_i$。被丢掉的尾宽不超过 $\eta H_i$，整段面积至少为 $H_i(X_i-b_i)/2$，得到长度和面积估计。$\square$

<a id="whole"></a>

## 5　连同参考段的两端一起处理

取 [267](267_inserting_crossings_in_convex_slice_channels.md#setup) 的有界框与 $n$ 条截段。只选开内部被给定参考段穿过的通道。对每个所选通道 $D$，写 $J_D$ 为参考**直线**穿过其开内部的投影，$H_D$ 为整个通道的最大宽度。令 $I_D$ 为 $\overline{J_D}$ 和 $\{x: W_D(x)\ge\eta H_D\}$ 的区间凸包。

**推论 3。** 在全部 $I_D$ 上可同时得到 (2)，总片数为
$$
                 O\left((1+n)(1+\log(1/\eta))/\epsilon\right).
$$
$\eta=1$ 时保留从参考线直至每一根最宽竖截线的全部横区间。

确实，先把参考段延长为直线，仍只处理已选通道。这样也处理了原先因参考段自身到头而留下的部分。参考线在框内的正、负两个方向分别用 [247](247_relative_clearance_along_input_edges.md#plane) 的共同基线插值。从零到首障碍的两段长度之和就是真实宽度。按通道与参考线的交段端点截断并取单侧极限，只加 $O(1+n)$ 个分点。离开参考线相交区间后的各段按左右、上下分成四组，反射后分别应用定理 1。侧向部分的最大宽度不超过 $H_D$，故所留范围足够。必要时在 $I_D$ 端点补入真值。所有插值均取各自边界真值，拼合处一致。$\square$

[精确核验](../experiments/verify_lateral_clearance.py)在 373 个侧向通道上检查顺逆通行、插值和尾部面积，其中有 213 对重叠横投影。另查 444 的 98 个指定胜者及变换前后共 272 组三点比较。有限计算不证明一般上界。

**限制。** 极小面积仍能含有必须分开的输入特征。本文没有用面积折抵冲突数或四面体数。取很小的 $\eta$ 时，(1) 仍会多付一项。

**后续。** [450](450_sharp_relative_clearance_cost_in_crossed_convex_channels.md#main) 已证明，若一直保留到收窄尾部，逐列固定比例在平面上的最坏代价为 $\Theta(n\alpha(n))$。[453](453_sharp_cost_of_ordered_crossed_channel_walls_in_any_fixed_number_of_directions.md#main) 另排除了用别边直达来截短这些墙的统一二次保证。

<a id="english"></a>

## English proof

### 1. Where to stop

Use the $k$ channels and $n$ segments of [447 §1](447_a_linear_approximation_on_the_rising_side_of_lateral_channels.md#main). Each lateral extension leaves the horizontal reference line upwards to the right on $[b_i,X_i]$. Write
$$
 W_i=U_i-L_i,\qquad H_i=\max W_i,\qquad c_i=\max\{x:W_i(x)=H_i\}.
$$
For $0<\epsilon\le1/2$ and $0<\eta\le1$ keep the interval from $b_i$ through $c_i$ and the subsequent part on which $W_i\ge\eta H_i$.

**Theorem 1.** Chord interpolation of the two boundaries at common abscissas needs in total
$$
                     O\left(\frac{n+k(1+\log(1/\eta))}{\epsilon}\right)    \tag{1}
$$
pieces on these intervals to achieve
$$
 L_i\le\widetilde L_i\le\widetilde U_i\le U_i,\qquad
          \widetilde U_i-\widetilde L_i\ge(1-\epsilon)W_i .       \tag{2}
$$
Even $\eta=1$ retains the entire increasing portion and the last widest column. To continue to the end one may add per channel
$$
 O\left(\min\left\{1+X_i^{\rm tail},\
       1+\epsilon^{-1}\log^+\frac{\eta H_i}{W_i(X_i)}\right\}\right)          \tag{3}
$$
pieces. Here $X_i^{\rm tail}$ counts actual breakpoints on both boundaries in the remaining open tail, $\log^+ t=\max(0,\log t)$ and the second choice is infinite for zero terminal width. The omitted tail has horizontal length at most $\eta(X_i-c_i)$ and area at most $2\eta^2$ times that of the entire lateral portion.

Truncating at $c_i$ preserves all emptiness and ordering hypotheses of 447. First we prove a lower-boundary lemma for general untruncated endpoints.

### 2. Reverse passage on lower boundaries

Temporarily put $D_i=X_i-b_i$, $v_i=L_i(X_i)/D_i>0$, and
$$
                        G_i(t)=v_i t-L_i(b_i+t)\ge0 .
$$
Let $G_i^+$ be the minimum of its supporting lines of nonnegative slope coming from actual lower pieces, omitting empty lists.

**Lemma 2.** One may approximate $G_i^+$ from above within factor $1+\epsilon$ using the minima of $O((n+k)/\epsilon)$ selected supports in total.

Every lower piece has positive slope by convexity and strict positivity after starting at zero. Suppose $\ell(x)=m(x-s)$ occurs on the lower boundaries of $p<j$ at interior positions $q_p,q_j$ of their pieces. Since $\ell$ minorizes $L_j$, we have $q_p>s\ge b_j$. If $q_p<X_j$ then
$$
       L_p(q_p)=\ell(q_p)\le L_j(q_p)<U_j(q_p)\le L_p(q_p).
$$
Using a slightly earlier point also excludes equality. Thus $q_p>X_j$.

For $p<i\le j$ we claim
$$
               q_p>X_i,\qquad \ell\le L_i\quad\text{on }[b_i,X_i].          \tag{4}
$$
Up to $b_j$ use $s\ge b_j$, and on the overlap through $X_j$ use $\ell\le L_j$ and (2) of 447. If $X_i>X_j$, the line is an actual segment from $X_j$ through $\min(X_i,q_p)$. It starts no higher than $L_i$ and cannot pass through the open channel. At $q_p<X_i$ we would have $\ell(q_p)=L_p(q_p)\ge U_i(q_p)>L_i(q_p)$. Again use a slightly earlier point to exclude equality. Convexity now gives
$$
 v_iD_i=L_i(X_i)\le L_p(X_i)
           \le\ell(q_p)\frac{X_i-b_p}{q_p-b_p}\le m(X_i-b_p).      \tag{5}
$$

Handle constants and zero intercepts by taking a minimum representative. The remaining supports have form
$$
 S_i+(v_i-m)t,\qquad d_i=s-b_i,\qquad S_i=m d_i,\qquad
                  r_i=S_i/(v_i-m),\quad 0<m<v_i.
$$
If $m\le v_i/2$ the residual slopes are within factor two. For $r_i\ge D_i/128$ bin $D_i/r_i$ in steps of $\epsilon$. Each case costs $O(1/\epsilon)$ per channel by [446 §2](446_linear_relative_clearance_for_oppositely_ordered_gaps.md#groups). Only keep as records active pieces with
$$
                  v_i/2<m<v_i,\qquad 0<d_i<r_i<D_i/128 .
$$
Keep the rightmost record per segment. For any other record $i$ let $j>i$ be its next record. By (5),
$$
 b_j-b_i\ge(v_j/m-1)D_j=d_jD_j/r_j>128d_j,\qquad
                   b_j-b_i\le d_i<2(b_j-b_i).                    \tag{6}
$$

Let $M_i=\max G_i$. By actual attainment $M_i\ge S_i$. Records with $S_i\ge M_i/64$ need only constantly many factor-two intercept groups per channel. Charge the other records to the branching cell of $(b_i,b_j)$ in [446 §3](446_linear_relative_clearance_for_oppositely_ordered_gaps.md#trees). Its length $l$ satisfies $l/6\le d_i\le2l$. If one cell receives two left targets $p<i$, the segment $\ell'(x)=m'(x-s')$ charged at $p$ has a record to the right of $i$. Equations (4) and (5) imply
$$
 m'(D_i-(s'-b_i))\le v_i D_i\le m'(D_i+b_i-b_p).
$$
Since $0\le s'-b_i\le d_p\le2l$ and $D_i>128l/6$, we have $m'\le v_i/(1-12/128)<(4/3)v_i$ and $(v_i-m')_+D_i\le m'l$. Applying (4) gives
$$
 M_i\le m'(s'-b_i)+(v_i-m')_+D_i\le4v_i l\le48 S_i,
$$
contrary to $M_i>64S_i$. Thus the cell has a unique target. Its slopes $m$ are within factor two and its $d_i$ comparable to $l$. Bin the intercepts as in 446 to finish the lemma. $\square$

### 3. Replacing two chords by a common slope

On $[b,c]$ omit the index. If $D=c-b=0$ only an endpoint is needed. Otherwise the width is nondecreasing through $c$, so choose
$$
                         L'_-(c)\le v\le U'_-(c).
$$
Then
$$
                A(t)=U(b+t)-vt,\qquad C(t)=vt-L(b+t)
$$
are concave, nonnegative and nondecreasing, with sum $W$. Also $L(c)/D\le v\le U(c)/D$.

For $A$, use 447 on the truncated channels for slopes $m\ge U(c)/D$. Adding the same nonnegative function $(U(c)/D-v)t$ to all candidates and their minimum preserves the factor. The remaining slopes $v\le m<U(c)/D$ give supports $S+Mt$ of $A$ satisfying
$$
                 0\le M\le A(D)/D,\quad 0\le S\le A(D),
                            \quad S+MD\ge A(D).
$$
Use attainment and monotonicity for the bound on $S$. If $A(D)=0$ the function vanishes. Otherwise $S\ge A(D)/2$ or $M\ge A(D)/(2D)$, so only two additional factor-two groups are needed.

For $C$, use Lemma 2 for $m\le L(c)/D$ and add the common term $(v-L(c)/D)t$. The remaining $L(c)/D<m\le v$ satisfy the same bounds with $C$ replacing $A$. Take the minima of the selected supports and interpolate true values at their combined breakpoints and endpoints. The chord losses sum to at most $\epsilon(A+C)=\epsilon W$. Refinement only raises chord interpolants of concave functions. Returning to the two boundaries gives (2).

### 4. The decreasing portion

From $c_i$ add a breakpoint whenever the width has dropped to $1-\epsilon$ times its previous marked value, stopping at the chosen end. The chord of the width stays at least as high as its right endpoint on each step. It equals the difference of the two boundary interpolants. This gives (1) and (3), with the alternative of keeping all actual pieces on the remaining tail.

For $c_i<X_i$, concavity gives $W_i(x)\ge H_i(X_i-x)/(X_i-c_i)$ after $c_i$. On the omitted tail the width is at most $\eta H_i$, and the whole area is at least $H_i(X_i-b_i)/2$. This proves both estimates. $\square$

### 5. Whole selected channels

In the bounded frame of [267](267_inserting_crossings_in_convex_slice_channels.md#setup) with $n$ segments, keep only channels whose interiors are crossed by the reference segment. Let $J_D$ be the projection of the intersection of the full reference line with the open channel $D$, and let $H_D$ be the maximum width of the whole channel. Let $I_D$ be the interval hull of $\overline{J_D}$ and $\{x:W_D(x)\ge\eta H_D\}$.

**Corollary 3.** Estimate (2) holds simultaneously on all $I_D$ with $O((1+n)(1+\log(1/\eta))/\epsilon)$ pieces. For $\eta=1$ all columns between the reference line portion and every widest column are retained.

Extend the reference segment to a line without enlarging the selected family. This handles extensions caused by the endpoints of the reference segment. On either side of the line apply the common-baseline interpolation of [247](247_relative_clearance_along_input_edges.md#plane) in the frame. The two clearances add to the width on $J_D$. Split at the endpoints of these intervals and use one-sided limits, adding $O(1+n)$ breakpoints. Reflect as necessary to apply Theorem 1 in four groups beyond these intervals. The lateral maxima are at most $H_D$, so the retained parts suffice. Insert true values at the ends of $I_D$ as needed. All pieces join at true values. $\square$

[Exact checks](../experiments/verify_lateral_clearance.py) include 373 lateral channels, 213 pairs with overlapping horizontal projections, 98 designated winners and 272 triple comparisons before and after the change of coordinates in 444. They do not establish the general bound.

Small area does not bound the number of input features or conflicts. No filling theorem is inferred from these approximations.

**Update.** [450](450_sharp_relative_clearance_cost_in_crossed_convex_channels.md#english) proves a sharp worst-case cost of $\Theta(n\alpha(n))$ for keeping a fixed relative fraction through the narrowing tails. [453](453_sharp_cost_of_ordered_crossed_channel_walls_in_any_fixed_number_of_directions.md#english) rules out a uniform quadratic guarantee even with early stopping based on direct reach from other input edges.
