# 1746　用两个时段和一个二阶矩阵让高度多出七步

2026-12-26 UTC · 手册第 47.6 节第 2 问 · [四列构造](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#main) · [进位](1740_prescribed_binary_times_by_reserving_digits_for_carries.md#main) · [同一集合上的严格增益](1747_an_unbounded_same_set_gain_for_the_two_parts_of_the_clock.md#main) · [English proof](#english)

<a id="main"></a>

**定理。** 在有限秩自由阿贝尔群中给出 $S_0$ 条记录 $(a,b,c,z,\delta)$，每条有 $M_0\ge2$ 个不同平移 $v$。要求
$$
                    F=b+c+z-a+7\delta
$$
在记录上单射。下表中的每个式子在固定槽、固定时段和固定 $j$ 时各自至多有 $K_0$ 个值。后段要遍历各记录的所有平移。

| 槽 $x$ | 前段 $x+j\delta$ 的 $j$ | 后段 $x+j\delta-v$ 的 $j$ |
|---|---|---|
| $a$ | $0,\ldots,6$ | $0,2,7$ |
| $b,c$ | $0,\ldots,6$ | $0,2,4,7$ |
| $z$ | $0$ | $0,1$ |

若 $0<\beta<2$ 且 $S_0M_0^\beta>K_0^4$，写 $G=(\log_2 R)^4/(\log_2\log_2 R)^\beta$，则平面一般凸集有
$$
                  f_2(R)=\Omega(RG),\qquad
    F_2(R,b_*)=\Omega\big(R\min\{b_*,G\}\big)\quad(b_*\ge C\log R).
$$
第二式的输入为 $[-2^{b_*},2^{b_*}]^2$ 内整点。两式都允许任意实刺点，样本可取无三点共线。表中取 $\delta=0$ 即包含 1742。下一篇给出同一位置集合上的严格区别。尚无超过 [1700](1700_gaussian_entropy_and_a_smaller_denominator_in_the_weak_net_lower_bound.md#main) 数值的表。

## 1　后段做一次差分

取 [1740](1740_prescribed_binary_times_by_reserving_digits_for_carries.md#main) 的私有分量、直积、随机压缩及参数 $X,S,W,p,q$。私有分量只加在 $a,b,c,z$。待保留的差是新 $F$ 的差和同一记录内 $v$ 的差。压到模 $P$ 后，$\delta$ 取 $[-P,-1]$ 内代表元，其余量取 $[0,P)$ 内代表元。这里即使原 $\delta=0$ 也用 $-P$。于是整数 $F$ 单射，表中每项仍只占常数倍的模位置数。取 $B=32P\asymp S$，$L_0=\lceil4\log_2 B\rceil$，$t=4^\delta\in(0,1/4]$。取本记录 $p-L_0$ 个平移组成 $V$，时刻为
$$
    \tau=\sum_{j=1}^{L_0}\epsilon_j4^{-j}
          +(1-t)\sum_{v\in V}\epsilon'_v4^{-2L_0-v},
                  \qquad \epsilon_j,\epsilon'_v\in\{0,1\}.
$$
这些时刻都在 $[0,1]$，前段不同给出不同的时刻，因为后段小于 $4^{-L_0}$。固定前段后，后段也两两不同。共同分母整除 $4^B$，故最小间隔至少 $4^{-B}$。固定后段后照 1740 数前段，仍有该篇式 (2) 的区间比例可求和界。

对 $j=0,2,4$ 写
$$
       P_j=\frac{t^j-t^7}{1-t}=\sum_{d=j}^6 t^d .
$$
普通轴可用速度 $4^xP_j$，其中 $x=a$ 时只用 $j=0,2$，$x=b,c$ 时三者都可用。另可用 $4^z$。均允许再乘不超过 $S$ 的正整数。前段展开时用表中前段位置下移至多 $L_0$。后段只需表中后段位置再下移 $2L_0$，因为 $(1-t)P_j=t^j-t^7$，$z$ 槽则乘 $1-t$。

这里有负项。在每轴每条极大连续段 $[l,u]$ 内，以 $4^l$ 为单位，所有时刻的整数增量的绝对值都不超过
$$
                  10pS\,4^{-J}4^{u-l+1}
$$
只要每个位置都向上预留 $J=\lceil\log_4(10^8p^2S)\rceil$ 位。因为每时刻至多 $7p$ 个带符号项，最高位至多 $u-J$。在段的两端同时预留这一增量，失败比例至多 $20pS4^{-J}$，按整数计时可把增量上界向下取整。每活动轴涉及至多 $7p$ 段，取至多 $1000$ 条活动轴时联合失败比例小于一半。位置总数仍为 $O((1+\log X)^2 k^r)=o(W)$，其中 $k,r$ 如 1740。补到 $W$ 后用同一四进直积和每记录一个时钟轴。通过的起点覆盖至少一半的直积，同行时刻齐全。同向各行由活动时钟位于零的起点分开。

## 2　一次消去同时保留四个粗指标

只在本节用下标 $v$ 表示完整方向，沿用 [1742 式 (1)](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#main) 的 $A_v,B_v,C_v,T_v,Z_v,S_v,L,H$。先去掉秩剪切，取列向量
$$
     l=\binom{S_v}{A_v+B_v+C_v},\qquad
     u=\binom{A_v-B_v-C_v}{T_v} Z_v,\qquad
     M=\begin{pmatrix}P_0&P_2\\-P_2&-P_4\end{pmatrix}.
$$
按新 $F$ 递增给记录从一开始编号 $r_0$，置 $D=\left(\begin{smallmatrix}1&0\\r_0&1\end{smallmatrix}\right)$。在各方向上指定线性读数为 $DMl$，二次读数为 $DMu$。

这些值由**同一组**线性形式和二次型实现。$S_v$ 的十七项只乘 $P_0,P_2$，$A_v,B_v,C_v$ 只乘 $P_0,P_2,P_4$。每一项都可另取一组普通轴编码 $r_0$ 倍，符号放在形式系数上。$T_v$ 及其所有倍数只用本记录的时钟系数，乘 $Z_v$ 则用两个线性形式的积。各组 $O(h)$ 条轴，活动轴数小于 $1000$。原来的四个 $L$ 项仍有专用组，与时钟一起区分方向。直接展开，
$$
   m=\det M=P_2^2-P_0P_4=t^7(1+t)^2,\qquad
         \det(DMl,DMu)=m(2B_v C_v+B_v^2)Z_v.                       \tag{1}
$$
这一步把前段各自最高六次的系数变为七次起头的高度。

令 $x=(A_v+B_v+C_v)/S_v$。原始斜率与法向高度分别为
$$
   r_0+g(x),\qquad \frac{m}{P_0+P_2x}\frac{(2B_v C_v+B_v^2)Z_v}{S_v},
       \qquad g(x)=-\frac{P_2+P_4 x}{P_0+P_2 x}.
$$
在所用的 $0<x<1$ 内，$1\le P_0+P_2x\le2$，$|g(x)|<1/8$，且
$$
        g(x)-g(y)=\frac{m(x-y)}{(P_0+P_2x)(P_0+P_2y)}.
$$
故高度与 $H^{-\omega}4^F$ 相差绝对常数倍，$\omega$ 如 1742。不同记录斜率相差大于 $1/2$。同一记录内，取 $H=2^{C_1B}$ 的 $C_1$ 充分大，有 $m\ge H^{-1/10}$。原来至少 $H^{-10h}$ 的斜率间隔可保留到 $H^{-11h}$，同一记录中任意两斜率差之商至多放大四倍。这些界可留常数余量作线性一般化及极小二次弯曲。

## 3　标记

照 [1741 第 2 节](1741_one_injective_sum_suffices_for_the_planar_weak_net_lower_bound.md#main)，同一刺点命中至少三条整行时有公共源点，每条行的时刻平方残差由该篇式 (3) 控制。跨 $e$ 层时用最大两个非空 $e$ 作参照，高度比至多 $H^{-14h}$，斜率商至多 $O(S H^{11h})$。在固定 $e$ 的不同记录间，仍用最高层和其中一条记录之外的最高层作参照，严格更低层的商为 $O(S)$，高度比至多 $H^{-1}$。同记录按 $\ell$ 外推时，若第二参照高出 $d>0$ 层，斜率商仍为 $O(H^d)$，高度比为 $O(H^{-2d}4^{O(B)})$。各处被舍行的平方残差均小于 $4^{-2B}/4$，至多标一项。剩下常数个固定粗指数组内，按秩差得 $O((1+d)4^{-d})$ 的平方残差上界，此时 $d$ 是与第二小 $F$ 的差。由第 1 节的区间界，总共只需标记 $O(q)$ 项。

时钟和直积的对数大小公式仍是 1740 式 (1)。新增系数、速度及间隔只增加 $O(B)$ 位。按 1741 第 3 节计行、保留空交、去共线和拼接，得到所述两式。$\square$

<a id="english"></a>

# Seven extra steps in the height from a change of planar coordinates

**Theorem.** Take $S_0$ records $(a,b,c,z,\delta)$ in a finite-rank free abelian group, with $M_0\ge2$ distinct translations $v$ per record. Suppose $F=b+c+z-a+7\delta$ is injective on records. For each fixed entry $j$ in each slot and part of the clock, assume at most $K_0$ values of the indicated form.

| Slot $x$ | Early $x+j\delta$ | Late $x+j\delta-v$ |
|---|---|---|
| $a$ | $0,\ldots,6$ | $0,2,7$ |
| $b,c$ | $0,\ldots,6$ | $0,2,4,7$ |
| $z$ | $0$ | $0,1$ |

For $0<\beta<2$ and $S_0M_0^\beta>K_0^4$ the bounds of 1742 hold with this $\beta$. With $G=(\log_2 R)^4/(\log_2\log_2 R)^\beta$, they are $\Omega(RG)$ for general planar inputs and $\Omega(R\min(b_*,G))$ for integer inputs in $[-2^{b_*},2^{b_*}]^2$ when $b_*\ge C\log R$. Both allow arbitrary real piercing points and samples in general position.

**Proof.** Use the private coordinates, products and modular compression of [1740](1740_prescribed_binary_times_by_reserving_digits_for_carries.md#main), adding private coordinates only to $a,b,c,z$. Protect the new output differences and the within-record shift differences. Lift $\delta$ to $[-P,-1]$ modulo $P$, including the zero residue, and the other variables to $[0,P)$. All displayed positions have boundedly many lifts per residue. Set $B=32P$, $t=4^\delta$, $L_0=\lceil4\log_2 B\rceil$ and use any $p-L_0$ shifts $V$ in the record. The binary choices of
$$
      \sum_{j=1}^{L_0}\epsilon_j4^{-j}+
                       (1-t)\sum_{v\in V}\epsilon'_v4^{-2L_0-v}
$$
lie in $[0,1]$ and are distinct. The second part has diameter less than the first grid spacing and $1-t>0$. All times are multiples of $4^{-B}$. Fixing the second part proves the summable concentration estimate of 1740.

Use ordinary speeds $4^xP_j$, where $P_j=\sum_{d=j}^6 t^d$, with $j=0,2$ for $a$ and $j=0,2,4$ for $b,c$. Also use $4^z$. Positive integer multipliers up to $S$ are allowed. The second part uses $(1-t)P_j=t^j-t^7$ and $1-t$ for the last slot. Thus the two parts use precisely the stated budgets up to common offsets and the $L_0$ early shifts. Reserve $J=\lceil\log_4(10^8p^2S)\rceil$ higher digits at each position. In a maximal run $[l,u]$ of digits, the absolute increment in units of $4^l$ is at most $10pS4^{-J}4^{u-l+1}$ by counting the at most $7p$ signed terms. Guard both ends, rounding the bound down to an integer. The excluded fraction per run is at most $20pS4^{-J}$. At most $7p$ runs on each of at most $1000$ active axes suffice. This leaves more than half the initial points. The union of positions still takes $O((1+\log X)^2k^r)=o(W)$ digits as in 1740. Pad to $W$ and use a clock axis for each record. The clock separates starting points of parallel rows and recovers time.

Use the values in [1742 (1)](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#main) and take the linear and quadratic readings on a direction to be $DMl,DMu$, where $r_0$ is the rank of the new output,
$$
  l=\binom{S_v}{A_v+B_v+C_v},\quad u=\binom{A_v-B_v-C_v}{T_v}Z_v,\quad
  M=\begin{pmatrix}P_0&P_2\\-P_2&-P_4\end{pmatrix},\quad
  D=\begin{pmatrix}1&0\\r_0&1\end{pmatrix}.
$$
These readings come from shared forms. The seventeen terms of $S_v$ only need the first two multipliers, the terms of $A_v,B_v,C_v$ use all three, and the copies multiplied by the rank use separate groups of axes. The clock coefficients handle every multiple of $T_v$. Take products with the form for $Z_v$ in the quadratic part. This uses $O(h)$ ordinary axes with fewer than $1000$ active. The clock and the four groups for $L$ still distinguish the directions.

Now $m=\det M=t^7(1+t)^2$. With $x=(A_v+B_v+C_v)/S_v$, the slope is $r_0+g(x)$ and the normal height is
$$
       \frac{m}{P_0+P_2x}\frac{(2B_vC_v+B_v^2)Z_v}{S_v},
                 \qquad g(x)=-\frac{P_2+P_4x}{P_0+P_2x}.
$$
For $0<x<1$, $1\le P_0+P_2x\le2$ and $|g(x)|<1/8$. The divided difference of $g$ at $x,y$ is $m/((P_0+P_2x)(P_0+P_2y))$. The height is comparable to $H^{-\omega}4^F$ with the old $\omega$. Different records have slope gap at least $1/2$. Within a record $m\ge H^{-1/10}$ for large enough $C_1$ in $H=2^{C_1 B}$. The old slope separation therefore leaves at least $H^{-11h}$ and ratios of differences increase by at most a factor four. These estimates persist with constant slack through generic linear perturbation and a sufficiently small quadratic bend.

In the two-reference marking proof of [1741](1741_one_injective_sum_suffices_for_the_planar_weak_net_lower_bound.md#main), across the first coarse levels $e$ the height ratio is at most $H^{-14h}$ against a slope ratio $O(SH^{11h})$. Within one $e$, references from different records give a slope ratio $O(S)$ for lower levels and height ratio at most $H^{-1}$. For a single record, using the top two $\ell$ levels and a gap $d$ below the second reference gives $O(H^d)$ against $O(H^{-2d}4^{O(B)})$. Thus discarded rows have squared residual below $4^{-2B}/4$ and cost at most one mark. In the bounded number of remaining groups, the residual is $O((1+d)4^{-d})$ with $d$ now the output difference from the second smallest record. Summable concentration gives $O(q)$ marks in all. The product size is unchanged and the new factors and margins add only $O(B)$ bits. The counting, preservation of empty intersections, general position and replication steps of 1741 give both assertions. $\square$
