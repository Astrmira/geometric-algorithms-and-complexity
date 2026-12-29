# 2076　保持总和的配对交换给出次幂大小的共同整数表示

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [平移和条件排序](2075_signed_sums_from_posterior_ranks_of_translated_probability_laws.md#main) · [方向熵](1825_direction_compression_by_entropy_with_holes_and_unrelated_row_clocks.md#main) · [原来的抽样界](1983_sublinear_integer_dimension_for_rich_directions_with_arbitrary_time_sets.md#main) · [有限核验](../experiments/handbook_20261223/sum_preserving_exchanges_and_direction_compression.py) · [English proof](#english)

<a id="main"></a>

令 $X$ 是交换群中有限支撑随机变量，$H(X)=h$ 比特。有 $n\ge1$ 个不含零的集合 $D_i$。每个 $i$ 都能把一对独立同分布样本 $(X,Y)$ 随机变为 $(X',Y')$，满足

* 输出仍有同一乘积分布，且 $X'+Y'=X+Y$ 几乎处处成立。
* $\Pr(X'-X\in D_i)\ge\eta$，其中 $0<\eta\le1$。

可以逐个 $i$ 使用不同的核。对于没有命中 $D_i$ 的变换，允许任意其他位移。用 [2075](2075_signed_sums_from_posterior_ranks_of_translated_probability_laws.md#main) 的 $[B]_\pm,l_n$。

**定理。** 存在一份列 $B$，使所有 $D_i$ 都与 $[B]_\pm$ 相交，且
$$
      \boxed{\quad |B|\le
     \frac{\mathrm e(1+h) l_n^2}{\eta}\ 2^{\,2\sqrt{h/\eta}} .\quad}   \tag{1}
$$
若 $X$ 均匀取自 $N$ 个向量，$n\le N^C$ 且 $\eta$ 固定，则列数为 $\exp(O_{C,\eta}(\sqrt{\log N}))$。选出的每个生成元是一个样本差或两个样本差之差。

## 1　两半之和还藏有多少信息

写 $S_k$ 为 $k$ 份独立 $X$ 的和，记
$$
        c_k=\frac{2H(S_k)-H(S_{2k})}{k}\ge0 .
$$
分子是已知两批总和时第一批之和的条件熵。由望远镜求和，
$$
                 \sum_{j\ge0} c_{2^j}\le 2h.
$$
因此能固定一个 $k=2^j$，使
$$
                 j+c_k/\eta\le 2\sqrt{h/\eta}.                       \tag{2}
$$
否则对 $0\le j<M=2\sqrt{h/\eta}$ 求和，右侧至少要用掉 $\eta\int_0^M(M-x)\,dx=2h$，且不等号严格。$h=0$ 时假设不可能成立。

<a id="exchange"></a>

## 2　把一次选择的互信息降到 $c_k$

任取未处理的 $m$ 个下标。在 $k$ 份独立的输入对 $P_r=(X_r,Y_r)$ 上，给每个位置和每个候选下标独立预抽核的输出，再分别独立均匀选这 $m$ 个下标之一 $I_r$，用该下标的预抽输出。记位移为 $U_r=X'_r-X_r$，并记全部输入对及所有预抽结果为 $\mathcal W$。给定这些资料只剩下标未定。无条件下，输出的 $2k$ 个变量仍独立同分布。因为总和由 $\mathcal W$ 确定，
$$
 H\left(\sum_r U_r\mid\mathcal W\right)
    = H\left(\sum_r X'_r\mid\mathcal W\right)
    \le 2H(S_k)-H(S_{2k})=k c_k .                                  \tag{3}
$$
给定 $\mathcal W$，各个位移独立。将左端按顺序展开为
$$
         \sum_{r=1}^k I\left(U_r;\sum_{j\le r}U_j\mid\mathcal W\right).
$$
固定平均代价至多 $c_k$ 的一步。记该步之前的位移和为 $S$。给定 $\mathcal W$ 后，$S$ 是此前各步所选输出第一分量之和减去已知常数。若 $X$ 均匀，支撑大小为 $2^h$，每步的条件熵至多 $h$。一般分布只保证平均
$$
          \mathbb E_w H(S\mid\mathcal W=w)\le (k-1)h .             \tag{4}
$$
下节用加权比值即可，无须在每个 $w$ 上限制支撑大小。

<a id="success"></a>

## 3　保留命中部分再选生成元

对该步和给定 $w$，每个下标有确定的位移。设有 $\alpha_w m$ 个下标命中自己的集合。给定命中，令 $d_w$ 为下标与 $S+U_r$ 的互信息，$b_w=H(S\mid\mathcal W=w)$。无命中时令 $d_w=0$。下标决定本步位移，且 $S$ 与下标独立，故下标与 $S+U_r$ 的互信息等于位移与该输出的互信息。用命中指示量展开该下标的互信息，再用带权 Jensen 不等式，得到
$$
 \mathbb E\alpha_w\ge\eta,\qquad
 \mathbb E(\alpha_w d_w)\le c_k,\qquad
 \mathbb E(\alpha_w2^{-d_w})\ge\eta\,2^{-c_k/\eta}.
$$
由 (4)，有一份 $w$ 使
$$
             \frac{\alpha_w 2^{-d_w}}{1+b_w}
                       \ge \frac{\eta\,2^{-c_k/\eta}}{1+(k-1)h}.
$$
在此资料下只列命中的下标。给定命中时下标在此表均匀，先前的 $S$ 分布不变。由 [2075 式 (1)](2075_signed_sums_from_posterior_ranks_of_translated_probability_laws.md#main) 得一份列，每个生成元平均能处理的下标数至少为
$$
 \frac{m\eta\,2^{-c_k/\eta}}{\mathrm e(1+(k-1)h)l_n}
       \ \ge\ \frac{m\eta\,2^{-2\sqrt{h/\eta}}}
                        {\mathrm e(1+h)l_n} .                       \tag{5}
$$
末步用了 (2)。从剩下的集合重新开始，总是用同一个 $k$。一次处理 $a$ 个时按 $a/m$ 计费，全部步骤的这项和至多 $l_n$。将各步的列接起来就得 (1)。$\square$

整个证明没有把某一方向中的每个时刻都压进短和。它保证每个集合至少有一个代表，允许在同一个群中同时指定很多不同的目标。

---

<a id="english"></a>

# A common subpower integer representation from sum-preserving exchanges

Let $X$ be a finitely supported random variable in an abelian group, with $H(X)=h$ bits. Let $D_i$, $1\le i\le n$, be sets excluding zero. For each $i$, there is a random transformation taking an independent pair $(X,Y)$ of copies of $X$ to $(X',Y')$ such that

* The output has the same product law and $X'+Y'=X+Y$ almost surely.
* $\Pr(X'-X\in D_i)\ge\eta$, with $0<\eta\le1$.

The kernels may differ. Displacements on failures are unrestricted. Use $[B]_\pm,l_n$ from [2075](2075_signed_sums_from_posterior_ranks_of_translated_probability_laws.md#english).

**Theorem.** There is a list $B$ meeting every $D_i$ by its signed sums $[B]_\pm$, with
$$
      \boxed{\quad |B|\le
     \frac{\mathrm e(1+h) l_n^2}{\eta}\ 2^{\,2\sqrt{h/\eta}} .\quad}   \tag{1}
$$
For $X$ uniform on $N$ vectors, $n\le N^C$ and fixed $\eta$, the bound is $\exp(O_{C,\eta}(\sqrt{\log N}))$. Each generator is a sample difference or a difference of two sample differences.

## 1　Information remaining in a half sum

Write $S_k$ for the sum of $k$ independent copies of $X$ and put
$$
        c_k=\frac{2H(S_k)-H(S_{2k})}{k}\ge0 .
$$
The numerator is the conditional entropy of the first half sum given the total. Telescoping gives
$$
                    \sum_{j\ge0}c_{2^j}\le 2h .
$$
Thus some $k=2^j$ satisfies
$$
                    j+c_k/\eta\le 2\sqrt{h/\eta}.                    \tag{2}
$$
Otherwise, summing over $0\le j<M=2\sqrt{h/\eta}$ costs strictly more than $\eta\int_0^M(M-x)\,dx=2h$. The assumptions exclude $h=0$.

## 2　Reducing the information cost of a single choice to $c_k$

Take any $m$ remaining indices. On each of $k$ independent input pairs $P_r=(X_r,Y_r)$, independently choose a uniform index $I_r$ among these $m$ possibilities and apply its kernel. For clarity, pre-sample the output for every possible index at each position, independently conditional on the inputs. Let $\mathcal W$ consist of the inputs and all pre-sampled outputs. Only the independent choices of the indices are left random given $\mathcal W$. Write $U_r=X'_r-X_r$ for the actual displacements. Marginally the $2k$ output variables are still independent with the original law. Their total is determined by $\mathcal W$. Hence
$$
 H\left(\sum_r U_r\mid\mathcal W\right)
    = H\left(\sum_r X'_r\mid\mathcal W\right)
    \le 2H(S_k)-H(S_{2k})=k c_k .                                  \tag{3}
$$
The displacements are conditionally independent. Expanding the left side gives
$$
          \sum_{r=1}^k I\left(U_r;\sum_{j\le r}U_j\mid\mathcal W\right).
$$
Fix a step of average cost at most $c_k$. Let $S$ be the preceding displacement sum. Given $\mathcal W$, this is the sum of the preceding selected first output coordinates minus a known constant. In particular,
$$
              \mathbb E_w H(S\mid\mathcal W=w)\le (k-1)h .         \tag{4}
$$
No pointwise bound on the support in terms of $h$ is needed.

## 3　Using the successful choices

At the selected step given $w$, each index produces a fixed displacement. Let $\alpha_w m$ indices hit their respective sets. Conditional on success, let $d_w$ be the mutual information of the index and $S+U_r$, and write $b_w=H(S\mid\mathcal W=w)$. Take $d_w=0$ if there are no successes. The index determines the displacement, and $S$ is independent of the index. Thus the mutual information of the index and $S+U_r$ equals that of the displacement and the same output. Expanding by the success indicator and applying weighted Jensen gives
$$
 \mathbb E\alpha_w\ge\eta,\qquad
 \mathbb E(\alpha_w d_w)\le c_k,\qquad
 \mathbb E(\alpha_w2^{-d_w})\ge\eta\,2^{-c_k/\eta}.
$$
By (4) some $w$ satisfies
$$
             \frac{\alpha_w 2^{-d_w}}{1+b_w}
                       \ge \frac{\eta\,2^{-c_k/\eta}}{1+(k-1)h}.
$$
Only list the successful indices here. Given success the index is uniform on that list and $S$ retains its law. By [2075, (1)](2075_signed_sums_from_posterior_ranks_of_translated_probability_laws.md#english), a list exists covering on average at least
$$
 \frac{m\eta\,2^{-c_k/\eta}}{\mathrm e(1+(k-1)h)l_n}
       \ \ge\ \frac{m\eta\,2^{-2\sqrt{h/\eta}}}
                        {\mathrm e(1+h)l_n}                         \tag{5}
$$
indices per generator. The last step uses (2). Repeat on the remaining sets, with the same $k$. When $a$ of $m$ indices are covered, charge $a/m$. These charges sum to at most $l_n$. Concatenating the lists proves (1). $\square$

This proves simultaneous representation of one element of each target set. A single target may contain many other elements requiring more generators.
