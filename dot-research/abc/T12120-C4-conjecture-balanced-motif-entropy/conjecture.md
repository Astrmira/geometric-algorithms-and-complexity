# Conjecture: universal balanced-motif shape entropy law

**UNPROVED, deliberately ambitious.** This is a natural cross-domain conjecture inspired by the new exact fine-guard ellipse palette theorem. It is not a statement that the existing local C4 proof generalizes, nor a reformulation of a single missing C4 lemma. It predicts a leading coefficient independent of the particular geometry, shape metric, curvature, mark-width distribution, or analytic parametrization, determined only by request abundance and a dimension/entropy index.

## Model: regular geometric motif covers

Take n iid sample points on a compact smooth or real-analytic base space X with positive comparable density. A request is a finite motif of m distinct sample labels, modulo a fixed symmetry, whose local constraints at small scale h have total volume exponent u. Assume a regular rescaled macro/mark space D and limiting request abundance

    # requests / (n^m h^u) → d > 0

at the relevant scales, with a non-atomic positive incidence datum measure on D (d is its total mass; local dependence allowed). A shape parameter lives in a compact smooth domain Ω of **effective** dimension D_s (quotient redundant parameters, do not count coordinates with no physical selection effect). A request datum d has compatible shape fiber C(d)⊂Ω of codimension c, smoothly varying and nonempty, with physically admissible shapes a thin open tube of normal scale h about C(d). Its transverse volume width may vary with the datum, shape and marks, any positive smooth regular width. Assume D_s>c>0 and regular incidence manifold projections of expected ranks. Exact physical admissibility may be a strict condition with outsider constraints, provided near compatible fibers it has the stated true tube description, not virtual selectors. Work on generic regular compact charts first; analytic singular neighborhoods can be controlled separately in the intended general theorem.

The relevant stochastic sparsity condition is **strict balance of the motif at fixed shape**, analogous to strictly balanced subgraphs in random graph theory but now geometric codimensions. Informal precise version: joint local incidences of any finite connected union of genuinely distinct overlapping request motifs, with v sampled labels, have probability exponent strictly larger than v/α, where

    α = m/(u+c).

Equivalently (n^v h^b) is polynomially small at h≈n^-α for its geometric incidence codimension b, except one isolated motif at the logarithmic critical load. Same-motif repetitions across well-separated shapes must have extra transverse codimension, so identical incidence overlap is o(1) at scales separated by h^γ, γ<1. Generic dual/fiber transversality and regular finite-type charts should give quantitative overlap control; the conjecture does not bake in independent Bernoulli incidences or a mod-Poisson hypothesis. The meaningful class is one where these are local rank/strict-balance assertions about actual overlapping sample-label constraints; proving the global rare tails and integer covering theorem from them is part of the conjecture.

For normal fiber intersections of two different request data, expect generic transversality except lower-dimensional singular pairs controlled by local rank strata. The conjecture is strongest if **strict balance + generic incidence rank alone**, with finite analytic/semialgebraic complexity and positive normal widths, is sufficient; no a priori low-codegree hypergraph or known rounding theorem assumed. Pathologies with deterministic hidden common shape components or redundant degrees of freedom are specifically not intended regular effective rank.

## Universal fine-pressure conjecture

Define logarithmic critical guard scale and palette scale

    h_n = n^-α (log n)^(1/(u+c)),     M_n = h_n^-c,

so a fixed typical shape has O(log n) true requests, while total requests ≍M_n log n. Let E(n,θ) be minimum **integer** number of actual shapes covering all requests at fine scale h=θ h_n, with mark annulus included in d. Then conjecture

    lim_(θ↓0) lim_(n→∞) E(n,θ) /
             [M_n θ^u log(1/θ)]
      = d (u+c)/(α(D_s−c))

in probability and mean, with inner liminferior/limsuperior interpretation if fixed-θ limit not known. More boldly, the same equality holds along all inverse-polylog simultaneous θ_n→0 in regular models with analytic rank stratification and comparable measurable f.

Thus a universal **fine-pressure entropy index**

    mathfrak E = α(D_s−c)

is the only geometric complexity parameter in this leading coefficient. The normal width distribution, orientation, global curvature, anisotropy, and even different nonconic first jets may matter at ordinary critical θ, but disappear from the leading fine-pressure coefficient. A second prediction is that the apparent fractional versus integer obstruction vanishes in this fine regime after optimal marked composition, though an integrality gap may persist at central critical θ.

## Why this is a deep and falsifiable law

Three independent structures appear in one formula:

1. Random motif thresholds: (n^m h^{u+c}approxlog n), with strict balance akin to rare subgraph Poisson limits. Geometric codimension replaces edge count.
2. Shape-space and compatibility-fiber entropy: an h-resolution shape bank has (h^{-D_s}) candidates, but a typical cover needs (h^{-c}) shapes. High loads with large-deviation rate exceeding (alpha(D_s-c)log n) are collectively too rare to cover a positive fraction of requests. Conversely an individual compatible fiber has dimension (D_s-c), hence the same search entropy. This is a geometric dimension subtraction, not a statistical independence assumption.
3. Joint integer pressure: for fine θ, load mean coefficient shrinks like θ^(u+c), so entropy-limited high load size should be (mathfrak Elog n/[(u+c)log(1/θ)]). Rank grows sublog relative to the polynomial codegree entropy budget, allowing integer cover at near-unit factor once an optimally tilted fractional bank exists. The required marked composition must cancel physical tube-width biases by inverse-width disintegration/coarea, not simply choose all high-load shapes.

If true, a broad family of seemingly unrelated geometric selection problems share one universal coefficient. It would give an exact **dimension-change principle**: a rank collapse reducing effective compatible-fiber dimension to zero destroys this fine log-pressure entropy mechanism, explaining discontinuities across analytic degenerations even when ordinary shape metrics converge smoothly. Ordinary weak convergence of range spaces would not preserve the leading coefficient across a rank jump.

Concrete known case: actual unrestricted nonconic near-round C4 pair palette uses m=6 labels (two endpoints, four true nearest guards), u=4 guard coordinates, c=1 normalized shape-compatibility codimension, D_s=2 effective shape dimensions. α=6/5, (mathfrak E=6/5), coefficient (u+c)/(mathfrak E=25/6). The recent exact global fine theorem proves precisely (25/6)d there, including actual integer covering, correlated full-stock outsider checks, and arbitrary comparable measurable density. This is one specific rigorous instance, not evidence sufficient to establish the broader law.

## Where to try to kill it (important)

- Degenerate clustered motifs may violate strict balance and have compound-Poisson or heavy rare loads. One rare cluster can activate many requests sharing labels; the high-load entropy rate then need not be simple Poisson. Try to find a **strictly balanced** geometric family whose high-load tail nevertheless comes from unbounded long-range dependency clusters not captured by finite motif rank.
- Smooth full-rank incidence may hide many nearly coincident compatible fibers, even when their pairwise intersections transverse off diagonal. That can make the effective shape search entropy smaller, or create common shape plateaus controlling the integer optimum. A rigorous counterexample with genuinely nonredundant effective D_s and strict balance would be a meaningful failure, not excluded by merely noting a redundant dummy coordinate.
- For (D_s≥3), intersections of fibers can have positive dimensional subspaces and correlated selected banks. The fixed-order separated shape probability comparisons might not suffice for actual polynomial codegree bounds after removing near-duplicate demand data. This is an important possible obstruction to universal integer rounding even though the fractional coefficient follows.
- Shape manifolds with topology/singular strata (nontrivial bundles, multiple sheets, no globally defined allocation) may prevent one continuous reciprocal-width composition from distributing demand uniformly. Local allocation + coarea may still work; test whether global sharing or singular unavoidable optimal support changes the leading fine coefficient.
- Motif codimension logs from real algebraic singularities (resolution of singularities) may alter the critical h_n and effective α even if power exponents match. The stated clean law assumes pure leading h^u and h^c tube powers on regular stock; a broader singular law could require Newton polyhedron/logarithmic corrections.
- Boundary D_s=c is deliberately outside the formula: denominator zero reflects no positive-dimensional compatible-fiber entropy; do not extrapolate a divergent finite coefficient. Need a different phase law there.

A useful falsification benchmark is independent Bernoulli incidence set cover at critical load, where exact integer/fractional gap is e log2. That model warns that simple sparse degree/codegree facts alone are insufficient; it does not refute the stated *fine* geometric law (rank coefficient shrinks as θ→0), nor substitute for actual geometry. A counterexample within the regular strictly balanced geometric class would identify a new mechanism beyond motif exponents and shape entropy, potentially more revealing than a proof.

This conjecture is not claimed novel in all related random geometry literature without systematic search; it is our explicit proposed synthesis and target for further study.
