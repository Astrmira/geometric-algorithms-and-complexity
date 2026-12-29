# 2055　固定一个读数后分组重抽，控制相关增量的和

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [接近满表的整数计数](2054_the_sharp_order_for_four_columns_with_few_extra_values.md#main) · [四列与多列应用](2056_sharp_exponents_at_full_shift_rate_in_arbitrary_fixed_arity.md#main) · [有限核验](../experiments/handbook_20261223/dense_shifts_and_conditional_block_sums.py) · [English proof](#english)

<a id="main"></a>

## 1　一个给全部线性式共用的随机量

[689](689_an_entropy_bound_for_correlated_increments_on_the_same_anchor.md#main) 与 [1710](1710_an_entropy_bound_for_the_opposite_translation_from_seven_pairs_of_sums.md#main) 分别在二倍锚点和反向差中使用了条件重抽。这里让各组重抽之和同时处理多组非负整数系数。[2061](2061_choosing_the_length_of_mixed_resampling_blocks_by_entropy_growth.md#main) 再把各类混合起来选择长度。

设 $U,X$ 是有限支撑随机变量，$U$ 和 $T_i=T_i(X)$ 取值在同一交换群，$1\le i\le p$。只要求
$$
                  H(U)=u\le k,\quad H(U+T_i)\le k,\quad
                  I(U;X)=\eta .
$$
增量 $T_i$ 可以完全相关。对整数 $d\ge1$ 定义
$$
                  B_d=u+d(k-u)+d\lceil\log_2 d\rceil\,\eta .
$$
取正整数 $m$ 及 $b_1,\ldots,b_p$，令 $n=m\sum b_i$。

**引理。** 可扩充概率空间，取一个给定 $U$ 后与 $X$ 独立的群值随机量 $N$，使
$$
 \begin{aligned}
 H(N\mid U)&\le B_n,\\
 H\left(N+\sum_i l_iT_i\ \middle|\ U\right)-H(N\mid U)
       &\le \left(\sum_i l_i\right)B_m/m
        \qquad(0\le l_i\le b_i,\ l_i\in\mathbb Z).                 \tag{1}
 \end{aligned}
$$
每个式子中的 $T_i$ 来自**同一个**原样本 $X$。所有系数选法用同一个 $N$。若 $k-u+\eta=o(k)$，固定 $p,b_i$，可让 $m$ 缓慢趋于无穷，使 $B_n\le k+o(k)$，$B_m/m=o(k)$。

## 2　先控来自不同样本的和

给定 $U$，按 $X\mid U$ 独立抽取若干副本，也与原样本条件独立。每份只取一个指定的 $T_i$。任取其中 $d$ 份，记这些增量的和为 $S$。证明
$$
                      H(U+S)\le B_d.                                \tag{2}
$$
把副本分成两组，和记为 $L,R$。$U+L+R$ 既是 $(U+L,R)$ 的函数，也是 $(U+R,L)$ 的函数。两张列表合起来恢复 $(U,L,R)$。由熵的次模性和 $L,R$ 给定 $U$ 后独立，
$$
 \begin{aligned}
 H(U+L+R)
 &\le H(U+L,R)+H(U+R,L)-H(U,L,R)\\
 &\le H(U+L)+H(U+R)-u+I(U;L)+I(U;R).
 \end{aligned}                                                       \tag{3}
$$
若左组用 $a$ 份，则 $I(U;L)\le a\eta$。确实，先把 $L$ 换成该组所有副本，联合熵用次可加性，给定 $U$ 的联合熵直接相加。右组同理。

在一棵尽量等分的二叉树上用 (3)。每个叶子代价至多 $k$，每个内部结点扣去 $u$，另付其叶数乘 $\eta$。每片叶子至多付 $\lceil\log_2 d\rceil$ 次，得 (2)。特别地 $H(S\mid U)=H(U+S\mid U)\le B_d$。

## 3　再把同一份样本放回去

为每个 $i$ 做 $b_i$ 个独立块，每块有 $m$ 个副本，独立性均以 $U$ 为条件。块内求 $T_i$ 之和，记作 $S_{ij}$。取 $N=\sum_{i,j}S_{ij}$，第一条界由 (2) 给出。

给定 $U$，同分布独立增量逐个相加，和的熵的相邻差不增。写 $S_t$ 为前 $t$ 项的和，$Y$ 为新的一项，则
$$
 H(S_t+Y\mid U)-H(S_t\mid U)=I(Y;S_t+Y\mid U).
$$
再加一项条件独立的噪声，只会降低右边。故第 $m+1$ 步的增量至多是前 $m$ 步的平均，至多 $B_m/m$。

每个 $i$ 选 $l_i$ 个块，各加上**原样本**的 $T_i(X)$。变化后的块给定 $(U,X)$ 仍独立，条件熵之和与原先给定 $U$ 的块熵之和相同。把全部变化后的块记为 $J$，由条件次可加性，
$$
 I(X;J\mid U)
 \le\sum_{i,j} I(X;J_{ij}\mid U)
 \le\left(\sum_i l_i\right)B_m/m .
$$
把 $J$ 求和，所得条件互信息只会变小。由于 $N$ 给定 $U$ 后与 $X$ 独立，这个条件互信息恰是 (1) 左边。证明完毕。

这里没有把 $T_i(X)$ 直接换成彼此独立的量。那样会改变待估计的和的分布。分块用于构造额外的 $N$，最后求和的线性式保持原联合律。

---

<a id="english"></a>

# Resampling in blocks after one reading bounds sums of dependent increments

## 1　One random variable for all the linear forms

Conditional resampling appears in [689](689_an_entropy_bound_for_correlated_increments_on_the_same_anchor.md#english) for twice the anchor and in [1710](1710_an_entropy_bound_for_the_opposite_translation_from_seven_pairs_of_sums.md#english) for a reverse difference. Here the same sum handles several lists of nonnegative integer coefficients. [2061](2061_choosing_the_length_of_mixed_resampling_blocks_by_entropy_growth.md#english) mixes the types to select a length.

Let $U,X$ have finite support. Take $U$ and $T_i=T_i(X)$ in the same abelian group, $1\le i\le p$. Assume only
$$
                  H(U)=u\le k,\quad H(U+T_i)\le k,\quad
                  I(U;X)=\eta .
$$
The increments $T_i$ may be fully dependent. For integers $d\ge1$ put
$$
                  B_d=u+d(k-u)+d\lceil\log_2 d\rceil\,\eta .
$$
Fix positive integers $m,b_1,\ldots,b_p$ and put $n=m\sum b_i$.

**Lemma.** On an extension of the probability space there is a group-valued $N$, independent of $X$ given $U$, such that
$$
 \begin{aligned}
 H(N\mid U)&\le B_n,\\
 H\left(N+\sum_i l_iT_i\ \middle|\ U\right)-H(N\mid U)
       &\le \left(\sum_i l_i\right)B_m/m
        \qquad(0\le l_i\le b_i,\ l_i\in\mathbb Z).                 \tag{1}
 \end{aligned}
$$
All $T_i$ in any one linear form come from the **same** original sample $X$. All choices of coefficients use the same $N$. For $k-u+\eta=o(k)$ and fixed $p,b_i$, take $m$ tending to infinity slowly enough that $B_n\le k+o(k)$ and $B_m/m=o(k)$.

## 2　Sums from different samples

Given $U$, draw independent copies from $X\mid U$, independently of the original sample as well. Use one prescribed $T_i$ from each copy. For a sum $S$ over any $d$ copies we claim
$$
                         H(U+S)\le B_d.                             \tag{2}
$$
Split the copies into two groups with sums $L,R$. Both $(U+L,R)$ and $(U+R,L)$ determine $U+L+R$. Together they determine $(U,L,R)$. Submodularity and conditional independence of $L,R$ given $U$ give
$$
 \begin{aligned}
 H(U+L+R)
 &\le H(U+L,R)+H(U+R,L)-H(U,L,R)\\
 &\le H(U+L)+H(U+R)-u+I(U;L)+I(U;R).
 \end{aligned}                                                       \tag{3}
$$
If the left group uses $a$ copies then $I(U;L)\le a\eta$. First replace $L$ by all the copies in its group. Apply subadditivity to joint entropy and add the conditional entropies given $U$. The right group has the same bound with its own size.

Apply (3) on a binary tree with splits as equal as possible. Each leaf costs at most $k$. Each internal node subtracts $u$ and adds its number of leaves times $\eta$. Each leaf pays this surcharge at most $\lceil\log_2 d\rceil$ times. This proves (2) and $H(S\mid U)=H(U+S\mid U)\le B_d$.

## 3　Putting back the original sample

For each $i$ make $b_i$ blocks of $m$ copies, all independent given $U$. Sum the $T_i$ within each block to get $S_{ij}$. Put $N=\sum_{i,j} S_{ij}$. The first bound follows from (2).

For independent identically distributed increments given $U$, the successive gains in conditional entropy of their sum are nonincreasing. For the sum $S_t$ of the first $t$ increments and a fresh one $Y$,
$$
 H(S_t+Y\mid U)-H(S_t\mid U)=I(Y;S_t+Y\mid U).
$$
Adding independent noise conditionally can only decrease the right side. Thus the gain at step $m+1$ is bounded by the average of the first $m$ gains, at most $B_m/m$.

For each $i$ select $l_i$ blocks and add $T_i(X)$ from the **original sample** to each. The modified blocks are independent given $(U,X)$. The sum of their conditional entropies is the sum of the original block entropies given $U$. Write $J$ for the complete list of modified blocks. Conditional subadditivity gives
$$
 I(X;J\mid U)
 \le\sum_{i,j} I(X;J_{ij}\mid U)
 \le\left(\sum_i l_i\right)B_m/m .
$$
Summing the blocks can only decrease this conditional mutual information. Since $N$ is independent of $X$ given $U$, the information of the sum is exactly the left side of (1). This proves the lemma.

Replacing the original increments with independent draws would change the law of the target sum. The blocks construct an extra $N$ while keeping the joint law in the linear form intact.
