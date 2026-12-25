# 1610　共轭多项式检验的逆定理，临界主项只能来自相对迹超平面

2026-12-25 UTC · 手册第 2 问 · [共轭支集](1608_a_sharp_exponent_for_polynomial_tests_on_conjugate_coordinates.md#main) · [非线性亏损](1609_uniform_nonlinear_savings_by_determinants_at_all_real_embeddings.md#main) · [English proof](#english)

<a id="main"></a>
## 1　逆命题

沿用第 1608 篇 $t,h,d\ge1$，$m=H^k$，$b$ 为所用嵌入有序列表的轨道大小。把原检验多项式 $P$ 的最大系数绝对值归一化到一，容差取 $H^{-Ab}$。固定任意 $B>0$ 后，$A$ 取足够大。存在只依赖 $t,h,d$ 的 $\delta>0$，满足下述结论。

除了至多 $C^k m^{h-1/t-\delta}$ 个有序组，全部通过者都位于至多 $d$ 个相对迹超平面上。这些平面必须来自指数 $t$ 的同一个子域 $F\subseteq K$，所用嵌入恰为 $F$ 上同一嵌入的全部延拓。用一组公共系数 $u_i\in K$ 及 $c\in F$ 写一个平面，方程为
$$
                      \operatorname{Tr}_{K/F}\left(\sum_i u_i x_i\right)=c .
$$
而且 $P$ 与一个含有所列全部线性因子的实多项式的系数距离至多 $H^{-Bb}$。精确检验时 $P$ 自身含有全部所列因子。命题只管主项，不声称每个平面都有大量解，也不要求原来的 $P$ 有代数系数。

<a id="english"></a>
# An inverse theorem for near equality in conjugate polynomial tests

**Abstract.** Up to a uniform power saving, a polynomial test on conjugate coordinates selects only points on relative trace hyperplanes. This holds with real coefficients and a nonzero tolerance. A single small perturbation of the polynomial includes all the selected linear factors at once.

## 1. Statement and conventions

Use [Note 1608](1608_a_sharp_exponent_for_polynomial_tests_on_conjugate_coordinates.md) with $m=H^k$, ordered orbit size $b$, and a real polynomial $P$ of total degree at most $d$ on the $th$ readings, normalized by its largest coefficient in absolute value. Fix $B>0$. For $A$ sufficiently large in terms of $t,h,d,B$ write
$$
             X=\{x\in\mathcal B(H)^h:|P(x_S)|<H^{-Ab}\}.
$$
There is $\delta>0$ depending only on $t,h,d$ with the following property. All but at most
$$
                           C^k m^{h-1/t-\delta}                      \tag{1}
$$
elements of $X$ are covered by at most $d$ distinct affine hyperplanes on the $th$ readings. If the collection is nonempty then $S$ is the set of all extensions of an embedding $\iota$ of a subfield $F$ with $[K:F]=t$. For each listed plane there are $u_1,\dots,u_h\in K$, not all zero, and $c\in F$ giving its equation
$$
               \sum_{\sigma\in S}\sum_{i=1}^h \sigma(u_i) X_{\sigma i}
                         =\iota(c).                                 \tag{2}
$$
In particular a tuple lies on it precisely when $\operatorname{Tr}_{K/F}(\sum_i u_i x_i)=c$. There is a single nonzero real polynomial of degree at most $d$ within $H^{-Bb}$ of $P$ in maximum coefficient norm which is divisible by all the plane equations. For exact zero tests one can use $P$ itself. The constant $C$ is uniform in the field and in $P$.

## 2. A simultaneous exact perturbation

Use the monomial matrix on $X$ from Section 2 of [Note 1608](1608_a_sharp_exponent_for_polynomial_tests_on_conjugate_coordinates.md). If $X$ is empty there is nothing to prove. Its rank $r$ is less than the number of columns. Choose $r$ independent rows and an invertible $r$ by $r$ minor on them. Its determinant is a nonzero algebraic integer in a field of degree $b$, all of whose conjugates are at most $r!H^{dr}$ in absolute value. Thus its inverse matrix has entries bounded by $H^{C_0 b}$, by the norm bound and cofactors. Correct the coefficients on just those columns to remove the $r$ errors. For large enough $A$ the correction in maximum norm is at most $H^{-Bb}$. The resulting real polynomial $P'$ is nonzero and vanishes on all rows since they lie in the chosen row span.

## 3. Extraction of the planes

Independently take a nonzero polynomial in the nullspace over the normal closure of $K$. Factor over $\overline{\mathbb Q}$ as in [Note 1608](1608_a_sharp_exponent_for_polynomial_tests_on_conjugate_coordinates.md). Split the tuples among at most $d$ irreducible factors, assigning multiple zeros arbitrarily. If a factor uses fewer than $t$ embeddings, its tuples cost at most $C^k m^{h-1/(t-1)}$ when $t>1$. If $S$ is not a block use the second estimate of that note. Both estimates save a fixed positive power beyond $1/t$.

For a block, identify $K$ with one chosen embedded copy and write $F$ for the fixed field of the setwise stabilizer as in Section 4 of that note. If $n=th\ge2$ and the factor has degree at least two, (1) of [Note 1609](1609_uniform_nonlinear_savings_by_determinants_at_all_real_embeddings.md) gives the additional saving
$$
                    \frac{1-2^{-1/(n-1)}}{2t}
$$
by choosing its tolerance exponent $\eta=(1-2^{-1/(n-1)})/2$. If $n=1$ there is no such irreducible factor.

It remains to treat a linear equation $Q$. A Galois translate preserving $S$ but changing its plane imposes a second independent equation or has inconsistent intersection. This includes automorphisms fixing the whole normal closure. In the consistent case Section 3 of [Note 1608](1608_a_sharp_exponent_for_polynomial_tests_on_conjugate_coordinates.md) gives a saving $2/t$ in place of $1/t$. We need therefore retain only planes invariant under every automorphism of $\overline{\mathbb Q}$ fixing $F$, acting on the coefficients and permuting the coordinate labels.

To descend such a plane, choose a tuple $w\in K^h$ with $Q(w_S)\ne0$. Such a tuple exists since the readings of an $F$-basis of $K$ span the full space on one fiber by separability, and one can also use the zero tuple. Normalize $Q(w_S)=1$. Each conjugate over $F$ now has the same normalization and equals $Q$. The constant coefficient lies in $F$. The coefficients at the chosen inclusion $K\hookrightarrow\overline{\mathbb Q}$ are fixed by all automorphisms over $K$ and so belong to $K$. Transitivity then gives exactly (2) after undoing the identification. In particular the plane is real.

## 4. Detecting all factors at once

Finally discard each listed plane whose equation does not divide $P'$. On such a plane the chosen tuples satisfy a nonzero restriction of $P'$. For $n=1$ the intersection is empty. For $n\ge2$ the additional equation has to be transported to all the fibers even though $P'$ has real coefficients. To see that this is possible, consider the degree-at-most-$d$ nullspace on the chosen tuples. Both this space and the subspace of polynomial multiples of the plane equation are defined over the normal closure. The first is not contained in the second after extending to the reals, hence not over the original field by row reduction. Take a polynomial over that field vanishing on the tuples and not divisible by the plane equation.

Transporting the two equations by the embeddings now gives at most $C^k m^{h-2/t}$ possibilities, as their real dimension on each fiber is at most $n-2$. Hence the discarded planes cost only (1). Every remaining equation divides the same $P'$, so the product of the distinct linear factors divides it. For the exact test start with $P'=P$. Taking a positive minimum of the applicable savings proves the theorem.

When $H\to\infty$, the factor $C^k$ is $m^{o(1)}$. Thus any sequence attaining exponent $h-1/t$ forces a block and at least one trace plane, with a power saving for everything outside the listed planes. No bound on the coefficients $u_i,c$ or converse abundance statement for a specified plane is implicit in the result.
