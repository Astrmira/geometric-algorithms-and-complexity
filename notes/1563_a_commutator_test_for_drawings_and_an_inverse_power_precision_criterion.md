# 1563　用交换子检验实射影画法，逆幂精度下实现数降到子幂

2026-12-25 UTC · 手册第 2 问的计数路线 · [无附加假设的计数](1558_near_linear_logarithm_of_the_number_of_complex_point_line_drawings.md#english) · [四阶矩](1562_removing_the_large_components_of_the_fourth_moment_operator.md#english) · [实旗标分布](1419_real_incidence_laws_and_polynomial_tests_on_near_extremal_tables.md#english) · [English proof](#english)

<a id="main"></a>
## 1　精度条件还须证明

在此前的临界图上，给实画法选好平衡位置后，将点和法向的秩一投影减去 $I/3$，两侧取相反的符号。若这些读数在一个维数 $d$ 的公共空间内达到任意所需固定逆幂的均方根精度，且该空间的六阶范数受控，则分离实画法数的对数至多 $d^{6/13+o(1)}$。特别是 $d=(\log m)^{2+o(1)}$ 时，画法数至多
$$
                   \exp\big((\log m)^{12/13+o(1)}\big)=m^{o(1)} .
$$
只要求子幂结论时，取一个足够大的固定精度指数就够。一个有用的等价方向是，若确有幂次多的实画法，就有幂次多份不能用这种精度描述。

现有[谱空间](1551_two_probability_ranges_and_near_quadratic_logarithmic_spectral_dimension.md#english)保证所需维度和六阶矩，但在取投影时只已知 $o(1)$ 的误差。上式是有条件的。其证明将点与线的秩一条件换成两条定长方程及一条交换子方程。这样不必把矩阵 $I/3$ 作为所有向量共有的一大坐标。下文只用实旗标的联合分类，尚不把结论用于数域的全部复嵌入。

<a id="english"></a>
# A commutator test and a precision criterion for counting real drawings

**Abstract.** In a common $d$-dimensional space with bounded sixth norms, accurate approximations of the balanced projections of real incidence drawings give a bound $d^{6/13+o(1)}$ for the logarithm of their number at fixed separation. A commutator and the two squared lengths give homogeneous equations on the centered projections. Their derivative controls every direction except a space of dimension at most eight. The application to a graph at the incidence threshold requires higher accuracy than the current common spectral approximation.

## 1. The criterion

Take a sequence of finite joint laws of two labels with marginals $\mu,\nu$. Assume uniformly for all $[0,1]$-valued functions on the respective sides that
$$
             \mathbb E fg\le\|f\|_{3/2,\mu}\|g\|_{3/2,\nu}+o(1).
                                                                    \tag{1}
$$
A drawing gives real rank-one orthogonal projection matrices $X$ at the first labels and $Y$ at the second, in dimension three. Assume the following.

* For every sequence of drawings, the means of $X$ tend to $I/3$, the means of $\operatorname{tr}(XY)$ tend to zero, and both limiting marginals in every converging subsequence are diffuse.
* Distinct drawings have a fixed positive lower bound on their combined root mean square distance after arbitrary simultaneous orthogonal conjugation of one of them, in the two marginal spaces with Frobenius lengths.

Use the unit vectors
$$
             z=\frac{\sqrt3}{2}(X-I/3,\ I/3-Y)
$$
in the Hilbert direct sum of the two spaces of square-integrable traceless symmetric matrix fields. Suppose $E$ is a common subspace of dimension $d\to\infty$ in this sum, with both marginal $L^6$ norms of every unit vector bounded by a constant.

**Theorem 1.** For every $\beta>6/13$ there is a fixed $C$ such that if all drawings satisfy
$$
      \operatorname{dist}(z,E)\le d^{-C},\qquad
                     \mathbb E\operatorname{tr}(XY)\le d^{-2C},        \tag{2}
$$
their number is at most $\exp(O(d^\beta\log(2d)))$. In particular the theorem applies to the sublist meeting (2), regardless of the fit on the other drawings.

By [Theorem A of Note 1419](1419_real_incidence_laws_and_polynomial_tests_on_near_extremal_tables.md#english), in every joint limit, even with auxiliary marginal records, an individual pair of directions has the uniform flag law. Given the full first record, the second direction is uniform on the perpendicular projective line, and conversely. For two distinct drawings the separation hypothesis rules out identification by an orthogonal map in the limit. Their limiting point projections are therefore independent, as are their limiting normal projections. In particular inner products of the vectors $z$ of distinct drawings tend uniformly to zero. All these applications pass (1) to the limit first on continuous tests, then by approximation on bounded measurable tests.

## 2. Three homogeneous equations

For $w=(F,G)$ write
$$
        B(w,w)=\big(\|F\|_{\rm F}^2-\|w\|^2/2,\
                       \|G\|_{\rm F}^2-\|w\|^2/2,\ [F,G]\big).
                                                                    \tag{3}
$$
The first two squared Frobenius lengths are evaluated at the individual labels. The scalar $\|w\|^2$ is the Hilbert norm squared. The commutator $[F,G]=FG-GF$ is read on a joint draw. Use the $L^2$ norm on each of these three spaces, and define symmetric bilinear $B$ by polarization. Every component is of the form allowed in [Note 1562, including its scalar extension](1562_removing_the_large_components_of_the_fourth_moment_operator.md#english). In particular, pulling a function back to the joint probability preserves its marginal sixth norm.

For $z$ the first two components are zero. The last has squared norm at most $C_1\mathbb E\operatorname{tr}(XY)$ since both matrices are rank-one projections. Normalize the orthogonal projection of $z$ to $E$ to a unit vector $x$. Then $\|x-z\|_2=O(d^{-C})$. Interpolation with the bounded sixth norms gives $\|x-z\|_4=O(d^{-C/4})$ on both sides. Thus $\|B(x,x)\|=O(d^{-C/4})$ by Hölder on each of the three spaces. The $x$ still have uniformly vanishing pairwise inner products.

## 3. Linearization

**Lemma 2.** On $E\cap x^\perp$ the map $h\mapsto B(x,h)$ has at most eight singular values below a fixed positive constant, uniformly for sufficiently late indices.

*Proof.* Otherwise there are nine orthonormal vectors with images tending to zero. Pass to a joint limit of all their marginal records together with $X,Y$. The sixth norms ensure tightness and convergence of second moments, so the nine pairs remain orthonormal. By Hölder we may replace $x$ by $z$ in the equations. Write any of the limiting pairs as $(H,-K)$. Since the pair is perpendicular to $z$ in the Hilbert space and $H,K$ are traceless, we get
$$
        \operatorname{tr}XH=\operatorname{tr}YK=0,\qquad
                            [H,Y]+[X,K]=0                           \tag{4}
$$
almost surely on the appropriate spaces.

Write $X=uu^\top,\ Y=vv^\top$ with measurable choices of unit signs. Compress the last equation to $u^\perp$. The compression of $H$ commutes with $vv^\top$. Conditional on the full first record, $v$ is uniform on the directions of this two-dimensional plane. A nonscalar real symmetric matrix on the plane has only two eigendirections. The compression must therefore be scalar, and it has trace zero by the first equation. The dual argument gives zero compression of $K$ to $v^\perp$. Hence
$$
   H=a u^\top+u a^\top,\quad K=b v^\top+v b^\top,\qquad
         a\perp u,\quad b\perp v,\quad v^\top a+b^\top u=0 .
$$
The last identity follows by reading the commutator equation between $u$ and $v$.

For completeness we give the linear rigidity argument from [Note 1550, Section 3](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english). Subtract the orthogonal projection of the velocity pair $(a,b)$ onto the at most eight-dimensional space
$$
       ((I-X)A u,-(I-Y)A^\top v),\qquad \operatorname{tr} A=0 .
$$
Subtracting preserves the last identity. If the remainder is nonzero, normalize its total squared norm to one and keep the notation $(a,b)$. Put $P=a u^\top,\ Q=-v b^\top$. Orthogonality gives $\mathbb EP+\mathbb EQ=0$ since both traces vanish. Uniform conditional directions imply
$$
          \mathbb E\operatorname{tr}(Q^\top P)
                     =\mathbb E|v^\top a|^2
                  =\mathbb E|b^\top u|^2=1/4.
$$
Indeed the two conditional second moments are respectively $|a|^2/2$ and $|b|^2/2$.

The second-order variation of (1) in the limit, on centered real components, gives $\mathbb E fg\le(\mathbb E f^2+\mathbb E g^2)/4$. At equality the second moments match by varying the scalar multiples separately, and $\mathbb E f^3+\mathbb E g^3=0$ by the third-order variation. These statements follow by testing $|1+t f|,|1+t g|$, bounding their product below by the signed product, and using the norm expansion with coefficients $1/4,-1/24$ at orders two and three. Finite third moments justify the expansion by dominated convergence.

Apply the inequality to centered entries of $P,Q$. With $M=\mathbb EP$ this gives $1/4+\|M\|_{\rm F}^2\le (1-2\|M\|_{\rm F}^2)/4$. Thus $M=0$ and every entry gives equality. The entries of $X-I/3,I/3-Y$ are also equality pairs, by the conditional means. The equality space of the nonnegative quadratic deficit is linear. Polarize the third moment relation using one projector entry and two velocity matrix entries, and sum by matrix multiplication. The matched second moments cancel the $I/3$ contributions, giving
$$
        \mathbb E\operatorname{tr}(P^\top XP)
                       =\mathbb E\operatorname{tr}(Q^\top YQ).
$$
The two sides are zero and $1/2$. This contradiction shows that all nine original pairs come from the same space of matrix motions, which is impossible by orthonormality. $\square$

Theorem 1 follows from [the quadratic counting theorem](1562_removing_the_large_components_of_the_fourth_moment_operator.md#english), choosing the exponent $C$ in (2) sufficiently large for the loss in Section 2.

## 4. Application and remaining condition

Use the critical balanced graphs and common edge law of [Note 1558](1558_near_linear_logarithm_of_the_number_of_complex_point_line_drawings.md#english). Take a list of real drawings separated up to the allowed projective error there. After balancing, near equality up to simultaneous orthogonal conjugation would imply projective agreement by [the comparison theorem](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english). Total variation transfer gives the same fixed separation, diffuseness in limits and (1) for the spectral law. The incidence error on each balanced flag is at most $B_0^{O(1)}\tau$ in absolute inner product, with $B_0,\tau$ denoting the chart bound and input error in that note. It is smaller than any inverse logarithmic power of $m$.

The common spectral space there, restricted to real traceless symmetric matrix fields, has dimension at most $(\log m)^{2+o(1)}$ and bounded sixth norms by [Note 1551](1551_two_probability_ranges_and_near_quadratic_logarithmic_spectral_dimension.md#english). If the distance in (2) is smaller than every inverse power of $\log m$, Theorem 1 gives a count at most
$$
                         \exp((\log m)^{12/13+o(1)}).
$$
Bounded dimensions are harmless by ordinary packing. For just a subpower count a single sufficiently large inverse logarithmic power suffices. The present spectral bound gives only $o(1)$ for that distance. In particular the argument establishes an additional condition for the improved count, without changing the current unconditional planar weak-net bound or counting all complex embeddings.
