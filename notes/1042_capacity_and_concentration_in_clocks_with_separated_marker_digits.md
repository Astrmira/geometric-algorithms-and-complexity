# 1042　从普通坐标的实际位置数反读前缀增长

2026-12-23 UTC · [段内偏移](686_uniform_interval_counts_and_coverage_through_every_time_scale.md#cover) · [变长时刻段](931_variable_digit_widths_and_a_dense_low_coordinate.md#main) · [不均匀层长](1041_grouping_irregular_prefix_steps_by_their_product.md#main) · [English proof](#english)

<a id="main"></a>

## 1　要比较的构造

这一步要把 1041 中的增长条件从具体位置和时刻假设中推出来。只给一类充分明确的规则，不假设一般的平面极值例必须有这种表示。所有对数以二为底。$X$ 趋于无穷，$T=\log X$。

每条记录有私有整数 $\alpha,\beta,\gamma$，标记词 $\rho\in\prod_i[N_i]$，以及 $z\in\mathbb Z$。各层标记是 $x_{i,r_i}$，$s_i=\sum_{j\le i}x_{j,r_j}$，$s_0=0$，$A_i=\prod_{j\le i}N_j$，$A=A_k$。三个普通指数为
$$
           a=\alpha+s_k,\quad b=\beta+s_k,\quad c=\gamma+s_k.
$$
三个私有数的实际取值数最大为 $P$。还有一个指数 $z$，要求 $F=b+c+z-a$ 单射。所有普通坐标共用大小 $W$ 的位置表，实际使用的每一位置都在其中。常数界均与 $X$ 无关。允许三组位置互相重叠。

**时刻段。** 第零层为一段 $U=0$，长 $b_0\ge1$。第 $i$ 层有若干段，参数 $U=s_i+u$，其中辅助量 $u$ 取自该层给定的有限表，含零。每段长度 $\sigma$ 为正整数，给时刻独立加入
$$
                   2^{-U-\sigma}\{0,\ldots,2^\sigma-1\}.
$$
段长和辅助量不随记录变化。按层使用各段，允许在最后一段只取部分低位，或用足位数后停下。实际使用位数至少 $X$。所有预留段都计入 $W$，即使最后未使用。在指数 $e\in\{a,b,c,z\}$ 上的预留是 $[e-U-\sigma,e-U+\sigma)$ 的整数位置。每条记录的各段在同一指数上不交。设有 $M_0$，所有 $\sigma\le M_0/4$，第零层以外 $U\ge M_0$。记第零至 $i$ 层预留的段长之和为 $p_i$，特别 $p_0=b_0$。

要求下列四点。

1. **普通位置的分离。** 取达到 $P$ 的任意一组私有数，记该槽的私有值为 $d$。至少有 $c_0 AP$ 个不同的 $(\rho,d)$ 在记录里出现。对这个槽，预留区间的中心写作
$$
               d+\sum_{h>i}x_{h,r_h}-u .
$$
由层、该层的段号、$d$ 和后缀 $(r_h)_{h>i}$ 区分的区间重叠度至多常数 $C_0$。第零层按空前缀理解。若有并列最大，只需其中一个槽满足。
2. **段间距。** 每层 $i\ge1$ 至少存在一条使用该标记词的记录，使从该层起所有段均有 $U\ge 2^{c_1 N_i}$，$c_1>0$ 固定。各层可取不同记录。
3. **区间集中度。** 对半径 $2^{-l}$ 的闭区间所能容纳的最大时刻比例 $M_\rho(l)$，每份记录均有 $\sum_{l=0}^B M_\rho(l)\le C_1$，其中 $B$ 至少为所有 $U+\sigma$ 的最大值。计时刻的实际使用表，不要求每个尺度取相同中心。
4. **列覆盖。** 在一项活动普通坐标中，按 686 的两倍段宽独立取整数起始偏移，要求可用比例乘积有正常数下界。对每个实际用满的段，该比例是 $(2^{2\sigma}-2^\sigma+1)/2^{2\sigma}$。只用满段的条件即可。

<a id="conclusions"></a>

## 2　先定段宽，再定增长

**定理 1。** 记 $D=W/(AP)$。上述条件蕴含
$$
  b_0\gtrsim\log T,\qquad p_i\lesssim D A_i,\qquad
  D A\gtrsim X,\qquad N_i\lesssim D A_{i-1}.                       \tag{1}
$$
隐常数只依赖规则中的常数。

**证明。** 用满的段至少有 $X/M_0-1$ 个。每个满段的可用比例至多 $1-2^{-1-\sigma}$，所以 $(X/M_0-1)2^{-M_0/4}=O(1)$，从而 $M_0\gtrsim T$。第零层以外所有时刻位在 $2^{-M_0}$ 及以下的细度，按各段不交，固定第零段的值后，剩下的时刻在长度至多 $2^{-M_0}$ 的区间里。因此对 $0\le l\le\lfloor M_0\rfloor$ 至少有 $2^{-b_0}$ 的时刻可同时收入一段，给出 $b_0\ge\log M_0-O(1)$。若无后续层，取 $B\ge M_0$ 或直接用 $b_0\ge X$。

固定达到最大私有数的槽。第 $j$ 层去掉前缀后，至少有 $c_0 PA/A_j$ 个不同的私有数和后缀组合。每只预留区间按自己的长度计入，记 $p_{-1}=0$，则
$$
         C_0 W\ge 2c_0 PA
                    \sum_{j=0}^k \frac{p_j-p_{j-1}}{A_j}.
$$
前 $i$ 层连同第零层的和至少 $p_i/A_i$。又 $p_k\ge X$。因此中间两项成立。这里只按一个槽内的真实使用计数，不把每个理论上允许的私有组合都算成必须预留。

最后对第 $i$ 层采用条件 2 的记录，令 $L=\lfloor 2^{c_1 N_i}\rfloor$。固定早于该层的所有位后，剩余时刻落在长至多 $2^{-L}$ 的区间里。早期选择至多 $2^{p_{i-1}}$ 种。区间集中度至少支付 $(L+1)2^{-p_{i-1}}$，得到 $N_i=O(p_{i-1})$。即使截短发生在更早一层，这个论证也成立。代回已证估计即得末项。$\square$

<a id="example"></a>

## 3　核对第 931 篇的实际数字

该篇的 $M$ 对应本篇的 $M_0$。第 $i$ 层可取该层的 $r_i=N_i-1$（按原来的零起编号），其余标记任选。该层及以后的前缀都含 $M_0 Q_{[i-1]}3^{N_i-1}$，辅助量非负，故满足条件 2。区间集中度与列覆盖是该篇 §4 的两项估计。私有数可独立取，条件 1 的占用率为一。

还需核对第 1 条的分离。对 $a,b,c$ 中任一槽，除以公因子 $M_0$。在每层的混合进制位中，未减去标记的高层有一枚 $3^r$，减过标记的低层此数字为零。由此认出前缀终点。具体地，先对 $3^{N_i}$ 取模，读取零或非零标记。减去它后，该层的私有数字在自己的奇进制位上，只带固定正负号，辅助平移数字在最后的 $N_i^2$ 进制上且带负号。按位取模、减去实际有符号的贡献再整除，依次恢复私有数字和辅助数字。最高三位同理。因此除以 $M_0$ 后不同描述的中心是不同整数，长度至多 $M_0/2$ 的原区间彼此分离。此处不对 $z$ 槽要求分离。

<a id="english"></a>

## English proof

Each clock uses at least $X$ time bits, with reserved lengths at most $M_0/4$. The no-carry coverage rule on the doubled intervals implies $(X/M_0-1)2^{-M_0/4}=O(1)$, hence $M_0\gtrsim\log X$. Later digits begin at distance at least $M_0$ in the binary scale, so the concentration sum forces $b_0\ge\log M_0-O(1)$.

For a most populous private slot the number of different private and suffix pairs after dropping $j$ indices is at least $c_0 PA/A_j$. Its reserved intervals have bounded overlap. Summing their lengths through layer $i$ gives $p_i\lesssim WA_i/(PA)$. Finally on the record in condition 2 the time bits from stage $i$ onwards all start at distance at least $2^{c_1 N_i}$. The concentration sum on that record forces $N_i=O(p_{i-1})$. This proves (1). For Note 931 the mixed radices recover the end of the deleted prefix, the unshifted markers, the private digits and the auxiliary offsets separately. The selected slot intervals are disjoint.
