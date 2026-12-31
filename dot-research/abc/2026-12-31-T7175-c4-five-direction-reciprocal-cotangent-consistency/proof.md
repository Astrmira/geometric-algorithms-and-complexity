# Five distinct directions: reciprocal angular consistency from pair cotangent identities

This is a complete exact characterization for the direction-only part of the ordinary planar C4 reciprocal metric geometry. It is sharper than requiring separate projective cross-ratio checks plus metric consistency. It does not assert that a direction inventory is realizable by a point stock, and it does not change a global numerical contrast threshold on its own.

Take n ordered projectively distinct directions in each of three planar frames (base, plus, minus), with corresponding labels and common distinguished anchor direction. Rotate each frame so that anchor is downward vertical. Represent every other projective direction by the vector (1,-x_i), (1,-y_i), (1,-z_i), respectively, where the scalars are cotangents of its angle measured from the downward vertical in (0,π). Assume the distinctness in all three frames; equal directions are outside this theorem. Actual strictly feasible generic stocks can already be perturbed to avoid direction ties. Signed cotangents of differences are well-defined modulo π.

Fix T>2. The necessary reciprocal cotangent relation for any ordered distinct pair e,f is

cot δ_+(e,f)+cot δ_-(e,f)=T cot δ_0(e,f).                   (1)

For actual determinant-one reciprocal metrics Q,Q^{-1}, T=tr Q=r+1/r by Q+Q^{-1}=T I. Relation (1) uses dot/cross ratios, invariant under each frame's positive scaling and rotation. In particular the anchor-other relations are exactly

y_i+z_i=T x_i.                                             (2)

## Pair identities become a circle of line parameters

For two different non-anchor labels i,j, x_i≠x_j, y_i≠y_j, z_i≠z_j. Let c=(y_i-y_j)/(x_i-x_j), a=T-c and b=c x_i-y_i. By (2) the two labels obey

y=c x-b,   z=a x+b.

Independently, the literal cotangent of a pair with coordinates x_i,x_j is (1+x_i x_j)/(x_i-x_j), simply dot/determinant of the two actual ray vectors. Substitute the affine formulas for y,z into (1), cancel the mixed terms, and multiply by the common x difference:

T x_i x_j +(1+b²)(1/c+1/a)=T(x_i x_j+1).

The denominators are nonzero by projective distinctness. Since a+c=T>0, this is equivalent to ac-b²=1. Thus the exact pair condition is

(c-T/2)²+b²=(T/2)²-1.                                     (3)

In particular a,c>0, because the parameter circle has center T/2 and radius strictly smaller than its center. The physical line in the (x,y) plane is y=cx-b, with parameters (c,b) on this circle. Each point (x_i,y_i) lies on at most two such legal lines: its possible parameters belong to the affine line b=c x_i-y_i, which intersects the circle in at most two points. This conclusion is exact for all parameters, including tangency; no generic circle intersection assumption is used.

## Sufficiency at five directions, and a sharp exception at four

Suppose n≥5 and (1) holds for all label pairs. Then there are at least four non-anchor projected points, mutually joined by legal lines. They must be collinear. Otherwise take any noncollinear triangle P,Q,R among them. At P the two legal lines PQ,PR already exhaust all possibilities. Any fourth point D distinct from the triangle lies on PQ or PR. If it lies on PQ, neither of R's two legal lines RP,RQ contains D (their only intersections with PQ are P,Q), impossible because R,D must be joined by a legal line. The alternative PR is symmetric. Hence all points lie on the same legal line.

Recover its parameters a,b,c, with ac-b²=1 and a,c>0. Then Q=[[a,b],[b,c]] is determinant-one SPD and its inverse is [[c,-b],[-b,a]], with trace T. The positive determinant matrices

M_+=[[1,0],[b,c]],   M_-=[[1,0],[-b,a]]

send (1,-x_i) to (1,-y_i) and (1,-z_i) for every label; both also send the vertical anchor to the same projective direction. Their normalized Gram matrices M_+^T M_+/c and M_-^T M_-/a are exactly Q and Q^{-1}, because ac-b²=1. Thus the three direction banks truly arise from a single reciprocal SPD pair, up to the permitted alignment rotations and positive rescalings. This proves sufficiency as well as necessity. The determinant-one metric eigenvalue parameter is the larger positive root r of r+1/r=T; for the book's coaxial middle-frame contrast g=r².

The threshold n≥5 is sharp as a uniform threshold. At n=4, include the vertical anchor plus the three exact rational cotangent triples

(x,y,z)=(-1,-2,-1/2), (0,0,0), (1,1/2,2), with T=5/2.

All three frame orders agree. All anchor identities (2) hold. The three pair lines in (x,y) are y=2x, y=x/2, y=(5/4)x−3/4, each with parameters on the circle center 5/4, radius 3/4. Thus every one of the six pair cotangent identities is valid on literal rational rays (1,-x), etc., yet these three points are not collinear. No common reciprocal pair realizes them. (At three total distinct directions the single non-anchor pair already determines a legal line; the four-direction exception is the real obstruction to a universal all-n conclusion.)

## Linear-sized exact sufficient inventory, and a two-reference obstruction

For any n≥5, fix four non-anchor reference labels. It suffices to check:
- all n−1 anchor-other identities;
- all six pairs among the four references;
- for each remaining label, pairs to three distinct reference labels (the same three may be used throughout).

The first two groups force the references onto one legal line L by the preceding argument. A remaining point off L joined to three distinct reference points would have three distinct legal lines through it, because each line through an off-line point intersects L in at most one point. That violates the two-line degree cap. Therefore every remaining point lies on L. The total number of pair identities is (n−1)+6+3(n−5)=4n−10, instead of n(n−1)/2. This is an exact sufficient O(n) test for direction consistency with a given T, not a claim of minimum possible number among arbitrary test designs.

Only two reference contacts cannot replace the last requirement uniformly. Keep the four reference points x=-1,0,5,6 on y=2x, z=x/2, and add x=1,y=1/2,z=2. The entire stock (with vertical anchor) has strictly consistent direction orders. Every anchor relation, all six reference pairs, and the two new pairs to x=-1,0 are valid; the other two new pairs fail and a common reciprocal metric is impossible. This is a concrete true rational-ray counterexample to simply weakening three contacts to two.

## Reproduction and limitations

Run the standalone standard-library control. It constructs literal rational ray vectors and actual determinant-one SPD pairs, not an abstract angle simulation. 96 physical reciprocal stocks, 26856 full exact pair cot checks, 6816 exact sparse sufficient checks including anchor identities, 1848 transformed rational rays and exact normalized Gram forms pass. The sharp four-ray counterexample and two-reference counterexample are separately checked. 120 additional actual rational-ray triangle counterexamples are generated from three distinct parameters on the circle with all orders agreeing, verifying 360 pair identities. 2902 arbitrary rational nondegenerate pairs independently check exact equivalence of the literal dot/determinant identity to the parameter-circle equation. All exit zero. No coordinates of a common multi-site point stock or pair-trace coverage are inferred: this theorem solves only the reciprocal angular consistency component, which may be composed with independent coordinate realizability constraints.
