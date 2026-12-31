# Subpower chart multiplicity and a zero-margin thin-shell corollary

## 1. Sparse flats in a stock-dependent multichart atlas

Retain the previous sparse-flat inverse for true three-dimensional balls, with threshold k, stock size N and R=N/k. For each chart j fix a physical substock P_j⊆P and an arbitrary coordinate map φ_j:P_j→R^m of uniformly bounded dimension m. All these maps/stocks are fixed before selecting the row's witness, but may depend on the full physical stock. Assume

    Δ(R)=max_{p∈P} #{j:p∈P_j} = R^{o(1)},

meaning max(1,Δ)≤R^ε eventually for every fixed ε>0. Alternative sufficient premise: after restricting to |I|≤Ak, the maximum number of charts having |I∩P_j|≥qk is R^{o(1)} for every fixed A,q>0. The latter can hold even for large per-label multiplicity. Each true heavy row in the family has ≥βk hits on one physical footprint B_{j,F}={p∈P_j:φ_j(p)∈F} of one affine flat F in its witness chart, and this footprint has ≤Hk total physical labels. Then a strong net of size o_{β,H,m}(R ln R) suffices, **independent of how many distinct charts are selected overall**. A constant net budget per chart would not prove this.

Proof: truncate |I|>Ak by the generic VC net as in the prior sparse-flat induction, choosing fixed large A after the target leading coefficient. At rank r apply the same lower-rank statement, simultaneously over the atlas, at threshold δk. Within one chart any two distinct rank-r flats have footprint intersection supported on a lower-rank flat of stock ≤Hk. Thus for a residual full row |J|≤Ak the overlap of two used rank-r footprints *in the same chart, restricted to J*, is <δk (zero for distinct point flats at rank 0). Exactly as before fix the target counting exponent e after the repair rate, then ζ(e,2A/β), q=min(1/8,ζβ/3), L=ceil((A+1)/q), and δ<min(β,1/(2 binom(L,2))). In each individual chart <L used footprints can intersect J in >qk labels by Bonferroni. Such a chart must itself meet J in >qk labels. The sum over charts of their incidences with J is ≤|J|Δ≤AkΔ, so at most AΔ/q of them are rich. This is also precisely where the alternative premise may be used. Altogether each representative has outdegree at most L AΔ/q in the directed conflict graph, using all chart-flat witnesses as tagged vertices. No cross-chart intersection comparison is needed. Same-chart, same-flat choices are merged by footprint, while cross-chart identical sets may have separate tags; conflicts handle them.

The underlying graph is O(L AΔ/q)-degenerate; color it with O(L AΔ/q+1)=R^{o(1)} colors. Inside one color the previously proved directed physical incidence theorem applies unchanged, using h=floor(βk) actual marks per representative, |J|≤Ak, and directed overlap ≤qk. Thus the total number of representatives is O_e(R^(1+e+o(1))), not the number of charts times that amount. Use the same global Bernoulli sample of mean c R ln R and constant relative VC guard per unfinished witness footprint, with failure probability poly(ln R)R^(-a_β,H c). Choose e<a_β,H c/3, and the extra o(1) color exponent is eventually below a_β,H c/3 too. Induction through the fixed rank m closes; every lower-rank hypothesis is applied at a fixed δ, allowing constants to depend on δ. This argument is uniform for any specified multiplicity envelope Δ=R^{o(1)}, not a uniform convergence rate over envelopes with arbitrarily late convergence.

In particular a rank-based stock tree truncated at mass k, in which each descent to a nonterminal retained child multiplies its mass by at most a fixed constant <1, has O(log(2R)) charts per label along its nested path. A fixed number of such trees or a fixed power of these logarithms still satisfies the premise. A geometric scale tree with unbounded unary depth need not; only the stated actual multiplicity/cross-row premise is used.

## 2. Local quantization of a truly thin, lightly occupied power shell

In a candidate chart j use normalized real coordinates u=(x−o_j)/l_j after an optional fixed orthogonal frame, with ||u||_∞≤1 for x∈P_j, l_j>0. Let η_j∈(0,1] be the chart's own physical quantization pitch, with no **global** lower precision bound. Take the integer feature map

   Y_j(u)=(floor(u_1/η_j),floor(u_2/η_j),floor(u_3/η_j),floor(||u||²/η_j)).

For an actual query ball write its true normalized power on this chart as g(u)=b+2c·u−||u||², c its normalized center. Fix a constant integer D, and suppose the candidate has integers q,a_1,a_2,a_3 with 1≤q≤D, ||a||_1≤D, ||2q c−a||_1≤Dη_j. The intercept b can be *any real number*; it is not required to be grid-aligned. Fix H≥1 and β>0. Assume:

(i) ≥βk true physical query hits in P_j obey 0<g(u)≤η_j;
(ii) at most Hk points of the **entire** P_j (including misses) have |g(u)|≤7D η_j.

For closed balls replace the interior lower bound by g≥0. The original physical family of these heavy rows has a sublog net whenever the chart atlas of §1 has the prescribed multiplicity. Each true row can select its own chart, q,a; no angular power on a projected circle enters.

Indeed let L=a·Y_{1:3}−qY_4∈Z. Coordinate rounding and ||u||_∞≤1 imply

   |η_j L−q(2c·u−||u||²)| ≤ (||a||_1+q+D)η_j ≤3Dη_j.

For (i) this yields |η_j L+q b|≤(3D+q)η_j≤4Dη_j. So the true near-shell hits occupy at most 8D+1 distinct integer L levels, irrespective of the real b and η_j. Any entire chart footprint at one of these selected levels obeys |qg(u)|≤(4D+3D)η_j, hence |g(u)|≤7Dη_j. By (ii) it contains ≤Hk actual stock labels; one selected level includes ≥βk/(8D+1) true hits. Its integer score equality is a single hyperplane (rank lower if the used stock is degenerate) in the chart's 4D feature space. Apply §1 with the fixed fraction β/(8D+1).

This is a genuine positive-width shell result, stronger than only exact equality levels when the chart premises hold. It does not say every physical query is well approximated by a bounded-denominator normalized center at the required pitch, every enlarged shell is lightly occupied, or the existing thin-slab inverse supplies this atlas. It does not convert full unrestricted C1/C2/C3 into a closed theorem. The sufficient conditions can be checked using actual 3D radii and integer features even when angular projection onto the issuing sphere's equator gives identically zero power; they are not equivalent to an arc-order sign condition. The result also tolerates chart-dependent origins/scales, different pitches, repeated quantized features and true queries with many hits elsewhere.

Integer physical controls: 1,514 sites and four genuinely overlapping chart stocks of sizes 728, 826, 806 and 1,072, maximum chart membership four. 247,104 exact rounding inequalities; out of 288 actual query/chart combinations 226 pass all finite witness premises (173 use a center perturbed from the exact rational prototype). Those contain 11,372 true near hits, captured by at most three occupied levels per tested shell; 18,743 full physical level-label checks pass, with both hits and misses occurring on 137 occupied levels. True full row sizes range from 75 to 279. Integer checks establish the finite interface and do not estimate the asymptotic exponent.
