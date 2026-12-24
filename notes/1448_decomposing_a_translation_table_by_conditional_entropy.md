# 1448　用条件熵选取分割深度，不要求平移步号之间有谱隙

2026-12-24 UTC · 手册第 2 问 · [只限制两端的乘积估计](1447_products_of_translation_steps_with_unrestricted_intermediate_states.md) · [English proof](#english)

<a id="main"></a>

## 1　任意稠密选取也逐项付费

沿用 [1447 的记号](1447_products_of_translation_steps_with_unrestricted_intermediate_states.md#main)。在 $r$ 张表中各选一个步号，把平移量相加。允许的元组只需占整个直积的固定正比例，无需任何随机性，表长可以不平衡。

令 $N=|\mathcal A|$，$D_j=N/|\pi_{-j}\mathcal A|$，$D=\min_j D_j$。$a$ 在允许集上均匀分布，以下熵以二为底。取[对偶总相关量](https://www.kybernetika.cz/content/2020/3/459/paper.pdf#page=1)
$$
 J=H(a)-\sum_j H(a_j\mid a_{-j}),\qquad \sigma=2^{2/3}/3 .
$$
**定理。** 只删至多 $2rNKD^{-3/20}$ 个反向输出及其全部边，余下转移满足
$$
 \|T\|_{3\to3}\le \sigma^r+C_r
  \left[D^{-1/20}+\left(\frac{J}{\log_2(2D)}\right)^{1/3}\right].      \tag{1}
$$
有 $0\le J\le\log_2 (N/\prod_j D_j)$。若密度为 $\rho$、最短表长为 $m$，则 $D\ge\rho m$ 且 $J\le(r-1)\log_2(1/\rho)$。因此 $\rho\ge m^{-o(1)}$ 时也得到渐近最优的 $\sigma^r+o(1)$。选取可以有强相关，甚至允许每个步号都确定其他步号所属的共同分块。

<a id="proof"></a>

## 2　两步证明

用一个坐标的事件和其余坐标的事件之间最大的绝对协方差 $\alpha$ 代替上篇所用的最大相关系数。上篇比较两次转移时，双线性型是一张协方差表与一批单位球内向量的内积表逐项相乘再求和。把向量补成单位向量，随机过原点的超平面给出符号相关 $c$，原内积为 $\sin(\pi c/2)$。展开正弦，每个幂取若干独立超平面的符号之积，故二次范数误差至多 $4\sinh(\pi/2)\alpha$。截断得到三次范数误差 $O(\alpha^{2/3})$。

在当前允许集内，按达到 $\alpha$ 的单个坐标事件 $B$ 分成两份。$J$ 的平均下降恰为 $I(B;a_{-j})$，至少为 $2\alpha^2$。这是用到其余坐标**合在一起**的地方。连续分割 $h$ 层，某一层各块按质量平均的 $\alpha^2$ 至多 $J/(2h)$。只在那一层使用上篇的删除和范数估计。质量为 $p$ 的块仍有 $D_{\rm block}\ge pD$，总计至多 $2^h$ 块。取 $h=\lfloor\frac12\log_2 D\rfloor$ 即得 (1)。需要下一篇多层重编码时，删除量随 $D$ 仍然是一个固定负幂。

<a id="english"></a>

# Conditional entropy and sums of shifts on arbitrary dense sets of tuples

**Abstract.** A sum of $r$ shifts is specified by a tuple from a subset of a product of lists. The sharp asymptotic transfer bound $(4/27)^{r/3}$ for a full product continues to hold on every subset of fixed positive density as the shortest list grows. We allow density tending to zero and give an intrinsic entropy condition. The bound requires no restriction on the intermediate states and no assumption on spectral expansion.

## 1. Statement

Use the [notation and transfer theorem for sums of shifts](1447_products_of_translation_steps_with_unrestricted_intermediate_states.md#english). In particular $\mathcal A$ is the allowed tuple set, $a$ is uniform on it, $N=|\mathcal A|$, and the edges are any selection of $u\to u-\sum_i x_i(a_i)$ from a starting set of size $K$ to a prescribed endpoint set. Each $(u,a)$ occurs at most once. We count the distinct values of $u+\sum_i x_i(a_i)$ discarded, called reverse outputs. Define
$$
 \begin{aligned}
   D_i&=N/|\pi_{-i}\mathcal A|,\qquad D=\min_i D_i,\qquad
                   \sigma=(4/27)^{1/3},\\
   J&=H(a)-\sum_i H(a_i\mid a_{-i}),
 \end{aligned}
$$
using entropies in bits. The quantity $J$ is the dual total correlation, as defined for example by [Austin](https://www.kybernetika.cz/content/2020/3/459/paper.pdf#page=1). The subscript $-i$ omits coordinate $i$.

**Theorem 1.** After discarding at most $2rNKD^{-3/20}$ reverse outputs, the remaining transfer with edge weights $1/N$ satisfies
$$
 \|T\|_{3\to3}\le \sigma^r+C_r
   \left[D^{-1/20}+\left(\frac{J}{\log_2(2D)}\right)^{1/3}\right].  \tag{1}
$$
The constant depends only on $r$. In particular, if $D$ tends to infinity and $J=o(\log D)$, the leading constant is the same as for a full product.

The entropy chain rule and conditioning give $J\ge0$. Also
$$
    H(a_i\mid a_{-i})=\log_2 N-H(a_{-i})\ge\log_2 D_i,\qquad
                    J\le\log_2\frac{N}{\prod_i D_i}.
$$
If the density in an ambient product of side lengths $m_i$ is $\rho$, then $D_i\ge\rho m_i$, so
$$
      D\ge\rho\min_i m_i,\qquad J\le(r-1)\log_2(1/\rho).
$$
Hence (1) applies with error tending to zero whenever $m=\min_i m_i\to\infty$ and $\log(1/\rho)=o(\log m)$. The sharpness example for full products in the preceding theorem shows that the limiting constant cannot be reduced uniformly.

## 2. Comparing path operators by events

For any law on a finite product let
$$
 \alpha=\max_{j,B,C}
 \left|\Pr(a_j\in B,\ a_{-j}\in C)
       -\Pr(a_j\in B)\Pr(a_{-j}\in C)\right|.
$$
The events on the other coordinates can involve all of them jointly. For a single coordinate put $\alpha=0$.

**Lemma 2.** In the preceding transfer theorem the error $4\sum_{j<r}\lambda_j^{2/3}$ can be replaced by $C r\alpha^{2/3}$, with an absolute $C$.

**Proof.** Retain the same tests on individual shifts. In the comparison of the joint law with the product of its marginals, separate $a_j$ from the suffix after the earlier coordinates have already been made independent. Let $\Delta_{bc}$ be the difference of the joint and product probabilities of $a_j=b,\ a_{>j}=c$ in that step. All row and column sums vanish. Rectangular sums have absolute value at most $\alpha$ because suffix events are allowed.

As in [the path comparison](1447_products_of_translation_steps_with_unrestricted_intermediate_states.md#english), group the bilinear test by the state immediately after step $j$. For input and output vectors of Euclidean norm one the change is
$$
                   \sum_{b,c}\Delta_{bc}\langle F_b,G_c\rangle
$$
with $\|F_b\|_2,\|G_c\|_2\le1$ **for each** $b,c$. Indeed $F_b$ is the average of partial translations for a fixed $b$, and $G_c$ is the backward test for a fixed suffix. Enlarge the Euclidean space by two orthogonal directions, one for each family, completing every vector to a unit vector without changing the displayed inner products.

Here is an elementary estimate for this bilinear sum. By [Grothendieck’s identity in Alon and Naor, Lemma 4.1](https://web.math.princeton.edu/~nalon/PDFS/cutnorm3.pdf#page=12), a random hyperplane through the origin with uniform normal gives two signs of expected product
$$
     z_{bc}=1-2\arccos\langle F_b,G_c\rangle/\pi
$$
by rotation in the plane of the vectors. The same identity holds at both endpoints by continuity. For any integer $k\ge1$, $z_{bc}^k$ is an expected product of signs from $k$ independent hyperplanes, one sign product indexed by $b$ and one by $c$. For any such choice, summing against $\Delta$ costs at most $4\alpha$ by the zero marginals. Expand
$\langle F_b,G_c\rangle=\sin(\pi z_{bc}/2)$
in its absolutely convergent series. The bilinear sum has absolute value at most $4\sinh(\pi/2)\alpha$.

This bounds the norm on $\ell^2$ for one separation. The norm on $\ell^\infty$ is at most two. The truncation and integration in the preceding path comparison give an $\ell^3$ bound $O(\alpha^{2/3})$. Sum over the separations. All deletions there were made using the marginals and the number of contexts of each shift, independently of the comparison estimate. $\square$

## 3. A depth selected by entropy

For a current cell of tuples take the uniform conditional distribution. If $\alpha>0$, split the cell by the indicator $B$ of a single-coordinate event attaining the maximum with an event on the other coordinates. Write $j$ for that coordinate. If $\alpha=0$ retain the cell unchanged.

**Lemma 3.** The average decrease in $J$ in this split is at least $2\alpha^2$.

**Proof.** For $i\ne j$ the conditional entropy $H(a_i\mid a_{-i})$ is unchanged on average, since $a_{-i}$ determines $B$. The decrease in the full entropy is $H(B)$, and the decrease in the remaining conditional entropy is $H(B\mid a_{-j})$. The difference is $I(B;a_{-j})$.

Write $p=\Pr(B=1)$ and $Z=\Pr(B=1\mid a_{-j})$. The binary entropy function has second derivative at most $-4/\ln 2$ in the open unit interval, with the endpoint inequalities following by continuity. Thus $I(B;a_{-j})\ge2\operatorname{Var}Z$. The covariance of $B$ with the selected other event is the covariance of $Z$ with its indicator. Cauchy–Schwarz gives $\operatorname{Var}Z\ge\alpha^2$, proving the assertion. $\square$

Apply the splitting rule on all cells down to depth $h$. By telescoping, at some depth from zero to $h-1$ the cells $C$ with masses $p_C$ satisfy
$$
           \sum_C p_C\alpha_C^2\le J/(2h),\qquad
                            \#\{C\}\le 2^h.
$$
Use only that partition. In a cell $D_C\ge p_CD$ since deletion of one coordinate leaves at most the original number of distinct contexts. Consequently for $0<b<1$,
$$
           \sum_C p_C D_C^{-b}
                 \le D^{-b}\sum_C p_C^{1-b}\le(2^h/D)^b.
$$
Apply the preceding transfer theorem with Lemma 2 independently in each cell. Discard the union of the resulting reverse outputs. This can only decrease the nonnegative transfers in each cell. Their normalized sum with weights $p_C$ is the remaining full transfer. The number discarded is at most $2rNK(2^h/D)^{3/10}$, and the norm is at most
$$
        \sigma^r+C_r\left[(2^h/D)^{1/10}
                                +(J/(2h))^{1/3}\right]
$$
by concavity and the triangle inequality. For $D\ge4$ choose $h=\lfloor(\log_2 D)/2\rfloor$. For smaller $D$ use the contraction bound one and increase $C_r$. This proves (1). $\square$

The estimate can apply even when maximal correlation equals one. For example, split each list into two equal parts and permit only tuples using the same part in every coordinate. The first label then determines the common part of the entire suffix. The density is $2^{1-r}$, so (1) still gives $\sigma^r+o(1)$ for fixed $r$ and growing equal lists.
