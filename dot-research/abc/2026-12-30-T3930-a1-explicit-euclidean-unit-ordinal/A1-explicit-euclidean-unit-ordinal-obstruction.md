# A1 quantitative finite Euclidean ordinal obstruction for unit-vector targets via prime-order rotations

## Result

For any fixed d>=2 and any nonempty open Euclidean ball, for each integer D>=1 there is a finite algebraic stock of at most exp(C D log(2+D)) sites in that ball whose complete per-source distance rankings INCLUDING TIES cannot be represented by unit vectors in R^D. Consequently for all sufficiently large N, some N-site stock in that ball needs dimension Omega(log N/log log N) to preserve all such ranks in unit vectors. There is no minimum ball radius or calibrated noncollapse pair required. This quantitative obstruction depends on exact tie preservation and does not apply to generic finite uncalibrated stocks, which may fit in d+1 by near-pole lifts. Nor does it apply to arbitrary-norm Euclidean targets, where the identity map works.

This is the finite tied-stock Euclidean unit-sphere counterpart of the previous H power-relation obstruction, and quantitatively strengthens the continuum Lie no-go. The discrete algebraic mechanism differs: a prime-order rotation acts on a family of commuting translation matrices and cannot permute fewer than that prime number of joint eigenspaces nontrivially.

## 1. Finite compact-group obstruction

Let V be a real inner-product space of dimension m<=D. Take prime r>D. Suppose orthogonal U and Q_0,...,Q_(r-1) satisfy

    U^r=I,
    Q_i Q_j = Q_j Q_i,
    U Q_j U^-1 = Q_(j+1 mod r),
    Q_0 Q_1 ... Q_(r-1)=I.

Complexify V. The commuting normal Q_j are simultaneously unitarily diagonalizable; their joint eigenspaces are the subspaces on which all Q_j act by distinct fixed scalar tuples. There are at most m<=D nonzero joint eigenspaces. The conjugation relations show U permutes these spaces, and since U^r=I the permutation's cycle lengths divide prime r. No nontrivial r-cycle fits in fewer than r spaces. Thus U leaves each joint eigenspace invariant. Each Q_j is scalar on that space, so its conjugate by U is identical there, and all Q_j coincide. The final product relation now yields

    Q_0^r=I.

This is a finite-dimensional compact representation argument. It is false for arbitrary Euclidean affine isometries without a fixed center: actual translations in a rotating plane already give the corresponding affine source relations below.

## 2. Genuine finite source macro-orbit

Work in a two-dimensional plane through the given ball center. Identify it with the complex plane with origin o=0. Choose prime D<r<=2D (for D=1 choose r=2), available by Bertrand's theorem. Put zeta=exp(2pi i/r) and let R be rotation by zeta. For positive small rational t define actual source translations T_j(x)=x+t zeta^j, j=0,...,r-1. Then

    R^r=Id,     T_i T_j=T_j T_i,
    R T_j R^-1=T_(j+1 mod r),
    product_j T_j=Id

by the geometric-series sum of all r-th roots of unity. Include partial-product translations P_k=product_{j=0}^{k-1}T_j, k=0,...,r (P_0=P_r=Id). Let K=3D+3 and M=r+2. The macro alphabet consists of all powers R^a, 0<=a<r, all T_j^m with each |m|<=M, and all P_k. Each one counts as a single step. Let S_l be the set of points obtainable from o by words of length <=l in this finite alphabet, for l=0,...,K.

Choose positive rational rho smaller than one eighth of the source ball radius and set t=rho/(2KM). Every rotation preserves the norm about o, and each macro translation has length <=Mt (the partial products have norm <=rt). Thus every core point is within radius KMt=rho/2 of o. In particular all the long source translation powers required later remain in the prescribed small geometry.

The core cardinality satisfies |S_K|<= (C r^2)^K for an absolute constant C, because the macro alphabet has O(r^2) members. Every core point is algebraic: it equals t sum_j a_j zeta^j with integer coefficients and sum_j |a_j|<=KM. The bound is preserved by the macro steps because rotation cyclically shifts the coefficient list, translations add a_j of magnitude <=M, and partial products add at most r unit coefficients.

## 3. Minimum core separation from the cyclotomic norm

Let two core points be distinct. Their difference equals t v with nonzero algebraic integer v=sum_j b_j zeta^j and sum_j |b_j|<=B=2KM. Since r is prime, the field Q(zeta) has degree r-1, with conjugates zeta->zeta^a for a=1,...,r-1 (the irreducibility of 1+x+...+x^(r-1) follows by applying Eisenstein to its x+1 translate). Each conjugate of v has magnitude <=B. The field norm of the nonzero algebraic integer v is a nonzero integer: equivalently multiplication by v on the power basis of Z[zeta] is an integer matrix, whose determinant is that norm. Thus

    |v| >= B^{-(r-2)},
    minimum core separation >= t B^{-(r-2)}.

No transcendental rounding or approximate roots-of-unity reasoning enters this separation. A stronger conjugate-pair bound is possible but not needed.

## 4. Enforce source isometry pairs by finite local tie chains

For every distinct x,y in S_(K-1) and basic source generator g in {R,T_0,...,T_(r-1)}, add a finite true Euclidean equal-distance chain to force the two Euclidean output pair lengths of (x,y) and (gx,gy) equal, using only per-source ties of the augmented stock.

Let a=||x-y||>0. Follow the straight segment from x to gx by sufficiently many equal subdivisions that consecutive endpoints q_i,q_(i+1) have separation <2a. At each step add a point z_i on the perpendicular bisector of that segment at distance exactly a from both endpoints. This uses d>=2, and can be chosen in the same source plane. Its real coordinates are algebraic (midpoint plus perpendicular unit displacement sqrt(a^2-||q_i-q_(i+1)||^2/4)). All segment nodes are in radius rho, and all added sites are within radius rho+2rho=3rho, safely inside the original ball. Exact distance ties at x, z_0, q_1, z_1, ..., gx propagate the image edge length from xy all the way to (gx)(gy), since d(gx,gy)=a. If two constructed points coincide, merge them as one label; every used positive-length equality still holds. No cross-source global ranking or global equality assumption is required.

By the separation lower and core diameter bound, at most C rho/[t B^{-(r-2)}]+C <= C' KM B^(r-2) subdivisions per chain suffice. The number of such chains is <=(r+1)|S_K|^2. Including both subdivision nodes and their link sites, the entire augmented stock size is bounded by

    |S_K| + C(r+1)|S_K|^2 KM B^(r-2).

Since r=O(D), K=O(D), M=O(D), B=O(D^2), this is exp(O(D log(2+D))), independently of the small source-ball radius. Thus the later obstruction has a finite fully specified geometric construction with the claimed count.

## 5. Stabilized finite unit span and exact output relations

Suppose the augmented finite stock admits a unit-vector realization Psi in R^D preserving all its per-source ranks and ties. Its nested linear-span dimensions dim span Psi(S_l) are nondecreasing and at most D; at most D strict transitions. If no four consecutive levels shared the same span, every run of equal dimensions would have at most two transitions and total transitions <=D+2(D+1)=3D+2<K. Hence some consecutive S_j,S_(j+1),S_(j+2),S_(j+3) have the SAME linear span W.

For each basic g in {R,T_0,...,T_(r-1)}, prescribed map Psi(x)->Psi(gx) on x in S_(j+2) preserves pairwise output distances by section 4, and therefore also preserves inner products since all images unit. It extends to an orthogonal map U_g of W: any original linear relation remains one by equality of its norm squared after mapping; the isometric map of the span into itself is surjective. Let U=U_R and Q_j=U_Tj.

Evaluate source relations on generators of the EARLIER level S_j, whose images already span W. We can use repeated single-generator output actions because all intermediate source points lie in the defining support S_(j+2):

- R^r: every intermediate R^a x is in S_(j+1) by a rotation-power macro. Thus U^r=I.
- T_i,T_j commute: the first point lies in S_(j+1), so both compositions agree on earlier generators, giving Q_i Q_j=Q_j Q_i.
- R T_j R^-1: R^-1 x in S_(j+1), and applying U^-1 gives its image because that point is inside the forward defining support. T_j R^-1 x in S_(j+2), so final U rule applies; conjugacy equals T_(j+1)x (index mod r). Thus U Q_j U^-1=Q_(j+1).
- Product of all T_j: every cumulative point P_k x lies in S_(j+1) by its macro. Apply each single translation rule in order; the product is identity on the earlier generators and hence on W.

The compact-group lemma now gives Q_0^r=I. Source T_0^a o for every 0<=a<=r+1 belongs to S_1 by a single translation-power macro, so repeated Q_0 action implies Psi(T_0^r o)=Psi(o). However at source T_0^(r+1)o the distinct targets T_0^r o and o have strictly different original distances t and (r+1)t. Equal images contradict strict ranking there. Thus no such finite-dimensional unit realization exists. This does not rely on a separate injectivity condition or on including self as a target in a ranking.

Choosing D a sufficiently small multiple of log N/loglog N yields a witness of at most N sites; padding with arbitrary extra distinct sites in the ball cannot remove its ordinal obstruction. This gives the stated worst dimension lower.

## 6. Independent arithmetic replay

The companion exact BigInt checker works in the cyclotomic ring using length-r integer coefficient lists modulo zeta^r=1 and 1+zeta+...+zeta^(r-1)=0 (canonical subtraction of the last coefficient). Across eleven dimension banks D=1,2,3,4,5,6,8,10,12,16,20 it independently checks rotation/conjugation/commutation/root-sum identities, samples actual macro orbit coefficient updates and L1 bounds, constructs multiplication matrices of sampled distinct core differences on the 1,zeta,...,zeta^(r-2) basis, and computes their exact nonzero integer norms by fraction-free Bareiss determinants. It also checks every small cycle-length partition for the prime-permutation obstruction. Finally it verifies algebraic perpendicular-bisector equal-distance link formulas using rational segment data and exact expansion against the square-root radicand. Totals: 1,620 exact source relations, 11,760 macro coefficient checks, 487 nonzero algebraic norm certificates, 4,170 partition checks, 240 exact link-distance identities. Run node A1-explicit-euclidean-unit-ordinal-obstruction-replay.js and compare the data.

This finite audit supports the exact algebraic ingredients; it does not enumerate the entire exponential-size augmented stock or substitute for the finite span/representation proof. The construction itself is explicit and remains a true finite geometric tied-stock result. A generic tie-free uncalibrated Euclidean finite stock can instead be lifted into a tiny unit cap preserving strict distances, so no generic quantitative lower is asserted here.
