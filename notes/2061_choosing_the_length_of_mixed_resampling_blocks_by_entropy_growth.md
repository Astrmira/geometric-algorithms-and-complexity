# 2061　混合各列的重抽和，按熵增量选择长度

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [共同锚点](689_an_entropy_bound_for_correlated_increments_on_the_same_anchor.md#main) · [固定比例的四位置](690_the_seven_fourths_exponent_for_four_translated_positions.md#main) · [反向增量](1710_an_entropy_bound_for_the_opposite_translation_from_seven_pairs_of_sums.md#main) · [分组引理](2055_resampling_in_blocks_to_control_dependent_increments.md#main) · [读数扣除](2056_sharp_exponents_at_full_shift_rate_in_arbitrary_fixed_arity.md#main) · [有限核验](../experiments/handbook_20261223/reused_alphabets_and_mixed_resampling.py) · [English proof](#english)

<a id="main"></a>

## 1　把误差降至接近一次

在 [2056 第 3 节](2056_sharp_exponents_at_full_shift_rate_in_arbitrary_fixed_arity.md#main) 的记号下，固定非零整数 $\alpha_0,\ldots,\alpha_{r-1}$，
$c=\sum_i\alpha_i,\ F=\sum_i\alpha_i X_i$，并设
$H(X_i),H(X_i-V)\le k$。写 $\delta=k-H(V\mid X)$。

**定理。** 当 $0<\delta\le k$ 时，
$$
 H(F)\le
 \begin{cases}
  (2-1/r)k,&c\ne0,\\
  k,&c=0
 \end{cases}
 \quad +\ C_\alpha \delta\,
       \exp\!\left(C_\alpha\sqrt{\log(2k/\delta)}\right) .             \tag{1}
$$
$\delta=0$ 时删去误差项。对任意固定比例 $M/K\in(0,1)$ 的四列整数表，这给出
$$
                \log S\le \tfrac74\log K+
                         \exp(O(\sqrt{\log\log K})).
$$
这里的常数可依赖比例。[690](690_the_seven_fourths_exponent_for_four_translated_positions.md#main) 已给出同一主幂，误差为 $O(\log K/\log\log K)$。在 [2060](2060_sharp_dense_shift_counts_with_reused_alphabets.md#main) 的共用值集且比例足够接近一的范围内，直接计数更强。

## 2　每一批同时抽所有类型

沿用 [2055](2055_resampling_in_blocks_to_control_dependent_increments.md#main) 的 $U=X_0-V,\ u=H(U),\ T_i=X_i-X_0$，$1\le i\le p=r-1$。于是 $k-u+I(U;X)=\delta$。给定 $U$，每批为每个 $i$ 各取一份新的 $X\mid U$，只保留对应 $T_i$，所有副本条件独立。令 $S_m$ 为 $m$ 批的总和，置
$$
       a(m)=H(S_m\mid U),\qquad e(m)=a(m+1)-a(m).
$$
由 2055 式 (2) 和条件独立加法的熵增量单调性，
$$
 a(0)=0,\quad e(m)\ge e(m+1)\ge0,\quad
 a(m)\le k+pm(1+\lceil\log_2(pm)\rceil)\delta\quad(m\ge1).           \tag{2}
$$

固定正整数 $b_i$，$b=\sum_i b_i$。取 $b$ 个独立的 $S_m$ 块，给定 $U$ 也与原样本 $X$ 独立，记其和为 $N$。则 $H(N\mid U)=a(bm)$。每个块若加原样本的一项 $T_i$，条件熵增量至多 $e(m)$，因为还可补上其他类型的条件独立新项，形成完整的一批。按 2055 最后一步对改动后的块列表计互信息，得
$$
 H\left(N+\sum_i l_iT_i\ \middle|\ U\right)
                  \le a(bm)+\sum_i l_i e(m),\qquad 0\le l_i\le b_i.     \tag{3}
$$
$l_i$ 为整数。混合各类使所有误差都能用同一个序列 $a$ 表达。

## 3　长度选择

固定 $C\ge1$。存在正整数 $m$ 使
$$
       a(bm)+C e(m)\le k+
       O_{b,p,C}\!\left(\delta\exp(C'\sqrt{\log(2k/\delta)})\right).
                                                                         \tag{4}
$$
事实上令 $R=b+1,\ m_j=R^j$，对 $0\le j\le J$ 以
$$
 K_*=k+pbm_J(1+\lceil\log_2(pbm_J)\rceil)\delta,\qquad
 D_j=K_*-a(bm_j)\ge0
$$
统一记剩余量。由 (2)，
$$
 e(m_j)\le \frac{a(m_j)-a(bm_{j-1})}{m_j-bm_{j-1}}
                \le D_{j-1}/R^{j-1}\qquad(1\le j\le J).
$$
若每个 $j=1,\ldots,J$ 都有 $a(bm_j)+C e(m_j)>K_*+\delta$，则
$D_j+\delta<C D_{j-1}/R^{j-1}$，从而
$$
                 \delta<C^J R^{-J(J-1)/2} K_* .
$$
取 $J=\lceil C_0\sqrt{\log(2k/\delta)}\rceil$，常数 $C_0$ 足够大。这与上式矛盾，因为
$\log(K_*/\delta)\le\log(2k/\delta)+O_{p,b}(J+1)$。于是某个 $m_j$ 满足 (4)。

## 4　代回原位

如 2056，反号后设 $c\ge0$，记 $q_i=\max(0,-\alpha_i),\ p_i=\max(0,\alpha_i)$。取
$b_i=\max(1,p_i,c+q_i)$，$J'=c X_0-\sum_{i>0}q_iT_i-N$，$l=I(X;J'\mid U)$。由 (3)，
$$
 \begin{aligned}
 H(F\mid U)&\le l+a(bm)+O_\alpha(e(m)),\\
 H(F\mid U)&\le rk-(r-1)l+O_\alpha(e(m)).
 \end{aligned}
$$
$c=0$ 时还有 $l=O_\alpha(e(m))$。消去 $l$，在 (4) 中取足够大的 $C=C(\alpha)$，再加 $I(F;U)\le\delta$ 即得 (1)。若 $\delta=0$，由 (2) 知 $a(m)\le k$，$e(m)\to0$，直接取极限即可。

---

<a id="english"></a>

# Choosing the length of mixed resampling blocks by entropy growth

## 1　An error almost linear in the entropy deficit

In the notation of [2056](2056_sharp_exponents_at_full_shift_rate_in_arbitrary_fixed_arity.md#english) fix nonzero integers $\alpha_0,\ldots,\alpha_{r-1}$, put $c=\sum_i\alpha_i$, $F=\sum_i\alpha_i X_i$ and assume $H(X_i),H(X_i-V)\le k$. Write $\delta=k-H(V\mid X)$.

**Theorem.** For $0<\delta\le k$,
$$
 H(F)\le
 \begin{cases}
  (2-1/r)k,&c\ne0,\\
  k,&c=0
 \end{cases}
 \quad +\ C_\alpha \delta\,
       \exp\!\left(C_\alpha\sqrt{\log(2k/\delta)}\right) .             \tag{1}
$$
At $\delta=0$ omit the error. For integer tables with four positions and any fixed ratio $M/K\in(0,1)$ this gives
$$
                \log S\le \tfrac74\log K+
                         \exp(O(\sqrt{\log\log K})).
$$
The constant may depend on the ratio. [690](690_the_seven_fourths_exponent_for_four_translated_positions.md#english) already gives this leading exponent with error $O(\log K/\log\log K)$. For reused alphabets and ratios sufficiently close to one, the direct count in [2060](2060_sharp_dense_shift_counts_with_reused_alphabets.md#english) is stronger.

## 2　One draw of each type per batch

Use $U=X_0-V,\ u=H(U),\ T_i=X_i-X_0$ of [2055](2055_resampling_in_blocks_to_control_dependent_increments.md#english), with $1\le i\le p=r-1$. Thus $k-u+I(U;X)=\delta$. Given $U$, each batch takes one fresh draw from $X\mid U$ for each $i$, retaining only the corresponding $T_i$. All copies are conditionally independent. Let $S_m$ be the sum over $m$ batches and put
$$
       a(m)=H(S_m\mid U),\qquad e(m)=a(m+1)-a(m).
$$
By (2) of 2055 and monotonicity of the gains under conditionally independent addition,
$$
 a(0)=0,\quad e(m)\ge e(m+1)\ge0,\quad
 a(m)\le k+pm(1+\lceil\log_2(pm)\rceil)\delta\quad(m\ge1).           \tag{2}
$$

Fix positive integers $b_i$, $b=\sum_i b_i$. Take $b$ independent blocks with the law of $S_m$ given $U$, independent of the original $X$ under that conditioning. Write $N$ for their sum. Then $H(N\mid U)=a(bm)$. Adding one $T_i$ from the original sample to a block costs at most $e(m)$ in conditional entropy, since we can add fresh conditionally independent terms of the other types to complete a batch. As in the last step of 2055, count the mutual information of the modified block list. For integer $l_i$,
$$
 H\left(N+\sum_i l_iT_i\ \middle|\ U\right)
                  \le a(bm)+\sum_i l_i e(m),\qquad 0\le l_i\le b_i.     \tag{3}
$$
Mixing types in each block expresses every error using a single sequence $a$.

## 3　Choosing a length

For fixed $C\ge1$ some positive integer $m$ satisfies
$$
       a(bm)+C e(m)\le k+
       O_{b,p,C}\!\left(\delta\exp(C'\sqrt{\log(2k/\delta)})\right).
                                                                         \tag{4}
$$
Indeed take $R=b+1,\ m_j=R^j$ and for $0\le j\le J$ use
$$
 K_*=k+pbm_J(1+\lceil\log_2(pbm_J)\rceil)\delta,\qquad
 D_j=K_*-a(bm_j)\ge0.
$$
By (2),
$$
 e(m_j)\le \frac{a(m_j)-a(bm_{j-1})}{m_j-bm_{j-1}}
                \le D_{j-1}/R^{j-1}\qquad(1\le j\le J).
$$
If $a(bm_j)+C e(m_j)>K_*+\delta$ for all $j=1,\ldots,J$, then
$D_j+\delta<C D_{j-1}/R^{j-1}$ and hence
$$
                 \delta<C^J R^{-J(J-1)/2} K_* .
$$
Take $J=\lceil C_0\sqrt{\log(2k/\delta)}\rceil$ with a sufficiently large constant $C_0$. This is impossible because
$\log(K_*/\delta)\le\log(2k/\delta)+O_{p,b}(J+1)$. Some $m_j$ therefore satisfies (4).

## 4　Returning to the original slots

As in 2056, change signs to have $c\ge0$ and put $q_i=\max(0,-\alpha_i),\ p_i=\max(0,\alpha_i)$. Use
$b_i=\max(1,p_i,c+q_i)$, $J'=c X_0-\sum_{i>0}q_iT_i-N$ and $l=I(X;J'\mid U)$. By (3),
$$
 \begin{aligned}
 H(F\mid U)&\le l+a(bm)+O_\alpha(e(m)),\\
 H(F\mid U)&\le rk-(r-1)l+O_\alpha(e(m)).
 \end{aligned}
$$
For $c=0$ we also have $l=O_\alpha(e(m))$. Eliminate $l$, take $C=C(\alpha)$ sufficiently large in (4), then add $I(F;U)\le\delta$ to get (1). For $\delta=0$ use $a(m)\le k$ and $e(m)\to0$ from (2).
