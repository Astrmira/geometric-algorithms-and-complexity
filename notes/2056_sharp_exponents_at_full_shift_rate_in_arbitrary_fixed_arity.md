# 2056　平移数与取值数同幂时，四列的最优指数为 $9/4$

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [四列用途](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#main) · [整数常数界](2054_the_sharp_order_for_four_columns_with_few_extra_values.md#main) · [分组重抽](2055_resampling_in_blocks_to_control_dependent_increments.md#main) · [有限核验](../experiments/handbook_20261223/dense_shifts_and_conditional_block_sums.py) · [English proof](#english)

<a id="main"></a>

## 1　四列

[690](690_the_seven_fourths_exponent_for_four_translated_positions.md#main) 已得到固定正比例时的 $7/4$ 主幂。这里允许 $K/M$ 以次幂增长，并对任意固定整数系数给出两种精确主幂。共用取值集的常数倍结果见 [2060](2060_sharp_dense_shift_counts_with_reused_alphabets.md#main)，定量误差的进一步改进见 [2061](2061_choosing_the_length_of_mixed_resampling_blocks_by_entropy_growth.md#main)。

沿用 [2054](2054_the_sharp_order_for_four_columns_with_few_extra_values.md#main) 的记号，取 $M\to\infty$。在所有满足
$\log K/\log M\to1$ 的表中，
$$
 \boxed{\quad S\le M^{7/4+o(1)},\qquad
             \frac{4\log K-\log S}{\log M}\ge\frac94-o(1).\quad}       \tag{1}
$$
这两个指数同时可达，甚至可要求 $K/M\to1$。比如在 2054 中取 $s=\lfloor M/\log M\rfloor$。这里对所有这样的表给上界，并允许在这个范围内选择达到指数的序列。没有要求每一条预先给定的 $K(M)$ 都可达到，特别地 $K=M$ 时整数表最多只有 $M$ 条。

上界适用于任意交换群。对有限支撑联合律，记
$$
 X=(A,B,C,Z),\quad F=B+C+Z-A,\quad U=A-V,\quad
 h=H(V\mid X),\quad u=H(U),\quad \eta=u-h.
$$
设 $H(X_i),H(X_i-V)\le k$。用 [2055](2055_resampling_in_blocks_to_control_dependent_increments.md#main) 的 $B_d$。对每个整数 $m\ge1$ 有
$$
  \boxed{\quad 4H(F)\le4\eta+\sum_i H(X_i\mid U)+3B_{6m}
                       +15 B_m/m .\quad}                              \tag{2}
$$
这里没有单射假设。套用于表时，每条只留 $M$ 个平移，均匀抽记录，再在其中均匀抽平移。此时 $H(F)=\log S,\ k=\log K,\ h=\log M$。由于 $(k-u)+\eta=k-h=o(k)$，(2) 推出 (1)。若 $\rho=(k-h)/k$ 为小正数，取 $m$ 与 $(\rho\log(2/\rho))^{-1/2}$ 同阶，得到
$H(F)\le7k/4+O(k\sqrt{\rho\log(2/\rho)})$。$\rho=0$ 时令 $m\to\infty$。

## 2　让四列都读到同一部分信息

令 $T_i=X_i-A$，$i=1,2,3$，于是 $U+T_i=X_i-V$。在 2055 中取三个 $b_i=2$，得 $N$。写 $e=B_m/m$，置
$$
            J=2A-N,\qquad l=I(X;J\mid U)=H(J\mid U)-H(N\mid U).
$$
两种计数分别给出
$$
 \begin{aligned}
 H(F\mid U)&\le l+B_{6m}+3e,\\
 H(F\mid U)&\le \sum_i H(X_i\mid U)-3l+6e.                          \tag{3}
 \end{aligned}
$$
第一行由 $I(F;J\mid U)\le l$ 和
$F-J=N+T_1+T_2+T_3$ 得到。第二行的关键是每个正号列都满足
$$
 H(J\mid U,X_i)\le H(N+2T_i\mid U)\le H(N\mid U)+2e .
$$
因为 $2X_i-J=N+2T_i$。在 $A$ 处误差为零。因此 $I(J;X_i\mid U)\ge l-2e$，在 $A$ 处恰为 $l$。代入
$H(F\mid U)\le H(X\mid U)=l+H(X\mid U,J)\le l+\sum_i H(X_i\mid U,J)$
即得第二行。第一行乘三再加第二行，最后用 $I(F;U)\le\eta$ 得 (2)。

## 3　任意固定整数系数

令 $r\ge2$ 固定，$X_0,\ldots,X_{r-1}$ 为原位，仍要求 $H(X_i),H(X_i-V)\le k$ 且 $k-H(V\mid X)=o(k)$。取固定非零整数 $\alpha_i$，
$F=\sum_i\alpha_i X_i$，$c=\sum_i\alpha_i$。则
$$
 H(F)\le
 \begin{cases}
  (2-1/r)k+o(k),&c\ne0,\\
  k+o(k),&c=0 .
 \end{cases}                                                        \tag{4}
$$
同时反号可设 $c\ge0$。取 $U=X_0-V$，$T_i=X_i-X_0$，$i>0$，记
$p_i=\max(\alpha_i,0)$，$q_i=\max(-\alpha_i,0)$。选 2055 中的 $b_i=\max(1,p_i,c+q_i)$，令 $m$ 缓慢增大，取
$$
                  J=cX_0-\sum_{i>0}q_i T_i-N .
$$
于是 $F-J=N+\sum_{i>0}p_iT_i$，而 $cX_j-J=N+cT_j+\sum_{i>0}q_i T_i$，其中 $T_0=0$。两式都用非负系数。故 $l=I(X;J\mid U)$ 满足
$$
    H(F\mid U)\le l+k+o(k),\qquad
    H(F\mid U)\le rk-(r-1)l+o(k).
$$
消去 $l$ 得第一项。若 $c=0$，第二个差式直接给 $H(J\mid U)\le H(N\mid U)+o(k)$，故 $l=o(k)$。由于 $I(F;U)=o(k)$，(4) 成立。

两项在整数上都锋利。取 $L$ 为各 $|\alpha_i|$ 的公倍数，
$d=\lfloor(M/(L\log M))^{1/r}\rfloor$，$J_0=3Ld^r$。取独立数字 $0\le a_i<d$，
$$
  X_i=J_0t+(L/\alpha_i)d^i a_i,\qquad V=J_0t+j,\quad0\le j<M .
$$
$c\ne0$ 时令 $0\le t<\lfloor M/d\rfloor$，$c=0$ 时只取 $t=0$。各原位至多 $M$ 个值，各移后位至多 $M+Ld^r$ 个值。$F=cJ_0t+L\sum d^i a_i$ 区分记录，记录数分别为 $M^{2-1/r+o(1)}$ 和 $M^{1+o(1)}$。

(1) 表明 [1742](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#main) 中想得到小于 $2$ 的分母指数，就必须避开满平移率。四列的**不加限制**下确界及平面弱网本身的主幂尚未由此确定。

---

<a id="english"></a>

# Sharp exponents at full shift rate and the value nine quarters for four positions

## 1　Four positions

[690](690_the_seven_fourths_exponent_for_four_translated_positions.md#english) already gives the exponent $7/4$ for fixed positive ratios. Here $K/M$ may grow at a subpower rate, and we determine both exponents for arbitrary fixed integer coefficients. See [2060](2060_sharp_dense_shift_counts_with_reused_alphabets.md#english) for constant factors with reused alphabets and [2061](2061_choosing_the_length_of_mixed_resampling_blocks_by_entropy_growth.md#english) for a smaller error.

Use the notation of [2054](2054_the_sharp_order_for_four_columns_with_few_extra_values.md#english) with $M\to\infty$. For every sequence of tables satisfying $\log K/\log M\to1$,
$$
 \boxed{\quad S\le M^{7/4+o(1)},\qquad
             \frac{4\log K-\log S}{\log M}\ge\frac94-o(1).\quad}       \tag{1}
$$
Both exponents are attained along one sequence, even with $K/M\to1$. Take $s=\lfloor M/\log M\rfloor$ in 2054. Attainment concerns the class as a whole. For prescribed $K=M$, for instance, integer tables have at most $M$ records.

The upper bound applies to every abelian group. For a finite joint law write
$$
 X=(A,B,C,Z),\quad F=B+C+Z-A,\quad U=A-V,\quad
 h=H(V\mid X),\quad u=H(U),\quad \eta=u-h.
$$
Assume $H(X_i),H(X_i-V)\le k$ and use $B_d$ from [2055](2055_resampling_in_blocks_to_control_dependent_increments.md#english). For every integer $m\ge1$,
$$
  \boxed{\quad 4H(F)\le4\eta+\sum_i H(X_i\mid U)+3B_{6m}
                       +15 B_m/m .\quad}                              \tag{2}
$$
No injectivity is needed for this inequality. In a table retain exactly $M$ shifts per record. Choose a uniform record, then a uniform shift in its list. Now $H(F)=\log S,\ k=\log K,\ h=\log M$. Since $(k-u)+\eta=k-h=o(k)$, (2) gives (1). If $\rho=(k-h)/k$ is small and positive, take $m$ of order $(\rho\log(2/\rho))^{-1/2}$ to get
$H(F)\le7k/4+O(k\sqrt{\rho\log(2/\rho)})$. For $\rho=0$ let $m\to\infty$.

## 2　Accounting for the information shared by the four slots

Put $T_i=X_i-A$ for $i=1,2,3$, so $U+T_i=X_i-V$. Apply 2055 with $b_i=2$ for each of the three slots to obtain $N$. Write $e=B_m/m$ and put
$$
            J=2A-N,\qquad l=I(X;J\mid U)=H(J\mid U)-H(N\mid U).
$$
We have
$$
 \begin{aligned}
 H(F\mid U)&\le l+B_{6m}+3e,\\
 H(F\mid U)&\le \sum_i H(X_i\mid U)-3l+6e.                          \tag{3}
 \end{aligned}
$$
For the first line use $I(F;J\mid U)\le l$ and $F-J=N+T_1+T_2+T_3$. For the second line each positive slot satisfies
$$
 H(J\mid U,X_i)\le H(N+2T_i\mid U)\le H(N\mid U)+2e
$$
because $2X_i-J=N+2T_i$. At $A$ the error is zero. Hence $I(J;X_i\mid U)\ge l-2e$, with equality to $l$ at $A$. Substitute into
$H(F\mid U)\le H(X\mid U)=l+H(X\mid U,J)\le l+\sum_i H(X_i\mid U,J)$.
Add three times the first line to the second and use $I(F;U)\le\eta$ to obtain (2).

## 3　Arbitrary fixed integer coefficients

Fix $r\ge2$. Assume $H(X_i),H(X_i-V)\le k$ for the original slots $X_0,\ldots,X_{r-1}$ and $k-H(V\mid X)=o(k)$. For fixed nonzero integers $\alpha_i$, let $F=\sum_i\alpha_i X_i$ and $c=\sum_i\alpha_i$. Then
$$
 H(F)\le
 \begin{cases}
  (2-1/r)k+o(k),&c\ne0,\\
  k+o(k),&c=0 .
 \end{cases}                                                        \tag{4}
$$
Change all signs if needed to have $c\ge0$. Put $U=X_0-V$, $T_i=X_i-X_0$ for $i>0$, $p_i=\max(\alpha_i,0)$ and $q_i=\max(-\alpha_i,0)$. Choose $b_i=\max(1,p_i,c+q_i)$ in 2055, let $m$ increase slowly and take
$$
                  J=cX_0-\sum_{i>0}q_i T_i-N .
$$
Now $F-J=N+\sum_{i>0}p_i T_i$ and $cX_j-J=N+cT_j+\sum_{i>0}q_i T_i$ with $T_0=0$. Both use nonnegative coefficients. With $l=I(X;J\mid U)$ we obtain
$$
    H(F\mid U)\le l+k+o(k),\qquad
    H(F\mid U)\le rk-(r-1)l+o(k).
$$
Eliminate $l$ for the first case. If $c=0$, the second difference directly gives $H(J\mid U)\le H(N\mid U)+o(k)$, hence $l=o(k)$. Since $I(F;U)=o(k)$ this proves (4).

Both bounds are sharp over the integers. Let $L$ be a common multiple of the $|\alpha_i|$, $d=\lfloor(M/(L\log M))^{1/r}\rfloor$ and $J_0=3Ld^r$. Use independent digits $0\le a_i<d$ and let
$$
  X_i=J_0t+(L/\alpha_i)d^i a_i,\qquad V=J_0t+j,\quad0\le j<M .
$$
For $c\ne0$ take $0\le t<\lfloor M/d\rfloor$. For $c=0$ take only $t=0$. Each original alphabet has size at most $M$, each translated one at most $M+Ld^r$. The value $F=cJ_0t+L\sum d^i a_i$ identifies the record. The two record counts are $M^{2-1/r+o(1)}$ and $M^{1+o(1)}$.

By (1), a denominator exponent below $2$ in [1742](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#english) requires avoiding full shift rate. The unrestricted four-position infimum and the main exponent for planar weak nets remain open here.
