# Polynomial-bit rational crossing/pair-trace witness for every noncomparable rational ellipse pair

For any two centered planar ellipses with positive-definite rational squared-axis/support matrices S1,S2 (arbitrary rotations), whose entries have at most B bits, if they are incomparable in the Minkowski-summand order then there exist rational translations and four rational point sites, all with O(B) bits, such that:

- The four sites form a strictly convex quadrilateral.
- One translated ellipse contains exactly one pair of opposite vertices with strict signs, and the other translated ellipse contains exactly the other pair with strict signs.
- Their boundaries consequently cross properly four times.
- All required sign and area margins are at least 2^(-O(B)) in the actual rational quadratic tests and oriented determinants.

The witnesses are mechanically obtainable by fixed-degree algebraic operations, comparisons and rational rounding, with polynomial bit complexity. This strengthens the smooth/noncomparable pseudo-disc converse to a finite-precision certificate: an exact four-site inventory suffices even arbitrarily near the critical curvature threshold. It is separate from the previously obtained four-site *singleton* obstruction for a failed directed comparison.

## Explicit normalized construction

Apply an invertible linear normalization of the first ellipse to the unit circle and diagonalize the second, with axes A≤B. The radical-free trace/determinant criterion from c4-radical-free-shape-order-width-theorem.md, or the exact eigenvalue curvature criterion, determines the incomparability condition
    B>A² and B²>A.
All normalized algebraic quantities have bounded degree because the matrix dimension is two.

If A<1<B, the centered case is immediate: choose the ±x vertices at any radius strictly between A and 1, and the ±y vertices at one strictly between 1 and B. These four vertices have the desired opposite pair traces and form a strict convex quadrilateral.

If A≥1, then B>A². The explicit nested-case crossing construction from c4-universal-pseudodisk-minkowski-order-converse-theorem.md provides positive
    D=1/A²−1/B, C=1/A²−1/B²,
    η=min(1/2,D/C), ε=min(BηD/4,(B−1)/2), d=B−1−ε.
Translate the unit circle's center to (0,d). At circle boundary points of unit-relative vertical coordinate t its power test in L is
    P(t)=(1−t²)/A²+(d+t)²/B²−1.
The exact sign proof gives P(-1)<0, P(1−η)>0, P(1)<0. Thus take four circle points about its center with relative coordinates
    (0,−1), (sqrt(1−t0²),t0), (0,1), (−sqrt(1−t0²),t0),
    t0=1−η.
They are in strict cyclic convex position (four distinct points of a circle). The first/third are strictly inside L, the second/fourth strictly outside L. All are on the unit circle boundary.

Move the first/third a sufficiently small distance radially outward from the unit circle center, and the second/fourth a sufficiently small distance inward, for example using radial factors 1+ζ and 1−ζ respectively. The L signs remain strict and the four-point cyclic orientation signs unchanged for all sufficiently small ζ>0. Now the second/fourth are strictly inside the translated disk and strictly outside L, while the first/third are strictly inside L and strictly outside the disk. If instead B≤1 and B²>A, swap/normalize the other ellipse first; the new axes (1/B,1/A) satisfy the nested-case inequality. Equality A=1<B or A<1=B is covered by the nested/reversed branch. Thus every possible incomparable normalized ellipse pair admits the four strict opposite pair signs.

## Why four strict opposite pair traces certify four proper crossings

The two opposite diagonal segments are contained in the respective ellipses' interiors by convexity, so their unique crossing point p is in the interior of both. Use radial coordinates about p. Along the four rays to the four alternating convex quadrilateral vertices, the radial length of the ellipse containing that vertex is strictly larger than the radial length of the other. The four directions occur cyclically in alternating membership order because they are the two opposite diagonal lines. The continuous radial-length difference therefore has at least four distinct direction zeros, giving four distinct common boundary points where the sign changes. Two distinct noncoincident ellipse boundaries have at most four intersections (normalize one to a circle and substitute its rational parametrization, obtaining a nonzero quartic; the point at infinity is counted in the homogeneous polynomial). Four sign-changing intersections are consequently simple and proper. This proves the crossing certificate entirely from the four strict membership signs and quadrilateral orientation, without calculating ellipse intersection coordinates.

## Fixed-degree algebraic height and rational rounding

Here are bit-complexity details for arbitrary rational input S1,S2, not merely common rationally diagonalizable examples. The diagonalization can be done by algebraic square roots and the spectral equation of a two-by-two matrix. For example choose T=S1^(1/2), which can be written by the dimension-two positive-root identity
    S1^(1/2)=[S1+sqrt(det S1) I]/sqrt(trace S1+2 sqrt(det S1)).
Then diagonalize T^(-1) S2 T^(-T) by its two eigenvalues (quadratic roots) and a normalized nonzero eigenvector and its orthogonal partner. Incomparability rules out a repeated relative eigenvalue. Square roots of these eigenvalues give A,B. All constructions use a bounded number of additions, multiplications, divisions and square roots on rational input entries; where an eigenvector expression has zero components, one selects the alternative nonzero row of the rank-one eigenvalue matrix. Thus all resulting coordinates and the explicit η,ε,d,t0 above are algebraic of bounded absolute degree, with integer-polynomial coefficient heights at most 2^(O(B)). To see the height claim directly, combine the fixed-degree integer polynomials under a bounded number of resultants and clear denominators; degrees remain bounded and logarithmic coefficient growth is O(B). Branch comparisons just choose one of finitely many expressions and do not change this bound.

Any nonzero algebraic value in this inventory has magnitude at least 2^(-O(B)): use a nonzero integer polynomial of bounded degree/height for it, remove powers of x if necessary, and apply the elementary root bound to the reciprocal polynomial with nonzero leading coefficient. In particular all nonzero power signs at the four constructed boundary directions in the first or second normalized case, and all their oriented triangle determinants, have uniform inverse-exponential lower gaps. The upper magnitudes of the expressions and of the metric coefficients are at most 2^(O(B)) by the same root bound. Hence a dyadic radial perturbation ζ=2^(-O(B)) is small enough to preserve the strict L signs and the convex positions while creating the strict disk signs. One may find it by successive dyadic shrinking with exact algebraic comparisons in O(B) iterations, since the nonzero gaps and derivative bounds show an accepted step occurs by that precision. Membership/power expressions and orientation determinants are fixed-degree polynomials in these coordinates; their coefficient and derivative bounds on bounded (2^(O(B))) neighborhoods are likewise 2^(O(B)).

Apply the inverse affine normalization to return all algebraic centers and sites to the original rational-matrix coordinate system. Their signs and convex position survive (orientation may reverse globally if the affine map has negative determinant, which does not change strict convexity). The physical tests are again fixed-degree polynomial/rational evaluations with input-height and nonzero-gap bounds 2^(±O(B)). Thus round all site coordinates and the translated center coordinates to a common dyadic grid of step 2^(-C B) for a sufficiently large absolute constant C. Every strict membership and every cyclic triangle-orientation sign survives. This yields rational coordinates with numerator and denominator bit lengths O(B) and still inverse-exponential strict margins. Standard root isolation/comparison in fixed algebraic degree with O(B)-bit polynomials, followed by rational rounding, is polynomial in B (or one can use fixed-degree Sturm isolation explicitly). All final witness assertions are verifiable directly by rational quadratic forms, with no irrational normalizing factor needed by the verifier.

## Concrete exact rational controls

The standard-library Fraction replay uses A=3/2 and B=A²+2^(−N) for N=8,16,32,64,128. It constructs the rational center shift, approximates the required unit-circle direction by a rational stereographic parameter (exact bisection against t0), and takes exact dyadic outward/inward steps until all four opposite trace signs and convex quadrilateral signs hold. Then conjugate both ellipses and all witness geometry by a rational, increasingly ill-conditioned rotated map T, producing actual rational support matrices with nonzero off-diagonals. It independently verifies each site using the exact physical inverse-covariance quadratic form, not the normalized score, and checks the physical cyclic oriented determinants. The largest replay has covariance entry bit lengths 390 and actual rational witness coordinate bits 655; all smaller rows also have coordinate sizes less than 16 times the input bit size. The exact root/height proof extends this from the conjugated rational test family to every rational positive-definite matrix pair.

Scope: this proves finite-precision obstruction to universal two-crossing/pseudodisc shape comparisons, including actual rational point-trace witnesses. It does not by itself imply a superlinear hitting-set lower bound for two fixed shape families (finite-width two already has linear ordinary strong nets).
