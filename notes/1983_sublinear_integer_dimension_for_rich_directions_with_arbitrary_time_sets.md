# 1983　任意实数时刻表也能把方向所需的整数坐标数压到次线性

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [较少参考方向](1979_one_short_resampling_sequence_for_all_rich_directions.md#path) · [消去部分实数项](1981_discarding_irregular_real_summands_by_subwords_and_common_times.md#mask) · [有限核验](../experiments/handbook_20261223/block_resampling_and_subword_recovery.py) · [English proof](#english)

<a id="main"></a>

## 1　不限制同一个点差的写法数

在 [1981](1981_discarding_irregular_real_summands_by_subwords_and_common_times.md#main) 的取点条件下，固定 $a,\delta$，有 $\sigma>0$ 及 $C$ 只依赖这两个数。只要求
$$
                          |C_i|\le q^{1+\sigma}.
$$
则有一份至多 $C q^{1-\sigma}$ 列的实矩阵 $U$，使每个方向 $v_i$ 都有一个非零倍数是这些列的整数线性组合，**系数绝对值之和**至多 $C$。不要求时刻表的数域、跨度、加法关系或分母有界。

直接用 [1979](1979_one_short_resampling_sequence_for_all_rich_directions.md#path) 全取参考方向的时刻项，需要 $O(q^{1+\sigma})$ 列。下面从短表示中挪出一部分作为新的整数坐标，剩下的部分再按 [1981](1981_discarding_irregular_real_summands_by_subwords_and_common_times.md#mask) 消去。节约的指数很小，列数仍高于用 [1982 式 (2)](1982_real_perturbations_of_time_sets_and_weak_nets_for_curve_images.md#net) 得到近线性网所需的范围。

<a id="sampling"></a>

## 2　同时处理所有短和

在 [1981 式 (1)](1981_discarding_irregular_real_summands_by_subwords_and_common_times.md#main) 中取 $l=1$，固定相应的 $L,\tau$，记
$$
        k=4L,\qquad \lambda=\tau/(2k),\qquad
        \sigma=\lambda/(4k).
$$
给任意至多 $L$ 个参考方向。取 $\mathcal A$ 为各参考方向所有 $t v_j$ 的表，总项数 $n\le Lq^{1+\sigma}$。把位置当作不同项，数值可以相同。用 $D$ 为空、$o_j=0$ 满足该篇 (2)。

**引理。** 有 $\mathcal B\subseteq\mathcal A$，大小 $O_L(q^{1-\sigma})$。对任意向量 $z$ 可以预取至多 $q^\tau$ 个允许项，使每个和为 $z$、长度至多 $k$ 的字 $w$ 都有一个只用允许项的子字 $u$，且 $z-[u]$ 是 $\mathcal B$ 中至多 $k$ 个带符号的项之和。

**证明。** 给向量 $d$ 及长度上限 $0\le r\le k$，检查所有和为 $d$、长度至多 $r$ 的字。空字和为零。若 $d\ne0$ 且可以取出至少 $q^\lambda$ 个支撑两两不交的字，固定一批。每个项独立以概率 $p=q^{-2\sigma}$ 入样。这批字没有一个整个支撑入样的概率至多
$$
           (1-p^k)^{q^\lambda}
              \le \exp(-q^{\lambda-2k\sigma})=\exp(-q^{\lambda/2}).
$$
要检查的非空情形至多 $(k+1)(1+2n)^k$ 个。充分大的 $q$ 下可以同时命中全部所选批次，且入样数至多 $2np$，由并集界和 Markov 不等式即可。取这份样本为 $\mathcal B$。

现在从 $(z,k)$ 出发建树。状态 $(d,r)$ 下，若 $d$ 已能用样本的至多 $r$ 项表示，停止。否则取一批极大的支撑不交字，均为 $d$ 的长度至多 $r$ 的表示。由抽样结论，该批少于 $q^\lambda$ 个。支撑的并 $H$ 大小至多 $k q^\lambda$，与每个合格表示相遇。把 $H$ 中各项加入允许项表，若 $r\ge1$，对 $a\in H$ 和 $\epsilon\in\{-1,1\}$ 转到
$$
                              (d-\epsilon a,r-1).
$$
这里用 $a$ 同时指项及其向量。无表示时 $H$ 为空，无须转移。全树加入的项数至多
$$
           k q^\lambda\sum_{j=0}^{k-1}(2kq^\lambda)^j
                     \le C_k q^{k\lambda}\le q^\tau .
$$
给任意实际的 $w$，每个不停的状态都能删掉当前余字中一个属于 $H$ 的项，按原符号选相应分支。把沿途删掉的项按原次序组成 $u$，余字之和已有样本表示。这证明引理。$\square$

<a id="conclusion"></a>

## 3　用于方向

取 $D'$ 的列为样本，$M_1=k$。由于 $D$ 为空，[1981 式 (3)](1981_discarding_irregular_real_summands_by_subwords_and_common_times.md#main) 的前件恰为精确短和。引理给出后件，且余量所用系数的一范数至多 $k$。由该篇 (7) 的取子字，交给 [1980 式 (5)](1980_removing_a_shared_reading_with_two_fixed_reference_directions.md#recover) 的每个整数向量均是一范数至多 $k$ 的两份记录之差。故最后每个非零方向倍数所需的一范数至多 $6k$，单加的方向列只需一。列数满足所求估计。对于有界的 $q$，$N\le q^a$ 也有界，每个方向由一对点确定，调整常数即可。$\square$

---

<a id="english"></a>

## Sublinear integer dimension for arbitrary real time sets

Fix $a,\delta$ in the block assumptions of Note 1981. There exist $\sigma>0$ and $C$ depending only on $a,\delta$ with the following property. Suppose merely that $|C_i|\le q^{1+\sigma}$. One common real matrix $U$ with at most $C q^{1-\sigma}$ columns represents a nonzero multiple of each $v_i$ by an integer vector of $\ell_1$ norm at most $C$. The time sets have no further restrictions on fields, gaps, additive relations or denominators. This saves a small power over taking all entries of the reference time sets in Note 1979. It leaves too many columns for the near-linear net estimate of Note 1982.

**Sampling lemma.** Take $l=1$ in Note 1981, fix the resulting $L,\tau$, and put $k=4L,\ \lambda=\tau/(2k),\ \sigma=\lambda/(4k)$. For any at most $L$ reference directions use as $\mathcal A$ all their entries $t v_j$, with $n\le Lq^{1+\sigma}$ positions. Equal vectors may occupy different positions. There is a sublist $\mathcal B$ of size $O_L(q^{1-\sigma})$ with the following property. For any $z$ one can designate at most $q^\tau$ allowed entries such that every word $w$ of length at most $k$ and sum $z$ admits a subword $u$ using only allowed entries, with $z-[u]$ a signed sum of at most $k$ entries from $\mathcal B$.

**Proof.** For each $d\ne0$ and $0\le r\le k$ with at least $q^\lambda$ representations of length at most $r$ having pairwise disjoint supports, fix such a family. Sample entries independently at rate $p=q^{-2\sigma}$. The probability of containing no entire support of the family is at most
$$
                (1-p^k)^{q^\lambda}\le \exp(-q^{\lambda/2}).
$$
There are at most $(k+1)(1+2n)^k$ nonempty cases. By a union bound and Markov's inequality we can meet all requirements with a sample of size at most $2np$ for large $q$.

Start a tree at $(z,k)$. At state $(d,r)$ stop if $d$ is a signed sum of at most $r$ sample entries, allowing the empty sum. Otherwise choose a maximal family of representations of $d$ of length at most $r$ with pairwise disjoint supports. By sampling this family has size less than $q^\lambda$. Its support union $H$ of size at most $kq^\lambda$ meets every such representation. Add $H$ to the allowed list, branching for each $a\in H$ and each sign $\epsilon$ to $(d-\epsilon a,r-1)$ if $r\ge1$. If no representation exists, $H$ is empty. The total number of entries added is at most
$$
           kq^\lambda\sum_{j=0}^{k-1}(2kq^\lambda)^j
                     \le C_k q^{k\lambda}\le q^\tau .
$$
Given an actual word, at each nonterminal state remove one of its remaining entries in $H$ and follow the branch with the corresponding sign. The entries removed, in original order, form $u$. The sum left over has a sample representation. $\square$

**Application.** Take $D$ empty and all origin times zero, so Note 1981, equation (2), holds with one entry. In equation (3) the input word is exact. Use the sample as the columns of $D'$ and $M_1=k$. The lemma gives the required subword and an integer remainder of $\ell_1$ norm at most $k$. In Note 1980, equation (5), each of the three integer vectors is the difference of two such vectors. Hence the final coefficient norm is at most $6k$, or one for an extra direction column. The column count follows from Note 1981. For bounded $q$, $N\le q^a$ is bounded and every direction comes from a pair of points. Enlarge the constant to cover these cases. $\square$
