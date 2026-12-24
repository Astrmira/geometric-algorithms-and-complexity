# 1210　把零一词标记放进长度接近记录数的整数区间

2026-12-24 UTC · [三进制标记](929_multiscale_binary_clocks_for_planar_weak_nets.md) · [上层用的三分之一重量标记](1207_one_third_markers_and_even_shifts_on_the_three_private_axes.md#main) · [English proof](#english)

<a id="main"></a>

## 1　要同时保留的两个性质

在 [1209](1209_a_smaller_third_logarithm_exponent_for_general_planar_weak_nets.md) 的最低处只有一个长区间。下面把一张短时刻表放入同一位置。低位会被高层的宽段覆盖，因此这里除库存外还要控制整个数轴跨度。直接给每个零一位留三种字符，跨度与记录数之比会指数增长。

**引理。** 给定整数 $n\ge2$，置
$$
 C=2^n,\quad p=n C/4+1,\quad v=n^2,\quad Q=pv,\quad Z=Cv.
$$
可取一套低位记录，使 $a=b=c=t=x$，$F=I=x+z$，满足以下条件。

1. 两码各自模 $Q$ 单射，记录数 $s\ge nZ/6$。有 $Q/Z=n/4+1/C$ 和 $\log_2 Q\le4n$。
2. 原位的 $x$ 至多有 $n$ 个值，$z$ 至多 $Z$ 个值。每记录有 $n$ 个指定平移 $U=x+pu$，$0\le u<n$，均为严格介于零与 $Q$ 之间的整数。
3. 在其余七个槽上，移后值全为 $-pu$，与记录无关。$z$ 的原位和移后值的**并**至多有 $Z(1+2/n)$ 个。全部原位和移后值的绝对值均小于 $2Q$。

**证明。** 在 $\mathbb Z/p\mathbb Z$ 中独立均匀取 $g_1,\ldots,g_n$。对一切 $r\in[1,n]$ 及 $D\subset[1,n]\setminus\{r\}$，考虑
$$
                   2g_r+\sum_{i\in D}g_i .                       \tag{1}
$$
共 $Y=nC/2$ 项。任意两项之差中至少一个系数属于 $\{\pm1,\pm2\}$。$p$ 为奇数，因此该差均匀。以 $m_y$ 记各值重数，
$$
           \mathbb E\sum_y m_y^2=Y+Y(Y-1)/p\le3Y .
$$
选一个平方和不超过 $3Y$ 的实现。由 Cauchy 不等式至少有 $Y/3$ 个不同的值。各留一个原像。写 $[\,\cdot\,]_p$ 为最小非负剩余，独立取 $0\le\zeta<v$，令
$$
       x=p+[g_r]_p,\qquad z=[g_r+\textstyle\sum_{i\in D}g_i]_p+p\zeta .
$$
$x+z$ 模 $p$ 读出 (1)，从而读出保留的 $(r,D)$，减掉其实际贡献即可模 $v$ 读出 $\zeta$。这是先按记录筛选一次，随后对所有平移使用同一残数表。

原位 $z$ 的低部是子集和。减去 $x+pu$ 后的低部仍是子集和，最高系数在 $[-n-1,v-1]$ 内，已计入可能的一次借位。两种状态的并至多 $C(v+n+1)$。又有 $0<U<(n+1)p\le Q$，各项范围及对数界由定义得到。$\square$

<a id="product"></a>

## 2　多层拼接时要保留的常数

设有 $h$ 个这样的数字，参数 $n_i$ 满足 $\sum_i1/n_i=O(1)$。记其前缀积为
$$
 D_j=\prod_{i\le j}n_i,\quad Q^{(j)}=\prod_{i\le j} Q_i,\quad
 Z^{(j)}=\prod_{i\le j} Z_i ,
$$
省略上标或下标表示全长。以 $Q^{(i-1)}$ 为各层权，逐层相减解码，有
$$
 \prod_i s_i\ge ZD/6^h,\qquad
 \frac{Q^{(h)}}{Z^{(h)}}=\frac{D}{4^h}
       \prod_i(1+4/(n_i2^{n_i}))\asymp D/4^h .                    \tag{2}
$$
任一后缀的 $z$ 值，允许每层任选原位或移后状态，合计至多常数乘该后缀的 $Z$ 积。七个其余槽在全平移时都变成
$$
           -\sum_i Q^{(i-1)}p_i u_i .
$$
这 $D$ 个数互异，且不依赖记录。由此可以用同一张表，在以后每个段宽下确定应该保留哪些 $u$，而无需对每条记录另外付费。

<a id="english"></a>

## English proof

Choose independent uniform weights modulo the odd integer $p=n2^n/4+1$. The $Y=n2^{n-1}$ forms (1) have pairwise collision probability $1/p$, since their differences have a coefficient equal to a unit. For a choice with squared multiplicities summing to at most $3Y$, Cauchy's inequality gives at least $Y/3$ occupied residues. Retain one pair per residue. The code modulo $p$ identifies that pair, and the remaining digit identifies $\zeta$. Before and after a shift the last role is a subset sum modulo $p$, with top digit between $-n-1$ and $v-1$. In each other role the shift leaves just $-pu$. Product decoding and the bounded sum of reciprocals give (2) and the stated common separated menu. No prime modulus or independent treatment of the shifted records is needed.
