# 690　四个位置共同平移时的 $7/4$ 指数

2026-12-19 · [English proof](#english) · [相关增量的熵](689_an_entropy_bound_for_correlated_increments_on_the_same_anchor.md#main) · [递归取点](686_uniform_interval_counts_and_coverage_through_every_time_scale.md#digits) · [平面下界](688_recursive_improvement_for_planar_weak_nets_and_piercing.md#main)

<a id="main"></a>

## 1　一个独立的加法问题

取 $s=2$ 或 $4$。给定实数集 $I_1,\ldots,I_s$，每个至多有 $n$ 个元素。只考虑 $x_i\in I_i$ 且
$$
                \left|\bigcap_{i=1}^s(I_i-x_i)\right|\ge\delta n
                            \qquad (0<\delta<1) .                 \tag{1}
$$
也就是说，至少 $\delta n$ 个不同位移能让这些位置同时留在各自允许的集合中。记
$$
            F_2=x_1+x_2,\qquad F_4=-x_1+x_2+x_3+x_4 .
$$
对固定 $\delta$，在所有这样的集合上取 $F_s$ 不同值数目的最大值 $A_s(n,\delta)$。

**定理 1。** 当 $n\to\infty$ 时，
$$
          \Omega_\delta(n^{\,2-1/s})\ \le A_s(n,\delta)
                    \le n^{\,2-1/s+O_\delta(1/\log\log n)}.       \tag{2}
$$
下界所有集合可以取同一个整数集。上界不限制数值跨度，也不要求可用位移成段。特别地，四个位置的首项指数为 $7/4$。式 (2) 尚未确定乘法误差。

<a id="upper"></a>

## 2　同一个位移提供的两个上界

每个出现的值选一条代表，均匀随机取其中一条 $V=(X_1,\ldots,X_s)$。由 $V$ 确定的 $F_s$ 也能确定 $V$。给定 $V$，令 $T$ 在 (1) 的共同位移中均匀取值。置
$$
    h=\log_2 n,\qquad c=\log_2(1/\delta),\qquad
               u=H(V),\quad t=H(T).
$$
则 $H(T\mid V)\ge h-c$。所有 $X_i$ 和 $X_i+T$ 的熵至多 $h$。

取 $B=X_1+T$，$D_i=X_i-X_1$（$2\le i\le s$）。$H(B\mid V)=H(T\mid V)$，$B+D_i=X_i+T$。两种符号都满足
$$
                F_s+2T=2B+\sum_{i=2}^sD_i .
$$
[689 引理 1](689_an_entropy_bound_for_correlated_increments_on_the_same_anchor.md#main) 给出 $H(F_s+2T)\le h+O_\delta(h/\log h)$。故
$$
 \begin{aligned}
        H(V\mid T)&=H(F_s+2T\mid T)\le h+O_\delta(h/\log h),\\
                 u&\le t+O_\delta(h/\log h).
 \end{aligned}                                                     \tag{3}
$$
另一方面，每个坐标单独使用位移，得
$$
    H(X_i\mid T)=H(X_i,X_i+T)-t\le 2h-t .
$$
于是
$$
                 u\le t-h+c+s(2h-t)=(2s-1)h-(s-1)t+c .           \tag{4}
$$
以权重 $(s-1)/s,1/s$ 合并 (3)、(4) 即得上界。

**近等号的必要条件。** 若 $u\ge (2-1/s-o(1))h$，则 $t=(2-1/s+o(1))h$，$H(V\mid T)=(1+o(1))h$，并且
$$
 \begin{aligned}
  H(X_i\mid T)&=(1/s+o(1))h,\\
  H(X_i,X_i+T)&=(2-o(1))h,\\
  \sum_i H(X_i\mid T)-H(V\mid T)&=o(h).
 \end{aligned}
$$
这是因为 (3)、(4) 及 (4) 中固定个数的非负亏损都至多差 $o(h)$。最后一式只是条件熵亏损的量级，未推出全变差距离趋于零。

<a id="lower"></a>

## 3　一个区间和许多分离的小组

取 $\lambda=(1-\delta)/8$，$m=\lfloor(\lambda n)^{1/s}\rfloor$，$W=m^s$，$k=\lfloor\lambda n/(s m)\rfloor$。公共集合先放整数区间 $[0,\lceil\delta n\rceil+2W)$。对 $1\le r\le k$ 取 $P_r=10rn$。设 $\sigma_i$ 是 $F_s$ 中 $x_i$ 的符号。在公共集合内加入
$$
              P_r+\sigma_i a_i m^{i-1}
        \qquad (1\le i\le s,\ 0\le a_i<m,\ a_i\in\mathbb Z).
$$
总元素数至多 $\lceil\delta n\rceil+2W+ksm\le n$，对充分大的 $n$ 成立。固定同一个 $r$ 任取各位。位移 $-P_r+W+j$、$0\le j<\lceil\delta n\rceil$ 全部可用，因移动后各位置均在首区间内。输出
$$
                          2P_r+\sum_i a_i m^{i-1}
$$
无碰撞。因此值数至少 $kW=\Omega_\delta(n^{2-1/s})$。

<a id="scope"></a>

## 4　对非等距构造意味着什么

将 686 的时刻表参数记为 $L$。四个指数 $a,b,c,z$ 均在同一套 $O(L)$ 个位置内，因为最上段的预留区包含未移位的零位置。每条记录有至少 $4L$ 个不同的自由位。以其中任一位的位置作共同位移，四个位置都在允许集合中。因此该构造满足 (1) 的固定比例条件。

若仍用 $h^4$ 个粗指标，在每组中以 $O(L)$ 个位置、$\Omega(L)$ 个共同位移和互异的 $F_4$ 分开记录，则每组至多 $L^{7/4+o(1)}$ 条。[685](685_two_injective_height_indices_from_recursive_binary_positions.md#size) 已达此指数。当 $L\asymp\log h$ 且 $\log R\asymp hL$ 时，总方向数上限为
$$
             \frac{(\log R)^4}{(\log\log R)^{9/4-o(1)}} .
$$
这解释了 [688](688_recursive_improvement_for_planar_weak_nets_and_piercing.md#main) 的二重对数幂次。此处控制的是具有这些性质的记录数。短区间条件、平方项、第二编号及横截数均没有从 (1) 单独推出。定理 1 的下界例也只解决本篇的加法计数问题。

[整数幂复算](../experiments/verify_translated_positions.py)用有理数比较熵不等式，覆盖 456 项二倍差、1,199 项独立增量、35 张含 4,188 个样本的条件熵表，以及下界构造中 26,384 个二位置值和 48,787 个四位置值。这些是有限实例检查。

<a id="english"></a>

## English proof

Let $s=2$ or $4$. Take sets $I_i\subset\mathbb R$ of size at most $n$ and tuples $x_i\in I_i$ with at least $\delta n$ common translations, meaning $|\bigcap_i(I_i-x_i)|\ge\delta n$ for fixed $0<\delta<1$. Let $A_s(n,\delta)$ be the maximum number of distinct values of $F_2=x_1+x_2$ or $F_4=-x_1+x_2+x_3+x_4$, respectively. Then
$$
 \Omega_\delta(n^{2-1/s})\ \le A_s(n,\delta)
                     \le n^{2-1/s+O_\delta(1/\log\log n)} .
$$
The lower examples use a single integer set for all coordinates. The upper bound has no span or interval hypothesis.

Choose one representative per value and let $V=(X_1,\ldots,X_s)$ be uniform on them. Given $V$, take $T$ uniform among its common translations. Set $h=\log_2 n$, $c=\log_2(1/\delta)$, $u=H(V)$ and $t=H(T)$. Thus $H(T\mid V)\ge h-c$ while all $X_i$ and $X_i+T$ have entropy at most $h$.

With $B=X_1+T$ and $D_i=X_i-X_1$ for $2\le i\le s$, $H(B\mid V)=H(T\mid V)$, $B+D_i=X_i+T$ and in both cases $F_s+2T=2B+\sum_{i=2}^sD_i$. Apply [689](689_an_entropy_bound_for_correlated_increments_on_the_same_anchor.md#english). Since $F_s$ identifies $V$,
$$
       H(V\mid T)=H(F_s+2T\mid T)\le h+O_\delta(h/\log h),
                      \qquad u\le t+O_\delta(h/\log h).
$$
Also $H(X_i\mid T)=H(X_i,X_i+T)-t\le2h-t$. Consequently
$$
             u\le t-h+c+s(2h-t)=(2s-1)h-(s-1)t+c .
$$
Weight the two bounds for $u$ by $(s-1)/s,1/s$ to prove the upper bound.

If $u\ge(2-1/s-o(1))h$, then $t=(2-1/s+o(1))h$, $H(V\mid T)=(1+o(1))h$, $H(X_i\mid T)=(1/s+o(1))h$ and $H(X_i,X_i+T)=(2-o(1))h$. Moreover $\sum_i H(X_i\mid T)-H(V\mid T)=o(h)$. Each nonnegative loss in the argument is $o(h)$. This conditional entropy estimate alone gives no vanishing total variation bound.

For the lower bound take $\lambda=(1-\delta)/8$, $m=\lfloor(\lambda n)^{1/s}\rfloor$, $W=m^s$, $k=\lfloor\lambda n/(s m)\rfloor$. Include the integers of $[0,\lceil\delta n\rceil+2W)$ in the common set. For $P_r=10rn$, $1\le r\le k$, add $P_r+\sigma_i a_i m^{i-1}$ for each position $i$ with sign $\sigma_i$ in $F_s$ and each integer $0\le a_i<m$. The size is at most $\lceil\delta n\rceil+2W+ksm\le n$ for large $n$. At fixed $r$ the translations $-P_r+W+j$ for $0\le j<\lceil\delta n\rceil$ all work, sending the positions into the initial interval. The outputs $2P_r+\sum_i a_i m^{i-1}$ are distinct, giving $kW=\Omega_\delta(n^{2-1/s})$.

Write $L$ for the parameter of [686](686_uniform_interval_counts_and_coverage_through_every_time_scale.md#english). The exponents $a,b,c,z$ belong to the common set of $O(L)$ positions since the highest reservation includes unshifted position zero. Each of the at least $4L$ free time bits gives a common translation. With $h^4$ coarse groups and injective $F_4$ in each, these hypotheses permit at most $L^{7/4+o(1)}$ records per group, attained in exponent by [685](685_two_injective_height_indices_from_recursive_binary_positions.md#english). When $L\asymp\log h$ and $\log R\asymp hL$ this bounds the direction count by $(\log R)^4/(\log\log R)^{9/4-o(1)}$. This explains the double-logarithm exponent of [688](688_recursive_improvement_for_planar_weak_nets_and_piercing.md#english) within the specified model. The additive counting theorem alone does not supply the short-interval bound, square terms, second index or a piercing theorem.

[Finite checks](../experiments/verify_translated_positions.py) compare entropy inequalities using exact integer powers of rational numbers after clearing sample denominators. They cover 456 dilated differences, 1,199 independent increments, 35 conditional tables with 4,188 samples and 26,384 two-position and 48,787 four-position values in the lower construction.
