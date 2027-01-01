# A4/A5 — one-dimensional rigidity of hyperplane-null critical-gap limits

This result connects the fixed-K integrality-gap dimension threshold to the geometry of weak limits of fractional support measures and convex normal strata. It proves a structural restriction, not a numerical improvement of the three-dimensional A4 extremal constant. The conclusion concerns **hyperplane-null** probability measures (each affine hyperplane has zero mass), and the carrier of full measure, not necessarily the whole closed support or absolute continuity with respect to length.

## 1. Main theorem

Let r≥1 and d≥2r. Let μ be a compactly supported probability measure on R^d that gives every affine hyperplane mass zero. Write S=supp μ and K=conv S, a full-dimensional compact convex body. Assume the following weak cofacial property:

    every r points of S belong together to some proper supporting
    hyperplane of K.

The same property for all smaller nonempty tuples follows by extending their length (repetition allowed, or adding points from the infinite support).

Then for μ-almost every x,

    dim span N_K(x) ≥ 2r−1,                                 (1)

where N_K(x) denotes the outer normal cone of K at x. In particular μ is carried by a countable union of Lipschitz images of compact sets of dimension at most d−2r+1. Its full-measure carrier has Hausdorff dimension at most d−2r+1. At the critical dimension d=2r, the carrier is a countable union of Lipschitz curves. This does not assert that μ is absolutely continuous on those curves or that the whole topological closed support has dimension at most one.

In d<2r no compact hyperplane-null probability with the weak cofacial property exists, already by the previous Radon sampling obstruction.

The application to the fixed integer optimum K₀=r+1 single-source LP is precise: let μ_n be the normalized fractional support measures in inverted candidate space of true finite Euclidean or hyperbolic stocks with optimum K₀ and LP values W_n→1. Under any invertible affine normalization (which preserves all cap incidences and weights), if a subsequence converges weakly to a compactly supported hyperplane-null probability μ in dimension d, then μ satisfies the theorem. The same holds after arbitrary positive-mass bounded-below restrictions of μ_n followed by renormalization and invertible affine changes of coordinates. Thus in the critical dimension, any such nondegenerate diffuse rescaled limit has a one-dimensional carrier. No assertion is made that every near-extremal sequence automatically has a hyperplane-null nondegenerate limit, or that every weakly cofacial measure is realized by an actual LP sequence.

The classical strictly neighborly manifold problem is related but different. Kalai and Wigderson, *Neighborly Embedded Manifolds*, Discrete Comput. Geom. 40 (2008), 319–324, and Vassiliev, *On r-neighbourly submanifolds in R^N*, study embeddings with supporting hyperplanes meeting the manifold at the prescribed points, with regularity or stability hypotheses in various results. See also *Algebraic k-Sets and Generally Neighborly Embeddings*. Here supports may meet the common hyperplane at arbitrarily many other points; there is no manifold hypothesis, nor smooth tangent or strict-contact assumption. The new proof uses generic subspace rank increments and a projection contradiction.

## 2. Projection obstruction in lower dimension

We will use the following simple measure version of Radon. If a hyperplane-null probability ν in R^e has, for ν^r-almost every r-tuple, a proper supporting hyperplane of its compact convex support containing the tuple, then e≥2r. To see this, the same a.e. cofacial property holds for q≤r points: any bad q-tuple stays bad when extended to r points, so Fubini gives zero measure for bad q-tuples. The cofacial event is measurable (indeed the tuple condition is closed on compact support, since support normals can be chosen on the compact unit sphere and the support function is continuous).

Suppose e<2r. Sample e+2 independent points from ν. Hyperplane-nullity implies affine general position almost surely: inductively each new point avoids the affine hull of any preceding at most e points, which is contained in an affine hyperplane. There are finitely many relevant subsets. Thus the Radon affine dependence of these e+2 points has all coefficients nonzero: a vanishing coefficient would give an affine dependence among at most e+1 points. Its smaller sign class has size ≤floor((e+2)/2)≤r. Almost surely every such index subset is cofacial by the preceding property. A supporting hyperplane containing that sign class also contains the Radon convex combination. All points on the opposite sign class lie in the same closed supporting side; since their convex combination with strictly positive coefficients lies on the supporting plane, they must all lie in that plane. All e+2 points would then be affinely contained in one proper hyperplane, contradiction.

Consequently one cannot find any fixed proper subspace L with dim L<2r such that, for almost every original r-tuple, some common nonzero supporting normal belongs to L. Indeed, orthogonal projection onto L sends μ to a hyperplane-null probability in L (the preimage of any affine hyperplane in L is an affine hyperplane in the original space). Each such common normal remains a supporting normal of the projected support and cofaciality holds for the projected tuple. We call this the **projection obstruction**. If L has dimension zero, common nonzero normal is already impossible without sampling.

We will also apply it to the conditional distribution on a positive-mass Borel subset of S; hyperplane-nullity is preserved. A common supporting normal of the original K is a supporting normal of the conditional convex support whenever the participating points are among the restricted samples attaining that original support value. Orthogonal projection preserves this fact. Thus no regularity of the restricted site set is required.

## 3. Polynomially generic positive-mass restriction

We spell out an elementary device that makes all the subspace rank assertions simultaneous, including the later use of a fixed finite collection of generic subspaces.

Given a Borel probability distribution on a compact subset of a Euclidean coordinate space, fix a finite-dimensional vector space F of real polynomial functions (here we use all polynomials of total degree at most d in matrix entries). Among all positive-measure measurable subsets, choose one B that maximizes the dimension of the subspace of F vanishing almost everywhere on that subset. This integer maximum is attained because there are finitely many possible dimension values, and the whole domain is an admissible subset. Restrict and normalize the probability to B.

In this restriction, any f in F either vanishes almost everywhere or has a zero set of measure zero. Otherwise the positive-measure part of its zero set inside B would increase the chosen kernel dimension, a contradiction. Let T be the compact support of the restricted coordinate distribution. Since polynomials are continuous, vanishing almost everywhere is equivalent to vanishing identically on T.

The same zero-or-null assertion holds for any polynomial in q independent variables each of which has individual degree at most d. To verify this, take a basis f₁,…,f_b of F modulo its kernel (as functions on T). Restrict the polynomial to T^q and expand as a finite linear combination of tensor products of these basis functions. If it is not identically zero, at least one coefficient function in the expansion in the last variable is nonzero as a function of the first q−1 variables (independence of the tensor basis, by induction). Inductively this coefficient is nonzero almost everywhere in those variables; then for almost every such preceding tuple we have a nonzero member of F modulo its kernel in the last variable. Its zeros have conditional probability zero. Induction and Fubini prove the assertion.

For a family of s-dimensional linear subspaces W⊂R^d, use the entries of their orthogonal projection matrices as the compact coordinate space, and the degree bound d. The rank of the concatenated projection matrices for W₁,…,W_q equals dim(W₁+…+W_q). Each d×d or smaller minor is a polynomial of individual variable-degree at most d. For each q, its maximal possible rank a_q over the compact restricted subspace support is attained. A minor witnessing that maximum is nonzero somewhere on the support product, hence by the preceding assertion nonzero almost everywhere. Consequently

    dim(W₁+…+W_q)=a_q   almost surely,

and a_q is also an upper bound for **every** q-tuple in the support. In particular, after selecting a fixed finite tuple with all its subtuple ranks generic, adjoining any other W from the support still obeys the rank maximum for the enlarged tuple. This last deterministic fact is stronger than an unverified conditional almost-everywhere assertion.

We will choose these W as the orthogonal complements of the spans of convex normal cones, after restricting to a fixed cone-span dimension. This is a Borel map on that stratum: a lower bound k on cone-span dimension can be expressed as a countable union of compact-projection conditions requiring k unit normals with Gram determinant at least 1/j. On the stratum where the dimension equals k, the inverse image of any closed subset F of the Grassmannian under x↦span N_K(x) is likewise such a countable union: require a subspace in F containing k such independent normals. Uniqueness of their span gives exactly the inverse image, intersected with the stratum. The normal relation is closed by the continuous support function. Thus the subspace distribution and restrictions used above are measurable without any smoothness.

## 4. The generic-rank obstruction

Suppose contrary to (1) that positive μ mass has normal-span codimension at least d−2r+2. Restrict to a positive-mass stratum of constant codimension s≥d−2r+2, hence s≥2. Define W(x)=(span N_K(x))^⊥, an s-dimensional subspace, and take the polynomially generic restriction of §3 (restricting the original measure by the preimage of the positive coordinate subset). Continue writing μ for that conditional measure only within this contradiction argument. Let T be its compact subspace support.

Set S₀=span of all W∈T, with dimension D, and L₀=S₀^⊥. For q≥0 set a₀=0, a₁=s, and a_q the generic maximal ranks from §3. Let h be the smallest q with a_q=D (finite, h≤d, since at most d subspaces from the union suffice to span S₀).

The increments a_q−a_{q−1} are nonincreasing nonnegative integers. This follows from submodularity of vector-space dimension: for q−1 common subspaces and two extra independent draws, generic ranks give

    2a_q ≥ a_{q−1}+a_{q+1}.

All ranks in this inequality are simultaneously generic by the finite subtuple property. The increments are positive until h, and zero thereafter (if any earlier increment were zero, concavity would force all later to vanish).

Every original r-tuple has a common nonzero normal. A generic r-tuple has common normal **span** contained in the orthogonal complement of its W-span, of dimension d−a_r. If h≤r, this common span is precisely L₀. Its dimension is d−D≤d−s≤2r−2. The projection obstruction of §2 rules this out. Hence

    h>r.                                                     (2)

Also a_r<d, because the common normal is nonzero. If every increment through r were ≥2, then a_r≥s+2(r−1)≥d by the assumed s, contradiction. Thus there exists a first index q₀≤r at which the increment is one. By concavity and positivity until h, every subsequent increment through h is one. In particular

    a_q=D−h+q     for q₀−1≤q≤h.                           (3)

Choose h subspaces W₁,...,W_h from T with all subtuple ranks generic. Denote M_i=W_i^⊥∩S₀, so the intersection of all h M_i is zero. By (3) the intersection omitting any one M_i is a line (dimension D−a_{h−1}=1). Choose v_i nonzero on that line. It does not belong to M_i, or the full intersection would not be zero. The vectors v₁,...,v_h are linearly independent: reduce any dependence modulo M_i to isolate the coefficient of v_i. Let W₀=span{v_i}, dimension h.

For each subset J of q₀−1 selected indices, the intersection of their M_j contains every v_i with i not in J, and by (3) its dimension is exactly h−q₀+1. It is therefore equal to the span of those complementary v_i. Now take **any** W∈T and M=W^⊥∩S₀. Adding W to the selected q₀−1 subspaces has rank at most a_{q₀}, so

    dim(M ∩ span{v_i : i not in J}) ≥ D−a_{q₀}=h−q₀.

Consider the quotient map W₀→W₀/(M∩W₀). Its restriction to every coordinate subspace on h−q₀+1 of this basis has rank at most one. That subset size is at least two, by q₀≤r<h. Every pair of basis elements lies in at least one such coordinate subset, so all their images are pairwise linearly dependent. Quotient rank is thus at most one. We have proved the deterministic conclusion

    dim(M∩W₀) ≥ h−1    for every W∈T.                     (4)

For a generic r-tuple of W's, the intersection of their M's within W₀ has dimension at least h−r by (4). But their complete intersection within S₀ has dimension exactly D−a_r=h−r by (3). Hence the latter is entirely contained in W₀. In the full original ambient geometry, the common normal spans of such r-tuples are therefore contained in the **fixed** subspace

    L=L₀ ⊕ W₀,          dim L=d−D+h.

Its dimension is at most d−(s−1)≤2r−1: because the first increment is s and all h increments are positive, D≥s+h−1. Thus L has dimension strictly below 2r. Actual cofaciality gives a nonzero common supporting normal in this common normal span for almost every tuple. Projecting to L contradicts §2. This finishes the contradiction, proving (1) for the original μ after taking the finitely many possible codimension strata.

## 5. From cone dimension to a Lipschitz carrier

The classical singular-stratum theorem for convex bodies (Schneider, *Measures in Convex Geometry*, Theorem 1.0.3, p.217, proof credited to Anderson and Klee) directly gives the required dimension bound. For completeness its short geometric argument also gives the stronger countable-Lipschitz-carrier statement we use.

Fix a closed ball B containing K in its interior. For x with normal cone dimension at least k=2r−1, choose a k-dimensional subcone with a relatively open piece in its linear span. Its translate by x contains a relatively open k-dimensional piece inside B (take sufficiently small nonzero normals). There is a rational affine (d−k)-flat F transverse to that k-dimensional span meeting this piece: choose a transverse flat through one such point, approximate its position and orientation by rational points defining a flat; transversality and the relative interior ensure the intersection persists. Its intersection point y satisfies y−x∈N_K(x), hence the metric projection of y onto K equals x.

There are countably many rational affine flats of the required dimension. The map given by metric projection onto a closed convex set is 1-Lipschitz, so each image of a compact F∩B is the Lipschitz image of a compact (d−k)-dimensional set. These countably many images cover the entire relevant normal stratum. Using (1), their union carries μ. At d=2r the flats are lines, hence these images are countably many Lipschitz curves. This is a covering of a full-measure carrier, not a rectifiability statement requiring length absolute continuity.

Primary reference for the stratum theorem:
https://www.math.ucdavis.edu/~deloera/MISC/LA-BIBLIO/trunk/Schneider2.pdf (Theorem 1.0.3 and its notes on p.217–221).
Related strict neighborly manifold work:
https://link.springer.com/content/pdf/10.1007/s00454-008-9065-y.pdf (Kalai–Wigderson)
https://arxiv.org/abs/1407.7240 (Vassiliev)
https://www.math.ucdavis.edu/~lrademac/algebraicksets.pdf (generally neighborly embeddings).
These prior results are not claimed as new; the above generic rank argument for weak cofacial measures is separate.

## 6. Weak limits of LP fractional supports

For true finite fixed-optimum r+1 stocks, the preceding A4 dimension-phase packet proves that the normalized fractional inverse-support measure μ_n has the following property: for every subset of at most r positive-support points, some closed affine halfspace contains that subset and has μ_n-mass at most β_n=1−1/W_n. This is an actual missed-row cap, Euclidean or hyperbolic. The property is preserved by invertible affine changes of coordinates. When restricting to a subset of μ_n-mass ≥c>0 and renormalizing, its cap-mass bound is at most β_n/c, which still tends to zero.

Assume such normalized measures converge weakly to compactly supported μ. For any finite set of r distinct points x_i∈supp μ, choose a positive-support point x_{i,n} converging to each x_i. This is possible by weak convergence and positive μ mass in every open support neighborhood (a diagonal choice); for sufficiently large n the chosen points are distinct. Choose their cap

    H_n={x : u_n·x≤b_n},        ||u_n||=1,

with mass tending to zero. The offsets b_n are bounded below because the cap contains the chosen bounded points. They are bounded above for all sufficiently large n because the sequence is tight: choose a fixed ball with μ_n-mass greater than one half, which would be contained in H_n if b_n exceeded its radius. Pass to a subsequence with (u_n,b_n)→(u,b), ||u||=1.

Every x_i then satisfies u·x_i≤b. For any compact subregion strictly inside the limiting halfspace (or bounded open set with closure strictly inside), it lies inside H_n eventually; the Portmanteau lower bound for open-set masses implies μ gives zero mass to the open limiting interior. Thus no support point lies there. In particular all x_i attain equality u·x_i=b, and u·x≥b for all x∈supp μ. This is the required proper supporting hyperplane (normal −u for the outer convention). The argument is per tuple and permits a different subsequence of caps for each tuple, which is sufficient for the universal cofacial property of the fixed measure μ. If μ is hyperplane-null, the theorem now applies.

This establishes the rigidity implication for every compact hyperplane-null weak limit, including limits of arbitrary positive-mass bounded-below restricted and rescaled subensembles. It does not provide compactness, normalization, or absolute continuity automatically for a general near-max sequence.

## 7. Sharpness and why hyperplane-nullity matters

The critical dimension carrier result is sharp: on the ordinary real moment curve t↦(t,t²,...,t^{2r}) with t continuously distributed on a compact interval, every r points have a supporting hyperplane coming from the nonnegative polynomial ∏(t−t_i)², and any affine hyperplane contains only finitely many parameters (unless its defining polynomial vanished identically, impossible for a nonzero hyperplane). The measure is hyperplane-null and has a one-dimensional carrier. Its normal span at an interior parameter has dimension exactly 2r−1; independent support polynomials can be taken as (t−t₀)² times a positive constant or small positive perturbations by t^j for 1≤j≤2r−2, while all normals annihilate the nonzero tangent vector. This checks consistency with the bound without claiming any particular nondegenerate normalization of the R15M LP support converges to this moment law.

Hyperplane-nullity cannot just be dropped. In a 2r-dimensional simplex, choose a specific r-dimensional face F, and all r edges from a fixed vertex of F to the r vertices outside F. Give F positive r-dimensional Lebesgue mass and give every added edge positive continuous length mass. The support affinely spans the entire simplex and every r support points lie in a common proper facet: if one is in F, the selected points collectively use at most (r+1)+(r−1)=2r simplex vertices, and if none is in F they use at most r+1 vertices. Their convex hull is contained in a proper face. Yet this measure is not carried by one-dimensional curves for r≥2; it has positive r-dimensional mass on F. This is an exact counterexample to the unconditional weak-cofacial version, not a claim that such measures are actual LP weak limits.

## 8. Independent controls

The native script checks the generic rank mechanism on exact rational block-moment subspace families with h>r, including proper aggregate span and several different codimensions. It computes all selected (q₀−1)-subtuple intersections, their designated omitted-line bases, direct quotient ranks, and actual generic r intersections inside the fixed reduced span. These are illustrative linear algebra instances, not simulated hyperplane-null normal-cone measures. It separately verifies the moment normal polynomials and simplex-face counterexample combinatorics. The measure theorem follows from the analytic argument, not from these finite diagnostics. No claim is made about uniqueness of the limiting curves or an unconditional classification of all LP gap maximizers.
