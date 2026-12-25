# 1611　共轭方程的雅可比秩，非整块支集的最优统一亏损

2026-12-25 UTC · 手册第 2 问 · [一次交叠](1608_a_sharp_exponent_for_polynomial_tests_on_conjugate_coordinates.md#main) · [临界主项](1610_an_inverse_theorem_for_near_equality_in_conjugate_polynomial_tests.md#main) · [English proof](#english)

<a id="main"></a>
## 1　区分实际支集和可用坐标表

固定一个绝对不可约方程。设真正参与方程的嵌入有 $t$ 个，在所有共轭支集里总是同时出现的嵌入，每类恰有 $a$ 个。第 1608 篇的计数上界可改为
$$
                   C^k m^{h-2/(t+a)} .
$$
$a$ 整除 $t$。完整的延拓集合对应 $a=t$，否则 $a\le t/2$，故损失至少为 $4/(3t)$。**对每个 $a\mid t$ 都有达到这个指数的线性方程。** 其中 $a=t/2$ 的例子说明非整块时的 $4/(3t)$ 不能统一提高。

若是可约方程或者近似检验，应对精确化后的各不可约因子分别计算实际支集。给定 $t$ 个嵌入时，某个因子可能只用其中 $t-1$ 个，而这 $t-1$ 个刚好形成整块。这样的因子只损失 $1/(t-1)$。不能直接把非整块界套在全表上。

证明把 Goldstein、Guralnick 和 Isaacs 在置换模里对基支集的计数用于多项式的导数。先固定少于 $2k$ 份共轭方程就能分清所有类。因此保证所需偏导非零只用线性多个辅助变量，域次数增长时常数仍为 $C^k$。

<a id="english"></a>
# A rank bound for the Jacobians of translated polynomial tests

**Abstract.** For a polynomial on conjugate coordinates, the saving in a box count is controlled by the classes of embeddings that occur together in every translated support. With $t$ active embeddings and classes of size $a$, the saving is $2/(t+a)$. Every divisor $a$ of $t$ gives sharp examples. We use a support count for a family of gradients and a real sign-condition bound in growing dimension.

## 1. The statement for one equation

In [the setup of Note 1608](1608_a_sharp_exponent_for_polynomial_tests_on_conjugate_coordinates.md) consider a nonconstant absolutely irreducible polynomial $Q$ of degree at most $d$ with real coefficients on the $th$ readings. Suppose that each of the $t$ embeddings in $S$ is used. Partition the $k$ embeddings by the equivalence
$$
           \sigma\sim\tau\quad\Longleftrightarrow\quad
           1_{gS}(\sigma)=1_{gS}(\tau)\quad(g\in G).
$$
All classes have the same size $a$ by transitivity and each translate is a union of classes. Thus $a\mid t$, and $a=t$ precisely when $S$ is a block.

**Theorem 1.** With $C$ depending only on $t,h,d$,
$$
          |\{x\in\mathcal B(H)^h: Q(x_S)=0\}|
                         \le C^k m^{h-2/(t+a)}.                      \tag{1}
$$
This holds also for complex coefficients. For a general approximate test of [Note 1608](1608_a_sharp_exponent_for_polynomial_tests_on_conjugate_coordinates.md), a valid saving is
$$
                 \min_{\varnothing\ne U\subseteq S}
                            \frac{2}{|U|+a(U)},                       \tag{2}
$$
where the equivalence is formed with $U$ in place of $S$. Indeed the exact algebraic equation from the minor argument splits into at most $d$ absolutely irreducible factors, and the proof below works for algebraic coefficients of either real or complex type. An unused coordinate need not cost anything. For example a test on a block of $t-1$ embeddings can be placed in a larger nonblock list of $t$.

We first reduce the exact test to algebraic coefficients without changing its support or absolute irreducibility. Set up the linear nullspace of coefficients of the given degree vanishing on the finite solution set, over $\overline{\mathbb Q}$. The original polynomial is in its extension to $\mathbb C$. Having the specified degree, using every embedding, and being absolutely irreducible are jointly open in the Zariski topology there. For the last condition homogenize in the given degree and exclude the finite union of closed projective images of products of forms. Since the algebraic points of this linear space are dense, one such polynomial with algebraic coefficients exists. Its zero set contains all the required tuples.

## 2. A support count

We adapt the private-coordinate argument of [Goldstein, Guralnick and Isaacs, Theorem C](https://arxiv.org/pdf/math/0310169#page=7). Their theorem concerns translates of one vector in a primitive permutation action. We only prescribe the supports, and use groups of columns.

Choose at most $k$ translates covering $\Sigma$, then add translates refining the partition by membership until it is the full partition above. Each addition increases the number of parts, so fewer than $2k$ translates suffice in all. For each choose any one conjugate equation with that support. Consider a complex matrix with one row for each chosen translate, whose columns come in $k$ groups of $h$. Its nonzero column groups in each row are required to be exactly the given support. If its rank is $r$, choose a basis of $r$ rows. The basis covers all groups. Among the groups used only once by the basis, all those belonging to a given basis row necessarily have identical membership across **all** chosen rows. Indeed in a linear combination their presence is exactly the nonvanishing of the coefficient of that row. At most $a$ such groups occur in each basis row. Counting group occurrences gives
$$
                         rt\ge 2k-ar,\qquad r\ge 2k/(t+a).            \tag{3}
$$

## 3. Applying the count on a real locus

For each used embedding, select a partial derivative of $Q$ in its group that is a nonzero polynomial. If one of these derivatives vanishes at a solution, that solution also satisfies a second equation coprime to $Q$. By the grid and entropy estimate in [Note 1608, Section 3](1608_a_sharp_exponent_for_polynomial_tests_on_conjugate_coordinates.md), such tuples cost at most $C^k m^{h-2/t}$ in total, with the intersection empty in dimension one. On every remaining tuple the chosen partials and all their conjugates are nonzero.

In the $kh$ real coordinates of the readings impose the real and imaginary parts of the selected conjugate equations. For each selected row and each of its $t$ chosen partials $p$ in transported coordinates add a real variable $z$ and the equation
$$
                        z\big((\Re p)^2+(\Im p)^2\big)=1 .
$$
This gives an algebraic set in $N\le (h+2t)k$ real variables with defining degrees bounded in terms of $d$. Every remaining tuple lifts to it. At **every** point of this set the complex Jacobian in the original coordinates satisfies the support hypothesis of Section 2. The real and imaginary rows together have real rank at least its complex rank. The added equations have an invertible diagonal block in the added variables. The implicit function theorem applied to independent equations gives real dimension at most $kh-2k/(t+a)$, including at points where further equations are singular.

Use [Barone and Basu, Theorem 1.1](https://arxiv.org/pdf/1104.0636#page=3) for the signs of the grid cuts on the original coordinates. With $M=O(khH)$ linear tests and real dimension $j$, their bound on the total number of connected components across all sign conditions is at most
$$
                    C_1^N\sum_{i=0}^{j} 4^i\binom Mi
                             \le C_2^k H^j .                         \tag{4}
$$
For the last step divide by $H^j$, replace $H^{-j}$ by $H^{-i}$, and bound the resulting sum by $(1+4/H)^M$. The signs determine the half-open cells of side $1/2$ within $[-H,H]$. Full cell records determine the original tuples by the integer norm, so (3) and (4) prove (1).

## 4. Sharp examples for every class size

Write $t=a l$. Take totally real fields $K\supset F_1\supset\mathbb Q$ with $[K:F_1]=a$ and $[F_1:\mathbb Q]=l+1$. Such fields exist by adjoining roots of polynomials $\prod_{j=1}^r(T-Lj)-p$ of the required degrees. At each step choose a rational prime $p$ unramified in the previous field and $L$ a sufficiently large multiple of $p$. For $r\ge2$ the polynomial is Eisenstein at a place over $p$, and the signs on the two sides of each $Lj$ at distance one are opposite for large $L$. Degree one needs no extension.

Group the $k=a(l+1)$ embeddings into $l+1$ fibers of size $a$ over $F_1$. Choose a primitive integral element $\alpha$ of $F_1$ and a distinguished embedding $\iota$ of $F_1$. Use the linear equation on the first input
$$
 \operatorname{Tr}_{K/\mathbb Q}(\alpha x_1)-
                \iota(\alpha)\operatorname{Tr}_{K/\mathbb Q}(x_1)=0.  \tag{5}
$$
Its coefficients on the embeddings of $K$ are $\sigma(\alpha)-\iota(\alpha)$. Hence the support omits exactly one fiber, and its translates omit every fiber in turn. The classes are precisely those fibers. Since $\iota(\alpha)$ is irrational, (5) is equivalent to two rational trace equations. Their common kernel in $\mathcal O_K$ has rank $k-2$ by nondegeneracy of the trace pairing. Taking bounded multiples, of size at most $c_K H$, of a fixed lattice basis in this kernel and using the other inputs freely gives $\gg_K H^{kh-2}$ tuples. This is the exponent in (1), since $k=t+a$.

For $l=2$ this proves sharpness of the uniform saving $4/(3t)$ over nonblock **active** supports of even size. For odd $t$ the divisor condition can give a stronger saving. The argument does not assert attainment for every prescribed group action.
