# 1217　低位有正密度，高位私有数全部移到顶端

2026-12-24 UTC · [一次删重](1216_compressing_all_marked_layers_with_one_collision_deletion.md#main) · [短时刻表](1211_one_low_clock_with_summable_cost_across_all_larger_widths.md#main) · [两表的段数](1212_fitting_both_clock_scales_to_the_same_position_inventory.md#count) · [English proof](#english)

<a id="main"></a>

## 1　低位表的占用率

按 1211–1212 取 $X,T,\ell,b,D_*$。短表改从 $n_1=8$ 开始，之后用
$$
 n_i=\max(8,\min(D_{i-1},\lceil D_*/D_{i-1}\rceil)),\qquad
                        D_i=\prod_{a\le i} n_a
$$
到第一次 $D_h\ge D_*$ 为止，$D=D_h$。于是 $D_*\le D<8D_*$，$n_i\le D_{i-1}$（$i>1$），$2^h=O(\log\ell)$，$\sum_i 1/n_i=O(1)$。用 1216 的全部非空子集，$y_i=n_i2^{n_i-1}$，$q_i$ 用该篇式 (1)，令 $Z_i=\prod_{a\le i}2^{n_a} n_a^2$，$Z_0=1$。有
$$
               P_h=Z_hD/2^h,\qquad q_h=256 P_h .
$$
仍在 $z$ 的最低处放一个 $8b$ 进制数。保留记录的各数字直接相加，整体乘 $8b$。在权 $8b\cdot16 q_h$ 处再给 $z$ 一枚 $G$ 进制数。这里
$$
 G=\left\lceil C_0 T/(128 b q_h)\right\rceil,\qquad
 M=128b q_h G,\qquad W_0=bD,\qquad W_z=bZ_h G .
$$
从 $\log q_h=O(D)=o(\ell)$ 得 $G\to\infty$。两个低位码仍模 $M$ 单射，由 1216 得
$$
               S_0\asymp M,\qquad
               \frac{M}{W_z}\asymp\frac D{2^h}.                   \tag{1}
$$
这两式同时取代 1211 式 (2)。记录筛选一次即可，不能再逐层取保留率的乘积。

**宽度复核。** 用 1216 式 (2) 乘 $8b$ 作平移，保留 1211 的各前缀段数及 $g_j$ 个全长尾数选择。尾数现为 $\sum p_i u_i$，仍为与记录无关的互异整数。七槽每组的 $2b_jg_j$ 界及短表的 $O(W_0)$ 界保留。所有低位 $z$ 及剩余子集和仍按 $2^{n_i}(v_i+n_i)$ 付费，短表总费 $O(W_z)$。在第 $j$ 个宽度，若 $q_a\le 2^j<q_{a+1}$，前 $a$ 位的绝对值不超过 $24 b q_a$，可并入宽度，余位的费用至多 $O(2^j W_z/Z_a)$。这样的 $j$ 仍只有 $O(n_{a+1})$ 个。其后直接付 $O(M)$，加权的尾和为 $O(M/q_h)$。故
$$
                         \sum_j2^{-j}C_j=O(W_z) .                  \tag{2}
$$
短表的区间证明把精度分界改为 $32b q_a$，从 $32b$ 起使用。前 $a$ 层的段均已在界内，空隙上保留原先的计数；$\log(32 b q_i)\le\log(32 b)+O(\sum_{a\le i} n_a)$。由于 $b/h^2\to\infty$，足够大时仍小于此前位数的 $1/16$。首段和最后到 $M$ 的估计与 1211 §3 相同。全部低位平移在 $[0,16b q_h)$ 内。

<a id="high"></a>

## 2　高位表只给标记和最后一位安排内部跨度

用新的 $W_z,W_0,M$ 选择 1212 的 $N_i,A_i,k,L,H_j,g_j$。因 $M/W_z\le C D$，1212 式 (1)–(3) 全部成立。对高位另用一次 1216，这次用 1207 的重量 $w_i+1$，即
$$
 y_i=(w_i+1)\binom{N_i}{w_i+1},\qquad v_i=N_i^2 .
$$
用帽号 $\widehat p_i,\widehat q_i,\widehat P_i$ 表示高位的 1216 参数。由 1212 的增长递推，除倒数第二位可能因截短而小以外，$N_i$ 均充分大。为统一满足 1216 的条件，在取到 $Y$ 之前把 1212 的 $\min(\cdots)$ 改为 $\max(256,\min(\cdots))$。对充分大 $X$，未截短的可选值均超过 256，故只改变可能截短的那一步。此时 $Y\le A_{k-1}<256Y$，末层依然满足 (1) 中的全部估计。

设 $s_i$ 为 1207 的奇进制，$K_i=N_i^2\binom{N_i}{w_i+1}$，$K=\prod K_i$。取奇数 $\lambda\asymp W_z/W_0$，令
$$
                V=16\widehat q_k,\qquad \nu=\lambda\prod_i s_i .
$$
每个高位数字先只贡献 $x_i$ 给七个槽，给 $z$ 贡献 1216 的 $z_i$。另取 $0\le\alpha,\beta,\gamma<\nu$ 三个独立整数。分别在 $a,b',c$ 上加
$$
                     -V\alpha,\quad V\nu\beta,\quad V\nu^2\gamma .
$$
$b'$ 表示第二个物理指数。高位全部乘 $M$ 接在低位上。$t$ 没有顶位，平方槽始终由实际的 $2a-t,2b'-t,2c-t$ 给出。

先模 $M$ 读出低位记录并减去其真实整数贡献，再除以 $M$，模 $V$ 读出保留的完整高位标记记录，最后依次按 $\nu$ 解码三个私人整数。$I$ 需读取 $2\alpha\bmod\nu$，$\nu$ 为奇数。故两个码各自单射，$J=-MV\alpha\le0$。令 $B=MV\nu^3$，则所有物理指数绝对值 $O(B)$，并有
$$
 S\asymp B\asymp M\lambda^3 K^4/(3^k A^2),\qquad \log B=o(X).        \tag{3}
$$
第一步由 $S_0\asymp M$ 和 1216 的高位保留率，第二步用 1207 式 (1) 的逐层乘积。

<a id="final"></a>

## 3　末层平移和幂次费用

每组高位平移先用 1216 式 (2)，辅助向量取 1212 §2 的 $H_j$ 种，且与其低位选择成直积。只有第 $k$ 组再加
$$
                    2V(h_a+\nu h_b+\nu^2 h_c),\qquad
                               0\le h_a,h_b,h_c<L                 \tag{4}
$$
之后才乘 $M$。普通高位前缀和在 $[0,2\widehat q_k)$，故不同 (4) 之间不冲突。对相同 (4) 的平移用 1216 的分离。再用 $G\to\infty$ 和 $b_k\le M/16$ 得全部实际预留分离。

* 在每个普通槽上固定高位辅助向量，七个非 $z$ 槽中的标记低前缀仍完全消去。无额外平移时，六槽各至多 $\nu A/A_j\le\lambda K/A_j$ 个高部。对 (4) 的一条本轴，原私人数字与偶数平移相加后有至多 $\nu+2L$ 种，含平方槽时用同奇偶性。另两轴花 $L^2$。故 1212 式 (3) 的计费不变。
* 高位 $z$ 的移后库存由 1216 §2 中的 $\mathcal D_i$ 计数给出 $\binom{N_i}{w_i}(v_i+N_i)\le K_i(1+1/N_i)/2$，因此按 (2) 求和。末组另付 $L^3$，低部取 $O(M)$，由 $2^{-k}L^3 M\le W_z$ 支付。
* $t$ 及其小幅修正仍按 1212 §3 的 $O(W_0 A L(1+S^{1/16}))$ 计费。

故共同位置数仍为 $O(W_z K)$。时刻段数及覆盖率估计不变。高组的精度分界用 $M,4M\widehat q_1,\ldots,4M\widehat q_{k-1}$，最后直接用 $16 B$。此前各组的全部位都在相应网格上。对非末组 $j$，分界的对数至多 $\log M+O(\log k)+8\sum_{i\le j} N_i$。末组要算全部顶位，但
$$
 \log(16B)\le O(\log T)+
      \sum_{i\le k}\big(4N_i+6\log N_i\big)
           \le O(\log T)+8\sum_{i\le k}N_i .
$$
这里 $\log y_i\le N_i+\log N_i$。$O(\log T)$ 只来自 $M,\lambda$ 和常数，具体至多 $4\ell+O(1)$。因此只要尚有未用位，利用 $W_0\ge2^{14}\ell$ 和 1212 式 (2)，各组分界的对数仍至多此前位数的 $1/16$。区间比例总和仍有界，最小间距至少 $2^{-16B}$。

<a id="english"></a>

## English proof

Use 1216 once with every nonempty subset in the low table and again with subsets of weight $w_i+1$ in the high table. Both first and last inflation factors are constant. The low table has positive density in its span, and $M/W_z\asymp D/2^h$. Prefix spans and ratios suffice for the summable estimate of 1211: the number of scales between successive spans is $O(n_{a+1})$. This proves (2).

Move all three private integers into one odd-radix block above the high markers. After decoding the low table and the high marker table, both codes read the three top integers, since the doubled first digit is invertible. The total span is now comparable to the record count. Apply the three even shifts only at the top of the final group. Within each private axis the number of outcomes increases by a constant factor, the other two shifts cost $L^2$, and on $z$ the last group uses its budget $2^{-k}L^3 M\le W_z$. Section 3 verifies the interval bound including the entire top block. Thus the simultaneous decoding, position and spacing estimates all hold at the new span.
