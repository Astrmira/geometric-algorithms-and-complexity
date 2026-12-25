# 1633　显式截去大权重，保留临界谱的定量估计

2026-12-25 UTC · 手册第 2 问的关联计数 · [混合范数](1549_a_mixed_norm_gives_exact_hypercontractivity_and_polylogarithmic_spectral_counts.md) · [两档概率](1551_two_probability_ranges_and_near_quadratic_logarithmic_spectral_dimension.md) · [English proof](#english)

<a id="main"></a>
## 1　损失写在指数里

规模参数 $m\to\infty$，$L=\log m$，$1+\log(2+L)\le F=o(L)$。二部图两侧大小在 $m^3 e^{\pm F}$ 之间，边数至少 $m^4e^{-F}$，最大度至多 $m e^F$，每个 $u$ 行 $v$ 列矩形的边数至多 $e^F((uv)^{2/3}+u+v)$。下文均用自然对数。

构造全边概率 $\lambda$，再删去总概率至多 $e^{-80F}$ 的边，保留一份未归一化的测度 $\lambda_*$。记 $\mu,\nu$ 为**原**边缘概率，定义
$$
       \langle f,T_*g\rangle_\mu=\int f g\,d\lambda_* .
$$
取 $s=3/2+C_0 F/L$，其中 $C_0$ 为足够大的绝对常数。

**定理。** 在整个 $L^{7/4}$ 上有常数一的双线性估计。两个集合的边缘质量都至少 $m^{-\delta}$ 时，指数可改为 $s$，常数至多二，$\delta>0$ 固定。在两侧均值为零的空间间压缩 $T_*$，算子范数至多 $s-1+e^{-10F}$。把 $\lambda_*$ 归一化后，每边、每顶点的质量至多为 $m^{-4+1/10},m^{-3+1/10}$，仍满足复射影比较所需的极限矩形不等式。

## 2　为什么要分开两份质量

用 [两档权重](1551_two_probability_ranges_and_near_quadratic_logarithmic_spectral_dimension.md) 的固定高次项，先取得 $m^{1/8}$ 的极大权界。然后直接对超过某个固定小幂的权做矩形计数。指数 $s$ 比 $3/2$ 多的部分刚够抵消 $e^{O(F)}$。保留的算子在原边缘空间上是次概率算子，因而不需要对稀少顶点上的条件概率求商。全过程未用总变差推断谱的变化。

<a id="english"></a>
# An explicit tail cutoff and a quantitative spectral estimate for incidence graphs

**Abstract.** At logarithmic density loss $F$, a power $3/2+O(F/\log m)$ controls tests down to a fixed inverse polynomial mass. We retain a subprobability operator on the original marginal spaces. Its mean-zero compression has norm at most $1/2+O(F/\log m)$, with a uniform bound on all small-set tests at a second exponent.

## 1. Statement

Let $m\to\infty$, $L=\log m$, and $1+\log(2+L)\le F=o(L)$. A bipartite graph has side sizes $N,J$ between $m^3e^{-F}$ and $m^3e^F$, at least $m^4e^{-F}$ edges and maximum degree at most $me^F$. Every submatrix of sizes $u,v$ has at most
$$
                         e^F\big((uv)^{2/3}+u+v\big)
$$
edges. All logarithms are natural. Put $r=7/4$ and $s=3/2+C_0 F/L$ with a sufficiently large absolute $C_0$. In particular $s<8/5$ eventually.

**Theorem 1.** There is an edge probability $\lambda$ with marginals $\mu,\nu$ and a restriction $\lambda_*$ of mass at least $1-e^{-80F}$ with the following properties. Define $T_*$ by
$$
                 \langle f,T_*g\rangle_\mu=\int fg\,d\lambda_*
$$
on the original probability spaces. Ignore null vertices.

1. Its bilinear form is bounded in absolute value by $\|f\|_{r,\mu}\|g\|_{r,\nu}$ for arbitrary tests. For sets of masses $x,y\ge m^{-\delta}$ we have $\lambda_*(U,V)\le2(xy)^{1/s}$ for a fixed $\delta>0$.
2. If both tests have mean zero, the bound is
$$
             |\langle f,T_*g\rangle_\mu|
                \le (s-1+e^{-10F})\|f\|_{2,\mu}\|g\|_{2,\nu}.          \tag{1}
$$
3. The probability $\lambda_0=\lambda_*/\|\lambda_*\|_1$ has edge and vertex masses at most $m^{-4+1/10}$ and $m^{-3+1/10}$. For tests between zero and one it satisfies
$$
        \mathbb E_{\lambda_0}fg
             \le\|f\|_{3/2,\mu_0}\|g\|_{3/2,\nu_0}+o(1)              \tag{2}
$$
uniformly, where $\mu_0,\nu_0$ are its own marginals.

## 2. Extremal weights

As in [the two-range construction](1551_two_probability_ranges_and_near_quadratic_logarithmic_spectral_dimension.md), maximize
$$
   m^{-4}\sum_{ij\in E}a_i c_j,\qquad a,c\ge0,\qquad
   \mathbb E\Phi(a),\mathbb E\Phi(c)\le1,\qquad
   \Phi(t)=t^s+m^{-\gamma}t^r .
$$
The constraints use uniform masses on the respective sides. Fix $\gamma>0$ sufficiently small. The maximum $M$ is at least $e^{-F}/4$ by constant tests. Both constraints are tight. Give each edge mass $a_i c_j/(m^4 M)$. The first-order equation on the left and the extremal inequality give
$$
 \begin{split}
 N\mu_i&=\frac{s a_i^s+r m^{-\gamma}a_i^r}{s+(r-s)A},
              \qquad A=m^{-\gamma}\mathbb E a^r,\\
              |\mathbb E_\lambda fg|&\le\|af\|_\Phi\|cg\|_\Phi .
 \end{split} \tag{3}
$$
The norm uses the least positive divisor making the modular at most one, with zero norm at zero. The right side has the corresponding formula. On normalizing $\|f\|_{r,\mu}=1$, substitute $|f|^s\le 1-s/r+(s/r)|f|^r$ into $\mathbb E\Phi(a|f|)$. Equation (3) gives a bound of one. This proves the first assertion for $\lambda$ and hence by positivity for every restriction.

We record why $a,c\le m^{1/8}$ uniformly as $s$ varies. Let $S$ be adjacency divided by $m$ in either direction. The [uniform-measure estimate, equation (2)](1549_a_mixed_norm_gives_exact_hypercontractivity_and_polylogarithmic_spectral_counts.md) gives $\|Sh\|_{3t/2}\le m^{o(1)}\|h\|_t$ for every fixed $t\ge5/3$. Its hypotheses follow from $F=o(L)$. By the first-order condition, $a^{r-1}\le m^{\gamma+o(1)} S c$ and conversely. Starting at exponent $r$ with norm bound $m^{\gamma/r}$, each step multiplies the exponent by $3(r-1)/2>1$ and replaces a bound $m^{d\gamma+o(1)}$ by $m^{(1+d)\gamma/(r-1)+o(1)}$. First fix enough steps that conversion to a maximum costs at most $m^{1/32}$, then fix $\gamma$ small enough. This argument uses no iteration with factor $2(s-1)$.

## 3. Removing the tail

Fix $0<b<\min(\gamma/10,1/100)$. Remove vertices with $a_i>m^b$ or $c_j>m^b$ and all incident edges. To bound their original mass split both weight lists into dyadic classes above one, using one for the lower class. Split at $m^b$ as well. For upper endpoints $P,Q$ the sizes of a pair of classes are at most $CNP^{-s},CJQ^{-s}$. For a removed pair $PQ\ge m^b$. Its contribution before division by $M$ is bounded by
$$
            C e^{3F}\big((PQ)^{1-2s/3}+m^{-3/4}\big).
$$
For the linear terms use $P,Q\le 2m^{1/8}$. The first term in parentheses is at most $\exp(-2bC_0 F/3)$. Since the class pairs number $O((1+L)^2)$, choosing the absolute constant $C_0$ sufficiently large gives removed probability at most $e^{-80F}$. In (3) the removed vertices contribute at most $C e^{-80F}$ to $A$, and the others at most $m^{-\gamma+b(r-s)}$. Thus $A\le e^{-75F}$ eventually, on both sides.

For a test supported on retained vertices we have
$$
 \|af\|_\Phi
   \le (1+C e^{-75F})\|f\|_{s,\mu}
                      +C m^{-\gamma/(2r)}\|f\|_\infty .              \tag{4}
$$
Indeed $\mathbb E a^s|f|^s\le (1+C A)\|f\|_{s,\mu}^s$ by (3). The $r$ term has $r$-th root at most $m^{-\gamma/(2r)}\|f\|_\infty$. The sum of the two separate norms is an admissible divisor since the powers are at least one. Restrict both tests before applying (4) and bound the norms by their unrestricted values. This proves the set estimate, for instance with $\delta=\gamma/(10r)$. It also proves (2) by total variation and uniform continuity for bounded tests. The mass bounds follow directly from the formula for edge weights and the degree bound.

## 4. The centered operator

For arbitrary signs the first assertion and duality give an $L^r$ to $L^{r/(r-1)}$ contraction for $T_*$ and $T_*^*$. Both are positive and send one to at most one. Jensen therefore gives an $L^t$ to $L^{t/(r-1)}$ contraction for all $t\ge r$.

To prove (1), it suffices to consider a top singular pair of the compression between mean-zero spaces when its value $\theta$ is at least $1/3$. Take centered real unit vectors $f,g$ with positive pairing. They have uniformly bounded norms of every fixed order. Indeed projection off constants costs at most two on each $L^t$, so the singular equations and the previous contractions give this by a fixed number of steps from $t=2$.

Clip these functions at absolute value $\exp(10F)$ and center them again, obtaining $f_0,g_0$. Their $L^2$ errors are $O(e^{-80F})$ by the fixed moment bounds. Use $1+u f_0$ and $1+u g_0$ with $u=e^{-15F}$ in (3) after restriction and apply (4). The left hand side before the absolute value differs from $1+u^2\theta$ by $O(e^{-80F})$ using the removed mass and bounded tests. On the right each $s$-norm is at most
$$
        1+\tfrac{s-1}2 u^2(1+O(e^{-80F}))+O(u^3).
$$
The third moments are uniformly bounded and the arguments stay between $1/2$ and $3/2$. All remaining errors from (4) are $O(e^{-75F})$ since $F=o(\log m)$. Subtract one and divide by $u^2$. This yields (1). $\square$

The use of two laws is essential to the argument. The quantitative operator is defined with the original marginals throughout. We only transfer bounded tests to $\lambda_0$.
