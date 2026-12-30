# Joint measured density and paid grouped-width boundary on the existing regular-expander Fourier family

Compact addendum to C4 arbitrary Fourier interaction graph, oriented head-boundary/treewidth theorem, and dense categorical mode sampling solvers. No new family/stock/raw/lift. This merely shows that changing the importance distribution cannot make the stated dense sampling certificates favorable on the same bounded-degree expander analytic source, and deleting only a small physical row fraction cannot make its stated grouped branchwidth favorable. All source instances are easy true YES, no solver lower bound, no claim actual sampling must take many samples.

Fix q=2^s≥4 constant and take an existing connected simple Δ-regular interaction expander G on m modes, edge expansion h>0 constant. Use exactly the earlier positive Fourier arbitrary interaction source (each adjacency has every nonzero a cross row with fresh slack), common canonical chart and blind endpoint grouping. Full true canonical affine saturation, global query-rank bound and allzero-index true exact mode as previously proved. The actual base N_0=21[m(q(q−2)+4)+(mΔ/2)(q−1)]=Θ(m) with fixed q,Δ. For each recovered pair edge and each nonzero a, its three physical payload owner rows can be count3 for some local mode tuple with both endpoint bits1. Actual canonical cloud rows are all exact for any such cheap mode choices; intra-mode rows true exact. Hence the exact paid pair-row weight measured by the preceding odd owner theorem is the same w=3(q−1) on every interaction edge, zero off edges. This uses actual physical row multiplicity, not a logical-row substitute. If one takes the prior uniform exact-repeat logarithmic-girth lift of width L, both w,N scale by L and all normalized ratios below remain the same; no lift run.

## 1. Any importance distribution has unfavorable dense certificate

For any sampling distribution π_j>0 on the m active mode vertices, let B_i=max_{j~i} w/π_j be the exact zero-filter importance bound, and σ_i²=∑_{j~i} w²/π_j its median-estimation variance bound.

By Δ-regularity and a max at least the average,

	∑_i B_i ≥ (w/Δ) ∑_i∑_{j~i} 1/π_j
	         =w∑_j 1/π_j
	         ≥w m²,

where final inequality is Cauchy with ∑π=1. For the second bound Cauchy within each neighborhood gives

	σ_i ≥ (w/√Δ) ∑_{j~i} 1/√π_j.

Summing regular neighborhoods,

	∑_i σ_i ≥ w√Δ∑_j π_j^{-1/2} ≥ w√Δ m^{3/2},

by convexity of x^{-1/2} and ∑π=1. Equivalently (∑σ_i)^2≥w²Δ m³. These estimates hold for ANY positive importance weights, not just the dyadic column-L2 distribution or uniform. Zero probability on a positive column is not allowed by the sampling theorem; every vertex active here.

Thus the measured ratios B_tot/N_0 and K/N_0² (K any certified upper bound on squared σ sum) are both Ω(m) on this fixed-q source. With fixed additive budget η, the earlier **sufficient sample budget prescriptions** cannot certify short logarithmic-size samples by altering π. A particular trial can still succeed with far fewer samples, especially since actual exact allzero modes are trivial; this is NOT a necessary information/sampling lower bound, not a failure theorem for heuristics, and not hardness. It simply rules out a generic small-importance-density assumption on actual fully saturated canonical inputs of this type.

## 2. Small paid deletion cannot fix this grouped head-width criterion

Consider any deletion of k original interaction edges, interpreted as paying their full pair-owner row weights R=k w in the established pair-menu near framework. Orient remaining edges arbitrarily and assign mixed slack owners at their tail (or retain only those relevant to kept interactions in grouped criterion). For ANY vertex-leaf subcubic branch tree on the m mode groups, there exists an edge cut with both sides ≥m/3 (standard centroid argument as proved in prior head-width theorem). At least hm/3 original graph edges cross that cut. Deleting k edges can remove at most k crossings, so at least hm/3−k retained edges cross. Every crossing target vertex is incident to at most Δ such graph edges, hence head-boundary width on that tree is at least

	b ≥ (hm/3−k)/Δ.

In particular if k≤hm/6 (a fixed sufficiently small physical paid budget R≤w hm/6, and in particular any o(m) deleted edges), the width is Ω(m) for every orientation and branch tree. Where the retained owner-span model is used, cheap width is s b. The conclusion is restricted to deleting whole pair edges with this owner cost and grouping by whole recovered mode blocks, not arbitrary row deletion, splitting, regrouping, alternate parameterization or solver. It does not assert the full affine chart changes to the deleted-graph chart; we are measuring the retained coordination graph/owner template as in a paid graph backend.

This complements the previous no-deletion expander head-width statement with arbitrary small **paid** edge deletion, and the earlier global constant-fraction rank query obstruction. Yet this SAME canonical source has an easy true exact word (all mode indices zero) and its true targets affine-span both charts. The lesson is that planarity/low grouped width, small paid grouped width, small weighted density and single global rank-discordance gain are not automatically favorable structural measurements, even simultaneously on an easy highgirth YES family. None of these inequalities bounds arbitrary algorithmic time or proves any complexity separation.
