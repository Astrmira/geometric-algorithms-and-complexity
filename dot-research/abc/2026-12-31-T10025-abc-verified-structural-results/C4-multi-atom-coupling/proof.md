# Two conic atoms can share a positive leading number of actual SPD shapes: strict failure of additive coefficients

## Theorem

There exists one fixed C∞ strictly positive-curvature oval with exactly TWO positive-arclength conic atoms, both ellipses, and comparable iid arclength law (e.g. uniform) such that if c₁,c₂>0 are the exact individual retained ellipse palette coefficients given by the earlier conic renewal formula, then for the full actual pair palette

    limsup_(n→∞) E[E(P_n)]/n^(6/5) ≤ c₁+c₂−c₀

for some fixed c₀>0. The corresponding upper bound in probability also holds: for every ε>0 the probability that E(P_n)/n^(6/5)>c₁+c₂−c₀+ε tends to zero.

Thus leading conic-atom coefficients are **not universally additive**. The same shared shape genuinely serves actual selected pairs from different atoms against all outsiders, including the other atom; the leading-order saving is not obtained by deleting outsider tests or merely comparing the two index lines formally. We do not identify this oval's exact global coefficient, or claim all multi-atom stocks attain the largest individual coefficient.

Mechanism: build two ellipse atoms around two different inscribed disk tangencies, with slightly differing chord directions. Their scalar feasible-index pencils then meet transversely through the same interior SPD shape. An open product of scalar index neighborhoods is jointly realizable by physical shapes, and the full actual D extrema for their local pairs coincide with their true retained guard extrema (thanks to strict disk tangent minima). Hence a positive number of near-anchor hit directions of the two optimal retained palettes can be paired one-for-one. The construction deliberately uses interior SPD shapes, not universal rank-one axes alone.

## 1. Start with two inscribed disks of an ellipse

Take base ellipse C₁ with parametrization e(θ)=(2 cos θ, sin θ). Let x₁=−6/5, x₂=6/5, c_i=(3x_i/4,0), and p_i=(x_i,4/5), q_i=(x_i,−4/5). For any point (X,Y) on C₁,

    |(X,Y)−c_i|² = (3/4)(X−x_i)² + 73/100.

Thus the two disks centered at c_i of radius r=sqrt(73/100) are inscribed in the convex ellipse and touch exactly their respective p_i,q_i. The distance squared has a strict nondegenerate minimum along the ellipse at each contact (X'(θ) nonzero there). In particular the disk is strictly separated from the other points of the ellipse.

Choose tiny disjoint open contact neighborhoods around p₂,q₂ in ellipse parameter, with larger disjoint transition neighborhoods not meeting p₁,q₁. Take a C∞ cutoff χ(θ) equal 1 on both inner neighborhoods and 0 outside the larger ones, with positive analytic-interior flat transitions. For small fixed nonzero rotation angle ω, not a multiple of π/2, put

    ẽ(θ) = c₂ + R_(ω χ(θ)) (e(θ)−c₂).

This is a fixed small C² perturbation of the regular compact embedded ellipse, so remains embedded with strictly positive curvature. It exactly preserves the distance of each boundary point from c₂, hence the second disk remains inscribed and now touches at p̃₂=c₂+R_ω(p₂−c₂), q̃₂=c₂+R_ω(q₂−c₂), still strict nondegenerate minima (exact rigid rotation near them). The first disk is untouched in neighborhoods of p₁,q₁; everywhere on the support of the rotation the original boundary has a fixed positive distance-squared margin above its radius, so for sufficiently small ω the first disk remains inscribed, with the same two contacts and no other. The bodies still enclose their disk centers by small embedded perturbation, so boundary nonintersection of the disk interiors proves inscribed containment. Denote this temporary smooth oval by Γ̃.

On the χ=1 plateaus it agrees exactly with the rotated ellipse

    C₂ = c₂ + R_ω(C₁−c₂),

distinct from C₁ (nonround ellipse and genuine small rotation). At the two chord contact pairs their chord directions differ by ω, although the **same Euclidean shape Q₀=I/2** realizes the two tangent disks as boundary selectors against every other point of the temporary curve.

## 2. Near-anchor full outsider criterion is determined by the four true guards for common INTERIOR shapes

Fix one of the two contact pairs a,b on Γ̃ and its disk. In chord coordinates a,b=(±L_chord/2,0), the disk boundary function f₀(z)= (|z−c_i|²−r²)/2 has shape Q₀=I/2, equals 0 at a,b, strictly positive everywhere else on Γ̃, and along Γ̃ has strict nondegenerate minima at a,b. Write the exact boundary separation function D_Q from the base theorem; every quadratic vanishing at the two endpoints has canonical form y(b_y−D_Q(x,y)). For f₀ this gives a scalar b₀ and

    f₀(x,y)=y(b₀−D_(Q₀)(x,y)).

At either endpoint, along either adjacent arc in arclength s≥0 into the arc, y(s)=y'(0)s+O(s²) with y'(0) nonzero (secant not tangent), while f₀(s)=(1/2) f₀''(0) s²+o(s²), f₀''(0)>0. Therefore D_(Q₀) extends to that side endpoint with value b₀ and with derivative

    D_(Q₀)'(0)=−f₀''(0)/(2 y'(0)),

strictly negative on the upper side, strictly positive on the lower. We justify the needed C¹ extension and stability carefully. In chord coordinates D_Q depends on the quotient R=(x²−L_chord²/4)/y; both numerator and denominator vanish at endpoint, and each divided-by-s quotient extends C¹ for C² arclength graphs by the integral formula N(s)/s=∫₀¹ N'(vs)dv, with derivative using N''. The denominator quotient bounded uniformly away from zero by the tangent normal component on separated endpoints and sufficiently small chart. Thus D_Q and its derivative along each side in these charts are continuous in s and in the nearby chosen endpoints and shape Q, and stable under sufficiently small C² perturbations of the whole curve, with p,q and their side parameter positions followed continuously. No third derivative is needed.

It follows that on four short fixed side charts at the contacts, for all p,q in sufficiently small neighborhoods of a,b and all SPD Q in a fixed neighborhood U_i of Q₀, the D_Q derivative retains the respective strict sign along each arc near its own endpoint. This uniform property persists through sufficiently small further C² perturbations that fix tiny contact subarcs. The most restrictive upper/lower near-endpoint outsider is therefore the true nearest actual neighbor on its side.

Away from the four short near-endpoint charts, f₀>0 strictly on a compact set of actual curve points. Since no other curve point is on the chord, the formula for f₀ gives uniform positive margins between upper D_(Q₀) values and b₀, and between b₀ and lower values. By chord separation and compactness these margins persist for p,q,Q close and for later sufficiently small C² perturbations (side assignments away from endpoints stable). Endpoint guard values for nearby pair/shape, with guards very close to the chosen endpoints, stay near b₀ by the same continuous extensions. Thus the far outsiders cannot become more restrictive than those guards. We conclude:

For p,q in fixed small opposite contact neighborhoods of this atom and Q in U_i, if the four true nearest guards are sufficiently close, then max upper / min lower D_Q on the ENTIRE actual stock are exactly the extrema over those four guards. In particular if they lie on the atom, every Q in U_i that serves this pair on the retained atom stock also serves it against the full actual stock (the retained strict equal-boundary criterion separates these same guard values). This extension holds for INTERIOR Q near the inscribed disk shape, not just the near-rank-one shapes used in the preceding decomposition theorem.

Take a common SPD neighborhood U of Q₀ contained in both U_i, and sufficiently small later curve-perturbation tolerances for both disk/contact assertions.

## 3. Two scalar index pencils intersect transversely through Q₀

For a chosen ellipse atom C_i, fix an affine map to unit circle. Under congruence of Q in the normalized circle coordinate system, its scalar index is the doubled angle of its larger eigenvalue axis for nonround transformed Q. For a specified scalar index s in turns, requiring that axis is a homogeneous linear offdiagonal-zero equation in Q, restricted to the larger-eigenvalue branch (an open strict inequality). Thus the exact index level set near a nonround shape is an affine line in the trace-one 2D shape plane, depending continuously on s.

At each of the two anchor pairs above, let s_i be the doubled-angle sum anchor in its normalized circle parameter. Q₀ serves their actual tangent disk boundary selectors; on the normalized circle its nonround transformed shape has the appropriate anchor index (e.g. the original ellipse's Euclidean metric transforms to diag(4,1), whose higher-eigenvalue axis horizontal, and the p,q circle angles of either contact sum to zero modulo one; on rotated ellipse the transformed matrix is the same up to its fixed normalization). Thus both index lines at s_i pass through Q₀. They are transverse. To show their actual directions, the two disk tangent endpoints imply the chord baseline equality F_(Q₀)=0; equivalently the slope sum S at each anchor pair is zero since Q₀ is Euclidean round in physical chord coordinates. One may also see S=0 directly from the opposing signed tangent ratios at the symmetric contact pair, unchanged by rotation. The actual chord scalar equation F_Q=0 at that pair is therefore Q_(e,n)=0.

For completeness the normalized-circle index line at its anchor equals this actual F_Q=0 line near Q₀. Every nonround SPD Q with the exact anchor index in a neighborhood of Q₀ serves the pair in any retained ellipse stock with arbitrarily close guards, by the exact circle index-window criterion. The necessary physical |F_Q|≤Ch (bounded separated pair) as those guard distances shrink forces F_Q=0. Both constraints are affine lines in the trace-one plane, so agreement on a nontrivial index-line segment means they are the same line. Their directions are diagonalizable in the corresponding actual chord frames. For different chord orientations ω not a multiple of π/2, the equations Q_(e_i,n_i)=0 have independent normals on the two traceless coordinates (single-angle directions become doubled-angle). Thus their intersection is the transverse point Q₀.

Consequently there are small fixed open scalar index intervals J₁ around s₁ and J₂ around s₂ such that for EVERY (s,t)∈J₁×J₂ the two index equations intersect in a unique Q(s,t)∈U, still on each transformed larger-eigenvalue branch. This follows by continuous dependence of a nonsingular 2×2 linear solution and persistence of the eigenvalue strict gaps at Q₀. It gives a true two-way index-coupling rectangle with a common INTERIOR SPD shape. For eligible local pairs on both atoms whose respective strict windows contain s,t and whose four true guards lie in their atoms close to endpoints, the previous section guarantees this VERY Q serves both against the full stock, with pair-specific affine/center/radius terms. It also serves any number of such assigned requests at these indices.

## 4. Produce the final oval with exactly two tiny-arc ellipse atoms

After fixing ω and the stability neighborhoods/index intervals above, choose two very small kept open conic subarcs around p₁,q₁ of C₁ and around p̃₂,q̃₂ of C₂, within the unchanged/rigidly rotated plateaus. They have positive length. Choose them small enough that for each i, in its circle parameter the sums of one point in each of its two opposite kept arcs lie in a compact subinterval of J_i, while sums of two sites in the SAME kept arc lie in index regions disjoint from J_i (or from a slightly reduced J_i with retained coupling margin). This is possible since the two distinct anchor parameters have cross sum different modulo one from either double individual anchor parameter. Also keep all four arcs within the local full-guard extrema neighborhoods in §2. Their lengths may be much smaller than the angle ω or initial rotation plateaus; make this choice AFTER Q intersection neighborhoods have been fixed.

Modify every remaining open exact-C₁ or exact-C₂ arc of Γ̃ outside these kept arcs by an arbitrarily small positive real-analytic-interior bump in its radial coordinate relative to the corresponding ellipse center, flat at the endpoints. In ellipse angular parametrization this can be written center + (1+δ ψ(t))(old point−center), with a standard positive flat-endpoint bump ψ. There are only finitely many such remaining arc intervals. They are separated from the four contacts by the kept open arcs, so there is a positive disk-separation margin on their compact closures. Choose the bump sizes C²-small enough to preserve both disks' containment, the exact four contacts, all the §2 near-D and far-margin properties, and strict positive curvature/embedding. Do not modify the existing transition intervals of Γ̃. The resulting fixed C∞ oval is Γ.

We verify that no additional positive-mass conic atom remains. Every modified exact-conic interval is real analytic in its open interior and agrees to all jets at a flat endpoint with its original analytic ellipse. A quadratic vanishing on a positive-length subset of that interval would vanish identically there by analytic uniqueness, then at the flat matching endpoint would vanish to infinite order on the original ellipse, hence be its defining conic. But the new radial point is off that ellipse at every interior point, contradiction.

The original rotation transition intervals are also analytic in their interiors, match C₁ to all derivatives at their outer endpoints (χ=0), and are NOT subarcs of C₁. To ensure the last property, choose those outer transition endpoints away from the stationary points of distance from c₂ along the base ellipse: the derivative of the C₁ defining polynomial with respect to rotation of e(θ) about c₂ is then nonzero (the circular orbit direction is not tangent to C₁). Such endpoints exist arbitrarily near the desired contacts but not at the contacts, since the distance-squared quadratic along X has isolated critical points other than finite coordinate extrema. Hence for θ near an outer endpoint and small nonzero rotation angle ωχ(θ), the rotated point is not on C₁ by the nonzero directional derivative/midpoint mean-value argument. So any quadratic vanishing identically on a transition would, by flat matching to C₁ at its outer endpoint, force it to be C₁, contradiction. Thus these transition pieces also have no positive conic intersection mass. At finitely many endpoints the surface mass is zero. All the kept arcs are true pieces of C₁ or C₂ and C₁,C₂ distinct; any other conic meets each in finitely many points. It follows that the final Γ has exactly these two positive-mass conic atoms, each supported in its two tiny arcs (up to null isolated coincidences).

All required properties are retained: contact disks of both atoms strictly outside-free, near-full-stock guard extrema for Q in U, transverse common-index rectangle J₁×J₂, same-arm vs cross-arm index-region separation, and positive curvature.

## 5. Retained cross-index palettes are of leading size and can be paired

Take iid original stock on this fixed Γ with comparable arclength density. Let E_i(P) be its minimum palette on the retained points of C_i. By the individual conic renewal theorem,

    E_i(P_n)/M → c_i>0 in probability and in all positive-moment norms,
    E[E_i(P_n)]/M → c_i,

where M=n^(6/5) and c_i is the scalar convolution coefficient of that atom's subprobability density.

Choose an optimal retained palette for each i, and assign its shapes to its retained actual pair requests, arbitrarily resolving multiple choices. A normalized-circle round Q cannot serve a guarded nonadjacent pair; only the nonround shapes' indexed requests matter below. Let k_i(P) be the number of shapes in that optimal palette whose scalar index lies in J_i (and hence are available for cross-arm coupling). There are constants a_i>0 such that with probability tending to one

    k_i(P_n) ≥ a_i M.                                    (1)

This holds for ANY optimal palette, not just a special choice. Proof: take two still smaller fixed positive-length subarcs near the opposite contacts of C_i, inside the kept arcs. The prior physical conic guarded sum occupancy lower on these two intervals gives Ω(M) true distinct pair windows with pairwise well-separated sum indices, wholly within J_i, at the h=M^-1 scale, with high probability (intervals' fixed positive mass and separation suffice; count Poisson(n/2), activate triple cells, eliminate near sum bins, then inclusion transfer). Each index can hit at most one of the disjoint windows, and each retained SPD serving it has its scalar index in that very window. Inserting the rest of the iid sample shrinks the retained windows of these witnessed pairs and preserves their nonadjacency, so they stay disjoint and inside J_i. Thus at least a_i M shapes have index there regardless of palette choice. Take simultaneous event by union bound over two atoms.

Now fix coarse/fine cutoffs A and a positive chord-separation threshold as in the previous conic-atom decomposition. We only retain as good critical requests those whose four true nearest guards lie on their atom, with gaps O(A/M) and endpoints separated by that threshold. All remaining within-atom requests can be separately covered with asymptotic expected cost tending to 0 after the same fixed-parameter truncation and density limits of that theorem. Every good critical within-atom request has its narrow retained scalar window around the endpoint angular sum. Its two possibilities are:

* Same-arm endpoints in one kept arc: the scalar window lies outside J_i for all sufficiently large n (sum regions separated by fixed positive margin; actual gap width O(A/M)→0).
* Cross-arm endpoints in opposite kept contact arcs: its scalar window lies inside J_i for all sufficiently large n and the endpoints lie in the local full-guard validity neighborhoods of §2.

Thus any good request assigned to a shape in the k_i index inventory is a cross-arm request, and all such assigned requests can be served using any Q∈U with that same scalar index, by the actual full guard-extrema criterion. For a shape outside that inventory use the rank-one conversion and full-stock extension of the previous decomposition to cover its assigned good requests (common small SPD perturbation at the end).

Pair up min(k₁,k₂) arbitrary distinct shapes from the two index inventories, one from each atom. For each pair of respective indices (s,t)∈J₁×J₂ use the single common SPD matrix Q(s,t)∈U from §3. It serves all their assigned good cross-arm requests from both atoms against all actual outsiders, with individualized centers/radii/affine terms. An unpaired inventory shape can simply use its rank-one conversion to serve its own good requests. If an inventory shape had no good assigned request, pairing/deleting still never increases the cost. The total number of shapes needed for all good within-atom requests is therefore at most

    E₁(P)+E₂(P)−min(k₁(P),k₂(P)).                        (2)

All shapes counted here are real actual SPD shapes: paired ones interior Q, others perturbed rank-one forms. No sharing is asserted for scalar indices outside the constructed rectangle.

## 6. Strict global leading saving

Add the separately covered bad within-atom and all cross-atom requests. The previous conic decomposition shows the cross-atom cost o(M) in mean and moments (first-rank nonzero almost everywhere on that target relation). The expected discarded within-atom cost divided by M has limsup bounded by C/A+C/A⁴+C_A δ plus the off-atom guard term tending to zero, with fixed parameters (equivalent canonical affine coordinate constants). Let δ→0 and A→∞ after n→∞; this can make its limsup arbitrarily small. Importantly the coupling index neighborhoods and lower constants a_i in (1) were fixed before and independent of these truncation parameters.

By (1) the expected min(k₁,k₂)/M has liminf at least a=min(a₁,a₂)>0 (use only the event and nonnegativity). By (2) and E_i means→c_i, adding the remaining costs and taking the parameter limits yields

    limsup E E(P_n)/M ≤ c₁+c₂−a.

Likewise for any ε>0, E_i/M converge in probability to c_i, min(k₁,k₂)≥aM with probability tending to one (take slightly smaller a if necessary), and Markov controls discarded-cost >εM with limsup probability made arbitrarily small by the same fixed-parameter-then-limit choice. Cross-atom cost tends to zero in probability. Hence the corresponding limsup upper in probability holds, and one can choose c₀=a (or a smaller positive constant). This is the promised strict failure of additivity. The lower max(c₁,c₂) remains true by restriction; we do not determine the exact full leading coefficient or exclude further sharing between different index ranges. The example is a single fixed smooth convex curve with exactly two genuine positive-mass ellipse atoms, not a pair-dependent, n-dependent or merely abstract strip family.

Dependencies: c4_conic_atom_leading_decomposition_final/proof.md (near-normal full extension, cross-atom and discarded-pair little-o); c4_line_conic_renewal_single_atom_constant_final/proof.md (individual ellipse density constants); c4_conic_atom_dichotomy_final/proof.md (true disjoint guarded-sum lower on two small atom intervals); c4_positive_curvature_oval_power_final/proof.md (exact D criterion and necessary strip); exact circular index criterion in its earlier dependency. The double tangent-disk construction, transverse index coupling rectangle, actual interior-Q full-outside criterion and leading pairing argument are new here.
