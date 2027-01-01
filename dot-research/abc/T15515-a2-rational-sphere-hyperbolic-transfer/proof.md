# A2 rational sphere and hyperbolic plane transfer: explicit O(b)-bit geodesic planarity and full distance order

## Statement and relation to earlier A2 transfer

Let P be any finite distinct rational planar point stock with all unordered pair Euclidean distances distinct and no three collinear. Every coordinate's numerator and positive denominator in reduced form have absolute value at most 2^b (integer b≥1). There are explicit rational unit-sphere and rational Minkowski-hyperboloid point stocks, same labels and point count, with coordinate bit length O(b), preserving the entire strict pair-distance order (sphere intrinsic or extrinsic chord comparisons, hyperbolic intrinsic comparisons) and the ENTIRE plane-edge-subset family when graph edges are drawn by shortest spherical arcs in one hemisphere or hyperbolic geodesics. Thus the row polytope, binary navigating subsets, and geometric convex hull of all plane edge subsets (not already navigating subsets) are identical after label identification. In particular the exact two A2 original-template prices on a rational same-point all-distinct/general-position P' from the preceding theorem transfer with O(b)-bit coordinates relative to that starting rational encoding. No claim for a polynomial b of the prior perturbation family unless independently established; this transfer itself is fixed-degree rational arithmetic with explicit constants.

The existing monograph already records strict-order transfer to the sphere/hyperbolic plane; this packet also preserves all geodesic segment crossing/nonincidence signs with rational point coordinates and a uniform elementary bit-bound. It sharpens the analytic smooth-surface plane transfer in these two precisely representable geometries. It is not an arbitrary smooth-surface encoding theorem, a claim for a Finsler metric, other prices, or a complexity statement.

## 1. Rational separation scales

Write L=2^(b+1), so every p∈P has norm≤L. A coordinate difference has denominator at most 2^(2b); each squared coordinate difference has denominator at most 2^(4b), hence a squared pair distance has denominator at most 2^(8b) by adding two such squares. Since all distinct, any two different squared pair distances differ by at least 2^(-16b). Any orientation determinant det(q−p,r−p) for a distinct triple has denominator at most 2^(8b) (each product denominator≤2^(4b), then subtract), so its nonzero absolute value is at least 2^(-8b).

Choose the uniform explicit rational scale
                            t=2^(-(16b+20)).
In particular t²L²≪1/16, and 32t²L⁴<2^(-16b)/4. The latter follows immediately by substituting L: 32t²L⁴=2^(-28b−31). All estimates below therefore preserve the sign of every strict order and orientation comparison with room to spare. Constants independent of n and stock aspect; rational bit bounds provide absolute finite margins.

## 2. Sphere: rational coordinates, exact comparison and gnomonic planarity

Map each p∈P to the usual rational stereographic sphere point
   S_t(p)=( 2t p/(1+t²||p||²), (1−t²||p||²)/(1+t²||p||²) ).
This lies exactly on the unit sphere and has positive last coordinate, in a common small hemisphere. Coordinates are rational with O(b) bits, since a fixed number of additions, multiplications and divisions of O(b)-bit rationals suffices (dimension fixed two).

The exact squared Euclidean chord distance satisfies
  ||S_t(p)−S_t(q)||²/(4t²)
      = ||p−q||² / [(1+t²||p||²)(1+t²||q||²)].             (1)
Both factors differ from one by at most t²L². The reciprocal product differs from one by at most 4t²L² for t²L²≤1/16. Hence (1) differs from ||p−q||² by at most 16t²L⁴. For every pair this is smaller than one quarter of the strict original squared-distance minimum gap from Section 1, so the full strict pair order is preserved. Intrinsic shorter great-circle distance is a strictly increasing function of chord distance on the sphere, and extrinsic chord distance is directly (1). Thus both admit exact comparisons by rational arithmetic without evaluating trigonometric inverse functions.

Use gnomonic projection to the horizontal plane in the upper hemisphere: divide the first two coordinates by the last positive coordinate. After a common rescaling by 1/(2t), the projected sites are
                   q_S(p)=p/(1−t²||p||²).
The shortest great-circle arcs between any two of these sphere points lie within the common upper hemisphere and map under gnomonic projection to the straight segment between their q_S images (the arc follows positive combinations of the two homogeneous rays). Each q_S(p) differs from p in norm by at most 2t²L³. Thus for any triple the two difference-vector perturbations have norm≤4t²L³, while old difference norms≤2L. Bilinearity and |det(a,b)|≤||a|| ||b|| give orientation determinant change at most
                  16t²L⁴+16t⁴L⁶≤32t²L⁴.
By Section 1 all triple orientation signs remain exactly the same. For point sets without collinear triples, the proper crossing status of every pair of nonshared segments is determined by four such signs; no third-site incidence or shared-endpoint overlap occurs in either stock. Hence the entire family of straight plane edge subsets is unchanged from P to q_S(P), then to the spherical geodesic arcs by gnomonic homeomorphism. This is stronger than just transferring the particular witnesses constructed earlier. The sphere input points themselves are rational; gnomonic coordinates are also rational for comparison of crossings.

## 3. Hyperbolic plane: rational coordinates and Klein planarity

Represent each point at Poincaré disk coordinate t p, of norm<1. Its hyperboloid coordinates in Minkowski space are the exact rational tuple
 X_t(p)=((1+t²||p||²)/(1−t²||p||²), 2t p/(1−t²||p||²)).
They satisfy X₀²−||X_space||²=1 and X₀>0. Coordinate bit length again O(b).

The hyperbolic distance formula is
 [cosh d(X_t(p),X_t(q))−1]/(2t²)
     =||p−q||² / [(1−t²||p||²)(1−t²||q||²)].               (2)
For t²L²≤1/16 the same reciprocal product estimate (at most4t² L² away from one) proves all strict Euclidean squared-distance comparisons remain identically ordered under (2). Since cosh is strictly increasing on nonnegative distances, (2) gives exact rational comparisons of the true hyperbolic distances, no logarithm or irrational distance evaluation necessary.

Klein projective coordinates are X_space/X₀. After common rescaling by 1/(2t) the projected sites are
                    q_H(p)=p/(1+t²||p||²).
Hyperbolic geodesics map exactly to straight segments under this projective chart. The displacement norm from p is at most t²L³, so the same determinant-error estimate preserves all triple signs and therefore the entire plane-edge-subset family. All edge crossing geometry is exactly encoded by rational Klein coordinates, while distances are exactly ordered by (2).

## 4. Implication for prior A2 original-template prices

For either model, every row's strict candidate comparison d(u,target)<d(s,target) has exactly its original Boolean truth value. Thus the unrestricted row feasible matrix is identical, including all fractional constraints. Furthermore the plane-edge-subset convex hull is exactly the same under label identification; row polytope intersected with it has identical optimum for any fixed assigned unit costs. Transfer the preceding integer and geometric fractional prices B₀−α(G), B₀−n/2 simultaneously on the same stock. The representation cost of transformed coordinates is O(b) bits if the starting rational stock has b-bit numerators/denominators. This statement is independent of actual ability to optimize or recover the preceding same-point construction efficiently; it simply gives an explicit metric/planarity transfer with bit-preserving dimension change, addressing the exact comparison model in these smooth surfaces. For arbitrary smooth charts use the preceding analytical transfer, without any generic rational coordinate claim.

## 5. Exact controls

The native verifier constructs actual rational generic core endpoint banks, computes all pair rankings and triple orientation signs, then the two rational mappings at the explicit bit-preserving scale. It verifies unit-sphere and hyperboloid equations, actual chord and Minkowski cosh formulas, all ranks and orientations for gnomonic/Klein projections, and coordinate bit-length bounds. These finite controls verify the encoded transfer, not a separate full huge drawing construction.
