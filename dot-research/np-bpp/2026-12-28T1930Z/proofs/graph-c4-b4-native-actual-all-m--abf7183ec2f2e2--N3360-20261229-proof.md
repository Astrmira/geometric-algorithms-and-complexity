# All-mode hidden affine component acquisition for the full soft partition function

**Date:** 2026-12-29. Verified binary affine chart and exact sparse Fourier cost. Conditional exact factorization of the full unnormalized soft partition, with optional controlled spectral deletion. No generic all-mode decomposition, paid weight or source compression guarantee. Actual physical examples use a supplied canonical chart, not the full raw chart.

## 1. Global partition objective and all-mode comparator

For any bounded-cost finite chart of dimension d define

  Z(beta)=sum_{x∈GF2^d} exp(−beta q(x)), beta>0.

In particular for a source violation count q and t_soft=exp(−beta), this is the desired unnormalized soft partition. If the actual source has a satisfying word then Z>=1. On fixed-gap NO with q>=delta m for every assignment, Z<=2^d exp(−beta delta m). Choosing t_soft=(log N)^(-A), fixed A>0, gives beta=A ln log N, so an additive O(N) approximation to log Z separates such a gap with d,m=Theta(N). This is the global objective, not a favorable-basin sampling condition. It is also equivalent up to additive O(d) in log to approximating min cost at scale O(d/beta), since exp(−beta min q)<=Z<=2^d exp(−beta min q). The conditional mechanism below computes a partition without a large basin but does not prove that mechanism always available.

Assume the exact verified actual q has sparse binary Fourier support. The preceding Graph normal-matroid pin theorem acquires a hidden affine chart with bounded active component ranks using support differences (collision candidates) and fundamental circuit subset sums. Strengthen its comparator here: there is one common normal subspace H of rank <=k such that **every affine evaluation profile on H** has, after literal signed Fourier coefficient merging, active normal matroid components of rank <=b. Different profiles may have different surviving normal dictionaries and different decompositions. This is stronger than existence of a single nice target-containing fiber. We need all modes to approximate the total partition, not just a lower bound from one branch.

## 2. Mechanical full partition tree with both-child requirement

Run the same candidate generation as the previous hidden-component theorem on the current restricted Fourier bank. At an oversized component, support pair difference candidates handle any eventual collision; in no-collision case the small-span/circuit argument identifies an actual hidden normal candidate using only current normal support. For each candidate affine equation h, recursively attempt **both values** with decreased rank budget. Keep the first candidate whose two child searches both return a complete small-component tree. If no such candidate, report UNKNOWN under this cap. Terminal charts with all active components rank<=b are immediately accepted.

Completeness under the stronger comparator: at any node whose previous normals lie in H, the remaining hidden H restriction works for every completed profile. Candidate generation from the earlier theorem provides some nonzero remaining normal in H (choose any one full profile to invoke it; the candidate's membership in H is the fact needed). Both values of this line still have the same hidden extension comparator with rank one smaller. Hence both child searches succeed by induction. The algorithm does not need to identify H or use the same normals in different branches. Success with an adaptive tree is valid even if no single shared H comparator exists; no completeness for all arbitrary adaptive trees is asserted.

A candidate equation is nonzero on the current independent chart, so its two values partition exactly all current phase words into disjoint charts of dimension d_current−1. Terminal leaves together partition **the entire** initial chart. Never sum overlapping trials or incomplete sibling trees. The number of candidate trials and recursion cost is at most twice the previous one-child branch factor per level, still exp(O(k log(K+1)+k(k+1)(b+1)+b)) poly(N) for support size K (or the newer short-circuit alternative bound). This is fixed-exponent quasipolynomial for polynomial K and polylog k,b, with no generic bound.

## 3. Exact leaf factorization and approximate paid extension

At one successful leaf of dimension d_leaf, write q_leaf=a0+sum_j q_j where coefficients are partitioned by active normal matroid components. A component basis has rank r_j<=b and all their spans are a direct sum. Each choice of component basis evaluations gives one affine profile on their union; every such profile is realized by exactly 2^(d_leaf−sum_j r_j) leaf words. Therefore

  Z_leaf = 2^(d_leaf−sum_j r_j) exp(−beta a0)
           product_j [sum_{xi∈GF2^{r_j}} exp(−beta q_j(xi))].

This is exact with ordinary signed local q_j values (they need not individually nonnegative). Enumerate 2^b per component, not their Cartesian product. Total partition is the sum of exact leaf Z_leaf over the retained disjoint both-child tree. Compute log-sum-exp to certified desired precision, or use exact rational/integer histogram arithmetic when q is integral and t_soft rational. Negative intermediate exponents do not affect identity. The free-dimension factor above is necessary for exact counting, unlike mere minimum witness recovery.

Optional uniform spectral deletion at each leaf: if q_trunc differs from true restricted q by deleting signed Fourier terms with total absolute coefficient weight <=P (or any independently verified uniform pointwise error <=P), then

  exp(−beta P) Z_trunc <= Z_leaf <= exp(beta P) Z_trunc.

Thus leaf log error <=beta P; if same budget validates every leaf, summing the corresponding inequalities yields the identical bound beta P for total logZ, regardless of relative leaf weights. For beta=A ln log N, P=O(N/loglog N) is enough for O(N) log error. This is a conditional **supplied or separately verified** paid factorization; the exact hidden pin search above guarantees no generic paid bound, and no completeness for an unknown all-mode large paid set. Unlike sampling a positive-risk basin, exact or uniform-error partition factorization controls every phase. No need to approximate a tiny normalized probability by ordinary additive precision.

## 4. Actual gated pair chart with different decompositions on the two affine values

Take shared policy bit h and t independent bits x_i and y_i, cyclic indices y_{t+1}=y_1. Use private force motif and one logical complement row for hb=1−h (four logical rows). For each i construct two private positive exact-one AND gadgets, p_i=h x_i and p'_i=hb x_i. The AND gadget is the already verified four-case XOR selector gadget with the same force, complements, selector onehot and input projections, but replace its result projection row by (a11,zb,F0), which forces z=a11=x AND y. All 12 logical rows remain distinct proper and exactly satisfied in canonical backfill. Thus two AND gadgets plus two logical odd rows per i give 26 rows per i. The latter rows use (p_i,y_i,1+p_i+y_i) and (p'_i,y_{i+1},1+p'_i+y_{i+1}), with distinct private third variables computed in GF2. The shared h/hb links the logical graph. Apply the accepted 21x equality-cloud compiler (canonical all equality rows exact), actual proper connected square cubic size N=21(26t+4).

On the supplied canonical policy chart of dimension 2t+1, the literal odd count-three risk is

  q=Q3=3[h sum_i x_i y_i + (1−h) sum_i x_i y_{i+1}].

At h=1 the active Fourier normal components are the disjoint rank-two pairs x_i,y_i. At h=0 they are the disjoint rank-two pairs x_i,y_{i+1}. The full unconditioned active normal bank is connected of rank 2t+1 (the Fourier expansion includes the x_i and y_i lines, both pair sums, and their sums with h; the h- and h+x terms cancel globally, but cross h+x+y lines remain). Signed merging under the two pin values cancels different coupling pairs. Thus one actual normal h gives a complete all-mode split into rank-two components, not merely a target branch. Uniform exact basin conditional on either h is (3/4)^t, exponentially small globally as well; still the exact full partition is

  Z_chart(t_soft)=2 (3+t_soft^3)^t,

because each disjoint pair contributes three zero-risk modes and one cost-three mode. This is partition on the supplied canonical actual odd chart, not the source soft partition over every arbitrary physical or logical word. The example is designed to test the full partition mechanism without a favorable density hypothesis.

Literal finite controls t=2,4,6 gave actual N=1176,2268,3360; all proper connected cubic. Exhaustive 8,736 canonical policy words, 28,723,968 physical row counts and 8,736 projection coefficient checks. Initial component ranks 5,9,13; both h values gave respectively two, four and six rank-two components. Exact target counts in each h branch 9,81,729. Exact rational full partition evaluations at t_soft=1/2 and 1/3 agreed with the displayed factor formula in all six cases (compare integer numerators after denominator^(3t) scaling). These are actual finite policy-chart controls, not an arbitrary raw/source partition computation.

## 5. Independent all-mode tree replay

Generated 100 small nonnegative exact sparse Fourier banks on binary charts of dimension 3..5. Across 600 pin/component budgets k=0..2,b=1..2, exhaustively enumerated common normal subspaces and all their affine modes to test the stated comparator. The both-child acquisition succeeded in all 411 common-comparator cases and five additional cases with valid adaptive trees (no common comparator at cap). For every returned tree independently convolved exact component integer-cost histograms including free-dimension factors, summed the two child histograms, and compared to the full original chart energy histogram: 2,669 coefficient checks, no mismatch. Search visited 12,322 nodes, 11,096 candidate pins and 1,042 terminal leaves; brute comparator search checked 8,503 subspaces and 9,027 affine modes.

This verifies complete partition counting, not just minimum recovery, and correctly allows success beyond the common comparator. No claim of all-mode decomposition for arbitrary NP sources or bounded spectral deletion weight.

**Conclusion:** complete affine partition trees with small active Fourier components yield exact full soft partition factorization (or uniform paid additive log approximation), and the hidden all-mode comparator can be mechanically acquired. The open uniform issue is proving or replacing that comparator for arbitrary fixed-gap sources. No NP containment follows.
