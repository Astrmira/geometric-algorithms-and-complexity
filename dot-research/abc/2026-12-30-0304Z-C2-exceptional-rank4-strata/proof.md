# Exact dimension and parabolic jet parametrization of the remaining rank-four strata

This is a structural complement to the fixed and moving endpoint results. Work over the real numbers with the actual evaluation matrices on $S^3$. The claimed dimensions are dimensions of semialgebraic parameter loci, not upper bounds on transversal numbers. They identify the algebraic limit configurations still needing analysis.

## 1. Evaluation-complement Grassmannian and exact-kernel incidence

Let $X=(1,x)$, $x\in S^3$, and $G=\operatorname{diag}(-1,1,1,1,1)$. The evaluation space $\mathcal H=G^\perp\subset\operatorname{Sym}_5$ has dimension 14 in the Frobenius inner product. Consider $\operatorname{Gr}(4,\mathcal H)$, of dimension 40. For $W$ in this Grassmannian, a zero is $x$ with $X X^\top\in W$, and its first-jet tangent kernel is
\[
K(W,x)=\{v\in T_x S^3:X\tilde v^\top+\tilde v X^\top\in W\},\quad \tilde v=(0,v).
\]
Every fixed $W$ has at most four distinct zeros, by the five-point quadratic evaluation independence argument of **c2_fixed_rank4_tangent_block_endpoint**.

For each $k=0,1,2,3$, the locus of $W$ having **some** zero with tangent kernel of dimension exactly $k$ has dimension
\[
D_k=3+k(3-k)+10(3-k)=33-7k-k^2.
\]
These loci may overlap if different zeros exhibit different kernel dimensions; the statement concerns the incidence of at least one such zero. The dimensions are:
\[
\begin{array}{c|rrrr}
k&0&1&2&3\\\hline
D_k&33&25&15&3\\
40-D_k&7&15&25&37
\end{array}
\]

To prove it, first choose the base sphere point $x$ (three parameters), and then choose a $k$-plane $K$ in its three-dimensional tangent space ($k(3-k)$ parameters). The base evaluation and its $k$ derivative matrices span an independent $(1+k)$-dimensional subspace $\mathcal L_0$ of $\mathcal H$. Any $W$ containing it corresponds in the quotient by $\mathcal L_0$ to a $(3-k)$-plane in dimension $13-k$; its choice has dimension $(3-k)((13-k)-(3-k))=10(3-k)$. To require that the tangent kernel is exactly the chosen $K$, this quotient plane must meet the remaining derivative image only in zero. That image is another $(3-k)$-plane, since the derivative map is injective and independent of the base. Generic quotient planes avoid it because $2(3-k)\le13-k$. This is a nonempty open condition and does not alter dimension. Thus the incidence $(W,x,K)$ with exact kernel has the displayed dimension. Project to $W$: for each $W$ there are at most four possible $x$, and at an exact-$k$ zero the subspace $K$ is uniquely determined. The projection is semialgebraic with finite fibers, so preserves dimension. This proves both directions, not merely a parameter upper bound.

The new uniform moving simple-jet theorem implies any sequence witnessing failure of the uniform linear mean endpoint must accumulate at a complement with some zero of kernel dimension at least two. This limiting locus has dimension at most 15, codimension at least 25 in the four-plane Grassmannian. This is a consequence of compactness plus the uniform neighborhood theorem, not of dimension counting alone. In particular genericity or a small measure of bad limit spaces does not in itself imply a uniform net bound for arbitrary moving systems.

## 2. Compression is surjective with an exact four-dimensional kernel

Fix a zero $x_0$. Let $P$ be orthogonal projection in $\mathbb R^5$ onto $X_0^\perp$, $X_0=(1,x_0)$. The linear compression
\[
\mathcal C:\mathcal H\to\operatorname{Sym}(X_0^\perp),\qquad M\mapsto PMP
\]
has target dimension ten and is surjective. Its kernel is exactly the four-dimensional full first jet
\[
\ker\mathcal C=\operatorname{span}\{X_0X_0^\top,
 X_0\tilde v^\top+\tilde v X_0^\top:v\in T_{x_0}S^3\}. \tag{1}
\]

Indeed without the constraint $M\perp G$, a symmetric matrix with zero compression has the form $X_0 a^\top+aX_0^\top$. This gives dimension five (the map $a\mapsto$ that matrix is injective). The sphere constraint on that matrix is $2a^\top G X_0=0$. With $a=(a_0,a_{\rm sp})$, and $G X_0=(-1,x_0)$, it is $a_{\rm sp}\cdot x_0=a_0$. Therefore $a=a_0 X_0+\tilde v$ with $v$ tangent, proving (1). Its dimension four and $\dim\mathcal H=14$ give surjectivity.

This sharp kernel statement matters: compressed matrix comparisons do not have arbitrary invisible higher-order directions. Their entire freedom is exactly the base evaluation plus first tangent jets.

## 3. The fixed rank-one exceptional stratum has dimension seven

Now require an exact two-dimensional tangent kernel $K$ at $x_0$. The span $\mathcal L_0$ of base plus its two derivatives has dimension three. The quotient $\mathcal H/\mathcal L_0$ has dimension eleven. Since $\mathcal L_0\subset\ker\mathcal C$, the induced compression on that quotient is surjective onto dimension ten and has kernel dimension one (the missing tangent derivative line).

The extra one-dimensional quotient line determining $W$ must not be this kernel line, or the tangent kernel would become three-dimensional. Its compressed image is consequently a nonzero matrix line $\mathcal B$. The exceptional case for the fixed-W tangent-block theorem of **c2_fixed_rank4_tangent_block_endpoint** is exactly
\[
 \mathcal B=\mathbb R\tilde v\tilde v^\top
\]
for some unit tangent $v\in K$, determined up to sign.

For fixed $x_0,K$, choose the direction $[v]\in\mathbb P(K)$ (one dimension). The preimage of this specified rank-one matrix line under the quotient compression is a two-dimensional vector space. The possible extra lines are its projective lines other than the compression kernel (one dimension, nonempty). The choice of $x_0$ contributes three dimensions, of $K$ contributes two, of $[v]$ one and of the extra line one. Thus the incidence has dimension seven. For fixed $W$ the zero fiber is at most four; the tangent kernel and compressed rank-one line uniquely determine $K,[v]$. The finite-fiber projection proves that the locus of $W$ with at least one such rank-one/two-kernel zero has **exactly dimension seven**, codimension 33 in the full Grassmannian. This locus is nonempty by the same quotient parametrization and the explicit fixed parabolic example already tested.

By the fixed-system nondegenerate theorem and the full fixed one-tangent-kernel cubic theorem, any fixed ten-equation complement for which the bare-mean uniform-in-stock bound fails must belong to this dimension-seven locus. This necessary fixed-system condition is distinct from the larger dimension-15 possible moving limit locus above. We do not show that even one fixed system in the dimension-seven locus fails the desired endpoint.

## 4. Actual parabolic second-jet compatibility is automatic

Let $x_0,K,v,W$ be as in §3, with unit $v\in K$. Choose a unit tangent $n_0$ orthogonal to $K$. The second Taylor evaluation coefficient along the natural sphere path $x(t)=\sqrt{1-t^2}\,x_0+t v$ is
\[
V_2^{\rm nat}=\tilde v\tilde v^\top+
 X_0\tilde A_0^\top+\tilde A_0 X_0^\top,\qquad
 A_0=-x_0/2 .
\]
It belongs to the sphere evaluation hyperplane, and its compression is precisely $\tilde v\tilde v^\top$. Choose a generator $M\in W$ with the same compression (rescale the nonzero compressed line). By (1), the difference $M-V_2^{\rm nat}$ is a combination of base and all three tangent derivatives. The base and derivatives along $K$ already lie in $W$. Consequently there exists a **unique** scalar $c$ such that
\[
 V_2^{\rm nat}+c\,D V_{x_0}(n_0)\in W. \tag{2}
\]
Uniqueness follows from exact tangent kernel $K$: the missing derivative is not in $W$.

This is the sphere second jet of physical position with acceleration coefficient $A=-x_0/2+c n_0$, retaining the same first tangent key. In the implicit graph proof of **c2_fixed_rank4_parabolic_branch_controls**, one fixed equation with nonzero derivative along $n_0$ determines the normal coordinate as an analytic function of the two tangent keys. At key $(t,0)$ the quadratic coefficient in that normal coordinate must be exactly $c$ from (2): the second-order evaluation of the defining equation is linear in this coefficient with nonzero derivative, and (2) supplies its unique value giving zero. Hence the actual graph's second Taylor evaluation jet belongs to $W$ for every true rank-one exceptional zero.

This strengthens the preceding conditional branch classification: once the two-dimensional compressed block is rank one along $K$, the case "actual graph second jet not in W" cannot occur. Its alternative proof of easy quadratic distance remained logically valid, but was unnecessarily broad. The surviving parabolic branch with actual acceleration is exactly this entire algebraic exceptional locus.

Equivalently, at fixed $x_0,K,[v]$ the possible $W$ are parametrized by the real scalar $c$ in (2), together with the base and both tangent derivatives. Distinct $c$ give distinct four-planes since their difference would force the missing derivative into the plane. This supplies a geometric parametrization of the one-dimensional extra-lift choice; as $|c|\to\infty$ in its projective closure the extra line tends to the missing derivative, giving the three-dimensional tangent-kernel locus. This observation explains one natural moving degeneration that the current uniform theorem does not yet cover.

The fixed parabolic approximation from that earlier note therefore always applies at these zeros:
\[
x=x_0+t v+q w+t^2 A+e,\qquad
 \|e\|,\ |tq|,\ q^2,\ |t|^3=O_W(\varepsilon_W(x)),
\]
for a unit $w\in K$ perpendicular to $v$, in a sufficiently small patch. The small-score-coefficient regimes solved there remain valid. Intermediate score directions and moving $c$ degenerations remain genuine open issues. This is an algebraic sharpening of the remaining scope, not a claim of complete endpoint closure.

The replay explicitly constructs these dimension components and the real $c$-parametrized exceptional subspaces at rational sphere base points, including very large signed lift coefficients; verifies the full compression kernel rank, distinct tangent kernels, exact second-jet block and uniqueness; and shows the Grassmann limit of diverging $c$ approaches the complete first-jet space. Dimension calculations themselves follow from the finite-fiber incidence proof rather than finite numeric experiments.
