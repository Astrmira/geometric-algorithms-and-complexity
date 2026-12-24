# 1212　高低两张时刻表共用每个物理槽的位置

2026-12-24 UTC · [低位与宽段](1211_one_low_clock_with_summable_cost_across_all_larger_widths.md#menu) · [终止层](1208_balanced_last_level_and_a_short_clock_for_the_one_third_type.md#main) · [上层平移](1207_one_third_markers_and_even_shifts_on_the_three_private_axes.md#shifts) · [English proof](#english)

<a id="main"></a>

## 1　上层的长度与三个独立平移

令 $X=\log_2\log_2 R,\ T=\log_2 X$，沿用 1211 的 $\ell,b,h,D,M,W_0,W_z$。特别地，$W_0=bD\asymp\ell$，$W_z/W_0\to\infty$。在 $M$ 的高处用 1207 的三分之一重量数字。下标以大写 $N_i,A_i$ 等与 1211 的小写区分。

取 $A_0=1,\ Y=\lceil\sqrt X\, T^3\rceil$，依次选
$$
 N_i=\min\left(\left\lfloor\frac{W_0 A_{i-1}}{256(i+1)^2}\right\rfloor,
                \lceil Y/A_{i-1}\rceil\right),\qquad A_i=A_{i-1} N_i .
$$
首次 $A_i\ge Y$ 时记 $i=k-1$。最后设
$$
 L=\left\lfloor(2^k W_z/M)^{1/3}\right\rfloor,\quad
 N_k=\left\lceil\frac{32X}{W_0 A_{k-1} L}\right\rceil,\qquad A=A_k .
$$
有
$$
 \begin{gathered}
 2^k\asymp T/\log\ell,\quad L\to\infty,\quad
 N_k/L^2\to\infty,\quad 32X\le W_0 A L<64X,\\
 2\le N_i\le W_0 A_{i-1}/(256(i+1)^2),\qquad
 \sum_i1/N_i=O(1),\qquad \sum_i N_i=O(A)=o(X).                    \tag{1}
 \end{gathered}
$$
确实，取到 $k-1$ 的上下界分别用 $\log A_i\le(2^i-1)\log W_0$ 和 [1208 §1](1208_balanced_last_level_and_a_short_clock_for_the_one_third_type.md) 截短前的递推下界。再用 $M/W_z=O(D)$ 与 $D=O(\ell)$ 即得 $L\to\infty$。末层的结论和倒数和同 1208。令 $b_j=2^j b$。因 $b=O(\log\ell)$，一次取 1211 的固定 $C_0$ 足够大即可保证 $b_k\le M/16$。$k,W_0$ 均与 $C_0$ 无关。

<a id="count"></a>

## 2　每组重新选择高位平移

令 $\widehat Q_i,K_i$ 分别为 1207 的进制和库存基准，$B_j=\prod_{i\le j}\widehat Q_i$，$K=\prod_i K_i$。第 $j$ 组每段在 1211 §2 的低位全长平移上加
$$
            M\sum_{i\le j} B_{i-1}U_i .
$$
对 1207 式 (2) 的 $u_i$，从 $\prod_{i\le j}[0,N_i)$ 的整数向量中任取 $H_j$ 个，选择与记录无关。其中
$$
 H_j=\left\lceil\frac{D A_j}{2^j g_j (j+1)^2}\right\rceil
 \quad(j<k),\qquad
 H_k=\left\lceil\frac{D A}{2^k L^2}\right\rceil ,
 \qquad g_j=\lceil D/2^j\rceil .
$$
$H_j\le A_j$，且 $g_k=1$。仅当 $i=j=k$ 时使用所有 $L^3$ 个偶数私有平移，其他均取零。上层每组段数为 $a_j=g_j H_j$（$j<k$），$a_k=H_k L^3$。**不同组之间不要求 $u$ 向量嵌套。** 每组选的是该组真实的整条前缀。由低位尾数的分隔和高位混合进制的互异性，组内每个段宽 $b_j$ 的双宽预留互不相交。不同高位整数至少差 $M$，低位平移在 $[0,8b q_h)$ 内，$8b q_h=M/G=o(M)$，故不同组之间也分离。第 $j$ 组从 $M B_{j-1}$ 以后开始，连同双宽预留的低端在 $M B_j$ 以前结束。

于是
$$
 b_k a_k\ge W_0 A L\ge32X,\qquad
 256\sum_{i\le j}N_i\le W_0+\sum_{i<j} b_i a_i .                   \tag{2}
$$
后一式由 $b_i a_i\ge W_0 A_i/(i+1)^2$（$i<k$）得到。还有
$$
                 \sum_{j<k}\frac{b_jg_jH_j}{A_j}=O(W_0),
 \qquad          b_k H_k L^2/A=O(W_0).                             \tag{3}
$$
第一项的取整费用至多 $b\sum_{j<k}(D+2^j)/A_j=O(bD)$。这里 $A_1\gg W_0$ 且各层至少翻倍，故 $\sum_{j<k} 2^j/A_j=O(k/W_0)=O(1)$。第二项由 $A\gg 2^k L^2$ 直接得到。

<a id="positions"></a>

## 3　逐个物理槽汇总

高位数字从权 $M$ 开始。在权 $M B_k$ 处再依次放三个如 1209 的顶位，进制为奇数 $\lambda\asymp W_z/W_0$。令 $B=M B_k\lambda^3$。两码各自模 $B$ 单射，$J\le0$，所有指数在 $O(B)$ 内，$\log B=o(X)$。总记录数为
$$
                S\asymp S_0\lambda^3 K^4/(3^k A^2) .              \tag{4}
$$
证明同 1209 式 (2)，最低位改由 1211 式 (2) 解码。

* 对六个原槽和平方槽，短表花费 $O(W_0\lambda K)$。一组 $j<k$ 的一个固定 $u$ 向量消去前 $j$ 个高标记，故上部至多 $\lambda K/A_j$ 种，低位按 1211 至多 $2 b_j g_j$ 种。再乘 $H_j$。末组按 1207 式 (3) 对每个固定 $u$ 至多多付 $2L^2$ 倍。由 (3) 得总价 $O(W_0\lambda K)=O(W_zK)$。
* 对 $z$，短表价格为 $O(W_zK)$。第 $j<k$ 组即使把全部 $u$ 向量拿来，上部也只有 $O(2^{-j}K)$ 种，因 $\prod_i(1+1/N_i)=O(1)$。由 1211 式 (3) 求和仍为 $O(W_zK)$。末组用 $O(M)$ 的低位跨度，花费 $O(2^{-k}K L^3 M)=O(W_zK)$。这是 $L$ 中必须带上 $W_z/M$ 的原因。
* 对 $t$，把六槽估计中的 $\lambda K$ 换为 $A$，末组多乘 $L$。再含 $t-u'$、$0\le u'\le32\lceil S^{1/16}\rceil$ 的修正，代价至多 $O(W_0 A L(1+S^{1/16}))=O(W_z K)$。这里 $S\le B$，且由 (4)、$S_0\le M=O(T)$、$\lambda=O(T)$ 得 $S=O(T^4 K^4)$，另有 $K\ge A^2$，$A\ge\sqrt X$。

因此真实预留的并只有 $O(W_z K)$ 个位置。

## 4　尺度和覆盖

在短表之后按高组顺序取恰好 $p$ 位，$X\le p\le12X$，截尾同 1208。短表总位数 $O(W_0)=o(X)$。在 $[M B_{j-1},M B_j)$ 上取精度 $u$，先前有 $p_j$ 位可用。固定其余位，半径 $2^{-u}$ 的闭区间至多占 $3\cdot 2^{-p_j}$。若 $p_j<p$，由 (2) 和 $\log M\le W_0/32$，
$$
           \log(M B_j)\le\log M+8\sum_{i\le j}N_i\le p_j/16 .
$$
与 1211 §3 合并，按所有记录逐精度取最大值，直至任意固定倍的 $B$，总和 $O(1)$，用尽位数后的贡献至多 $O(B2^{-p})$。最小间距至少 $2^{-B}$。坏偏移总比例为
$$
              O(D2^{-b})+\sum_{j\le k} a_j 2^{-b_j}=o(1).
$$
确实 $a_j\le(D+1)A_j$（$j<k$），$a_k\le A L^3$，而 $\log A_j\le(2^j-1)\log W_0$，$\log L\le k/3$，$b$ 远大于 $\log W_0$ 的固定小倍数。按每段原始双宽预留计，截尾不影响估计。

<a id="english"></a>

## English proof

Use the low table from 1211, the high markers from 1207 and the two stopping rules from §1. The high depth satisfies $2^k\asymp T/\log\ell$. At depth $j$ use a record-independent subset of $H_j$ high shifts, combined with the same $g_j$ separated low offsets. Only at the last depth include all three length-$L$ even shifts. Different high integers are separated by $M$ and all low offsets span $o(M)$. The exact counts give (2)–(3).

For a fixed high shift the first $j$ high tags disappear. Each ordinary inventory costs $O(\lambda K b_j g_j H_j/A_j)$ at depth $j<k$ and $O(\lambda K b_k H_k L^2/A)$ at full depth. For $z$ use all high shifts to get the factor $2^{-j}$ and apply the weighted sum from 1211. The last group instead costs $O(2^{-k}K L^3 M)$, which explains the adjusted $L$. The rank-correction slots also fit. The record count is (4). The preceding bits in each group pay for its entire logarithmic span, giving a bounded sum of short-interval masses. The widths $2^j b$ also make the summed offset loss vanish. Hence both tables satisfy the geometric transfer together.
