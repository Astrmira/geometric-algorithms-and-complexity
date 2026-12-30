# A4: a converse to centre-line cloning via convex gradient cells

## Scope

This is a structural obstruction to a specified micro-cloning mechanism, not an unrestricted lower bound for δ_down and not a proof that a given macro stock has no other valid orientations. It complements the capacity-two arbitrary-centre-line theorem in `A4-capacitated-orientation-space-clone-transfer`. The new fact is that an arbitrary geometric cloud, not just a smooth clone curve, cannot circumvent incompatible *bounded strict exposure gradient regimes* by giving every clone its own shape.

## General convex-cell obstruction

Let (X_s,Z_s) be distinct arbitrary points in R²×R, s=1,...,m, from one clone group, and define its strict exposure cells in half-plane-gradient space
E_s={c∈R²: Z_s−2c·X_s < Z_t−2c·X_t for every t≠s}.
These are open convex sets (possibly empty), pairwise disjoint. A downward cap z≤2c·x+b that contains s and excludes every other s' in this group puts c∈E_s. This does not assume that the cap is tangent to, or is the supporting plane of, any underlying smooth curve.

Let K_1,...,K_k be nonempty compact subsets of R². Consider a clone *fully isolated across the regimes* when E_s meets every K_j. For each such clone select x_{sj}∈E_s∩K_j. Its convex hull H_s is contained in E_s. The H_s are disjoint and contained in H=conv(⋃K_j). Define
a_* = min_{x_j∈K_j} area(conv{x_1,...,x_k}).
Area is continuous on the compact product, so the minimum is attained. Moreover a_*=0 iff a line meets every K_j (the case when all selected points coincide is allowed). If no line meets all K_j, a_*>0. Then the number of fully isolated clones is at most floor(area(H)/a_*). This holds for arbitrary real coordinates, heights, repeated horizontal projection, and any number of labels. It uses strict exclusion; cells where several labels tie are not counted as full isolation.

The result is stable under small expansion K_j+η[-1,1]². As η↓0, the compact sets converge in Hausdorff distance, so the enclosing hull area and minimum chosen-hull area converge to their original values. More elementarily, if no positive radius retained a positive area bound, choose a sequence of near-points converging (by compactness) to exact points whose hull had area zero, a contradiction. Thus an unbounded fully isolated family requires a common line transversal in the closed limiting gradient sets.

A counting corollary: if I_j is the set of clones isolated under regime j and the common intersection has size ≤M, then Σ_j(m−|I_j|)≥m−M, hence at least one regime fails to isolate ≥(m−M)/k clone labels. This conclusion concerns these strict isolate-all-other-clones requirements, not the pair-depth value for general cap choices.

For three compact segments, calculate a_* exactly by the eight possible endpoint triangles when all eight signed doubled areas have the same nonzero sign. The determinant is affine separately in each of three vertices, so absolute area then never falls below the smallest endpoint value. The enclosing area is the area of the convex hull of the six endpoints. The same finite formula applies after expanding each segment by an axis-aligned square: each expanded region is the hull of at most eight translated endpoints, and 8³ endpoint triangles suffice.

## How real crossing-endpoint caps imply compact gradient regimes

Take fixed distinct planar macro points p_i and macro heights z_i=||p_i||². For a specified pair of sites i,j fix a paid set M of other macro sites; O is its complement among other sites. Suppose the allowable centre set
K={c:2c·(p_j−p_i)=z_j−z_i; 2c·(p_o−p_i)≤z_o−z_i for all o∈O}
is a bounded nonempty segment of the perpendicular bisector. Suppose it has a strict interior point for all the outsider inequalities. In particular an ordinary unique minimum-depth circle interval with bounded endpoints and distinct event ratios, with M equal to that minimum mask, has this form. The endpoints are an outsider's exiting and entering events respectively. The constraints from these two active outsiders bound the point on the bisector in opposite directions, and strict feasible interior implies the weak allowable interval is its closure.

Now allow arbitrary finite space clouds C_i close to (p_i,z_i), one for each macro site. Every cloud is nonempty. For each requested cap through two selected actual clone labels, one at i and one at j, assume it strictly excludes all labels in all O clouds. The normalized gradient c of such a cap lies within an arbitrarily small neighbourhood of K, uniformly for all such caps as the macro radii go to zero. To prove this, let the actual endpoint difference be d'=X_j−X_i, with d'→d=p_j−p_i≠0. The physical plane gradient g=2c satisfies g·d'=Z_j−Z_i. Write g=a d'+b R_90 d'. Then a=(Z_j−Z_i)/||d'||² is uniformly bounded. The two outsider inequalities have coefficients of b of strictly opposite signs at the macro limit; hence their actual versions give uniform lower and upper bounds on b, independently of other labels and the number of clones. Any converging subsequence of normalized gradients satisfies the macro equality and weak outsider inequalities, so its limit belongs to K. This gives uniform proximity by contradiction.

For a given central macro site i, do this for finitely many specified neighbour pairs j_1,...,j_k. If each i clone can be isolated from all its other same-site clones by some cap *through that clone and a clone from j_r*, excluding all the paid-mask outsiders for each r, then it belongs to the fully isolated set for their expanded centre segments. When the closed segments have no common line transversal, the area bound caps the number of such clones, regardless of their geometry. In particular, families with arbitrarily many clones under these strict through-endpoints/mask requirements must admit a common closed centre-line transversal. The earlier construction shows sufficiency when a single line transversely intersects all the strict open intervals (for two pairs per site this is automatic). The boundary gap between closed and strict transversality is not resolved here. Caps which do not pass through both designated actual endpoints, or which choose entirely different paid masks/pair models, are not ruled out by this argument.

## Strong finite real control: 75 macro points, centre site 25, three tight regimes

Use the actual 75 planar coordinates from aeflavio and AE Studio, *Unequal Cluster Sizes Lower the Circle-Depth Constant to 16/75*, Is it solved? journal, iis:2612.01585, December 18, 2026; consulted December 31, 2026 ([source](https://isitsolved.com/journal/2612.01585/unequal-cluster-sizes-lower-the-circle-depth-constant)). The source macro data were independently verified in the preceding package. Our new local obstruction uses the three pairs (19,25),(25,47),(25,48), all labels 0-based. All three have unique finite open minimum-depth intervals of depth 15, with exact outsider endpoint events and inside masks:

```
19,25: L=7833871308/11736909188, active outsider 18; H=2535943648/3792946624, active outsider 20; M=26,27,28,29,30,31,32,33,34,35,36,37,38,39,40
25,47: L=330413732761/76296230846, active outsider 15; H=2367683325/541859318, active outsider 26; M=41,42,43,44,45,46,66,67,68,69,70,71,72,73,74
25,48: L=143229457027/24759376968, active outsider 41; H=9476703334/1632670840, active outsider 49; M=26,27,28,29,30,31,66,67,68,69,70,71,72,73,74
```

At each pair (a,b), the centre is μ+t R_90(p_b−p_a). The replay calculates all six exact endpoints and one common positive coordinate denominator D, then counts all eight endpoint triangles. Every signed doubled area is positive. Their minimum, and the exact doubled area of the containing hexagonal hull, are rational numbers on common denominator D². The ratio is approximately 1.03720039744, strictly less than 2. Expanding each segment in both coordinates by η=1000 macro coordinate units, all 512 extreme triangles remain strictly positive and the corresponding enclosing-area ratio is approximately 1.06239619563, still strictly less than 2. Exact integer inequalities rather than these rounded values certify both comparisons. Thus under the expanded regimes already, at most one physical clone of station 25 can meet all three isolation classes.

### Explicit finite perturbation scope

For this control the conclusion holds for *all* nonempty actual 3D macro clouds when each horizontal coordinate differs from its macro coordinate by at most ε=10^-12 and the height differs from ||p_i||² by at most ε. No assumption of a fixed curve or number of points. We establish the bound for both endpoints of the three given pairs, so it applies whenever the central clone is at station 25.

Here all macro horizontal coordinates have magnitude ≤10^6, so both components of actual endpoint difference d' and actual outsider difference u' have magnitude ≤3·10^6. Their differences from the macro vectors are at most 2ε per component, hence |det(d',u')−det(d,u)|≤24·10^6 ε<1. Write d_0=||d||_∞>1, and Δ=min of absolute determinants det(d,u) across the two active outsiders; Δ>1. The replay checks these exact values for all three pairs. Using |Z_j−Z_i|≤2·10^12+1, ||d'||≥d_0−1, and |d'·u'|≤18·10^12, we may bound
A=ceil((2·10^12+1)/(d_0−1)^2),
B=ceil((2·10^12+1+A·18·10^12)/(Δ−1)),
M=3·10^6(A+B).
Indeed the expansion g=a d'+b R_90 d' yields |a|≤A and opposite-sign active outsider inequalities yield |b|≤B, so ||g||_∞≤M.

The macro equality residual |g·d−(z_j−z_i)|≤E=(4M+2)ε by the coordinate perturbation bounds. For each active outsider, the macro inequality residual g·u−(z_o−z_i)≤E also. Orthogonally project g onto the macro equality line, obtaining g_0; then ||g−g_0||_∞≤E/d_0. Because ||u||_∞≤2·10^6, its outsider residual is at most E'=E(1+4·10^6/d_0). Parameterize g_0=2μ+2t R_90d; the active macro inequalities give lower and upper bounds on t differing from the interval endpoints by at most E'/(2Δ). Thus the actual normalized centre c=g/2 is within supnorm
E/(2d_0) + d_0 E'/(2Δ)
of the exact minimum-depth closed interval. The independent exact verifier checks that this bound is <1000 for each pair, using ε=1/10^12. No floating gradient estimates are used. Combining this with the robust area calculation proves the claimed at-most-one arbitrary small cloud result.

The exact arithmetic control checks 219 breakpoint ratios, 219 containment-mask comparisons, 8 original and 512 expanded triangle determinants, all 1,197 assertions. The output includes all rational segment endpoints, active outsider labels, paid masks, gradient bounds, integer triangle/hull doubled areas, and complete scaled hull vertices.

## Implications and limitations

This is a strong local impossibility for assigning these three particular tight pair classes to one microclone group and expecting *every* label in that group to be individually isolated in all three prescribed masks. It remains true with arbitrary 3D geometry of the microcloud, not just parabolic curves. It helps explain the power and limits of the capacity-two orientation transfer. It does not preclude a different orientation, other cap masks, non-through-pair caps, macros moved on a much larger scale, or a wholly different global construction. In particular it is not a lower bound of 16/75 for the original unrestricted δ_down.
