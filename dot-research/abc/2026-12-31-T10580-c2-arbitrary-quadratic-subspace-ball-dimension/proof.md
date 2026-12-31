# Exact minimal finite ordinary-ball dimension for any positive-definite-containing quadratic subspace

This is the independent finite-dimension foundation for the broader quadratic-subspace generalization of the diagonal-family results. It does not classify continuous lifts, projective degenerations or arbitrary indefinite ranges.

## 1. Source family and theorem

Let \(m\ge2\) and let \(W\subset \operatorname{Sym}_m(\mathbb R)\) be any k-dimensional real linear subspace containing a positive definite matrix. Identify a matrix A with its homogeneous quadratic form \(Q_A(x)=x^\mathsf T A x\). On any nonempty open U⊂R^m consider the genuine ellipsoid ranges
\[
               \{x:x^\mathsf T A x+b\cdot x+c<0\},\qquad
                           A\in W,\ A\succ0,
\]
with compact closure in U, and the analogous consistent closed convention. Positive definiteness and positive completed-square radius level define a genuine nonempty ellipsoid. The linear and constant coefficients are unrestricted subject to those conditions.

Then the smallest physical Euclidean dimension in which **every finite distinct source stock can have every trace of this entire ellipsoid family represented by actual ordinary balls**, with a stock-dependent injective physical map, is exactly
\[
                                  d_{\min}=m+k-1.                  \tag{1}
\]
The source family has a finite shattering stock of m+k labels, which gives the lower bound. The upper construction is an actual normalized sphere-power lift with all true radius² positive and strict finite trace signs. It works for arbitrary W containing a positive definite matrix, irrespective of commutativity or mixed terms. It does not imply an exact continuous embedding in that dimension; the later continuous classification question depends on the quadratic subspace structure, not only k.

The same numerical theorem also holds for m=1 (then k=1, ordinary intervals). We focus on m≥2 for the connected-boundary interpolation proofs reused by subsequent work.

## 2. Whitening and a positive affine coefficient chart

Choose one positive definite \(A_0\in W\). By an invertible linear source change, whiten its quadratic form to \(|x|^2\) (congruence maps W isomorphically to another symmetric subspace of the same k). Source ellipsoids and their compact containment in the transformed open U correspond exactly. Thus assume \(I\in W\).

Use the direct sum
\[
                            W=\mathbb R I\ \oplus\ W_0,\quad
                           W_0=\{A\in W:\operatorname{tr}A=0\}.
\]
Indeed trace is nonzero on I and has codimension-one kernel. Choose a homogeneous quadratic basis \(Q_2,\ldots,Q_k\) of the trace-zero part \(W_0\), empty if k=1. Every positive definite \(A\in W\) has strictly positive I coefficient \(\operatorname{tr}A/m\). Dividing an ellipsoid's power by that positive coefficient gives a unique affine chart
\[
             q(x)=|x|^2+\sum_{j=2}^k a_j Q_j(x)+b\cdot x+c .    \tag{2}
\]
Here a_j may have either sign; the combined quadratic matrix must remain positive definite. Genuineness and compact containment are open conditions on these \(m+k\) free real normalized coefficients. Define source evaluation rows
\[
             B(x)=(1,x_1,\ldots,x_m,Q_2(x),\ldots,Q_k(x)),
                   \quad A(x)=(B(x),|x|^2).
\]
The B dimension is m+k, A dimension L=m+k+1. Their coordinate polynomials are independent on any nonempty open source set by degree separation and independence of the quadratic basis. The positive normalization (2) is important: actual ball interior powers also have their physical squared coefficient strictly positive.

## 3. Boundary interpolation and lower shattering bound

Choose a small sphere compactly contained in U, which is an allowed ellipsoid since I∈W. By translation and scaling of source coordinates in evaluating B, reduce its boundary span calculation to the unit sphere. The trace-zero homogeneous quadratic forms \(Q_j\) retain their leading independent trace-zero forms under translation/scaling, with only constant/linear additions absorbed in B. Suppose a polynomial \(c+b\cdot x+\sum a_jQ_j(x)\) vanishes on the unit sphere. Evaluating opposite positions yields b=0. The homogeneous quadratic component is constant \(-c\) on the unit sphere, hence has matrix a scalar multiple of I (e.g. evaluate e_i and \((e_i+e_j)/\sqrt2\)). Its trace is zero, so the scalar is zero, then c=0 and all a_j=0. Thus B rows span m+k on that sphere. In fact they span on every nonempty relatively open angular patch: the restriction is real analytic on the connected sphere S^{m−1}, and an identity on an open patch extends to the whole sphere.

More generally on the boundary of **any** genuine source ellipsoid (2) the same B rows span m+k. Any polynomial of degree at most two that vanishes on a nonempty relatively open piece of such a boundary must be a scalar multiple of its actual ellipsoid power: transform the ellipsoid affinely to the unit sphere, use analytic identity there and the just-mentioned quadratic sphere evaluation argument (without a trace-zero restriction) to show the polynomial is a constant times \(|y|^2-1\). Transforming back gives a constant multiple of q. If the polynomial lies in the B span, its I coefficient in W is zero, while q's coefficient is one, so that multiple must be zero. This proves the needed full B span for arbitrary genuine boundaries.

Choose m+k distinct source labels on the small sphere with independent B rows. The reference normalized sphere q vanishes at all of them. Vary its m+k free coefficients in (2): by invertibility of that B evaluation matrix assign any prescribed sufficiently small strict ± signs at the selected labels. All perturbed powers remain genuine positive-definite compact ellipsoids because the reference is an interior positive-definite coefficient point, has positive radius and compact containment, and the finite sign assignments can be made arbitrarily small. Hence these labels are shattered by the source range family.

Ordinary physical d-dimensional balls cannot shatter d+2 distinct labels. Choose an affine dependence row λ on any d+2 physical points, with \(\sum_i\lambda_i=0,\sum_i\lambda_i X_i=0\) and not all λ_i zero. Every normalized actual sphere power \(F_i=|X_i|^2+\ell\cdot X_i+e\) then obeys \(\sum_i\lambda_iF_i=\sum_i\lambda_i|X_i|^2\), fixed independently of the sphere. If the family shattered those labels it would in particular realize two opposite strict sign assignments at all λ_i≠0, one making every λ_iF_i positive and the other negative; finite open/closed trace boundary labels can be strictified by small radius shrink/enlargement. This contradicts the fixed sum. Therefore d+1≥m+k and \(d\ge m+k-1\).

## 4. Actual finite upper lift

For any given finite source stock P, choose one genuine compact source ellipsoid representative of each of its finitely many realized traces. Strictify all its finite evaluation signs: for open convention slightly shrink its completed-square radius level retaining all finite strict interior hits (boundary misses become strict outside); for closed slightly enlarge retaining all finite strict exterior misses (boundary hits become strict inside). Compact containment and genuineness persist. Normalize each strict representative as in (2), using the common whitened I coefficient one.

Define actual physical sites in \(m+k-1\) coordinates by
\[
                         Z_t(x)=(x_1,\ldots,x_m,
                                  t Q_2(x),\ldots,t Q_k(x)),\qquad t>0.
\]
They are distinct because all original whitened source coordinates are retained. For each representative q in (2), the ordinary normalized sphere power on these physical coordinates is
\[
                         P_q(Z)=|Z|^2+\sum_{i=1}^m b_i Z_i
                              +\sum_{j=2}^k(a_j/t)Z_{m+j-1}+c.
\]
Substitution gives the exact physical identity
\[
                         P_q(Z_t(x))=q(x)+t^2\sum_{j=2}^k Q_j(x)^2 .
\]
All source representative signs on all finite labels are strict. Choose one t sufficiently small that every such actual sphere sign remains exactly that source sign. Each sphere is genuine with positive radius²: for instance at the lifted original center of its genuine ellipsoid its power remains strictly negative for sufficiently small t, so the true normalized squared-norm quadratic has a nonempty interior ball. Finitely many representatives permit all these choices simultaneously. When k=1 the additional coordinates are absent and the original whitened sphere family already suffices.

Thus every original source trace realized by any genuine compact ellipsoid in W on P has exactly the same trace as one selected actual ordinary sphere on these distinct physical sites. There is no approximation of membership; the small lift is used only to preserve all finite strict signs exactly. This proves the upper bound and (1).

## 5. Structural scope

The proof works for any positive-definite-containing linear quadratic subspace W, after a single whitening. It does not require a common diagonalization, simultaneous eigenvectors, or any special relation among its quadratic forms. The lower shattering argument is for this constrained W family, not the full ellipsoid family unless W is all symmetric matrices.

The extra trace-zero complement and affine coefficient chart are useful for subsequent genuine boundary reconstruction, frame orientation and local projective-order analysis. In particular the general boundary B-span property above shows no extra interpolation rank condition is hidden in intermediate W. But (1) alone does not settle continuous exact lift rigidity or classify all projective degenerations. Those require the further projective and real quadratic relation analysis.

Native controls use noncommuting mixed/trace-free subspaces in m=3 and the m=4 complex-multiplication quadratic subspace, with several intermediate k, selecting rational genuine sphere boundary labels of full B evaluation rank; all finite strict shattering assignments are fitted to genuine positive-definite source ellipsoids and exact ordinary physical sphere witnesses. They verify the actual thin sphere power identity and minimal target dimension in representative W instances; the universal dimension theorem is the proof above.