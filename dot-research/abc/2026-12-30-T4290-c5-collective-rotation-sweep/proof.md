# Exact whole-axis collective rotations of finite ordinary-ball stocks in 3D

This is a constructive geometric search and exclusion tool. It gives an exact entire one-parameter family, not just a first-order sign approximation or a set of sample angles.

## Collective rotation determinant identity

Let $P_0,\ldots,P_{15}$ be arbitrary rational physical sites in $\mathbb R^3$ with uniform rank-five homogeneous inverse-stereographic lift $R_i=(D_i,x_i,y_i,z_i,w_i)$, $D_i>0$, together with north pole $R_{16}=(1,0,0,0,1)$. Each direction has squared norm $D_i^2$. Fix any subset $S$ of the 16 physical labels and two coordinate axes $a<b$ in the four spherical coordinates. Rotate precisely the points in $S$ by one common angle $\alpha$ in their two-dimensional coordinate plane, and leave every other direction and pole unchanged.

For any five labels, its homogeneous determinant along this simultaneous motion is
\[
A\cos\alpha+B\sin\alpha+C
\]
with exact integer coefficients after initially clearing individual positive row denominators. This holds for arbitrary subset size, not only one or two moving points.

Proof: expand the determinant by its two rotated coordinate columns using the ten two-row Laplace choices. The complementary $3$ by $3$ minor uses homogeneous denominator and the other two coordinate columns, so is constant. If both chosen rows are rotated, their two-dimensional minor is unchanged because they undergo the same rotation of determinant one. If neither is rotated it is constant as well. If exactly one is rotated, its coordinate pair is linear in sine and cosine, so its determinant with the constant row is linear in them. Sum the signed products. The implementation checks the original value and independently evaluates the exact determinant at two other rational rotations (quarter-turn and half-turn) for all 6188 five-minors, including constant ones.

Set $t=\tan(\alpha/2)$. Multiplication by the positive $1+t^2$ gives the exact sign polynomial
\[
 (C-A)t^2+2Bt+(A+C).
\]
The missing projective parameter point $t=\infty$ is the half-turn. The initial uniform table ensures every sign polynomial is nonzero because its constant term at $t=0$ is nonzero; the coefficient degrees can be zero, one or two.

## Complete exact real-axis cell enumeration

Compute every real root of every nonconstant integer quadratic or linear polynomial. Reduce a nonrational quadratic by its coefficient gcd, making the leading coefficient positive. If the discriminant is a positive nonsquare integer, this polynomial is irreducible over the rationals. Two such roots can coincide exactly only when the primitive polynomials are identical and the chosen lower/upper root is identical (a shared algebraic irrational root implies the same minimal polynomial). Perfect-square discriminants and linear roots are exact rational numbers, reduced to canonical fractions. Thus equal roots are grouped exactly, even when many different determinants vanish together.

For a primitive positive-leading quadratic with discriminant $D>0$ nonsquare, approximate $\sqrt D$ using the exact integer square root of $D\,2^{2k}$, which gives lower and upper rational bounds of width $2^{-k}$. Its quadratic-formula roots get rigorous rational intervals. Double $k$ until neighboring intervals for distinct root groups are strictly disjoint; termination follows from finitely many distinct real algebraic roots. Sort by rational lower endpoint. Rational roots use their exact singleton intervals. Form a rational sample in each open interval between two consecutive isolated roots, and beyond the two extreme groups. The sign polynomial is constant within every such open cell. At a simple (odd multiplicity) root its sign reverses; at a double root it does not. Distinct polynomials with a common root are updated together. The finite root group order and multiplicities completely determine all generic sign tables on the axis.

The half-turn can be a root of some of the sign polynomials when their leading coefficients vanish. No special extra generic open cell is lost: the two finite tails abut this projective point, and their generic sign tables already occur in the enumeration. At any wall with physically distinct sites, all strict ordinary ball traces of that wall persist in a sufficiently small perturbation of the angle, by the finitely many strict inequalities of their witnessing balls and the continuous positions of the sites. Hence a wall cannot have *fewer* safe five-sets than both adjacent generic cells. Angles where sites collide or meet the pole are not valid physical stocks; excluding them does not affect the minimum over valid distinct configurations. Therefore minimizing the safe-five count over all open cells gives the exact minimum over the entire allowed rotation family.

## True ordinary ball catalogues and efficient dynamic update

At each uniform table, enumerate all exact three-site cap traces by hyperplanes through four labels, taking the side opposite the pole, adding independently chosen contacts as necessary to reach three. Equivalently this is the complete ordinary-ball four-power catalogue in the stereographic coordinates: the four affine ball-power parameters form a pointed closed feasible chamber with a vertex; in general position any four contacts can independently be moved to desired signs. This is the same finite ball-cap theorem used in the earlier C5 packets. All determinant signs are evaluated in fixed sorted-label orientation.

Maintain for every four-contact row the bitset of labels strictly on the selected side; for every triple the number of four-contact rows witnessing it; for every five-mask the number of its ten triples that are actually traces. A sign change affects precisely at most five contact rows whose five-minor is changed: if the changed determinant contains pole, flip the associated pole-defined side of every other label in that four-contact row; otherwise change just the membership of the corresponding omitted point for each selected four-row subset. Remove old witness counts and insert new ones, updating affected five-mask counts when a triple becomes present or absent. This is an exact integer update. At simultaneous root groups, apply all relevant sign changes before evaluating the next cell.

The replay separately evaluates all sign polynomials at sampled points throughout each axis and independently recomputes the full cap catalogue and safe-five count there from scratch. At the best rational cell point, rotate the input homogeneous rows by the exact rational sine and cosine, verify the full 6188 nonzero actual homogeneous determinants, and convert them into true ordinary three-dimensional rational sites by stereographic projection (pole unchanged). Independently enumerate the exact physical sphere powers from all four-contact spheres, using Cramer's determinants, and compare all triple masks with the spherical catalogue. This independently checks the actual attained cell, rather than relying on an abstract sign-table interpretation.

## Fourteen whole-axis controls from the main seven-safe stock

Use the main seven-safe-five stock. Fourteen input rotations use the label pair 4,15, the seven original safe-five masks (jointly rotating all five labels of each), one complementary mask, and additional 4- or 8-site masks on several different rotation axes. These are distinct non-local collective motions. All fourteen entire axes have exact minimum seven safe fives. Total: 111926 open cells, 173264 independent quarter/half-turn coefficient determinant checks and 305760 independent physical noncontact sphere-power checks at chosen actual cell realizations. None improves the seven-safe-five stock. This certifies precisely these fourteen continuous curves and does not exclude other collective rotations, arbitrary combinations of rotations, or the free C5 extremum.

## Deliberate degeneracy controls

Two additional fully uniform rational base stocks exercise exact wall cases, with rotation of label 0 in axes 0,1.

- The first stock starts with physical labels $(1,2,3),(-2,1,3),(-1,-2,3)$. Rotating the first label by a quarter-turn or half-turn collides with one of the other two. There are 1189 finite root incidences in 735 distinct groups, including 455 linear roots; 455 determinant polynomials vanish at projective infinity. This checks equal-root grouping and the finite-tail treatment. The minimum over its valid generic cells is 424 safe fives.
- The second begins with $(1,0,0),(1,2,0),(0,3,0),(0,2,1),(0,2,-1)$. The four latter points lie on the sphere centered at $(0,2,0)$ of radius one. The circular motion of label 0 is tangent to that sphere at quarter-turn, producing a true double determinant root. The exact sweep records 669 finite root incidences in 657 groups, one double root, and minimum 394 safe fives. Thus double roots and simultaneous roots are tested independently of the main stock.

The remaining integer points of these two controls, recorded in input.json, merely ensure fully uniform initial lifts; all actual roots and sphere traces are checked exactly.

An independent floating exploratory search made 1260 full collective-angle sweeps of arbitrary subsets and globally rotated coordinate frames, traversing 6,791,840 numerical cells; no improvement below seven occurred. A separate Clifford-torus template search reached 64 safe fives but is not a general bound. These exploratory numbers are not premises of the exact theorem or fourteen certified axis exclusions.
