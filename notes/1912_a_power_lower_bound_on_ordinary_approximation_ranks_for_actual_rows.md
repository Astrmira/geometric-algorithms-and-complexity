# 1912　假设平面弱网有超线性幂次，普通实矩阵秩必须有正幂增长

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [两套二进网格](1910_local_evaluation_ranks_from_real_chord_heights_with_two_shifted_grids.md#bound) · [带误差的投影](1911_projection_growth_for_pairs_with_approximately_equal_prefixes.md#main) · [幂次判据](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) · [有限核验](../experiments/handbook_20261223/projection_growth_and_stopped_readouts.py) · [English proof](#english)

<a id="main"></a>

## 1　允许按点另选近似空间

在 [1910 第 3 节](1910_local_evaluation_ranks_from_real_chord_heights_with_two_shifted_grids.md#power) 的情形下，固定 $a=q/(q-1)\ge3$，有 $m^{a+o(1)}$ 个标号及同量级行，行长、点度为 $m^{1+o(1)}$。对 [1910 第 1 节](1910_local_evaluation_ranks_from_real_chord_heights_with_two_shifted_grids.md#main) 所允许的实数读数使用该处的二进词。可以直接保留零一位，或逐行改写，要求词向量分量模至多一，每两份不同词在首次不同的位置相差至少 $\rho=m^{-o(1)}$，此前仍相等。允许复数。

固定正整数 $D>a+1$ 及实数 $\beta\ge0$，要求
$$
                         \beta D+(a+1)/D<1 .
$$
任取出现子表 $E$，给每个标号 $p$ 一个维数至多 $m^{\beta+o(1)}$ 的仿射空间，该点保留的全部词向量在逐项误差
$$
                       \epsilon\le m^{-(D+3)(a+1)}                 \tag{1}
$$
内可以落到该空间。这个空间、近似向量以及删去哪些出现都可逐点自行选择。

**定理。** 必有
$$
 \boxed{\quad |E|\le m^{a+1-\sigma+o(1)},\qquad
              \sigma=\frac{1-\beta D-(a+1)/D}{\,2-1/D\,}>0.\quad}    \tag{2}
$$
只需检验普通矩阵秩。精确实数矩阵的行秩上界可以直接作仿射维数上界。若要扣掉任意行公共向量，可先扣再应用结论，仍需满足模上界和分离条件。例如把一份任意的零一词从同行全部词中减去就始终合格。

当 $q=3/2$ 时，$a=3$。取 $D=8$，每个点的仿射维数至多 $m^{1/32+o(1)}$，逐项误差至多 $m^{-44}$，即有
$$
                           |E|\le m^{4-2/15+o(1)} .                 \tag{3}
$$
对任何固定 $\beta<1/16$ 均有正幂损失。因此在任何 $m^{4-o(1)}$ 次出现中，至少有 $m^{3-o(1)}$ 个点的上述近似维数达到 $m^{1/16-o(1)}$。这里允许指数有趋于零的余量。

<a id="proof"></a>

## 2　推导

按 [1910 第 2 节](1910_local_evaluation_ranks_from_real_chord_heights_with_two_shifted_grids.md#bound) 在 $E$ 内数前 $t$ 次使用和时间差，分成 $m^{o(1)}$ 档。只要 $1\le t\le m$，除去至多
$$
                         m^{a+o(1)}t+m^{a+1+o(1)}/t
$$
次出现后，其余至少一半配成对，每档每个点在一层至多用 $O(t)$ 次。每档只留被用为层的坐标，仿射近似空间也投影到这些坐标上，维数和误差均不增。

若某档有 $I$ 个端点，$I\le |E|\le m^{a+1+o(1)}$。在 [1911 式 (7)](1911_projection_growth_for_pairs_with_approximately_equal_prefixes.md#approx) 中 $n_p\le I$，故 (1) 使每个位置每个 $d\le D$ 的尾项均为 $o(1)$。二项式为 $m^{\beta d+o(1)}$ 以内，故 $V_p(d)\le m^{\beta D+o(1)}$。取原词作检验，$\tau=0$。用该文式 (1) 并对各档求和，得非空 $E$ 满足
$$
        |E|\le m^{o(1)}\left(m^{a+1}/t+
                                 t m^{a+\beta D}|E|^{1/D}\right).   \tag{4}
$$
这里保留了 $|E|^{1/D}$。若 $\beta>0$，上界 $m^{\beta+o(1)}$ 只用于估计二项式。$\beta=0$ 时同一论证给 $m^{o(1)}$。

令 $t=\lceil m^\sigma\rceil$。若 (4) 的第一项占优，直接得到 (2)。否则
$$
                   |E|^{1-1/D}\le m^{a+\beta D+\sigma+o(1)} .
$$
等式 $(a+1-\sigma)(1-1/D)=a+\beta D+\sigma$ 恰给同一结论。最后在 (3) 的情形，逐点删去维数已高的点，其余出现仍满足 (2)。每点总度至多 $m^{1+o(1)}$，先固定 $\beta<1/16$，再让它充分慢地趋近 $1/16$，即得高维点数的断言。$\square$

<a id="length"></a>

## 3　只需多项式个列号

(2) 对全部二进位作陈述，以免规定采用哪些尺度。还有以下稀疏版本。在给定 $E$ 和实数读数后，可事先选至多 $|E|$ 个共用位号，使 (2) 的假设只须在这份短表上检查。按第 2 节把 $t$ 固定为 $\lceil m^\sigma\rceil$，取所有入选对首次不同的位号并集即可。即便改写及近似空间都在看到这些位号后才选，只要对应的首次分开条件保留，证明不变。位号的数值本身没有多项式上界。

这个必要条件允许在同一个点的不同局部子表上检验可能的压缩公式。若一个点使用若干空间，也可把它们的仿射包代入，只要总维数预算足够。它未给出对任意平面点集都能满足的低秩近似。

---

<a id="english"></a>

# 1912　Superlinear powers for planar weak nets require polynomial growth of ordinary real matrix ranks

## 1　Local approximation spaces

In the setting of [1910, Section 3](1910_local_evaluation_ranks_from_real_chord_heights_with_two_shifted_grids.md#english), fix $a=q/(q-1)\ge3$. There are $m^{a+o(1)}$ labels and as many rows up to subpower factors, with row lengths and label degrees $m^{1+o(1)}$. Use the binary words there for any of the allowed real readouts. Keep the original bits or recode within each row so that entries have modulus at most one and two different words differ by at least $\rho=m^{-o(1)}$ at their original first difference, still agreeing before it. Complex values are allowed.

Fix a positive integer $D>a+1$ and real $\beta\ge0$ satisfying
$$
                           \beta D+(a+1)/D<1 .
$$
Keep any set $E$ of occurrences. Give each label $p$ an affine space of dimension at most $m^{\beta+o(1)}$ approximating all retained words there to entrywise error
$$
                           \epsilon\le m^{-(D+3)(a+1)}.             \tag{1}
$$
The space, the approximating vectors and the discarded occurrences may all be selected independently at each label.

**Theorem.** Necessarily
$$
                |E|\le m^{a+1-\sigma+o(1)},\qquad
                \sigma=\frac{1-\beta D-(a+1)/D}{\,2-1/D\,}>0 .      \tag{2}
$$
An ordinary matrix rank bound suffices, since row rank dominates affine dimension. One may first subtract a common vector within each row, subject to the same magnitude and separation conditions. Subtracting any one binary word throughout a row always qualifies for the original bits.

For $q=3/2$ we have $a=3$. With $D=8$, local affine dimension at most $m^{1/32+o(1)}$ and entrywise error at most $m^{-44}$, this gives
$$
                             |E|\le m^{4-2/15+o(1)}.                \tag{3}
$$
Every fixed $\beta<1/16$ gives a power saving. Thus in every set of $m^{4-o(1)}$ occurrences there are at least $m^{3-o(1)}$ labels with approximation dimension at least $m^{1/16-o(1)}$, allowing a vanishing slack in the exponents.

## 2　Proof

Count the first $t$ uses and group the subsequent time differences inside $E$ as in [1910, Section 2](1910_local_evaluation_ranks_from_real_chord_heights_with_two_shifted_grids.md#english). There are $m^{o(1)}$ groups. For $1\le t\le m$, set aside at most
$$
                         m^{a+o(1)}t+m^{a+1+o(1)}/t
$$
occurrences. At least half the rest are paired, with at most $O(t)$ ends per label per layer within a group. Keep only the coordinates used as layers in that group. Project the affine spaces accordingly, increasing neither dimension nor error.

For a group of $I$ ends we have $I\le |E|\le m^{a+1+o(1)}$. In [1911, equation (7)](1911_projection_growth_for_pairs_with_approximately_equal_prefixes.md#english), $n_p\le I$, so (1) makes each tail term $o(1)$ for every $d\le D$. The binomial coefficient is at most $m^{\beta d+o(1)}$. Thus $V_p(d)\le m^{\beta D+o(1)}$. Use the original words with $\tau=0$. Apply equation (1) there and sum over groups to get, for nonempty $E$,
$$
        |E|\le m^{o(1)}\left(m^{a+1}/t+
                               t m^{a+\beta D}|E|^{1/D}\right).     \tag{4}
$$
In particular we keep $|E|^{1/D}$ in this bound. For $\beta=0$ the binomial coefficient is just bounded by $m^{o(1)}$.

Take $t=\lceil m^\sigma\rceil$. If the first term dominates, (2) follows directly. Otherwise
$$
                   |E|^{1-1/D}\le m^{a+\beta D+\sigma+o(1)} .
$$
The identity $(a+1-\sigma)(1-1/D)=a+\beta D+\sigma$ gives the same conclusion. For the last assertion after (3), remove the labels already having large dimension. The remaining occurrences satisfy (2). Each label has degree at most $m^{1+o(1)}$. First fix $\beta<1/16$, then let it approach $1/16$ sufficiently slowly. This proves the count of high-dimensional labels. $\square$

## 3　Only polynomially many column indices

The full word statement avoids having to specify scales. Given $E$ and the real readouts, one may instead select at most $|E|$ common digit positions and check the assumption in (2) on these alone. Fix $t=\lceil m^\sigma\rceil$ and take the union of the first differing indices of the chosen pairs in Section 2. The recodings and approximation spaces may be selected after seeing these indices, provided the required first differences are preserved. The numerical values of the indices themselves have no polynomial bound.

This necessary condition tests proposed representations on independently selected subsets at each label. If several spaces are used at a label, their affine hull can be used whenever the dimension budget allows. The result provides no general low-rank approximation of arbitrary planar input.
