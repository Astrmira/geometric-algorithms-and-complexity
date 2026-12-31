# A physical collision-stratum exclusion for the 12-point no-safe-five control

## Scope and definitions

An exact ball trace is a set of labels that is the intersection of an ordinary ball with the full finite stock. A five is safe if it contains no exact three-label trace. Closed/open conventions agree for finite distinct stocks, since a closed supporting ball can have its radius increased by a sufficiently small positive amount while all excluded labels remain excluded. All witnesses below may therefore be strict.

The explicit rational 12-point stock P, previously archived in abc-c5-incremental-near-circle-physical-12-no-safe-five, has no four coplanar points, no five cospherical points, 794 distinct ordinary-ball traces (40 pairs, 82 triples), and no safe five. The new conclusion is strictly local to this P: none of its 12 single-collision endpoints (two distinct points converging to one p while the other 11 points converge to the remaining sites of P) is a limit of 13-point stocks with no safe five. Equivalently each endpoint has a neighborhood in labelled configuration space such that every distinct 13-point stock in it has a safe five. The 11 other sites may also move; the two converging sites need not approach symmetrically, on a fixed line, or at comparable speed. No statement about all 12-point stocks or free H(16,3) follows.

## 1. Weak limits and general position

Represent a sphere power centered in coordinates based at p by

    f(x) = lambda ||x-p||^2 - 2 a·(x-p) + beta,

with lambda>0. Positive scaling is immaterial. A strict trace uses f<0 inside and f>0 outside. Normalize the coefficient vector (lambda,a,beta) to Euclidean length one. Along a convergent sequence of finite stocks and such witnesses one can pass to a nonzero limiting vector with lambda>=0 and weak inequalities. For a nontrivial limiting trace with prescribed distinct old inside and outside labels, the limit is either a nonconstant sphere power with lambda>0 or a genuine affine plane power with lambda=0: a nonzero constant cannot satisfy both weak signs.

When lambda>0, at most four old labels are on its zero sphere, because of no five cospherical. Their affine rows (1,x-p) are independent by no four coplanar, so slightly perturb (a,beta) to enforce arbitrary desired strict signs on just these zero labels, preserving every already strict inequality and lambda. If lambda=0, at most three old labels lie on its plane; first choose an arbitrarily small positive lambda and solve a small affine perturbation to enforce strict signs on these zero labels. The remaining signs persist. Thus a nontrivial weak limiting trace on P can always be made strict, even when the original radii diverge. If a perturbation has negative power at an inside site, its completed square gives strictly positive radius squared; it is a real ordinary ball.

For the special case beta=0 (through p), the same perturbation can be made while keeping beta=0. At most three other old points lie on a sphere through p, or at most two on a plane through p. Their displacement vectors are linearly independent by no four coplanar; choose a small perturbation of a, compensating a small positive lambda if necessary. This gives strict signs at all old labels other than p and keeps p exactly on the boundary. Such a power witnesses both U and U union {p} after small opposite constant perturbations, where U denotes the distinct inside old labels other than p.

## 2. Necessary combinatorics of a collision

Suppose there is a sequence of 13 distinct sites having no safe five, with two sites x_plus,x_minus converging to p in P and the other sites converging to individual sites of P. Pass to a subsequence such that d=(x_plus-x_minus)/||x_plus-x_minus|| converges to a nonzero unit direction. For all finitely many five-sets take a common subsequence so their chosen three-trace label patterns and normalized power coefficient limits exist.

A critical old five S contains p and contains no exact old triple disjoint from p. Consider each of the two new fives with the four sites S minus {p} and one chosen clone. A witnessing triple must contain the chosen clone, since otherwise the limiting old triple disjoint from p is strictifiable by Section 1, contradicting criticality. Write the remaining labels U={i,j} subset S minus {p}. The opposite clone is outside this trace. At the limit beta=0. By Section 1, U and U union {p} are both exact old traces. Call such a pair U repairable. Necessarily every critical S contains at least one repairable U.

A new five containing both clones and three old labels W has three possibilities. A witnessing triple contains neither clone (W is an old exact triple), both clones (some {p,w} is an exact old pair), or exactly one clone (some U subset W is repairable). These are necessary by weak-to-strict passage even if other labels also move. If all three possibilities fail, the collision is excluded regardless of direction.

## 3. Repair center cones: a differential necessary condition

Invert the remaining old sites at p:

    r_i=(P_i-p)/||P_i-p||^2  (i!=p),    r_p=0.

For each repairable pair U, define the open homogeneous convex cone

    C_U={a: a·(r_i-r_j)>0 for i in U, j outside U including p}.

It is nonempty: interpolation between strict ordinary powers for U and U union {p}, both normalized to lambda=1, gives a power with beta=0 and all other signs strict. Conversely if a belongs to C_U, set L=max(0,max_{j outside U,j!=p}a·r_j), M=min_{i in U}a·r_i; L<M and M>0. Scale a by 1/(L+M)>0, so threshold 1/2 falls strictly between the scores. Completing the square gives center p+a_scaled and radius squared ||a_scaled||^2, a real sphere through p with precisely the two other desired labels strictly inside.

For the limiting normalized witness for a triple containing x_plus but not x_minus, beta=0, lambda>=0, and its a satisfies weak inequalities a·r_i>=lambda/2>=a·r_j and lambda/2>=0. Such a is nonzero: if a=0,beta=0 then lambda>0 and f(P_i)>0 for the two distinct inside sites, contradiction. It lies in the closed cone of the displayed inequalities. Since C_U has a strict point, the weak cone is exactly its closure (mix any weak point with a strict point).

The difference in the powers of the two clones, with midpoint m, is

    f(x_plus)-f(x_minus)= -2(a-lambda(m-p))·(x_plus-x_minus).

This is negative in the witness for x_plus, so the limiting a·d is nonnegative. For x_minus it is nonpositive. Therefore for every critical S the union of the closures of its repairable-pair cones contains a nonzero vector with a·d>=0 and a nonzero vector with a·d<=0, potentially from different pair cones. This remains necessary for arbitrarily varying microscopic geometry and unbounded radii.

An invertible diagonal scaling r'=diag(1,1,100000)r is used to improve normalization of the rational inputs; in these coordinates a'=diag(1,1,100000)^(-T)a, d'=diag(1,1,100000)d, so both the inequalities and sign tests are exactly preserved. No approximate numerical step enters the certificate.

In this control each relevant cone's integer inequality normals span R^3, so the cone is pointed. Its extreme rays are exactly the nonzero signed cross products of pairs of linearly independent active normals satisfying all weak inequalities, normalized by the gcd of their three integer coordinates. Indeed every extreme ray of a full-dimensional pointed three-cone has at least two independent active normals and any permitted intersection of two independent active planes is an extreme ray. The cone is the nonnegative span of its extreme rays. A nonzero cone vector with a·d>=0 therefore implies some extreme ray with r·d>=0 (analogously <=0). The exact verifier additionally checks that the sum of all extreme rays is strict for every inequality.

## 4. A sufficient strict differential condition (general)

For any general-position no-safe-five stock, the combinatorial conditions in Section 2 plus the following strictly signed condition suffice for an actual small split p±epsilon d: each critical S admits repairable-pair cone vectors with a·d>0 and a'·d<0, not necessarily in the same cone. The two through-p spheres constructed above isolate their chosen clone for sufficiently small epsilon, since its power is epsilon²||d||² minus 2epsilon a·d (or plus for the other). Five-sets avoiding the clone use previous strict traces disjoint from p. A five with exactly one clone that is not critical likewise uses a previous trace disjoint from p. A five containing both clones and W uses W if it is a triple, an old pair {p,w} if one exists (both clones then inside), or a repairable pair subset W. In the last case its open cone contains a vector with nonzero dot d, since the cone is full-dimensional and d!=0; choose that sign's clone. All outside old signs persist for small epsilon. The finite set of inequalities holds simultaneously. If desired, an arbitrarily small further perturbation achieves general position without changing any strict trace. This general sufficient criterion is distinct from the weak necessary condition; only the strict condition asserts existence, and the explicit P below satisfies neither.

## 5. Exact control on P

Independent strict-trace enumeration from the rational coordinates uses the 495 base determinants and 792 lifted five determinants (all nonzero); the signed five-site affine circuit forbidden patterns give exactly the same 794 masks as the independent arrangement vertex enumeration. Every nonempty negative affine-power trace with the fixed positive squared-norm coefficient is an ordinary ball. Thus the pair/triple lists and all 792 old five covers are fully reconstructed.

For p=0,1,...,10, respectively the counts of failed critical-single/failed both-clone conditions are (3,0),(0,6),(9,0),(5,0),(9,1),(0,5),(2,0),(8,0),(0,11),(9,0),(1,0). These immediately exclude those eleven collision endpoints. They are independently regenerated, together with first explicit failing label sets.

For p=11 all these combinatorial tests pass. There are 70 critical fives, 24 repairable pair cones that occur in them, and 49 unique oriented integer extreme rays across these cones. Only three critical fives already suffice for a robust direction obstruction:

* {3,4,6,9,11}: repairable pairs {3,4}, {4,6}, {6,9};
* {1,5,8,10,11}: only {1,10};
* {2,5,9,10,11}: only {9,10}.

For each of these three groups we must have both a nonnegative and a nonpositive dot product with d' among the union of its extreme rays. The exact finite spherical arrangement checks every direction, including boundary directions. There is no possible common weak-sign pattern.

## 6. Arrangement completeness and independent replay

Each of the 49 oriented nonzero extreme rays is a normal for a great circle on the unit direction sphere. They span three dimensions. The distinct antipodal arrangement vertices are all primitive cross products of pairs of nonparallel normals, up to sign. For a representative v, and each incident ray normal r (r·v=0), choose tangent w=v cross r; both signs of w sample the corresponding open edge emanating from v, using exact lexicographic signs of (q·v, ±q·w) for each normal q. Both signs of r as the tertiary direction sample the two chambers incident to that edge near v, through signs of (q·v, ±q·w, ±q·r). The three directions are independent; no tertiary sign remains zero. This lexicographic test is exact because it is the sign of q·(v+delta w+delta² r) for all sufficiently small positive delta. Replacing w and r by their signed choices is allowed. Every cell of dimension zero is explicitly included. Every open edge has a vertex endpoint because the normals span three dimensions. Every chamber meets an edge, and every such chamber is sampled from one of that edge's endpoints. This establishes completeness, not a random direction test. Because the requirement is unchanged by d'→−d', antipodal cells need only be checked once.

The exact counts are 1035 antipodal vertices, 1093 antipodal full chambers (8508 possibly repeated lexicographic samples), and 5289 possibly repeated vertex/edge samples. Among all 70 critical groups the maximum number passing in a full chamber is 63, and the boundary maximum is 64. The explicitly indicated three groups have no joint passing sample even with weak inequalities on boundary cells. Both a separate BigInt implementation and the delivered exhaustive pure Python integer/Fraction replay give all the same counts. The supplied verifier reconstructs physical traces, every cone, all directions and the three-group obstruction from the rational coordinates; nothing depends on externally supplied ray signs, solver logs or rounded arithmetic.

By the compactness argument, no sequence of no-safe-five distinct 13-point physical stocks converges to a duplicate at any p of this P. If every neighborhood of one collision endpoint contained such a stock, choosing one in each radius 1/m would give exactly the excluded sequence. This yields the stated neighborhood obstruction. The actual 12-point positive example and 13-point one-safe-five control remain as separately scoped results; this theorem does not establish a global maximum cardinality or the free H(16,3) conjecture.
