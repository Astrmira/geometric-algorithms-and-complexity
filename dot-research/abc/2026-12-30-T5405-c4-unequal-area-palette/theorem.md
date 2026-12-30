# Weak piercing of unequal-area ellipse palettes: baseline rigidity and exact optimal Bravais lattice for clustered shapes with arbitrary area spread

Let P be a nonempty family of actual positive definite planar forms Q (not necessarily determinant one), whose queries are all translates of {x:x^TQx≤1}, with the same choice also allowed for open ellipses. The common optimality sought here is for arbitrary locally finite point supplies. Write σ_max=sup_{Q∈P} sqrt(det Q). The smallest possible physical ellipse area is π/σ_max. If σ_max=∞, the unrestricted lower density must be infinite, by the single-metric circle-covering lower bound after normalization. In the following assume 0<σ_max<∞ and, essentially, assume that some SPD form Q_0 of determinant σ_max² lies in the SPD closure of P (it may be an actual member). Then there is one genuine limiting smallest-area shape. This assumption is automatic for bounded determinant-one normalized shape palettes, but need not hold if shapes escape to infinity even with determinants tending to a finite positive supremum. **No claim is made about that exceptional nonattainment regime.**

Normalize coordinates by Q_0^{1/2}. The base form is I and each other normalized relative form Q′ has σ=sqrt(det Q′)≤1; physical density equals σ_max times normalized density. If Q_0 is a limiting form, any locally finite supply covering the actual palette also covers its limit as a closed ellipse for every center: the bounded neighborhood of the fixed-center limiting compact ellipse contains only finitely many actual sites, and a subsequence of the hit positions must repeat a site which lies in the limit ellipse. The same lower reduction is valid for a supply piercing the open queries. Thus in normalized coordinates the baseline single-shape value is ρ_0=2/(3√3).

We prove two results:

1. **General attained-base baseline rigidity:** the unrestricted density infimum equals σ_max ρ_0 iff some triangular lattice in the Q_0-normalized coordinates covers every actual closed relative ellipse. Otherwise there is a positive density gap (with a finite shape witness). Unlike the equal-area case the other forms can have genuine area slack; their transformed lattices need not be individually triangular.
2. **Exact overall Bravais optimum for locked nearby normalized shapes, arbitrary area spread:** let r be the hyperbolic/relative SPD circumradius of the determinant-one shape palette {Q/sqrt(det Q):Q∈P}. If r≤(1/2)log(209/200), the unrestricted optimal density is exactly a finite-dimensional triangle minimax times σ_max ρ_0, attained by one Bravais lattice for closed queries. Physical sizes may vary by an arbitrarily large factor; dominated large ellipses are identified and removed before the triangle optimization.

Both results concern actual translations of specified ellipses and arbitrary supplies; neither states a sharp strong epsilon-net law.

## 1. General unequal-area baseline rigidity: use true lattice holes rather than primitive triangles

Normalize as above and work entirely in those physical coordinates. Use the side-√3 triangular lattice Λ (circumradius one, fundamental area 2A_0, A_0=3√3/4). For any fixed actual relative SPD form Q, define the lattice covering radius
 R_Q(θ)=sup_c min_{p∈R_θΛ} sqrt((p−c)^T Q(p−c)).
This is continuous in θ modulo π/3. To verify, rotate c back into a fixed compact fundamental parallelogram of Λ. The minimum of distances is attained among a finite common collection of lattice vectors, uniformly over θ: the ordinary lattice supplies a point within Euclidean distance one of each center, so the metric distance is at most K_Q=||Q^{1/2}||, while physical displacement larger than K_Q L_Q (L_Q=||Q^{-1/2}||) cannot be a minimizing displacement. The reference parallelogram is bounded. The finite minimum is continuous in center and θ; maximizing over that compact center parallelogram is continuous.

If some θ has R_Q(θ)≤1 for every actual relative form, this one lattice covers the whole closed palette at baseline density. Uniformly shrinking its spacings yields the open infimum as well. The base circle already forces the universal lower ρ_0. Conversely suppose there is no such θ. The closed orientation sets {θ:R_Q(θ)≤1} have empty total intersection in a compact circle, so a finite subfamily Q_1,...,Q_m already has empty intersection. Consequently
 η=min_θ max_j (R_Q_j(θ)−1)>0.
Set K=max_j||Q_j^{1/2}|| and L=max_j||Q_j^{-1/2}||. These are finite positive constants even if the full original palette is unbounded.

For any actual locally finite covering supply, use its base-circle Delaunay triangulation T. Every triangle has circumradius≤1, diameter≤2, area≤A_0. For ε>0 call a triangle of area≥(1−ε)A_0 good; use the established finite-depth geometric patch theorem from the nonresonant pair gap proof: a triangle all of whose dual-distance-D neighbors are good develops to the ideal triangular lattice ball of radius D with vertex error E=(2D²+11D+9)sqrt ε, true edge-adjacency consistency, no unaccounted site within its actual simplicial patch, and outer boundary displacement at most E from the ideal boundary. This statement uses only the base-circle geometry. Choose ideal disk radius L+6 and D=ceil(6(L+10)) large enough to contain all ideal triangles meeting that disk, exactly by the earlier axial-coordinate bound. With
 E_*=min(1/10, η/(2K)),quad ε=[E_*/(2(2D²+11D+9))]²,
the realized E≤E_*/2, root ideal circumcenter O lies inside the actual patch, and the whole disk of radius L+6−E about O is in its interior. In particular this holds for a root irrespective of its actual absolute orientation.

Suppose such a wholly good patch exists, and let θ be its lattice orientation under the local rigid alignment. Choose j for which R_Q_j(θ)≥1+η. The ideal oriented lattice has a point c of maximum hole radius in a chosen fundamental parallelogram of norm<4 (its generators are of length √3). Hence |c−O|<5 since the root ideal circumcenter has norm one. The **actual** prescribed unit-metric ellipse with this center and relative metric Q_j lies wholly within physical radius L+5 about O, strictly inside the developed real patch. This query is empty of supplied sites: every possible actual site in it corresponds to an ideal lattice vertex p within E. By the selected metric hole,
 ||Q_j^{1/2}(p−c)||≥1+η.
Its perturbed actual site's norm remains ≥1+η−K E>1, outside the closed ellipse. All other sites are outside the physical patch and cannot enter the query. This is a strict ordinary empty query contradiction. In particular the argument does not assume that the perturbed or ideal lattices are Delaunay in any other shape. It uses actual ideal lattice covering-radius holes, so correctly allows larger ellipses to be hit using different primitive triangles and with sufficient area slack.

Thus every base Delaunay triangle is within dual distance at most D of a bad triangle. In a compact convex normalized physical window Ω let Ω_in=Ω⊖B(2(D+1)), N the number of true sites in Ω. Consider all triangles with vertices in Ω; they cover Ω_in, have cardinality≤2N by planar edge-face incidences, and if B is their bad count then
 ε A_0 B≤2 A_0 N−|Ω_in|.
Every triangle meeting Ω_in has a bad triangle within D, whose vertices lie in Ω by the diameter bound. Each bad face has at most G_D=1+3(2^D−1) faces within that distance. Hence
 |Ω_in|≤A_0 G_D B≤(G_D/ε)(2 A_0 N−|Ω_in|).
This proves the explicit strict finite-window bound
`2 A_0 N≥|Ω⊖B(2(D+1))|(1+ε/G_D).`
Area erosion is a bounded boundary-width loss in expanding fixed-coordinate squares/parallelograms; it requires no control of site counts in the boundary region. Thus density≥ρ_0(1+ε/G_D)>ρ_0 in normalized coordinates and the general baseline classification holds.

This proof is a complementary simplification/extension of the equal-area resonance arguments: where all areas agree, compatibility of the ideal lattice with another metric means it becomes triangular in that metric; in unequal-area palettes it may cover successfully without being triangular. No arithmetic resonance necessity is claimed for larger ellipses.

## 2. Near shape palettes: redundancy removal and exact Bravais optimum

Define \hat Q=Q/sqrt(det Q) (determinant-one shape component), and let r be the circumradius of their shape closure in d(A,B)=log maximum relative eigenvalue, as in the earlier hyperbolic palette theorem. This distance is invariant under common determinant-one congruence. Assume
`r≤(1/2)log κ_*, quad κ_*=209/200.`
Such a bounded shape closure is compact in SPD det-one space. Together with 0<σ_max<∞ it ensures Q_0 exists in SPD closure: take a sequence with sqrt det→σ_max and subsequence of its normalized shapes converging inside SPD, giving the required positive-definite limiting form.

In normalized coordinates write Q′=σ \hat Q′, σ=sqrt(det Q′)≤1. The normalized shape of Q_0 is I in the shape-closure, and every d(I,\hat Q′)≤2r by the circumradius property. This follows equally by determinant-one congruence on the original shape palette (use Q_0/sqrt det Q_0 rather than its scalar size part). If Q′≼I, that relative ellipse contains the unit disk for every center, so it is **redundant** once the base is covered. Delete these dominated forms and define
`P_eff={I} ∪ closure_SPD{ Q′ in normalized actual palette : Q′ not≼I }.`
A query formerly deleted is automatically satisfied by base coverage. Closure doesn't strengthen the closed query problem by local finiteness, and is safe for the open infimum comparison.

For any nonredundant form let d=d(I,\hat Q′)≥0. Its largest eigenvalue is σe^d>1, so σ>e^{-d}. Both eigenvalues of Q′ then lie in
`[e^{-4r},e^{2r}] ⊂ [κ_*^{-2},κ_*²].`
Indeed its smaller is σe^{-d}>e^{-2d}≥e^{-4r}; its larger ≤e^d≤e^{2r}. The same bounds hold in the active closure. Thus the active palette is compact and bounded away from singular forms (arbitrarily large physical ellipses have been removed). Each active metric's square root has singular values in [1/κ_*,κ_*].

Define as before u_1,u_2,u_3 three unit edge directions of a reference equilateral triangle. The **actual unequal-area multiplier** of its determinant-one affine image F is
 R_Q′² = ∏_i (u_i^T F^T Q′ F u_i) / det Q′
 =σ ∏_i (u_i^T F^T \hat Q′ F u_i).
The denominator det Q′ is essential: the transformed triangle's area is multiplied by sqrt(det Q′), so the circumradius formula divides its edge-product by the area factor squared. For a triangle scaled to physical area A, multiply this expression by A/A_0. Define
`m_eff=min_{F∈SL(2,R)} sup_{Q′∈P_eff} [∏_{i=1}^3(u_i^T F^T Q′ F u_i)/det Q′].`
It is attained: I∈P_eff gives the same coercive lower on F as in the previous near-palette theorem, and P_eff compact gives a continuous supremum. Choose F as the inverse square root of the enclosing determinant-one shape center in normalized coordinates. Since σ≤1 and every active normalized shape is within radius r, its worst product is ≤P_+(e^r). Hence
 1≤m_eff≤P_+(e^r)≤P_+(κ_*)<1/(1−ε_0/22),
where ε_0=7/200 is the good-triangle margin from the established real vertex-star theorem.

In the base unit-circle Delaunay triangulation, every star-good triangle remains truly Delaunay under **all** active Q′. This follows from the prior vertex-star actual clearance lemma with unchanged constants. Its physical proof only used the bounds on square-root singular values and on the trace-free spectral deviation in the transformed circumcenter system; the latter is still at most (κ_*²−κ_*^{-2})/2<9/100 for any such SPD Q′. It did not need determinant one for the strict empty transformed circumdisk assertion. Explicitly the base star boundary clearance>127/100 becomes >254/209 under square-root transforms, while its actual circumdisk is contained within radius 100111/83200<254/209 about the transformed root circumcenter. These estimates rely only on the stated eigenvalue bounds, so remain valid despite unequal areas. The actual metric's individual covering hypothesis then forces its actual radius≤1.

Consequently every star-good base triangle has physical area≤A_0/m_eff by the exact actual-area multiplier. Other good triangles charge to bad ones with at most 21 per bad, using the same good-angle bound greater than π/4. The charge pays because A_0/m_eff≥(1−ε_0/22)A_0. The finite-window area argument with erosion B(4) on the base triangulation gives normalized density≥m_eff/(2A_0). Conversely the exact minimizing F supplies a lattice tiled by its affine reference triangle scaled to area A_0/m_eff and the negative triangle in its parallelogram. For every active form both actual metric circumradii are≤1, so the lattice hits every translate via the barycentric circle-cover argument. All redundant forms are also covered since the lattice covers the base disk. Thus its physical density gives the matching infimum:
`ρ_inf = σ_max · 2 m_eff/(3√3).`
It is attained for the closed palette, and an arbitrarily small uniform lattice shrink gives the open infimum. This is the global optimum over arbitrary supplies, not merely an optimization within lattices.

The removal of Q′≼I is not an incidental filter. A larger ellipse that contains the unit disk may yield a very large same-triangle circumradius by making the three transformed vertices almost collinear, even though covering the disk already suffices. Such a redundant constraint cannot be included in the triangle optimization and used as a necessary lower bound. Our active spectrum is the one for which genuine simultaneous Delaunay was proved, and the dominated queries are instead handled by containment. This is how the theorem permits arbitrarily wide spread of actual areas.

## 3. Exact true unequal-area controls and examples

For Q_0=I and Q=diag(a,b) with a≥b, a>1 and ab<1, Q is a larger-area but **nonredundant** actual ellipse. For a triangular lattice with reference edge angles 30°,90°,150°, the common primitive metric triangle's squared circumradius is
`(3a+b)²/(16a),`
from the actual radius product/divisor-det formula. If it is≤1 the baseline lattice covers that pair, even though the shape relation may not be one of the equal-area resonances.

* Q=diag(101/100,247/250) is near and nonredundant, and the actual lattice covering radius² is 4036081/4040000<1 at that orientation. Its common-base optimal density is baseline despite a nonzero metric shape difference.
* Q=diag(1001/1000,999/1000) is near and nonredundant, but the minimum possible equilateral-lattice multiplier is 4004001/4004000>1. Here the normalized relative form is in the proved real vertex-star clearance range, and in the perfect triangular lattice all triangles are star-good. At every physical lattice orientation the elementary triangles stay Delaunay, so the covering radius² is exactly their actual radius product. The displayed value is their orientation minimum (the lower of the equilateral angular products), hence no base-optimal lattice covers this Q. The general baseline theorem gives a strict gap for arbitrary supplies. The near shape theorem gives exact overall lattice optimality for this pair, though the multi-metric optimum m_eff is not evaluated here.
* Q=diag(11/10,22/25) gives a nonredundant larger shape with more area slack, actual radius² 3971/4000<1 at orientation30°; baseline again.
* Q=diag(1,1/1000) is a redundant very flat metric. At physical lattice orientation0°, its actual lattice covering radius² is 3018027/16000000<1, as required by unit containment, but the same primitive triangle of the base lattice has metric circumradius² 1006009/16000>1. This is a direct actual test of why dominated forms cannot constrain m_eff.

The replay computes **true actual lattice covering radii** by clipping its physical metric Voronoi origin cell in exact rational axial coordinates at orientations 0° and 30°, not by assuming a particular Delaunay primitive stays valid. Given axial Gram matrix G, rounding coordinates to the primitive lattice supplies a metric squared distance≤tr(G)/2. Therefore any point of the true Voronoi cell lies in that bounded metric disk, and lattice vectors of squared metric norm exceeding 2 tr(G) cannot cut it. Using the eigenvalue lower bound det(G)/tr(G), a finite square of lattice candidates is selected; after clipping the replay verifies the resulting polygon's every vertex indeed lies within the tr(G)/2 norm bound, proving all omitted halfplanes are redundant. The maximum squared metric distance among its vertices is the exact covering radius by convexity. The 10 physical Voronoi controls reproduce the displayed values, including the very-flat metric that changes its relevant primitive triangle. Exact rational active-volume filter controls corroborate the spectral inequalities. The argument is analytical for arbitrary stocks and arbitrary active palettes, not inferred from those tests.

These results respect the existence-of-minimum-area-form hypothesis in Section 1 and the bounded-shape condition in Section 2. They do not assert baseline rigidity relative to a nonexistent smallest shape when shape limits escape SPD, nor exact Bravais optimality for arbitrarily dispersed normalized shapes.
