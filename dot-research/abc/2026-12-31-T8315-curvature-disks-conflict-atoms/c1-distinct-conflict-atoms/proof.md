# Distinct conflict atoms, not Delaunay simplex count: a sampling-and-thinning strong-net law

A refinement of the expected-Delaunay-edge inverse which explains its genuine moment-curve converse failure and creates a new exact target for the free C1–C3 geometry. The atomic decompositions are chosen before sampling, and all atoms are actual stock-label subsets. They need not be ball traces by themselves. No bound is assumed on overlap between different conflict sets.

## 1. Geometric model and theorem

Let P be N GP points in R³, no four coplanar or five cospherical; N≥4. Fix four actual stock seed points. The finite list of physical conflict certificates consists of:
* every tetrahedron T of four actual points, with its genuine ordinary open circumsphere and its conflict set of P labels inside that sphere;
* both oriented open halfspaces outward of every plane through three actual points, with their genuine outside-side conflict sets.

For each such certificate V, fix a cover of its conflict set C_V by at most b actual subsets A⊆C_V, called its atoms. Here b≥1, and the cover can be a partition; different V may reuse exactly the same atom A. Choose all covers once on the full stock, not adaptively from the sample. Empty atoms can be discarded.

Sample each nonseed point independently at probability p_0=1/k, keeping all four seeds. A certificate is **active** when its support points are sampled and its entire conflict set is missed. These are precisely actual Delaunay tetrahedra and actual oriented outside hull facets, respectively, of the sampled stock. A distinct atom is active if any certificate having it in its cover is active. Write
       A_k(P,b) = E[# distinct active atoms of size ≥ k/(4b)].
It depends on the chosen fixed covers and seeds. With R=N/k, the strong-net number for all actual ordinary balls obeys
       τ_k(P) ≤ C R min{k, b[1+ln(2+b+A_k(P,b)/R)]}.            (1)
The constant is absolute. For a fixed b, linear expected active atom count gives a linear strong net even with arbitrarily many genuine Delaunay simplices. Conversely full-log hardness with fixed b forces polynomially superlinear expected atom count in EVERY such fixed b-atom cover scheme, not merely many candidate certificates.

## 2. Without a scaffold: exact finite and infinite Voronoi generators

For any sample S containing the four seed points, its affine span is full three-space. Take a real original ball missed by S, using a strict representative of its finite trace if necessary, and let s∈S be a nearest site to its center c. Enlarge to the tangent sphere with radius ||s−c||. Every original true hit lies strictly inside the enlarged sphere.

In the Voronoi polyhedron V(s), the recession cone is given by u·(t−s)≤0 for all t∈S. It is pointed (a whole line in this cone would be orthogonal to the full span S−s). The nonempty pointed polyhedron is the convex hull of its finite vertices plus the cone of its extreme recession rays. A finite vertex v is the center of an actual Delaunay circumsphere tangent to s. Every extreme ray u is an outward normal of an actual hull triangle through s. Indeed if V(s) is unbounded, s is on the hull; GP implies s is a hull vertex, whose full-dimensional pointed normal cone has a plane of active inequalities at each extreme ray, including two independent incident edge directions. GP then gives exactly a hull triangle. If the cell is bounded there are no recession rays.

Apply conic Carathéodory in R⁴ to the homogenized representation:
       (c,1) = Σ λ_i(v_i,1) + Σ μ_j(u_j,0),
       λ_i,μ_j≥0, at most four nonzero coefficients overall.
For actual p∈P the input tangent sphere power
       F_c(p)=2 c·(p−s)+||s||²−||p||²
is consequently the same nonnegative combination of F_{v_i}(p) and the linear ray scores 2u_j·(p−s). For every true hit F_c(p)>0, at least one component score is strictly positive. Those components are exactly the physical circumsphere conflict sets or the physical outward hull-facet halfspace conflict sets. These certificates are active in S. Consequently every k-heavy missed original ball meets some single active atom in at least k/(4b) actual labels. This is a true geometry statement even for centers in genuinely unbounded Voronoi cells.

Repair each distinct active atom A of size q≥k/(4b) by a local genuine strong ball net on A of relative threshold k/(4bq), at cost at most
                    C_1 (bq/k) ln(2+bq/k).                   (2)
The original sample plus all these repairs hits every k-heavy query. No candidate sphere is replaced by an ideal affine score; the tangent score identity is exact.

## 3. Thinning occurrence bound for arbitrary reused atoms

For k=1 use all N. Otherwise compare the baseline p_0=1/k with p=t/k, for 2≤t<k. All seeds remain fixed. Consider one specific global atom A. If A intersects the seed set, it can never be active; ignore it. Otherwise activity implies all q=|A| labels absent. CONDITIONAL on A missed, the remaining nonseed labels outside A are independent Bernoulli draws at either parameter. From a conditional p-sample, thin each included nonseed label outside A independently with probability 1/t to obtain a conditional p_0-sample, keeping all seed labels.

Whenever the higher-rate conditional sample activates A, deterministically choose any witnessing physical certificate V (there are finitely many). If thinning retains all its nonseed support labels, which has probability t^(−h)≥t^(−4), it retains activity: removing labels cannot restore any member of the already empty physical conflict set. Therefore
  Pr_p(A active | A missed) ≤ t⁴ Pr_{p_0}(A active | A missed).
This holds for arbitrarily many overlapping witnesses and does not multiply the bound by their number. Multiplying by the exact Bernoulli absence probabilities yields
  Pr_p(A active) ≤ t⁴ [(1−p)/(1−p_0)]^q Pr_{p_0}(A active)
                 ≤ t⁴ exp(−(t−1)q/k) Pr_{p_0}(A active).       (3)
This argument is specifically about distinct reused atoms; a union bound on certificates would lose the key feature.

For bq/k≥1/4 and t≥2b+1, multiply (3) by (2) and split the exponential into two equal factors as before. Since x ln(2+x) e^(−x/2) is bounded on x≥1/4, the cost factor is at most C_2 t⁴ e^(−(t−1)/(8b)). Summing over the heavy distinct atoms, expected repairs are at most
                 C_2 t⁴ e^(−(t−1)/(8b)) A_k(P,b).            (4)
Take t=C_3 b[1+ln(2+b+A_k(P,b)/R)] with C_3 sufficiently large. If t≥k/2, all points give the claimed bound. Otherwise sample at p=t/k. The expected repair (4) is O(bR), as the exponential beats the four fixed powers of b and log and the factor A_k/R. The expected initial sample is at most 4+tR. A realization of total cost O(tR) gives (1), combined with all N. For k=2 etc the all-point fallback is immediate. There is no hidden asymptotic b assumption.

With b=1 and atom=C_V, the distinct-atom count never exceeds the Delaunay tetrahedron count plus the linear hull-facet count. This rederives the prior expected Delaunay inverse using only original sample labels (after adding four fixed seeds). It can be strictly smaller because different actual empty sphere certificates may have the same conflict list. The real new power is allowing a fixed bounded number of shared subconflict atoms per certificate and measuring their union, rather than counting certificates.

## 4. Moment-curve exact atom collapse at maximal Delaunay density

Let P be the genuine moment curve p(t)=(t,t²,t³) in increasing parameter order. Consider any physical tetrahedron at parameters a<b<c<d. Its true power on the curve has form f(t)−H(t) with f=t²+t⁴+t⁶ and H a cubic. As f^(4)>0 everywhere, there are at most four real roots counting multiplicity by generalized Rolle's theorem; the four distinct support zeros are simple, and there are no others. With positive leading term at both infinities, its actual conflict set consists exactly of the two open parameter gaps (a,b) and (c,d) restricted to P.

For a physical plane through parameters a<b<c, its plane score on the curve is a real cubic with exactly those simple roots (lower degree is impossible). Either oriented halfspace conflict is the union of one bounded gap between adjacent support roots and one tail (or these can be empty of stock). For each tetrahedron and oriented triple, **fix** these two actual interval sets as its atom cover, before sampling. Any active certificate then has both atoms empty of sample and their endpoints are sampled support labels when finite. Thus each distinct active nonempty atom is a complete gap between consecutive sample labels or an exterior tail. There are at most |S|+1 distinct such atoms, regardless of k or sample realization. Therefore A_k(P,2)≤E(|S|+1)≤R+5 and (1) gives O(R).

On the identical physical curve, the prior Hermite construction shows every true Delaunay graph of every subset is complete. Thus the new law distinguishes the same worst-density graph from a genuinely hard net instance through *overlap reuse of physical conflict atoms*. It gives an exact example of the combinatorial structure that the density bound alone loses. This is not a characterization of all moment-curve-like or all bounded-precision stocks; deriving bounded-complexity reusable atoms for a much larger physical class remains a meaningful C2 goal.

## 5. Exact replay

check.js checks actual circumspheres and oriented supporting planes on 4 physical GP integer stocks (392 tetrahedra, 560 oriented candidate facets), and 96 sampled subsets with fixed original seeds. A fixed two-atom split by original x-coordinate sign is used. Direct enumeration of actual subset probabilities verifies 93 exact distinct-atom probability comparisons and 781 active atom occurrences. For 104 actual Voronoi centers it constructs a representation by at most four true finite/ray generators (all 104 use at least one genuine hull-ray term, and necessarily at least one finite vertex). It checks 416 exact homogeneous Cramer identities, covers 79 actual miss-trace hit events and verifies 67 four-by-two atom pigeonholes. In 3 independent real moment-curve banks and 336 sample masks it verifies every tetra conflict is exactly its two actual support gaps, every active atom a COMPLETE actual sample gap/tail, and counts 4,888 actual active tetrahedra + 3,840 actual active facets against only 708 distinct gap atoms summed over samples; maximum observed ratio 54. Scope is exact finite controls, not a source of the asymptotic proof.
