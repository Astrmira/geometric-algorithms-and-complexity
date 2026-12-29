# 2075　平移后的分布难区分时，短整数和能同时表示多少个平移

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [子集和](296_short_integer_models_for_popular_differences.md#digits) · [加噪](1825_direction_compression_by_entropy_with_holes_and_unrelated_row_clocks.md#main) · [实数时刻表](1983_sublinear_integer_dimension_for_rich_directions_with_arbitrary_time_sets.md#main) · [有限核验](../experiments/handbook_20261223/sum_preserving_exchanges_and_direction_compression.py) · [English proof](#english)

<a id="main"></a>

给定交换群中的有限支撑随机变量 $S$ 及一列非零平移 $u_1,\ldots,u_n$。允许重复。令 $K$ 在 $[n]$ 上均匀，与 $S$ 独立，记
$$
   b=H(S),\qquad d=I(K;S+u_K),\qquad
   l_n=\sum_{j=1}^n1/j .
$$
下文熵用二为底。对列 $B=(b_1,\ldots,b_s)$ 写
$$
                  [B]_\pm=\left\{\sum_{j=1}^s e_j b_j:
                                   e_j\in\{-1,0,1\}\right\}.
$$

**定理。** 存在非空列 $B$ 使
$$
      \boxed{\qquad
      \frac{\#\{i:u_i\in[B]_\pm\}}{|B|}
             \ \ge\ \frac{n\,2^{-d}}{\mathrm e(1+b)l_n}.
                                                   \qquad}           \tag{1}
$$
可以只取一个参照平移及若干形如 $u_j-u_i$ 的差，全部差用同一个 $i$。它们的全部子集和互异。结论按标号计数，允许多个下标给同一个平移。

## 1　条件排序

以 $p_i$ 记 $S+u_i$ 的概率质量函数，记
$$
                a_{ij}=\sum_z\min(p_i(z),p_j(z)),\qquad
                A=\frac1n\sum_{i,j}a_{ij}\ge1 .
$$
看到 $Z=S+u_K$ 后，将全部下标按 $p_i(Z)$ 非增排列，同值按原编号。设 $J$ 是真下标的排名。对每个无序对 $\{i,j\}$，排名较后者在 $Z=z$ 处的联合概率是 $\min(p_i(z),p_j(z))/n$。故
$$
                \mathbb E J=1+\frac1n\sum_{i<j}a_{ij}=(A+1)/2 .
$$
给定 $Z$ 后排名与下标互相确定。正整数随机变量在给定均值 $\mu$ 时熵至多 $\log_2(\mathrm e\mu)$。确实，$\mu=1$ 显然，否则与成功率为 $1/\mu$ 的几何分布作相对熵比较，用 $(\mu-1)\ln(1+1/(\mu-1))\le1$。因此
$$
              \log_2 n-d=H(J\mid Z)\le H(J)\le \log_2(\mathrm e A).
                                                                         \tag{2}
$$

<a id="cost"></a>

## 2　一次二元加噪的费用

对任意群元素 $v$ 写 $a(v)$ 为 $S$ 与 $S+v$ 两份概率质量函数的重叠量，即逐点最小值之和。若 $v_1,\ldots,v_s$ 有互异子集和，则
$$
                          \sum_j a(v_j)\le b .                       \tag{3}
$$
取独立公平位 $E_j$，也与 $S$ 独立。由子集和互异，
$$
 s\le H(S+\sum_j E_j v_j)
    \le b+\sum_j I(E_j;S+E_jv_j).
$$
左侧先给定 $S$，右侧按步取熵增量，加上其余独立噪声不会增加互信息。给定 $S+E_jv_j$ 后的二元熵在后验概率 $x$ 处至少为 $2\min(x,1-x)$，平均得 $H(E_j\mid S+E_jv_j)\ge a(v_j)$。这就证明了 (3)，无须 $S$ 均匀。

## 3　选一行和截止排名

选使 $\sum_j a_{ij}\ge A$ 的 $i$，按重叠量非增排这一行，记排序后的值为 $\alpha_j$。某个 $r$ 满足 $r\alpha_r\ge A/l_n$。从前 $r$ 个平移各减去 $u_i$，取一份极大子集和互异的差表。由 (3) 它的大小至多 $b/\alpha_r$。极大性保证每个这样的差都是表中项的带符号子集和，否则再添入它不会造成碰撞。把 $u_i$ 另列一项，就能表示这 $r$ 个平移，且
$$
                  \frac{r}{1+b/\alpha_r}\ge\frac{A}{(1+b)l_n}.
$$
结合 (2) 即得 (1)。参照项本身不要求与差表合在一起时仍有互异子集和。$\square$

---

<a id="english"></a>

# Representing many shifts by short integer sums when their translated laws are hard to distinguish

Let $S$ be a finitely supported random variable in an abelian group. Fix nonzero shifts $u_1,\ldots,u_n$, with repetitions allowed. Take an independent uniform index $K$ in $[n]$ and put
$$
          b=H(S),\qquad d=I(K;S+u_K),\qquad l_n=\sum_{j=1}^n1/j .
$$
Entropies are in bits. For a list $B=(b_1,\ldots,b_s)$ write
$$
              [B]_\pm=\left\{\sum_{j=1}^s e_j b_j:e_j\in\{-1,0,1\}\right\}.
$$

**Theorem.** Some nonempty list $B$ satisfies
$$
     \boxed{\qquad
     \frac{\#\{i:u_i\in[B]_\pm\}}{|B|}
             \ \ge\ \frac{n\,2^{-d}}{\mathrm e(1+b)l_n}.
                                                   \qquad}           \tag{1}
$$
It suffices to take a reference shift $u_i$ and a list of differences $u_j-u_i$ with the same reference. The list of differences has distinct subset sums. The count includes every index of a repeated shift.

## 1　Ranking the posterior probabilities

Write $p_i$ for the probability mass function of $S+u_i$, and set
$$
       a_{ij}=\sum_z\min(p_i(z),p_j(z)),\qquad A=\frac1n\sum_{i,j}a_{ij}\ge1.
$$
Given $Z=S+u_K$, order the indices by nonincreasing $p_i(Z)$, with ties broken by index. Let $J$ be the rank of the true index. For each unordered pair $\{i,j\}$, the joint probability at $Z=z$ of the later index is $\min(p_i(z),p_j(z))/n$. Thus
$$
                  \mathbb E J=1+\frac1n\sum_{i<j}a_{ij}=(A+1)/2 .
$$
Given $Z$, index and rank determine each other. A positive integer random variable of mean $\mu$ has entropy at most $\log_2(\mathrm e\mu)$. For $\mu>1$ compare with the geometric law of success probability $1/\mu$ by relative entropy and use $(\mu-1)\ln(1+1/(\mu-1))\le1$. The case $\mu=1$ is immediate. Hence
$$
             \log_2 n-d=H(J\mid Z)\le H(J)\le \log_2(\mathrm e A).
                                                                         \tag{2}
$$

## 2　A binary noise estimate

Let $a(v)$ denote the sum of the pointwise minima of the laws of $S$ and $S+v$. If $v_1,\ldots,v_s$ have distinct subset sums, then
$$
                         \sum_j a(v_j)\le b .                        \tag{3}
$$
Take independent fair bits $E_j$, independent also of $S$. Distinct subset sums give
$$
 s\le H(S+\sum_j E_j v_j)
    \le b+\sum_j I(E_j;S+E_jv_j).
$$
Condition on $S$ for the first inequality. For the second, telescope the entropy gains and use data processing under independent additive noise. Binary entropy at posterior probability $x$ is at least $2\min(x,1-x)$. Averaging gives $H(E_j\mid S+E_jv_j)\ge a(v_j)$, proving (3) for arbitrary laws of $S$.

## 3　A reference index and a cutoff

Choose $i$ with $\sum_j a_{ij}\ge A$. Write the entries of this row in nonincreasing order as $\alpha_j$. Some $r$ has $r\alpha_r\ge A/l_n$. Subtract $u_i$ from each of the first $r$ shifts and take a maximal list of these differences with distinct subset sums. Its size is at most $b/\alpha_r$ by (3). Every such difference is a signed subset sum of the list, since otherwise adjoining it preserves distinctness. Add $u_i$ as a separate entry. This represents all $r$ shifts and gives
$$
                  \frac{r}{1+b/\alpha_r}\ge\frac{A}{(1+b)l_n}.
$$
Together with (2) this proves (1). Distinctness is only required within the list of differences. $\square$
