# 1609　逐个实嵌入上做行列式估计，排除达到临界指数的非线性方程

2026-12-25 UTC · 手册第 2 问 · [共轭检验](1608_a_sharp_exponent_for_polynomial_tests_on_conjugate_coordinates.md#main) · [English proof](#english)

<a id="main"></a>
## 1　非线性必有额外亏损

设 $K/F$ 为全实数域扩张，$[K:F]=t$，$[F:\mathbb Q]=f$。对 $h$ 个代数整数，仍要求所有共轭绝对值至多 $H$。在 $F$ 的一个实嵌入上读取全部延拓，得到 $n=th$ 个实数。若这些读数满足次数 $D\ge2$ 的绝对不可约方程，解数至多
$$
                    C^f H^{f(n-2+D^{-1/(n-1)}+\eta)}
                    \qquad(\eta>0).
$$
根判别式有界时，指数中的 $D^{-1/(n-1)}$ 可换为 $1/D$。常数不随域次数、系数或高度变化。后一界在固定域上可由一条幂函数图和自由坐标达到主幂。

第一条只要求系数为代数数。一组测试点给出的非零整数行列式必须至少在一个嵌入上绝对值不小于一。为同时用上所有嵌入，在 $F$ 的每个实位置分别选光滑小片，且各位置内同时容许 $t$ 份延拓的所有排列。第二条另用短的相对基和二元切片。下一篇处理任意实系数、非零容差和逆命题。

<a id="english"></a>
# A uniform nonlinear saving by determinants at all real embeddings

**Abstract.** On a full fiber of embeddings of a totally real field we prove a strict improvement over the elementary hypersurface count for any absolutely irreducible nonlinear equation. Constants are exponential in the base field degree, with a base independent of the field. A short relative basis gives the stronger plane-curve exponent when the root discriminant is bounded.

## 1. Statement

Use the box $\mathcal B(H)$ of [Note 1608](1608_a_sharp_exponent_for_polynomial_tests_on_conjugate_coordinates.md). Let $K/F$ be totally real with $[F:\mathbb Q]=f$, $[K:F]=t$, and choose the $t$ extensions $S$ of a single embedding of $F$. Take $h\ge1$, $n=th\ge2$, and an absolutely irreducible polynomial $Q$ in $n$ variables over $\overline{\mathbb Q}$ of degree $D\ge2$. For fixed $n,D$ and $\eta>0$, the number of $x\in\mathcal B(H)^h$ with $Q(x_S)=0$ is at most
$$
                C^f H^{f(n-2+D^{-1/(n-1)}+\eta)}.                    \tag{1}
$$
If $|\operatorname{disc}K|^{1/(ft)}\le R_0$, the count is at most
$$
                C_{R_0}^f H^{f(n-2+1/D+\eta)}.                        \tag{2}
$$
The constants may depend on $n,D,\eta$. In both statements they are independent of the coefficient field and its heights. The argument is a form of the Bombieri–Pila determinant method. For context see [Marmon](https://arxiv.org/abs/0905.4443) on hypersurfaces and [Paredes and Sasyk](https://arxiv.org/abs/2101.12174) on global fields. We give the estimates with the degree dependence needed here.

## 2. A determinant on a smooth piece

Put $s=n-1$. Use a degree-compatible monomial order, and take the monomials of degree at most $l$ not divisible by the leading monomial of $Q$. Write $N$ for their number, $W$ for the sum of their degrees, and $E$ for the smallest possible sum of degrees of $N$ distinct monomials in $s$ variables. As $l\to\infty$,
$$
 \begin{aligned}
 N &= \binom{l+n}n-\binom{l-D+n}n\sim D l^s/s!,\\
 W &\sim \frac{s}{s+1}lN,\qquad
 E \sim \frac{s}{s+1}D^{1/s}lN .
 \end{aligned}
$$
The second line follows by summing the counting function up to the cutoff and subtracting from the cutoff times the count. For $E$ the cutoff is asymptotic to $D^{1/s}l$, with only $O(l^{s-1})$ monomials at the last degree. Fix $D^{-1/s}<a<1$ with $a<D^{-1/s}+\eta$, and then $l$ large enough that $aE>W$.

In a box $[-H,H]^n$ consider the real zeros of any conjugate of $Q$, with coordinates possibly permuted. After rescaling, the [Yomdin–Gromov lemma, Theorem 1](https://arxiv.org/pdf/2009.02082#page=1) covers these zeros by a bounded number of maps on parameter cubes of dimension at most $s$, with derivatives through order $E+1$ bounded. This uses real and imaginary parts, and we can add dummy parameters. Subdivide the cubes into pieces of side at most $H^{-a}$. In the original coordinates we get $O(H^{as})$ pieces of diameter $O(H^{1-a})$.

For $N$ points on a single such piece the monomial determinant has absolute value at most
$$
                            C_1 H^{W-aE}.                             \tag{3}
$$
This applies also to every permutation of the variables of the monomials. Divide each column by $H$ raised to its degree. Expand the resulting functions of the parameters by Taylor's theorem at a common interior point of the parameter piece through order $E-1$. A column of multi-index $\alpha$ has size $O(H^{-a|\alpha|})$, and a remainder has size $O(H^{-aE})$. Repeated multi-indices lead to proportional columns. Without a remainder the distinct indices therefore cost at least $E$ degrees in total. There are boundedly many terms, with constants depending on the fixed $l$. This proves (3).

## 3. The simultaneous choice

For each embedding of $F$ fix an extension to $\overline{\mathbb Q}$ taking the original place there, thereby ordering the $t$ readings and giving an equation on that fiber. Assign a piece to each tuple at each of the $f$ places, resolving overlaps in any fixed way. There are at most $(C_2 H^{as})^f$ groups.

In one group choose any $N$ tuples and take their determinant at the original place. It is an algebraic integer. Every conjugate reads one of the $f$ groups of coordinates with some permutation within the fiber. By (3) every conjugate has modulus less than one for $H$ large enough, independently of $f$. The determinant vanishes. The argument does not require the tuple of monomials to be invariant under permutations.

Consequently all tuples in one group satisfy a second nonzero polynomial of degree at most $l$ over $\overline{\mathbb Q}$ using only the chosen monomials. This holds also for fewer than $N$ tuples. The polynomial is not divisible by $Q$, by the leading monomial rule. Transport the two equations to each of the $f$ places. Their common real zeros have dimension at most $s-1$. Within a box of diameter $O(H^{1-a})$ the grid bound of [Note 1608, Section 3](1608_a_sharp_exponent_for_polynomial_tests_on_conjugate_coordinates.md) gives $O(H^{(1-a)(s-1)})$ records per place. The full record determines the tuple by the algebraic integer norm. Multiplying and summing over groups gives
$$
           C^f H^{f(as+(1-a)(s-1))}=C^f H^{f(s-1+a)} .
$$
This proves (1), enlarging $C$ for bounded $H$ by the grid bound. In particular for $t=1$ and $h=2$ we already have the exponent $1/D+\eta$ over any totally real base field.

## 4. Bounded relative coordinates

Assume the root discriminant bound in (2). There is an $F$-basis $b_1,\ldots,b_t$ of $K$ in $\mathcal B(C_3)$ for $C_3$ depending only on $R_0,t$. Here is a counting proof. For $M\ge2$, the box contains at least $(M/\sqrt{R_0})^{ft}$ elements by translation averaging. If they lie in a proper $F$-subspace, at each place of $F$ their $t$ readings lie in a proper linear subspace of $\mathbb R^t$. Indeed extend an $F$-basis of that subspace to a field basis and use the invertible matrix of embeddings. There are at most $C_t M^{t-1}$ grid records per place, contradicting the lower bound for large fixed $M$. This proves the assertion.

Use the $t$ numbers $\operatorname{Tr}_{K/F}(b_j x_i)$ for each of the $h$ inputs. They are algebraic integers of $F$ bounded at every place by $t C_3 H$. The map from the original readings to these $n$ numbers at the chosen place is invertible by the same embedding matrix. Thus we count $n$ elements of the box of $F$ of radius $O(H)$ satisfying an absolutely irreducible polynomial of the same degree, without any restriction on its new coefficients.

## 5. Plane sections

For clarity we justify the uniform choice of two slicing directions over the rationals. For an absolutely irreducible polynomial $P$ in $n\ge3$ variables over $\overline{\mathbb Q}$ of degree $D$, we can apply an invertible integer linear substitution with bounded entries and nonzero determinant so that:

* the coefficient of the $D$-th power of the first new variable is nonzero;
* outside the zeros of a nonzero polynomial of bounded degree in the last $n-2$ variables the plane section is absolutely irreducible.

All bounds here depend only on $n,D$. One justification of the generic assertion is as follows. For the complex affine hypersurface, the variety of two distinct points on it and a plane through both is irreducible. Over the irreducible base of ordered distinct pairs, the choices are projective spaces of directions modulo their joining direction, locally trivial on coordinate charts. The map to affine planes is dominant, since a general plane restriction has positive degree and infinitely many zeros. Hence the generic fiber is irreducible over the function field of the planes. If the geometric generic section had several components, the pairs on a common component and the pairs on different components would give a union of two proper closed sets in the generic fiber. Indeed take the unions of the corresponding products of components and remove the diagonal. Both unions descend since the components are permuted by the Galois group. This contradicts irreducibility. The general section is reduced as well. Restriction to a general affine line has degree $D$ and simple roots, by the nonzero discriminant in one variable after choosing a direction where the leading form is nonzero. This rules out a power on the generic plane. The irreducibility used for the pair variety concerns the original hypersurface, not its sections.

For an effective uniformity argument, reducible degree-$D$ homogeneous ternary forms constitute a closed projective set, the finite union of images of multiplication of forms of complementary positive degrees. Its equations can be fixed once for $D$. Homogenize the plane restriction. For a generic invertible substitution and generic last $n-2$ coordinates, at least one defining equation is nonzero. Select one of its nonzero coefficients as a polynomial in those last coordinates. It is a nonzero polynomial of bounded degree in the substitution entries. Multiply it by the determinant and the first leading coefficient. A polynomial of bounded degree cannot vanish throughout an integer grid of larger side length, by successive univariate interpolation. This gives the claimed bounded choice, also ensuring that homogenization has no spurious factor at infinity.

If the substitution matrix is $M$, use the integral coordinates $\operatorname{adj}(M)y$ for the original vector $y$ of trace coordinates. The scalar $\det M$ in the inverse just rescales all new coordinates by the same nonzero rational number and preserves the section properties. Every new coordinate is in a box of radius $O(H)$ in $F$. That box has size $B\le (C_4 H)^f$. For at most $O(B^{n-3})$ exceptional choices of the last coordinates, the first leading coefficient still gives at most $D B$ choices for the first two. This uses the elementary grid zero bound proved by induction on the number of variables, separating the zeros of the leading coefficient. For at most $B^{n-2}$ other choices, the plane case of Section 3 gives at most $C_5^f H^{f(1/D+\eta)}$ possibilities. This proves (2), including $n=2$ directly by Section 3.

For fixed fields and a fixed relative basis, a graph $y_2=y_1^D$ with the other coordinates free realizes the exponent $n-2+1/D$. Use the basis coefficients in $F$ as the variables $y_i$, restrict all of them to a sufficiently small constant times $H$ at every place, and restrict $y_1$ to a sufficiently small constant times $H^{1/D}$. Integral basis elements over $F$ in the sense of Section 4 make all resulting inputs integral. Translation averaging supplies the required number of choices.
