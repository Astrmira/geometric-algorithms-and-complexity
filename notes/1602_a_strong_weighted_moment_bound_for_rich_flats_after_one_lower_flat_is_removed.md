# 1602　从富仿射空间中删去一个最重真子空间，剩余质量有无对数的临界矩界

2026-12-25 UTC · 手册第 2 问 · [实际输入的质量分布](1599_near_extremal_row_hulls_force_an_incidence_subtable_with_both_degree_scales.md#main) · [Elekes–Tóth、Lund 与 Beck 的定理](https://arxiv.org/pdf/1708.00039#page=2) · [English proof](#english)

<a id="main"></a>
## 1　所有尺度合起来只付一次

在任意实仿射空间中给互异点任意非负质量，总质量至多一，最大单点质量 $\omega$。每个 $k$ 维仿射空间 $F$ 内删掉质量最大的一个 $(k-1)$ 维仿射空间，记剩余质量为 $\sigma(F)$。对固定 $k\ge1$ 有
$$
 \boxed{\displaystyle
      \sum_{\substack{\dim F=k\\ \sigma(F)\ge t}}\sigma(F)^k
                             \ \le C_k(1+\omega/t^2)}\qquad(0<t\le1).
$$
空间可以在所给输入的仿射包内任意选取。常数不依赖环境维数。没有要求各个 $F$ 内部非退化。

一档档用富空间数目上界再相加，常数项原本会重复 $\log(1/t)$ 次。这里对质量至少 $\sqrt\omega$ 的非退化空间数所有张成的余维一子空间。每对子空间族最多重复一个，合起来仍是正确的次数。对于退化的 $F$，先找其中非退化且仍有相当质量的低维部分，再用独立抽样补足剩余方向。每个固定低维部分只支付自身质量的相应次幂。

<a id="english"></a>
# A strong weighted moment bound for rich flats after removing one lower flat

**Abstract.** For every affine $k$-flat remove a heaviest hyperplane within it and measure the remaining mass. The sum of the $k$-th powers of all remaining masses above a threshold $t$ is bounded by a constant times $1+\omega/t^2$, where $\omega$ is the largest atom. The ambient dimension does not enter the estimate. Counting spanned subflats across all rich scales eliminates a logarithm.

## 1. Statement

Let a finite set $X$ of distinct points in a real affine space carry a nonnegative measure $w$ of total mass at most one. Let $\omega$ be an upper bound on its atoms, with $0<\omega\le1$. For an affine $k$-flat $F$, $k\ge1$, set
$$
              \sigma(F)=w(F)-\max_{G\subset F,\ \dim G=k-1} w(G).
$$
Only finitely many $F$ have positive residual mass, since the positive labels in such a flat span it.

**Theorem 1.** For fixed $k\ge1$ and $0<t\le1$,
$$
                   \sum_{F:\,\dim F=k,\ \sigma(F)\ge t}\sigma(F)^k
                            \ll_k 1+\omega/t^2 .                    \tag{1}
$$
In particular the number of flats with $\sigma(F)\ge t$ is $O_k(t^{-k}+\omega t^{-k-2})$. For $n$ uniform points, if $r(F)$ counts the points left after deleting a heaviest proper flat, the moment form is
$$
             \sum_{F:\,\dim F=k,\ r(F)\ge h}r(F)^k
                              \ll_k n^k+n^{k+1}/h^2 .               \tag{2}
$$
The constant term in (1) cannot be omitted, even for measures with arbitrarily small atoms on a single $k$-flat.

## 2. Counting subflats across the large scales

A $j$-flat $A$ is called $\alpha$-nondegenerate here if it has positive mass and every proper affine subflat carries at most $\alpha w(A)$. We first prove a bound for sufficiently small fixed $\alpha_j>0$ using counting measure on $n$ distinct points. Put $r_A=|A\cap X|$. For each $j\ge1$, write $\mathcal A$ for all the $\alpha_j$-nondegenerate $j$-flats. Then
$$
              \sum_{A\in\mathcal A:\ r_A\ge h} r_A^j
                             \ll_j n^j+n^{j+1}/h^2 .                \tag{3}
$$

We use the following two results, stated together in [Lund, Two theorems on point-flat incidences, Theorems 1, 3, 4 and 5](https://arxiv.org/pdf/1708.00039#page=2).

* The Szemerédi–Trotter bound for lines and the rich-flat bound of Elekes and Tóth, also in Lund's stronger form, give at most $O_j(n^{j+1}/s^{j+2}+n^j/s^j)$ nondegenerate $j$-flats with at least $s$ points. For $s\le j$ use the trivial count $O_j(n^{j+1})$ of flats spanned by the input.
* For $j\ge2$ choose $\alpha_j$ strictly below the concentration constant in Beck's theorem on spanning $(j-1)$-flats. Each $A$ then contains $\gg_j r_A^j$ distinct $(j-1)$-flats spanned by $A\cap X$. For $j=1$ use the $r_A$ points themselves.

For $r_A<\sqrt n$ sum the rich-flat estimate on dyadic classes starting at $\max(h,1)$. The contribution of a class starting at $s<\sqrt n$ is $O_j(n^{j+1}/s^2)$, including the second term. This gives the second term in (3).

For $r_A\ge\sqrt n$ there are $O_j(n^{j/2})$ flats in $\mathcal A$. Use Beck's bound on each and count the union of their collections of spanned $(j-1)$-flats. The universe has size at most $\binom nj$. Two distinct $j$-flats contain at most one common $(j-1)$-flat. Hence the sum of the collection sizes is at most
$$
                       \binom nj+\binom{O_j(n^{j/2})}{2}=O_j(n^j),
$$
where the second term counts pairs. This uses $b\le 1+\binom b2$ for multiplicity $b\ge1$. It proves (3). The single count above $\sqrt n$ is important because the second term of the rich-flat estimate alone would give a constant times $n^j$ at every large scale.

## 3. Arbitrary weights on nondegenerate flats

For a sufficiently small constant $\beta_j>0$ depending on $\alpha_j$, we claim
$$
       \sum_{\substack{\dim A=j,\ w(A)\ge u\\
                  A\ \beta_j\text{-nondegenerate}}}w(A)^j
                                \ll_j 1+\omega/u^2 .                \tag{4}
$$
This holds also for $j=0$, where nondegeneracy is automatic: the number of points of mass at least $u$ is at most $1/u$, and if it is positive then $u\le\omega$.

Take $j\ge1$. On a $\beta_j$-nondegenerate flat the product mass of ordered affinely independent $(j+1)$-tuples is at least $(1-\beta_j)^j w(A)^{j+1}$ by sequential choice. Such tuples determine their flat. Thus the sum of $w(A)^j$ over the indicated flats is at most $O_j(1/u)$. If $u\le C_j\omega$ this implies (4), so take $u>C_j\omega$ for a sufficiently large fixed $C_j$.

Sample points independently with probabilities $w_x/\omega$. Let $n'$ be the sample size. For each flat under consideration write $z=w(A)/\omega$. With probability at least $3/4$ the sample in $A$ has at least $z/2$ points and is $\alpha_j$-nondegenerate. Here is a verification uniform in $A$. The lower-tail failure has probability at most $\exp(-z/8)$. If a proper subflat contains at least $\alpha_j z/2$ sampled points, then one spanned by $i\le j$ of those points does. Sum over ordered choices of these $i$ points. The sum of the probabilities that the chosen points occur is at most $z^i$. Conditional on their occurrence the other points in their proper span have mean at most $\beta_j z$. With $\beta_j\le\alpha_j/16$ and $z$ large, the probability they supply the remaining $\alpha_j z/2-i$ points is at most $\exp(-c_j z)$ by the upper-tail Chernoff bound. Summing over $i=1,\ldots,j$ proves the assertion.

Also $\mathbb P(n'>8/\omega)\le1/8$ by Markov's inequality. On samples of size at most $8/\omega$, sum (3) with $h=u/(2\omega)$ and multiply by $(2\omega)^j$. Each desired flat contributes at least $w(A)^j$ with probability at least $1/2$, including the sample size restriction. Taking expectations proves (4).

## 4. A smaller flat and its extensions

Fix $\beta>0$ smaller than all the $\beta_j$ for $1\le j\le k$. Starting at any $F$ in (1), if there is a proper subflat with more than a $\beta$ fraction of the current mass, pass to such a subflat. Stop at a nondegenerate flat $A$ of dimension $j\le k$, possibly a point. Fix one choice for each $F$. We have
$$
                   w(A)\ge\beta^k w(F)\ge\beta^k t .                \tag{5}
$$

For fixed $A$ choose $k-j$ successive labels of $F$ outside the affine span of $A$ and the previously chosen labels. At every step before the last the span is proper in $F$, so the mass available is at least $\sigma(F)$. This holds also for the last choice. The product mass of successful tuples is at least $\sigma(F)^{k-j}$. Such a tuple together with $A$ determines $F$, so among all $F$ assigned to this $A$,
$$
                       \sum_F \sigma(F)^{k-j}\le1 .
$$
If $j=k$ this just counts $A$ itself. By (5),
$$
                       \sum_F \sigma(F)^k
                            \le \beta^{-kj}w(A)^j .
$$
Sum over possible $A$ using (4) with $u=\beta^k t$, and then over the $k+1$ choices of $j$. This proves (1). $\square$

For the final assertion following (2), put $n$ points in affine general position in a fixed $k$-flat and take equal weights. At most $k$ points lie on a hyperplane of the flat, so $\sigma(F)$ tends to one while $\omega$ tends to zero.
