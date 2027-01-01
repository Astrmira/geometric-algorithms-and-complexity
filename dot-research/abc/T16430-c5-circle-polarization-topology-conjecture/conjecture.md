# Speculative circle polarization–topology law

**Status: bold conjecture, not an established theorem.** It is a cross-domain structural prediction, not a rephrasing of an unclosed local estimate.

Let S¹ have Euclidean chord distance. For each real p>2, define the finite-cardinality intrinsic polarization capacities

  H_j(p)=max_{μ∈P_{≤j}(S¹)} min_{z∈S¹}∫d(x,z)^p dμ(x),  j≥1,

and the uniform potential A_p=∫d(x,z)^p dω(x), independent of z. The maxima exist by compactness of the ≤j atom probability spaces. H_1=0 and H_2=2^{p/2}; the latter follows since any pair fits in an arc no longer than a semicircle and hence has a center within chord distance √2 of both, while equal antipodal mass attains the bound by Jensen. H_j is nondecreasing, bounded by A_p, and tends to A_p by finite quadrature approximation of uniform measure.

## Main conjecture

For every p>2 and every j with H_j(p)<H_{j+1}(p), the actual strict intrinsic p-Čech metric thickening of the circle at energy h has homotopy type

  S^{2j−1}   whenever H_j(p)<h≤H_{j+1}(p).

The analogous closed phase would use H_j(p)≤h<H_{j+1}(p), with finite and all-Radon variants having the same homotopy type on all these scales. All transitions to greater-dimensional spheres are nullhomotopic, while all intra-phase natural inclusions are equivalences. Above the uniform threshold the space is contractible.

Moreover the capacities should strictly increase until their first saturation. If p=2s with integer s≥2, that first saturation is known to occur at j=s+1 because the kernel has exactly Fourier frequencies 0,...,s; below that, the conjecture predicts all s odd-sphere phases, with the exact thresholds H_j. If p is not an even integer, uniform is the unique constant-potential probability by nonvanishing Fourier coefficients and no finite μ is uniform; hence H_j<A_p for each finite j. The conjecture would therefore force infinitely many genuine topological phases approaching the uniform threshold.

A stronger, separately refutable conjecture is that whenever H_j(p)<A_p, the unique maximizing probabilities are the equal-weight rotated regular j-gons. This would turn the topology into an explicit formula via regular-polygon potential evaluation. The topological conjecture does not logically depend on this stronger shape assertion: even a nonregular extremizer could in principle define the capacity scale correctly.

## Natural evidence and limits

- For every p≥2, we proved the first strict phase r≤√2, i.e. h≤H_2=2^{p/2}, by the nonzero-mean Jensen retraction. It gives precisely S¹ as predicted.
- For p=4, the full actual VR and intrinsic Čech sphere classifications have been proved; the circle Čech phases are S¹ until h=H_2=4, S³ up to h=A_4=6, then contractible, with the exact predicted endpoint behavior.
- For each even p=2s, Li–Zhao–Li's sharp polarization inequality (arXiv:2612.28383, Theorem3.2) gives H_s=binom(2s,s)−2, uniquely uniform s-gon. The companion moment-boundary topology theorem proves S^{2s−3} at the strict exact threshold H_s and on a nontrivial preceding interval, and S^{2s−1} on the entire terminal interval (H_s,A_{2s}]. This matches the conjecture at both ends of the remaining middle-scale region.
- The ordinary closed Čech metric thickening of the geodesic circle at p∞ has independently proved transitions governed by equally spaced finite configurations and the maximal omitted arc. This analogy is structural rather than a direct finite-p proof; the metrics and scale conventions must be distinguished.
- For noneven p the exact uniform endpoint is understood, but the near-uniform hierarchy is still open. Existing spectral signature results for VR are different and must not be confused with intrinsic Čech.

## Why the conjecture is substantial

It would turn a difficult infinite-dimensional probability-space topology problem into a sequence of weighted polarization optima, connecting geometric Chebyshev constants, trigonometric moment orbitope boundary stratification, semialgebraic degenerations, and persistent homology. For noninteger exponent it predicts an infinite coherent ladder of topology despite every finite cardinality having a quantitative potential deficit. The finite-p-to-∞ resemblance is not just a claim that unresolved phases exist: it demands exact synchronization of the scale of each sphere birth with a global extremal optimization over measures.

The conjecture is vulnerable to several distinct falsifiers: a nonregular weighted maximizer would refute its stronger geometric part; a topology jump at an energy not equal to any H_j, or additional non-spherical homology at an intermediate interval, would refute the main law; collapse or repeated capacities before saturation would refute its strict-increase part. Existing endpoint/terminal evidence does not rule those out. No complete proof or general counterexample is known from our current work. Discovery of the conjecture is kept separate from its validation.
