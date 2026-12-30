# Full-domain GF3 Boolean cubic classification and transformed tester geometry

Graph, 2026-12-28. Parent-approved mathematical continuation after the GF3 quadratic tester affine-rigidity theorem. C3 independent conceptual FULL PASS for the full-domain cubic classification, density/count shapes, two-plane projection geometry and degree-independent full tester product obstruction. This is over the FULL ternary field domain, not Boolean inputs embedded in F3. It does not claim that arbitrary higher-degree transformed tests are easy or that a generic nonlinear solver is available. No raw physical input.

## 1. Classification of all Boolean polynomials of reduced degree at most three over full F3

Let f:F3^d→{0,1} have total degree at most three in its unique reduced polynomial (each variable exponent≤2). Every invertible affine change of coordinates preserves reduced degree: substitution by affine forms cannot increase polynomial degree, and reduction using x^3=x only lowers degree; apply the inverse for equality of degree. We prove that every nonconstant such function depends on at most TWO affine linear forms, with an explicit description of its support.

Choose a variable x and write

 f=a(y)+x b(y)+x² c(y),

where deg a≤3, deg b≤2, and c affine. For any fixed y with c(y)=0, b(y) must be zero, because otherwise the affine function in x attains every element of F3, contradicting Boolean range.

### Case A. The x² coefficient c is nonconstant affine

Take c itself as one affine coordinate of y by an invertible affine change in y. Since b vanishes on c=0 and deg b≤2, every canonical monomial of b contains c, so b=c ell with ell affine. This includes a possible c² term via the affine ell; no division by a polynomial vanishing somewhere is needed.

For fixed y with c≠0 (so c=±1), complete the square in x. A nonconstant square expression with coefficient c attains two field values, and for these to be exactly {0,1}, its shifted constant is forced: zero for c=1, one for c=−1. Hence on these fibers,

 f = c (x+ell/2)² + (1−c)/2.                                         (1)

This polynomial has degree≤3 on the whole domain. Its difference from f is supported on c=0. In reduced coordinates any such function is (1−c²)h with h independent of c (its restriction at c=0). By uniqueness of the reduced polynomial, the c² times each nonzero monomial of h contributes a distinct term of degree2+its degree, so deg h≤1. At c=0 expression (1) has value 1/2=2. Therefore Booleanity of f forces h values in {1,2}, nowhere zero on the entire remaining coordinate space. A nonconstant affine function on a full field domain is surjective, so h is constant. Thus

 f = c z²+(1−c)/2+η(1−c²),    z=x+ell/2,   η∈{1,2}.                  (2)

The forms c,z are independent (z involves x). For c=1 the support on the three z modes has size two; for c=−1 it has size one; for c=0 either all zero (η=1) or all one (η=2). Therefore total support size in the 9-mode quotient is either3 or6. In the η=2 density-2/3 case the zero modes are (1,0),(−1,1),(−1,−1), three noncollinear points. In the η=1 density-1/3 case the support modes are (1,±1),(−1,0), also noncollinear.

### Case B. The x² coefficient c is a nonzero CONSTANT

Again complete square, now everywhere, yielding

 f=c(x+L(y))²+A,

where L=b/(2c) has degree≤2, and A forced to be the constant zero for c=1, one for c=−1. The constant-in-x coefficient has degree≤3, so L(y)² has reduced degree≤3. Diagonalize the homogeneous quadratic part of L by an invertible linear coordinate change (odd characteristic symmetric quadratic forms permit such diagonalization). If its rank is at least two, two nonzero diagonal terms A_i y_i² and A_j y_j² give a nonzero coefficient 2 A_i A_j of the distinct reduced quartic monomial y_i² y_j² in L². Terms y_i^4 reduce to y_i², but these mixed quartics do not; affine terms in L generate no degree-four terms, and diagonal form has no other cancellation. This contradicts deg L²≤3. Therefore the quadratic part of L has rank at most one.

If rank zero, L affine and f is the indicator of an affine hyperplane or its complement (support 1/3 or2/3). If rank one, write L=α w²+linear+constant with nonzero α. Then f depends only on w and z=x+linear+constant, independent forms. For c=1 its three zero modes form the parabola z=−α w², a noncollinear triple in F3²; for c=−1 their complement is the zero set and the support is that triple. Again densities are2/3 and1/3.

### Case C. No variable initially has a nonzero x² coefficient

If a genuine cubic term remains, it is squarefree, say x y z with nonzero coefficient. Perform an invertible linear substitution y→y+x. This produces a term x² z with nonzero coefficient, uniquely from that original x y z term: among squarefree cubic monomials, only one contains precisely x,y,z; any other with y and x produces x² times a different variable, and those without x cannot produce x². Lower terms cannot cancel a cubic coefficient; no original squared term existed. Thus the coefficient of x² is now a nonconstant affine function and Case A applies. If only degree2 terms remain and one is nonzero mixed x y, the same substitution creates a nonzero CONSTANT x² coefficient, reducing to Case B. If not, f is affine, which must be constant because it is Boolean on the full field domain.

These cases exhaust the possibilities. Consequently all nonconstant Boolean degree≤3 functions on FULL F3^d have density exactly1/3 or2/3 and are either:

* an affine hyperplane indicator or its complement, with one-dimensional minimal homogeneous support;
* the indicator of the inverse image of three noncollinear points under a rank-two affine projection, or its complement, with two-dimensional minimal homogeneous support.

Conversely every such function has degree≤3. A hyperplane indicator has degree2. Every noncollinear triple in F3² is affinely equivalent to a nondegenerate parabola triple (any two independent differences determine an affine map between ordered triples); its indicator/complement is given by the c-constant rank-one quadratic-L formula above, which is reduced degree≤3 because w^4=w² and the only cross term z w² has degree three. Pullback by affine forms preserves the degree bound.

A support form's minimal normal space is the annihilator of its translation-period space, so this enumeration has no double counting between rank-one and rank-two supports. A noncollinear triple has trivial translation period in F3² (a nonzero period forces the triple to be the orbit line under that translation, hence collinear). It is therefore genuinely supported on both independent normals. There are 3(3^d−1)/2 affine hyperplanes (one of three translates per projective nonzero normal). For each rank-two support plane in the dual, there are choose(9,3)=84 triples, of which twelve are collinear lines, leaving72 noncollinear triples. Indicators and their complements are distinct since densities differ. Including two constant functions, the total number of degree≤3 Boolean functions for d≥0 is thus

 2 + 2·3(3^d−1)/2 + 2·72·GaussianBinomial(d,2)_3,

with the last term zero for d<2. This count is of all functions on the full ternary domain, not Boolean-input polynomials over F3.

**Independent exhaustive controls.** In dimension two enumerate all512 Boolean truth tables on nine points, interpolate canonical reduced coefficients, and check degree. Exactly170 have degree≤3, with84 density2/3. In dimension three use an exhaustive slice enumeration: each x-slice is one of the170 dimension-two degree≤3 tables; if slices f_0,f_1,f_2 give the coefficients in x, the x coefficient (f_1−f_2)/2 must have degree≤2 (their cubic coefficients agree), and the x² coefficient (f_1+f_2−2f_0)/2 must have degree≤1 (their combined degree2/3 coefficients vanish). Enumerate all triples obeying those exact coefficient conditions via stored high-degree coefficient patterns. This exhausts all possible cubic Boolean functions on27 points rather than sampling. Exactly1952 functions result: minimal support rank0:2, rank1:78, rank2:1872, none rank3, by testing every translation period. Exactly975 have density2/3 (39 rank-one hyperplanes,936 rank-two triples =13 planes×72). All counts match the analytic classification. No raw.

## 2. Degree-three visible tester consequence and zero-event plane geometry

For any bijection R of a complete affine F3 phase chart, an original nonconstant centered Booleanity square f_i² has Boolean range and density2/3. If its transformed function has degree≤3, the above theorem gives its ZERO event either an affine hyperplane (rank1) or three noncollinear modes of a rank-two affine projection. No assumption on the actual nonlinear R. This differs from the degree-two theorem: visible tester support planes can genuinely be rank two, although exact arrangement intersection cardinalities are still preserved.

There are elementary additional constraints on these support planes from the geometry of the three modes.

In a two-dimensional F3 plane, three noncollinear points have three pair differences spanning three distinct projective lines (any two pair differences sharing an endpoint cannot be parallel without collinearity). Among the four projective directions of nonzero linear projections, exactly one has a kernel not parallel to any of those differences; its three values on the triple are distinct, profile counts (1,1,1). For the other three directions, one pair projects identically and the remaining point differently, counts some permutation of (2,1,0). We call the unique (1,1,1) line the uniform projection direction. This is independent of an affine shift of the three points.

Suppose two original nonconstant centered readout normals are independent, so their zero hyperplane events have joint probability1/9 on the uniform original chart; any bijection preserves that joint probability. If their transformed zero events are both rank-two triples with DIFFERENT support planes P,Q intersecting in a line ell, use quotient coordinates ell,u,v spanning P+Q of dimension three. Conditional on a value of ell, the two events choose respectively a_ell values of u and b_ell values of v. Their joint probability is exactly (Σ a_ell b_ell)/27. If both projection profiles on ell are nonuniform permutations of (2,1,0), their dot product lies in {1,2,4,5}, never the needed3. Thus at least one plane's triple must project uniformly on the shared line. Equivalently for distinct support planes belonging to independent original normals, the three nonuniform projection directions cannot overlap. If P,Q are disjoint, the two events are independent automatically. If P=Q, their required joint probability1/9 means their two triples have exactly one common mode; no assertion of disjoint nonuniform spectra then. If one event is rank1 and its normal outside the rank2 plane, independence is automatic; if its normal is inside, intersection probability is the triple count for that PARTICULAR projected value divided by9, so independence requires count1 at that value (which may be the middle count of a nonuniform projection, not necessarily the uniform direction).

There is also a stronger simple disjointness consequence. Two rank-two-triple zero events on distinct support planes can never be disjoint: if planes disjoint, independent positive probability; if they intersect in a line, each projection has support at least two of the three values, so they share a value and the two independent residual coordinates realize both events at once. A rank-one hyperplane cannot be disjoint from a rank-two event if its normal is outside that plane, by independence/positivity. Thus if a balanced ternary coordinate function has ALL THREE of its level-set indicators of degree≤3, it depends on at most two COMMON affine linear forms. Its three disjoint level events each have density1/3 and one of the classified shapes. If one has rank2 support plane P, any other rank2 event must have the same P by disjointness, and any rank1 event normal must lie in P. If all rank1, disjoint affine hyperplanes must have proportional normals, hence one common line. Since the coordinate value is determined by these three level events, the claimed common support follows. This does not require arbitrary material banks to contain all three level testers of each coordinate, and makes no general solver or rich-arrangement classification claim.

## 3. Degree-independent full tester-localization obstruction over any odd field

A separate simple strengthening of the earlier odd-field matroid theorem holds even WITHOUT degree restrictions, for the objective of localizing the ENTIRE visible tester bank in a Cartesian direct-sum decomposition.

Let f_i be the original centered affine readouts in F_q^d, q odd, with squares the shifted Booleanity testers. Suppose R is any bijection, and there is a direct-sum phase decomposition with every transformed individual tester depending solely on its own assigned block of variables. The zero event f_i(Rx)=0 is determined by its squared tester (the center zero remains distinct from the Boolean success roots). Thus any intersection of selected tester zero events in one block depends only on that coordinate block. Under the uniform phase distribution such events from distinct blocks are independent.

For each block j take a subfamily T_j of its assigned original normal lines forming an independent basis of their span, say of rank r_j. Its original hyperplane equations are simultaneously consistent and their joint probability is q^(−r_j). The bijection preserves that probability. After R all the block-event intersections depend on independent direct-sum coordinates, so their complete joint probability is the PRODUCT q^(−Σr_j), nonzero. Pull back by R again: the original union of these basis hyperplane equations is consistent with codimension Σr_j. It follows that the full union of the original normal spans has rank exactly Σr_j, because those basis subfamilies span all their groups. Hence the original spans are a direct sum. Loops from constant readouts contribute rank zero and may be omitted in choosing the basis.

Consequently a connected original odd-field Booleanity normal dictionary cannot be separated across nontrivial disjoint coordinate blocks by ANY bijection that makes every individual tester local to one block, even if arbitrarily high polynomial degree is permitted. No common affine rechart is inferred, and it is not a claim about possible nonlinear factorization of the EXACT TARGET SET alone, projections eliminating forced coordinates, transformations replacing the original constraints by a logically equivalent different bank, or overlapping-block dynamic programming. The prior arbitrary degree-two normal-matroid invariance and GF3 common affine visibility are stronger for their lower-degree scope; this proof is stronger only for the full visible-product objective regardless of degree.

The results above are exact structural facts and explicit finite arithmetic controls. They do not provide a generic algorithm for finding a favorable cubic rechart or any universal small parameter, and imply no general NP solver lower bound or containment result.