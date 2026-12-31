# A1 bold conjecture — tropical rigidity of normalized decision geometry (2026-12-31)

**Status: conjectural. This is a research bet, not an open-issue recap or a claim of evidence beyond the separately proved seeds.**

## 1. Conjectured global metric rigidity

Fix N labelled distinct unit sites in R^d, d≥2, with query decision the maximizing label of q·p_i. Work modulo exact agreement of winner maps on almost every uniform sphere query. Let ᴹ_{N,d} be this quotient, with distance the uniform probability of label disagreement. All degenerating shapes are allowed: arbitrary near-collisions, near-coplanarity, face combinatorics and tiny margins. There is no minimum separation hypothesis.

**Strong conjecture (finite algebraic decision atlas).** In the equivalent uniform-cube disagreement metric, the entire normalized fan quotient admits a finite semialgebraic decomposition with semialgebraic coordinate maps into finite-dimensional Euclidean spaces, each bi-Lipschitz with constants depending only on N,d. The chart dimensions need not be the same, but the largest is the ordinary generic fan dimension. In particular for d≥3 and N≥d+1 it is N(d−1), while in d=2 it is N for odd N and N−1 for even N. No denominator/condition constant may diverge when the actual stock tends to a new combinatorial stratum.

A weaker metric consequence worth separating is **uniform doubling and sharp Assouad dimension**, i.e. every metric ball of radius R admits a cover of size C_{N,d}(1+R/δ)^q at scale δ<R with q equal to that generic fan dimension. The strong conjecture implies the weaker one through semialgebraic Euclidean family geometry. Conversely no assertion is made that doubling alone would construct the coordinate atlas.

The planar version, including global sharp Assouad dimension and finite semialgebraic boundary-ray pieces, has been proved in the separate packet A1-semialgebraic-fan-metric-planar-spectrum. In higher dimensions both uniform doubling and the strong atlas are unproved. Existing fixed-stock entropy theorems do not establish either, because their conditioning constants depend on the stock.

## 2. The tropical information consequence

For any nonempty bounded semialgebraic one-parameter family of actual N-site normalized stocks F_t, 0<t≤t₀, let B_t(δ) be optimal bits for uniform-query label disagreement ≤δ with arbitrary deterministic code decoders. The conjectured **tropical entropy rigidity law** is that the exponent function

       E(β)=lim_{t↓0} B_t(t^β)/log₂(1/t),   β>0

exists and is a finite maximum of affine functions

       E(β)= max(0, max_l[j_l β−a_l]),

where j_l are nonnegative integers bounded by generic fan dimension and a_l are nonnegative rational numbers (irrelevant lines with infinite cost allowed). Thus scale exponents form a continuous convex rational piecewise-linear spectrum; only finitely many genuinely distinct precision regimes can occur, and each phase has integer effective information dimension. This is not the claim that the entire entropy has no logarithmic corrections or uniformly easy coefficients.

The strong finite-algebraic-atlas conjecture implies the spectrum law by the Euclidean semialgebraic projection-volume grid theorem and constructible integration. The spectrum law might survive even if the strong chart conjecture fails; it is therefore also a meaningful weaker conjecture in higher dimension. It has been proved for arbitrary semialgebraic planar stock families in the separate planar packet, using finite actual midpoint-ray coordinates and primary Cluckers–Miller integration/Puiseux theory.

## 3. Why this is a deep unification rather than a constant improvement

The object is an entire metric space of discontinuous decision functions (pointwise decision outputs jump at moving interfaces), not just a family of Euclidean point sets. The exact fan-fiber gauge comes from linear reflection holonomy, while metric singularities come from vanishing competition cells. The recent true physical examples show at least four qualitatively different phenomena: ordinary stiff read precision; near-short-edge R² reconstruction modes that do not buy ranking precision; nested clusters whose O(R²) vector movement still causes constant label disagreement; and sibling groups with synchronized common-support gauges that are either exact spheres or quadratically obstructed, opening only at selected scales. A global tropical rigidity law would say that *all* such phenomena, even entirely unknown kinds of degeneration, can still be resolved into finitely many algebraic information dimensions.

If true, it would connect normalized polytope fans and spherical Voronoi decisions to tame metric geometry, valuation theory, precision-limited indexing and geometric coding. It would replace stock-by-stock approximate atlas analysis with a single structural principle. This is an inherently stronger claim than simply showing the k-dimensional soft entropy formula for one class. It bears on how one should think about complexity of decision-preserving vector compression as a mathematical object.

The rigorous foothold is the exact cube-volume metric: the disagreement regions are finite convex polyhedral pieces, so cube volume is a semialgebraic equivalent metric on a semialgebraic representative quotient for all N,d. But **definable metric does not mean bi-Lipschitz Euclidean or doubling**. Known o-minimal metric spaces can have noninteger Hausdorff dimension; see Maríková–Walsberg arXiv:1510.07196. Thus the conjecture needs a genuinely geometric explanation specific to normalized decision fans, perhaps an iterated blow-up of colliding unit sites with interface/holonomy coordinates and a finite stratified rectification. That is inspiration, not a proven route.

## 4. Falsification would itself uncover a new decision mechanism

A particularly striking counterexample would be a fixed-size normalized stock family of labelled functions forming ever larger almost-equidistant packs inside vanishingly small decision balls. The intuition is a **mobile vanishing winner region**: a tiny decision cell can move through a larger common region while leaving all substantial winner regions unchanged, so there are many distinguishable placements at the same infinitesimal decision-loss scale. Such phenomena are easy for arbitrary set-indicators, often hard even for convex partitions, and cannot simply be imported into normalized linear scores: unit sites are exposed in their own directions, and moving a small cell can also shift large neighboring decisions.

Even if finite atlas/doubling survives, a family with a nonconvex, discontinuous, or genuinely noninteger-slope power entropy spectrum would refute the tropical version. One cannot infer exclusion of such behavior merely from semialgebraicity (or from a finite collection of computed positive cases). Conversely, a proof of the conjecture must rule out these mechanisms *uniformly through physical degenerations*, not merely verify a dense generic set.

This is a deliberate bold question with an uncertain answer and potentially large implications. Its value is that both a proof and a counterexample could force new understanding of the geometry of label-decision space. It is not a condition to hold up the already established ANN mechanisms.
