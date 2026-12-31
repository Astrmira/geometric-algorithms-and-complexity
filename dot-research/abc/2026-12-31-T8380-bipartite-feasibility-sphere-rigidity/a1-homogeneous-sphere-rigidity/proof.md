# A1: homogeneous full-sphere certificate complexity has a linear bound and high-codimension rigidity

The preceding sphere separation C=1,D=d uses a genuinely nonconstant affine offset, even though it has a true normalized ANN realization with a known anchor. This packet proves a quite different universal theorem when all affine offsets are equal, i.e. the full residual sphere score envelope is homogeneous after subtracting the common offset.

## 1. Statement

Let f_i(w)=b_i·w on the entire S^{d−1}, finite known vectors b_i∈R^d. An unknown query can be probed in exact coordinate directions at unit tariff. Return any maximizing label, allowing ties. Let C be the maximum minimum same-domain coordinate certificate cardinality and D the minimum deterministic adaptive worst-case probe count, as in the predecessor.

Then

    D ≤ 2C.

Moreover there is a structural dichotomy: if d>2C, all score differences are supported on **exactly C coordinate axes** (unless C=0), and D=C. Thus simply reading its C active coordinates suffices in this regime. No such linear or even quadratic dimension-independent bound holds with general differing affine offsets, as the explicit previous counterexample showed.

The result also gives C=1 ⇒ D≤2; for d≥3 then D=C=1 and the active score differences are supported on a single coordinate. The d=2 homogeneous cross-polytope/max-absolute-coordinate gives C=1,D=2, so the universal constant two is sharp already at C=1. This theorem's probe-count does not address arbitrary linear measurements or an affine query slice with known nonuniform offsets.

## 2. Geometry of generic face normals and certificates

Let P=conv{b_i} be the actual score polytope, possibly lower-dimensional. For a face F of P write V=span(F−F), its difference/tangent linear space. Its normal cone has full relative dimension d−dim F in V^⊥. To see this, take any direction exposing exactly F (faces of a polytope are exposed): it is orthogonal to all F differences and has strict score inequalities to vertices outside F. A small relative neighborhood in V^⊥ retains those strict inequalities. For F=P, the whole V^⊥ is its normal cone. A nonzero direction in the relative interior, normalized to unit norm, exposes exactly F.

Let a unit w expose F, and take any actual valid one-label certificate S at w, with unmeasured coordinates U= complement S. Its chosen maximizing vector b_i belongs to F. Let the unseen residual norm r_U=||w_U||>0. For every tied label b_j in F, its difference v=b_i−b_j satisfies v·w=0. The certificate requires nonnegative difference for every unmeasured residual vector of norm r_U. Since actual w attains equality, it is a minimizer of v_U's linear form over that entire unseen sphere. Hence if v_U≠0 it is a negative multiple of w_U; in any case it is parallel to w_U. The tied label differences from b_i span V, so

    proj_U V ⊆ span(w_U).

Also restriction V→R^S is injective in this positive-residual case: if v∈V has v_S=0, then v_U is parallel to w_U, and v·w=0 gives v_U·w_U=0, so v=0. Thus dim F≤|S| for any such certificate.

We need a stronger generic statement about the **coordinate support** of V, not just rank.

### Generic-normal no-alignment lemma

For a fixed coordinate subset U with |U|≥2, identify its projected Euclidean space with R^U. Write L=proj_U V and W=proj_U(V^⊥). If L has dimension one and W is nonzero, then W is not contained in L. Indeed

    W^⊥ = V ∩ R^U  ⊆ proj_U V = L.

If W⊆L were nonzero, W=L, giving L^⊥⊆L, impossible since |U|≥2 and the real inner product is positive definite. Therefore the directions z∈V^⊥ for which z_U∈L form a proper linear subspace in V^⊥ whenever W≠0 and dim L=1.

There are only finitely many coordinate subsets. Choose a generic normal direction w in the relative-open exposing cone of F, avoiding all these proper alignment subspaces (and normalize). Choose it also to have support equal to the coordinate support of V^⊥; this avoids finitely many coordinate-zero proper subspaces. In particular if dim V^⊥>C, it can and does have more than C nonzero coordinates.

For any certificate S of size≤C at this generic w, the unseen residual is nonzero. If |U|≥2, the previous projection-parallel necessity implies proj_U V=0:
- Rank≥2 is impossible because all projected differences would have to lie on one line.
- Rank one would require w_U in that line. Because w_U≠0, W≠0, and this is the avoided proper alignment subspace.
- Thus only rank zero remains.

In words, such a certificate must measure **every active coordinate of the face difference space**.

Consequently we obtain the following geometric consequence independent of any special polytope family:

> If d−dim F>C and d−C≥2, then the coordinate support size of V=span(F−F) is at most C.

To prove it, select the above generic exposing sphere direction with >C nonzeros. By definition of worst certificate bound it has a cert |S|≤C, leaving at least two unmeasured coords. The support capture property applies.

No probability distribution on actual directions is needed; generic normals exist by a finite proper-subspace avoidance within the relative-open exposing cone.

## 3. High-dimensional rigidity: coordinate faces force a box

If C=0 there is a common maximizing label over the full sphere. Applying that to w and −w shows all differences from it vanish on every direction, so all score coefficients agree and D=0. Assume C≥1.

If d≤2C, reading all d coords gives D≤2C immediately. The nontrivial case is d≥2C+1.

Let r=dim P. Suppose for contradiction r>C. Every C-dimensional face F of P has normal-space dimension d−C≥C+1>C; also d−C≥2. The generic-normal consequence therefore says its difference space is supported on at most C coordinate axes. But its intrinsic dimension is C, so that tangent span is exactly a coordinate C-subspace.

This propagates upward through the face lattice. Suppose every k-face has a coordinate k-dimensional tangent span, where k≥C. Any (k+1)-face G is a bounded convex polytope in its own affine span. It has two nonparallel facet tangent hyperplanes: if all its facet normals were parallel it would be unbounded in a direction perpendicular to them (k+1≥2). Those facets are actual k-faces of P, with distinct coordinate k-subspaces by induction. Their linear span equals the (k+1)-dimensional tangent space of G, and is itself a coordinate subspace. Thus every (k+1)-face has coordinate tangent span as well.

By induction P's own tangent span is a coordinate r-subspace, and every facet of P spans a coordinate (r−1)-subspace of it. Within P's affine coordinate span, each supporting facet hyperplane therefore has a coordinate-axis normal. A bounded polytope is the intersection of its facet halfspaces; hence P, after its fixed affine translation, is an **axis-aligned box** with positive range in each of these r active coordinates. (Other coordinates are fixed and contribute a shared linear score term.)

For such a box, take a true sphere query w with every coordinate nonzero. Its maximizing box vertex is unique as a coefficient vector, determined by the signs of its r active coordinates. Any certificate failing to measure one of those active coordinates is compatible with the sphere query obtained by flipping that coordinate sign and keeping all others unchanged. This changes the unique maximizing coefficient vertex, so no label can be common maximizing at both queries. Thus the certificate at w must include every active coordinate: C≥r, contradicting r>C.

We conclude r≤C. Now apply the generic-normal support consequence to the full face F=P itself: its normal space dimension d−r≥d−C≥C+1>C. The full difference span V has coordinate support size m≤C. Measuring just those m active coordinates determines every score difference and returns a true maximizing label, so D≤m≤C.

On the other hand every exact deterministic algorithm's completed query path is a certificate (every point with the same measured coordinates follows the same path and returned label). Thus D≥C. Also measuring all m coords gives C≤m. Therefore

    m=C=D when d>2C.

Together with the trivial d≤2C branch this proves the claimed linear bound.

This proof shows the role of homogeneity: tied score differences belong to w^⊥, and actual generic normal directions of proper faces of the score polytope lie in the **full** unit sphere query domain. Differing affine offsets restrict the relevant normal directions to a shifted slice, where the face-normal argument need not apply.

## 4. Exact native control banks

The verifier constructs actual integer simplices transformed by unimodular triangular matrices, including rank-deficient stocks. It selects actual exposed faces using exact equality/strict-inequality score normal assignments, solves the true integer normals by triangular back-substitution then normalizes conceptually. For homogeneous scores this needs no floating arithmetic: if w is represented by integer direction a, cert inequalities scale to rational/integer dot products and squared residual norm, exact.

For each bank search a real generic exposing normal avoiding the finitely many projected-alignment cases, and explicitly check this property. On every small coordinate mask with positive residual norm, enumerate exact one-label certificate validity and check that any such valid certificate captures all actual active coordinates of its tied face. Also verify that when the active face support exceeds the mask budget, no certificate succeeds. Some constructed trial banks lack the chosen control support/tolerance and are skipped rather than misclassified; the continuous theorem handles genericity analytically.

The replay also constructs actual axis-aligned box polytopes, exhausts their coordinate face masks and true sign-flip certificates, and checks homogeneous cross-polytope exact one-coordinate certificates on the circle. Dense true homogeneous cross-polytope query directions demonstrate worst minimum certificate d−1 for those stocks, independent of the upper theorem.

MATCH:
- 264 actual simplex generic exposed-face banks through d=8, 53 full rank and 211 rank deficient, 69 full-face/null normal controls; 3,265 exact normal search attempts.
- 16,219 physical positive-residual face mask checks; 72 actual small valid certs, 162 excessive-support face exclusions, 20 direct tied projection-zero checks.
- 96 actual axis-aligned box banks, 11,640 exact exposed box faces, 4,032 certificate masks and 262 actual sign-flipped unit-direction controls.
- 200 true homogeneous circle direction banks and 11 dense cross-polytope dimensions, exact C=1,D=2 lower instance for the circle.
- 40,850 exact assertions. The structural proof is continuous, not inferred from the finite controls.

This complements the previous full-ball quadratic theorem and full-sphere affine refutation: common-offset sphere scores have substantially stronger rigidity; arbitrary affine anchor offsets reintroduce the extreme C=1,D=d separation.

## 5. Boundary sharpening: d=2C is rigid too for C≥2

The generic-normal support-capture argument needs the coordinate support of the normal space V^⊥ to exceed C, not necessarily its intrinsic dimension. If its coordinate support exceeds C, choose a generic relative-interior normal with that full support as already proved. When d−C≥2, the same argument forces support(V)≤C.

Now suppose d=2C and C≥2. For every C-dimensional face, both V_F and V_F^⊥ have intrinsic dimension C. If support(V_F^⊥)>C, generic-normal capture implies support(V_F)≤C, making V_F exactly a coordinate C-subspace; its orthogonal complement would then also have support exactly C, a contradiction. Otherwise V_F^⊥ is itself exactly a coordinate C-subspace (its dimension is C), and V_F is the complementary coordinate C-subspace. Thus every C-face is coordinate just as in the high-codimension proof. The same face-lattice induction and box sign-flip contradiction exclude r>C.

If r<C, the full-face normal space has dimension d−r>C and support capture gives m≤C. If r=C, the same complementary-support argument for the full face P forces V and V^⊥ coordinate C-spaces, so m=C. Thus in every case C=D when d=2C and C≥2 as well. Consequently for homogeneous scores with C≥2 we even have D≤2C−1, and d≥2C implies the active support is exactly C and D=C. The case C=1,d=2 really permits D=2 as the circle example shows. This sharper corollary follows analytically from the previous lemma; it adds no new empirical assumption.
