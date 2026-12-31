# Full all-pairs palette discontinuity: quadratic circular stocks collapse to linear under arbitrarily small analytic perturbation

## Theorem

For every m≥3 there is a stock P_m of n=3m distinct points on the unit circle such that

    E(P_m) ≥ binom(m,2),

where E is the actual minimum number of unrestricted SPD shapes to strictly select all pairs (each pair its own translation/radius). There are arbitrarily small real-analytic radial deformations Γ_ε of the circle, depending on P_m, such that the corresponding angular point stock P_m^ε lies on a strictly positively curved **nonelliptic** oval and

    ceil(3m/2) ≤ E(P_m^ε) ≤ 4m

for all sufficiently small positive ε. In particular the full all-pairs palette changes from Θ(n²) to Θ(n), by an unbounded factor as m grows, under arbitrarily small analytic perturbations converging to the circle in all fixed C^k norms. This is **not** only a restricted-demand result. It is a finite-stock construction, where the oval and threshold perturbation size may depend on m and the stock; it does not assert such a discontinuity for the asymptotic iid behavior of one fixed oval.

The sharp circle-window obstruction is singular at the isotropic metric. A controlled near-round quadratic blowup makes distant middle-middle pairs behave like a much sparser stock, while the original genuine SPD witnesses continue to cover all other pairs. No manual changes of sample order, forbidden anisotropy, abstract flip patterns, or missing guard-pair categories are used.

## 1. Circular stock with a quadratic rare-pair packing

Use angular turns mod1 as in the exact circular palette characterization (c4_uniform_circle_all_moments_final/proof.md). Choose m distinct centers x_1,...,x_m quasi-uniformly on the circle, with adjacent cyclic gap≥0.98/m, whose unordered distinct pair sums x_i+x_j mod1 are **all distinct**. Such stocks exist: start with an evenly spaced grid and choose arbitrarily small individual displacements within ±1/(100m). Coincidences between two different unordered pair sums lie on finitely many nontrivial affine hyperplanes (with appropriate integer lift shifts). Exclude these; the remaining open choices preserve the uniform adjacent gap lower including the cyclic wrap. The irrational/rational choice is immaterial. In a finite stock the minimum cyclic separation Δ between its pair sums is positive.

Around each x_i place a guard at x_i−δ and at x_i+δ, leaving the middle point x_i itself. Choose δ>0 so small that 2δ<Δ and δ<1/(100m). No guards cross between clusters, including across the wrap. All m center points have actual Voronoi interval centered at x_i with width δ (both adjacent gaps δ). The pairs between two centers are nonadjacent in the full stock, as each middle has guards between it and any other cluster in both cyclic directions. The exact circular criterion assigns to each such pair the doubled-axis feasible open sum arc of width 2δ centered at x_i+x_j. They are all pairwise disjoint by choice of δ. A round shape cannot select a nonadjacent pair on a circle; every feasible nonround shape has a single doubled-axis parameter. Therefore any full palette needs at least binom(m,2) shapes. The trivial pairwise upper gives Θ(m²) for this stock.

## 2. Guard-involving pairs cost only O(m) fixed SPD shapes and remain selected after perturbation

Call a pair guard-involving if at least one selected endpoint is one of the 2m guards. Each guard on the original circle stock has at least one large adjacent gap, to the neighboring cluster, of size≥0.98/m−2δ≥0.96/m; this is equally true for the cyclic first/last neighboring clusters. Thus every guard Voronoi interval has width≥0.48/m.

For every guard-involving nonadjacent pair, the exact physical circular feasible doubled-axis window is the sum of its two Voronoi intervals and has width≥0.48/m. Take a single mesh of 3m equally spaced points on the doubled-axis circle (spacing 1/(3m)<0.48/m). The cyclic mesh hits every such open interval strictly (wrap is automatically handled by circular mesh). The previously proved exact circular criterion states that a *fixed common nonround aspect ratio* can be used for all these directions; take its one SPD shape per mesh point. Adjacent pairs are selectable for every allowed direction, so are covered with these same shapes. This requires at most 3m shapes independent of δ or stock details.

For every guard-involving pair choose one such shape and a genuine strict selector polynomial q(z)=z^T Q z+b·z+c. By strictness there is a positive margin for that fixed finite stock. Keep the matrix, affine coefficients and assignment for each such request unchanged. Since there are finitely many requests and outsider comparisons, these very same strict signs persist under every sufficiently small perturbation of the point stock. This is stronger than appealing to the continuity of the circular criterion, which is false at round degeneracy. No witnesses for middle-middle pairs have been assumed in this guard step.

## 3. Middle-middle pairs become a sparse-stock near-round lift: O(m) additional shapes cover them all

Consider only the m centers as a separate circular stock U_m (discard guards). Because each adjacent center gap is at least 0.98/m, every center's Voronoi interval there has width≥0.98/m, including the wrap. Thus every nonadjacent pair window has width≥1.96/m. A uniform doubled-axis mesh of size m, independent of pair-sum separation and δ, hits every nonadjacent pair's open feasible window. Adjacent pairs are free as before. Choose fixed nonround SPD shapes A_1,...,A_m realizing these axes. For each middle-middle pair choose a genuine strict selector on this *sparse center substock*,

    q_(ij)(u)=u^T A_(s(i,j))u+b_(ij)·u+c_(ij),

strictly negative for the two selected centers and strictly positive for all other centers.

Now assign height h=0 at every original middle point, and a common positive height H at every guard. Choose H so large that for every middle-middle request every original guard u_g satisfies

    H+q_(ij)(u_g)>0.

Such a finite H exists because the family of all these fixed witnesses is finite. We do not change H as ε→0. Thus in the full original angular stock the height-lift score h_k+q_(ij)(u_k) has exactly the desired strict signs for *all* middle-middle pairs: the center signs are those on the sparse substock, and the guards are forced outsiders.

Take the radial perturbation at each point

    p_k^ε=(1+ε h_k/2)u_k.

All middle points stay exactly where they were on the circle; guards move radially outward by the common small factor. For every chosen sparse-stock shape A_s put a new SPD shape Q_s^ε=I+ε A_s. For a request (i,j) assigned to that sparse-stock shape take the true quadratic

    F_(ij,ε)(z)= z^T (I+ε A_s) z + ε b_(ij)·z −1 + ε c_(ij).

Evaluation at the actual perturbed point gives

    F_(ij,ε)(p_k^ε) = ε[h_k+q_(ij)(u_k)]+O_(stock,request)(ε²),

uniformly over the finite list. This follows by expanding ||p||²−1 and the remaining ε-weighted quadratic/affine terms. Each leading score is strict, so for sufficiently small positive ε the same signs hold on all actual vertices. All Q_s^ε are SPD (indeed A_s itself is SPD), and a request-specific affine term is permitted. The leading guards do not enter the sparse-stock criterion; their actual exclusion is independently verified in the full-stock expansion. Hence the m new near-round shapes cover every middle-middle pair including those adjacent in the sparse stock but nonadjacent in the full stock.

Take the perturbation small enough simultaneously for this finite expansion and all the unchanged guard-involving witnesses of §2. Every distinct pair belongs either to the guard-involving category (including guard-guard and center-guard) or the middle-middle category, with no gaps. We have explicitly supplied at most 4m SPD matrices that cover the full actual perturbed stock. This proves the linear upper, while the original lower quadratic packing depended on the exact circle criterion.

## 4. Actual analytic nonelliptic curve containing the entire perturbed stock

Interpolate the fixed radial height values h_k/2 by the trigonometric polynomial φ(θ) from c4_conic_blowup_radial_triangulation_final/proof.md: distinct angular positions have explicit Lagrange functions ∏_(j≠i)(1−cos(θ−θ_j)) divided by their corresponding nonzero interpolation value. Add a higher degree term vanishing at all sample angles if necessary to ensure that φ's highest positive harmonic has index k≥2 and nonzero coefficient. The new term does not change any finite-stock value. Then Γ_ε(θ)=(1+εφ(θ))u_θ contains the precise perturbed stock used above. For small ε it is a real-analytic positively curved oval by the uniform radial curvature numerator r²+2r'²−r r''→1. An ellipse would satisfy r² A(θ)+r B(θ)+c=0 with harmonics of A confined to 0,±2 and of B to ±1; its unique highest harmonic of degree 2k+2 (anisotropic A) or 2k (positive constant A) cannot cancel when k≥2. Thus Γ_ε is nonelliptic for every sufficiently small ε>0. All C^k distances go to zero. The needed small ε threshold may be arbitrarily tiny and depend on m, δ and the finite witnesses; that is allowed and explicitly not an iid fixed-curve construction.

## 5. Universal linear lower for the perturbed stocks

To see the perturbed order is really Θ(m), not just an upper, use the elementary affine Delaunay crossing constraint. For a fixed SPD shape Q, the exact boundary-equalization lemma from c4_positive_curvature_oval_power_final/proof.md turns each strict pair predicate into an affine lower supporting edge of the lifted vertices (p_i, p_i^T Q p_i): equality at the two selected endpoints, strict inequality at each outsider. If two such edges cross in their planar relative interiors, at the crossing z their convexly interpolated lifted heights would satisfy both opposite strict inequalities. In detail, the supporting affine function for one edge equals its interpolated height at z, and is strictly below both endpoints of the other edge, hence strictly below the latter's interpolated height at z. The supporting affine function for the other edge gives the reverse strict inequality. Contradiction. So for every individual shared shape, all its selected chords are noncrossing.

All actual perturbed stock points are vertices of a strictly convex polygon (on the strictly positively curved oval). A noncrossing family of diagonals of an n-gon has at most n−3 diagonals (extend to a triangulation), whereas the full palette must cover n(n−3)/2 diagonals. For n>3 this forces E≥ceil(n/2). The perturbed n=3m≥9 stock therefore has exact linear order. No degeneracy or weak Delaunay edge assumption is used.

## Scope and consequence for the analytic-oval conjecture

The previous finite-stock restricted fan discontinuity now has this strong all-pairs upgrade: the same angular stock requires quadratic palettes on the exact circle, but linear palettes under arbitrarily small analytic nonconic deformation. The singular isotropic blowup and deliberate guard lift make the sparse rare-middle geometry accessible to the second family of near-round shapes. This gives a precise failure of uniform continuity of E at conics, even after accounting for all guards, adjacent edges and nonadjacent pairs.

It suggests that near-conic behavior alone cannot prove the lower order of the random analytic-nonconic conjecture. It does not supply an iid fixed-oval upper, a global generic distributional log saving, or a universal finite-eccentricity-stability theorem.
