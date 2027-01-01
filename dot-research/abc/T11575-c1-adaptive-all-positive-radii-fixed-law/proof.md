# C1: uniform small-radius sublog for arbitrary stocks on a tame center surface, and all-radius stock-adaptive fixed-law corollary

This complements 194 at r→0 and r→∞. It proves the small-radius estimate uniformly for all physical finite stocks, not just fixed laws, via local tangent-chart rescaling and a bounded-overlap center cover. Combining it with 194 yields an all-positive-radii statement for a fixed iid law with one stock-chosen radius (or a uniformly bounded finite palette). No assertion about a freely variable query radius or a growing palette.

## 1. Statement

Let Σ be a fixed compact tame C² embedded center surface, with finite definable graph-chart cover extending beyond the compact portions as in 186. There exist r_*>0 and constants C,c,s depending only on Σ, such that for **every** \(0<r\le r_*\), every N-label physical stock in R³, and 1≤k≤N,
\[
                       \tau_r(P,k;\Sigma)
                                  \le C R[1+\ln B_s(cR)]
                                  =o(R\ln R),\qquad R=N/k\to\infty.
                                                                    \tag{1}
\]
The little-o is uniform in r and the stock. Each individual ball has the same exact radius r throughout that net problem. Repeated labels are allowed by the class-wise strict trace argument of 192.

Consequently, for any fixed iid Borel probability law μ on R³, almost surely simultaneously for **all** choices \(r_N>0\) and k_N with R_N=N/k_N→∞,
\[
                       \tau_{r_N}(P_N,k_N;\Sigma)=o(R_N\ln R_N).
                                                                    \tag{2}
\]
Radii may depend on the actual stock and threshold. The same holds for every palette of at most a fixed M radii per stock, by union of M single-radius nets. This conclusion places no restriction on radii approaching zero or infinity, but does not allow a growing or continuous radius palette inside a single tested family.

## 2. Uniform tangent graphs at arbitrarily small scales

By compactness and embedded C² chart extensions, there are constants ρ>0 and L<∞ such that at each c∈Σ a suitable local orthonormal tangent frame has a regular graph f_c on the tangent disk of radius ρ, with f_c(0)=0, D f_c(0)=0, \(\|D² f_c\|\le L\), and all allowed centers within some fixed ambient radius ρ' of c belong to this graph. We describe the uniform and definable details explicitly.

Choose finitely many definable regular C² charts γ_j with compact parameter portions covering Σ and slightly enlarged compact portions contained in their open extensions. These may be chosen so the smaller portions' relative-interior neighborhoods cover Σ. On the enlarged charts, derivatives up to order two are uniformly bounded, and their derivative's smallest nonzero singular value is uniformly positive. For an anchor γ_j(v), construct a definable orthonormal tangent frame by Gram–Schmidt of the two chart derivative vectors and their normal cross product. Write T_v for the two tangent coordinates of the orthonormal projection. The map
\[
         u\longmapsto T_v(\gamma_j(u)-\gamma_j(v))
\]
has invertible derivative A_v at v with uniform smallest singular value bound. Uniform continuity of chart first derivatives on the enlarged compact portion gives one parameter radius δ₀>0, below the domain margin, on which its derivative differs from A_v by less than half that singular bound. On the convex parameter ball this makes it injective and quantitatively bi-Lipschitz (integrate the derivative difference from A_v along a segment), and its image contains a fixed tangent disk of radius at least a constant times δ₀. For the latter, one may use the following direct contraction: solve A_v(u−v)=x−[T_v(γ_j(u)−γ_j(v))−A_v(u−v)] for |x| sufficiently small. Multiplying the bracket error by A_v^{-1} gives a Lipschitz constant <1/2; for |A_v^{-1}x|≤δ₀/2 this map carries the closed δ₀-ball into itself and has a unique fixed point. Shrinking the disk if needed gives its solution inside the chart extension. The local inverse is C² and depends definably on v and x by uniqueness within the parameter neighborhood. Composing with the actual normal coordinate gives f_c. Uniform inverse first and second derivative bounds follow from the derivative lower singular value and the chain rule applied to the inverse identity. Hence the Hessian bound L is uniform across the finite charts and anchors, not a claim that Σ everywhere is a global graph.

To guarantee the graph also contains nearby allowed centers, choose a finite chart neighborhood cover with compact inner portions as above and use a Lebesgue number in the ambient metric on compact Σ, so any sufficiently small ball in Σ around c lies in one inner chart neighborhood suitable for that anchor. The chart inverse is uniformly continuous on its compact portion, so by further reducing that common radius, every such nearby allowed center has parameter within δ₀ of v and belongs to the unique tangent-plane graph just constructed. This also covers allowed chart edges since the graph has a larger extension. The genuine embedded-surface hypothesis is important: arbitrary intersecting sheets with no single tangent plane are not being handled by this argument (finitely many genuine compact surface patches can instead be handled separately, unioning their constant-factor bounds).

Thus the family of graph functions over all c (using finitely many local chart choices as parameters) is definable, and has the preceding uniform geometric estimates.

Choose a fixed small H>0, to be used as the large graph radius in unit-ball scaled coordinates. For all r≤r_* sufficiently small, the actual chart scaled about anchor c by r has graph
\[
                    \widetilde f_{c,r}(x)=f_c(rx)/r,\qquad
                    |x|\le4H .
\]
In particular its second derivative is bounded by Lr, its first derivative by Lr|x|, and its height by Lr|x|²/2, by the zero value and zero gradient at the anchor. Its whole family is definable in the same o-minimal structure, with additional parameters c,r. Use 4Hr_*<ρ so the larger graph is legitimate. Also choose r_* so the allowed center neighborhood h r around c, for the small h chosen below, is inside the ambient neighborhood ρ' on which all allowed centers belong to this graph.

## 3. Unit-radius local net constants uniformly over anchors and small r

The physical radius r becomes exactly one in each of these scaled coordinate systems. The only tangent data near the scaled center anchor are p±=(0,0,±1). The exact power formula of 186 has tangent Hessians \(2(I\mp D²\widetilde f_{c,r}(0))\), uniformly positive definite when Lr_*<1/4. On the enlarged scaled graph disk, the Hessian for data p in a small fixed neighborhood of either p± remains at least a fixed c₀ I by the scaled derivative bounds. The signed tangent classes are therefore always of the positive-definite cap type; there are no dangerous focal cases and no negative-direction case needed.

Select H, then a fixed η>0 small relative to H², then a fixed 0<h≪η, exactly as in 186 §3. The numerical choices may be made uniformly in c,r from the uniform \(D²\widetilde f\) bound, \(\widetilde f(0)=D\widetilde f(0)=0\), and the fixed positive Hessian lower margin. At p± the power vanishes at 0 with zero gradient and grows at least quadratically; for p within η the cap remains contained inside the smaller H disk uniformly. The true pseudo-disk boundary intersection proof of 186 uses only these derivative/cap-containment constants, so the positive-class linear upper is absolute up to chosen fixed geometry constants.

For all other scaled data relevant to queries with center ≤h from the anchor, the all/none/annulus classification and fixed dominant transverse-derivative sign follow with the same uniform constants, because the η-neighborhoods are fixed and the graphs have bounded derivatives as above. There are at most four transverse groups, each one-sided in its chosen coordinate. Their threshold graphs are definable in the joint parameters chart, anchor, scale r, data coordinates p; the multivariate definable cell-decomposition and uniform component-count facts used in 186 §5 imply one finite bound on the number of partial graph pieces and pairwise shifted equality components across these parameters. This yields a single fixed order s in the partial-envelope net theorem, valid for every anchor c and small r. In particular the number of graph charts needed globally is allowed to grow as r shrinks, but s and the local estimates do not grow.

For the local query-center patch Σ∩B(c,h r) and any local stock of n labels, the finite data-class split with threshold k gives size
\[
                      O\big((n/k)[1+\ln B_s(c_1n/k)]\big)          \tag{3}
\]
uniformly in c and 0<r≤r_*. If n<k no local net needed. Coincident actual site labels are handled exactly as in 192: choose finite representative traces and small independent shifts preserving labels, for true positive-class cap geometry and for one-sided graph pieces respectively. Importantly all local net output is selectable original labels; the shifts reside only in the proof of the combinatorial upper.

## 4. Bounded multiplicity removes the number-of-patches penalty

For fixed r≤r_* choose a maximal (h r)-separated set of actual centers c_1,…,c_m∈Σ, with separation ≥h r (if needed use maximal packing with strict >h r/2 and rescale the constant). Such a set is finite by compactness/ambient packing, and the corresponding radius-h r neighborhoods cover the allowed locus. Use an inner query patch with included boundary in the local graph argument; one may enlarge the local query radius to 2h r using the slack in §3. Fix h so this larger patch still lies inside all strict outer chart rectangles. For each anchor take the local label stock
\[
                         P_i=P\cap\overline B(c_i,(1+2h)r).
\]
Every actual radius-r ball centered in its local query-center patch has all of its labels in P_i, by the Euclidean triangle inequality. Thus any global k-heavy ball can be hit by the local net at the **full same threshold k**, not k/m. The union of these local nets is a strong net for the global family.

For any physical data point p, the anchors whose P_i contain that label all lie within distance (1+2h)r of p. Their ambient open balls of radius h r/2 are pairwise disjoint by separation and are contained in the ball of radius (1+2h+h/2)r about p. Comparing ordinary 3D volumes gives at most \(( (1+2h+h/2)/(h/2))^3\) such anchors. This constant D_h is independent of r, number of patches, ambient p, and stock. It does not require a density or intrinsic area estimate of Σ. For repeated site labels the same bound applies to each label separately. Consequently \(\sum_i|P_i|\le D_h N\).

For each active patch n_i=|P_i|≥k, apply (3). Since B_s is nondecreasing and n_i/k≤R, summing local net sizes yields
\[
        \sum_{i:n_i≥k}O\big((n_i/k)[1+\ln B_s(c_1 n_i/k)]\big)
                   \le O\big(D_h R[1+\ln B_s(c_1 R)]\big).
\]
The union contains no more labels than this sum. This proves (1), with little-o uniform in r and all actual stocks.

## 5. Combining finite, zero and infinite radius limits

Let P_N be one iid prefix sequence from any fixed μ. Work on the probability-one event where 194's compact-radius simultaneous conclusion holds for each interval [r_*,m] with integer m>r_*. Such a countable intersection of probability-one events still has probability one. In addition the first actual sampled point p₁ is finite almost surely. For all radii larger than
\(R_\infty=1+\sup_{c\in\Sigma}|p_1-c|<\infty\), every actual ball centered in Σ contains p₁ strictly; selecting that one label hits every query. This does not require any law-tail estimate. For radii ≤r_*, the uniform arbitrary-stock bound (1) applies. For intermediate radii use the single compact interval [r_*,m] with m≥R_\infty, available on the fixed probability-one event. Combining all three ranges proves (2) simultaneously for all possible stock-adaptive radii and thresholds. A fixed M palette follows by union and maximizing over its finitely many single-radius sizes as in 194.

The small-radius argument actually also applies to arbitrary deterministic stocks without a fixed law. The large-radius argument requires a shared bounded site across prefixes; for a general empirical sequence converging weakly to a probability law one can instead select any site in a sufficiently large fixed bounded region, guaranteed eventually by weak convergence. Intermediate radii still need the pointwise or uniform focal-mass consistency from 194.

This is a sharp scope distinction: tame nonflat surfaces may realize full logarithmic finite-stock order with a fixed radius in the focal range, and variable query radii can realize far richer banks. The result here excludes full-log behavior for a fixed iid data law when the query family uses one common (possibly chosen) radius or bounded finite palette. Nothing in the proof covers unbounded M or arbitrary continuous query radii simultaneously.

Native controls check ordinary finite grid anchor packings, exact physical ball inclusion in the recorded local data banks, and sums of local label multiplicities for several rational radii. The differential chart and o-minimal uniformity steps are analytical, not inferred from these controls.
