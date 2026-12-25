# 1497　临界表上逐行、逐束选择的隐式代数读数

2026-12-25 UTC · 手册第 2 问 · [早晚表与恢复](1347_projective_projections_and_additive_energy_in_near_incidence_tables.md#english) · [伴随矩阵](1485_local_projective_models_with_algebraic_coordinates_over_real_parameters.md#english) · [English proof](#english)

<a id="main"></a>
## 1　读数条件

用 [第 1 节](1347_projective_projections_and_additive_energy_in_near_incidence_tables.md#english) 的早期与晚期表。早期一行作中心时要读邻点的横坐标，一个点作中心时要读邻行的斜率。每个中心独自选择一张实数表 $z$。各次关联可以用不同整系数多项式和任意实根。准确度为 $\eta=H_-B^{-\log^2(2m)}$。

**定理 1。** 固定 $p\ge1$ 和 $0<\gamma<1$，有 $\sigma>0$。每个中心的表长至多 $m^\sigma$ 时，至多 $m^{4-\sigma}$ 次关联的读数能在误差 $\eta$ 内用以下实数 $u$ 表出，
$$
         F(z,u)=0,\qquad F(z,T)\not\equiv0,\qquad
         \deg F\le p,\qquad \|F\|_1\le\exp(m^{1-\gamma}).
$$
这里的范数是全部整系数绝对值之和。每个 $F$ 可以使用本中心的整张表。方程允许降次和重根。次数 $p$ 需固定。

## 2　证明方法

若有 $m^{4-o(1)}$ 次可读关联，用 [单个中心抽样](1347_projective_projections_and_additive_energy_in_near_incidence_tables.md#english)，只在 $m^{\alpha+o(1)}$ 个中心调用读数，就能恢复至少 $m^{3-\lambda}$ 个真点到容许误差，$\lambda=\gamma/4$。关键在于单个输出的运算次数只依赖 $\lambda$，与任意小的 $\alpha>0$ 无关。

三个恢复点的弓高写成两个多项式的商。分子分母分别用伴随矩阵消元，避免其他根选择令分母为零。每个非零值的对数都在两个参数多项式的对数差除以一个有界正整数附近。对所有参数的单项式向量作整数行消元，得到的倍增档数上界为 $m^{1-\gamma+O_{p,\lambda}(\alpha)+o(1)}$。而 [遗传分离引理](1347_projective_projections_and_additive_energy_in_near_incidence_tables.md#english) 强制至少 $m^{1-\lambda-o(1)}$ 档。取足够小的 $\alpha$ 即矛盾。

<a id="english"></a>

# Implicit algebraic readings on rows and pencils of a critical table

**Abstract.** Each row of a nearly incident point-line table can use a separate list of real parameters to predict the abscissae on that row. Each prediction can be any root of its own bounded-degree equation over the entire list. Under the later-use assumptions of Note 1347 the number of accurate predictions saves a fixed power. The same assertion holds for predicting slopes separately at each point. Eliminating numerators and denominators separately permits multiple roots and avoids any condition on the unused branches.

## 1. Setting

Use the two tables of Note 1347, Section 1. The early sites $(x_v,y_v)$ and rows $(s_i,b_i)$ number $m^{3+o(1)}$ on each side, with degrees $m^{1+o(1)}$, $0\le x_v,s_i\le1$ and vertical incidence errors at most $\tau$. Each closed interval of length $\omega$ contains at most $g=m^{o(1)}$ incident abscissae on any row and at most $g$ incident slopes in any pencil. With $n$ the total vertex count, write
$$
             B=2n/\omega,\qquad \eta=H_-B^{-\log^2(2m)},\qquad
             \rho=H_-B^{-10}.
$$
Use all the size, history and scale conditions of that section. In particular $\tau\le H_-B^{-\log^3(2m)}$ and the later rows are in the original plane.

Choose rows as centers and predict abscissae of adjacent sites, or choose sites as centers and predict slopes of adjacent rows. In either case a flag is one designated incidence.

**Theorem 1.** Fix a positive integer $p$ and $0<\gamma<1$. For some $\sigma>0$ the following holds for all sufficiently large indices of the sequence. At each center choose a list $z$ of at most $m^\sigma$ arbitrary real numbers. Mark a flag if its quantity to be predicted is within $\eta$ of a real $u$ satisfying
$$
          F(z,u)=0,\quad F(z,T)\not\equiv0,\quad
          F\in\mathbb Z[Z,T],\quad
          \deg F\le p,\quad \|F\|_1\le\exp(m^{1-\gamma}).            \tag{1}
$$
Here $Z$ is a tuple of variables and the norm is the sum of the absolute coefficients. The polynomial and root may vary with the flag. At most $m^{4-\sigma}$ flags are marked.

We prove the equivalent sequential obstruction. There cannot be $m^{4-o(1)}$ marked flags with maximum list size $m^{o(1)}$. If no fixed exponent works on a sequence, choosing counterexamples at increasing indices with $\sigma$ tending to zero gives this obstruction. The same argument works for a varying choice of orientation.

## 2. Recovery with a bounded number of operations

Take $\lambda=\gamma/4$ and any fixed $0<\alpha<1$. Assume that $m^{4-o(1)}$ flags are marked with lists of length $m^{o(1)}$. By Note 1347, Sections 3 to 5, sample $m^{\alpha+o(1)}$ centers, using their exact coordinates and predictions at their marked flags. At least $m^{3-\lambda}$ original sites can be obtained to maximum error $\rho$. We recall the details relevant to complexity.

The asymmetric block there has $m^{1+2\alpha+o(1)}$ centers, each with $m^{1+o(1)}$ marked neighbors, and $m^{2+\alpha+o(1)}$ opposite vertices of degrees $m^{\alpha+o(1)}$. Use a separated color. For each center, split its neighbors in halves. On each half there are at least $m^{1+\alpha-o(1)}$ other centers reached in two steps, by uniqueness of a common neighbor. Sampling the indicated number of centers suffices to reach both halves at every center. At a sampled center its coordinates and the predicted first coordinate of a neighbor give the latter's second coordinate by the incidence equation. Two such neighbors recover any block center by a join or a meet. These centers in turn recover every opposite vertex in the block.

Starting with $m^{2+\alpha+o(1)}$ recovered vertices, the propagation in Section 4 of that note yields the required number of sites in at most $2+\lceil\log_2(1/\lambda)\rceil$ further layers. All choices use the true flags. Every join or meet uses a true gap at least $\omega$, and accumulated errors after any fixed number of layers are bounded by $B^{O(1)}(\eta+\tau)\le\rho$. Thus each recovered coordinate uses only a bounded number of arithmetic operations, **independent of $\alpha$**, on sampled coordinates and chosen roots of (1). Fix one such expression per recovered coordinate.

## 3. Counting possible chord errors

Combine all sampled coordinates and real lists in one tuple $Z_*$ of length at most $m^{\alpha+o(1)}$. Each chord error on the recovered sites, using the separated triples in Note 1347, Lemma 4, is a quotient $A/C$ of integer polynomials evaluated on $Z_*$ and at most $l$ roots from (1), with $l$, degrees and coefficient norms bounded in terms of $\lambda$. This follows by unfolding the expressions and clearing the finitely many nonzero denominators. The chord denominators stay nonzero under the allowed motions. Consider only the nonzero chord errors.

For either evaluation $V=A,C$, take the root equations, deleting leading powers of $T$ having zero coefficient at $Z_*$. All remaining leading coefficients are nonzero there. As in Note 1485, Section 2, let the companion matrices act on separate factors of a tensor product. After evaluation, the chosen roots occur on one common eigenvector, including for repeated roots. The matrix polynomial giving $V$ has dimension at most $p^l$. Clear its denominators by a common product $a$ of bounded powers of leading coefficients. For the resulting matrix $M$ the polynomial
$$
                            \det(a T I-M)
$$
has $V$ as a root and does not vanish identically after specialization. If no roots are used apply the same argument with a one-dimensional matrix. The degrees of the coefficients as integer polynomials in $Z_*$ are bounded by an integer $h=h(p,\lambda)$ and their coefficient norms are at most $\exp(C_{p,\lambda}m^{1-\gamma})$. Indeed only bounded sums and products are used, and the coefficient one-norm is submultiplicative. This argument applies separately to $A$ and $C$ even when another choice of roots would make $C$ vanish.

For each nonzero $V$, a largest term in its equation is at most a bounded multiple of the next largest term. Hence for some nonzero coefficient evaluations $P(Z_*),Q(Z_*)$ and some bounded positive integer $j$,
$$
           \left|j\log |V|-\log |P(Z_*)|+\log |Q(Z_*)|\right|
                           \le C_{p,\lambda}.                       \tag{2}
$$
The monomial vector of degree at most $h$ on $Z_*$ has dimension $q\le m^{h\alpha+o(1)}$. By the integer row estimate of Note 1347, Lemma 5, all the nonzero coefficient magnitudes have logarithms in at most $q$ intervals of length
$$
                         O_{p,\lambda}(q(\log(2q)+m^{1-\gamma})).
$$
This follows by scanning integer rows in increasing magnitude and applying Cramer's rule to any row in the span of earlier selected rows. Apply (2) twice and subtract. Thus the logarithms of nonzero absolute chord errors lie in $O_{p,\lambda}(q^4)$ intervals of the same order of length. They admit a sequence of doublings of length at most
$$
                        m^{1-\gamma+5h\alpha+o(1)} .
$$
On the other hand Lemma 4 of Note 1347 gives at least $m^{1-\lambda-o(1)}$ doublings even after the movements. Fixing $0<\alpha<(\gamma-\lambda)/(10h)$ gives a contradiction. $\square$

No bound on the conditioning of a chosen root is used. The premise imposes accuracy on the predicted value itself.
