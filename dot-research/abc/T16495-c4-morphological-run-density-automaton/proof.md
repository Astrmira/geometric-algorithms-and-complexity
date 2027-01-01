# Morphological run-density automaton and sharp support-span order of the small-aspect correction

## Main theorem

Fix d≥2 and any finite positive moving-average locality support S⊂Z_{≥0}, min S=0, and positive weights w_s with sum one. Let Γ^±_(d,S,w)(C) denote the unrestricted common iid physical packing envelopes under original site-gap aspect C k^(d−1), in the usual fixed-C large-k limit. Define the exact arithmetic run-density index
  ρ(S)=sup_{B⊂Z finite nonempty} R(B⊖S)/|B|,
  B⊖S={i:i+S⊂B},
where R counts nonempty consecutive integer runs. This invariant is positive and at most one. It is a **computable rational maximum cycle ratio** of a de Bruijn graph (proved in §6). We prove the general bound
  liminf_(C↓0) [C−Γ^+_(d,S,w)(C)]/C^(1+1/d)
      ≥ ρ(S)^(-(d−1)/d).                          (0)
It applies to unrestricted common iid laws in every fixed arity, for arbitrary positive real weights. For contiguous support S={0,1,...,q−1}, ρ(S)=1/q, giving the following consequences.

Then the small-aspect second-order deficit obeys
  q^((d−1)/d)
     ≤ liminf_(C↓0) [C−Γ^+_(d,S,w)(C)]/C^(1+1/d),
  limsup_(C↓0) [C−Γ^-_(d,S,w)(C)]/C^(1+1/d)
     ≤ min_(ℓ∈Z≥1) (q+ℓ−1)/ℓ^(1/d).             (1)
The upper on the deficit (physical lower) is the previous correlated adjacent-run arithmetic construction. The new universal converse proves the same asymptotic order in the support span:
  both proven coefficient bounds are Θ_d(q^(1−1/d)) as q→∞
(after taking the separate small-C limit for each fixed q). The explicit asymptotic upper constant is d/(d−1)^((d−1)/d), whereas the lower constant is one. Their possible gap is not closed here.

For q=1 this reduces to the exact singleton small-C second term. For q≥2 the lower strengthens the earlier Bézout gcd-one bound when q>2 and reveals a genuine support-length penalty of a dense locality kernel. It is uniform over actual positive weights in the leading coefficient; finite-size error constants may depend on their minimum. No exact coefficient for q≥2 or simultaneous q,C limit is claimed.

## 1. Width excess at a leading-optimal pack

As before let δ_j be the original minimum site gap of motif j, A=C k^(d−1), W=Σ_(j=1)^d δ_j>0 and δ_D=max δ_j. Its intrinsic volume deficit is
  b_j = 1−diam_(x,j)/(Aδ_j k)∈[0,1].
Every actual moving-average guard width is ≥δ_j by positivity and normalization of weights. Its averaged-stock range lies within the original diameter. Thus for any disjoint full pack P and p=P/k^d,
  sum of its actual full widths ≤ A k Σ_j δ_j(1−b_j) ≤ C k^d W,
  p≤C(1−min b_j)≤C.                             (2)

In particular the accumulated excess of its selected full widths above the minimum W satisfies
  Σ_(selected windows) (width−W) ≤ (C−p) k^d W.   (3)
Fix a positive tolerance e>0. Delete every chosen window with width−W>e W; let P' be the retained count and p'=P'/k^d. From (3),
  p−p' ≤ (C−p)/e.                               (4)
For every retained full window, the excess over the minimum is the sum of d nonnegative single-guard excesses. Therefore each of its individual guards in axis j has width ≤δ_j+e W. Every original site gap tapped by such an individual guard is consequently ≤δ_j+e W/w_min, where w_min=min w_s>0. This follows by writing the guard excess as Σ_s w_s(a_(i+s)−δ_j) with all summands nonnegative. No assumption of identical gap lengths is made.

For each realized tuple and its retained pack, let B_j be the union of original tapped gap indices over all actually used individual guards in axis j. Each of their gaps has the above pointwise absolute bound. The original selected-tap set may depend on the tuple and pack; we will use it only for a uniform pointwise upper and never claim B_j itself is iid.

## 2. No-tiny tuples: morphological guard runs and physical slice-span bound

Choose R_k=k^(1/4) and call axis j tiny when Aδ_j<R_k δ_D. On a no-tiny tuple every tapped gap in B_j has normalized length bounded by
  a/(Aδ_j) ≤1/A + e W/(w_min Aδ_j)
            ≤1/A + d e/(w_min R_k)=ε_k.          (5)
For fixed C,e this tends to zero uniformly in all gaps as k→∞. The original volume deficit counts Σ_i(1−a_i/(Aδ_j))=k b_j−1. Therefore
  |B_j| ≤ k b_j/(1−ε_k)                           (6)
for sufficiently large k. The empty pack is trivial; if P'>0 then every B_j is nonempty.

For general S form the actual integer erosion J_j=B_j⊖S. Every retained individual guard index belongs to J_j. The set contains precisely the potential guard starts whose entire tap support lies in B_j; it is finite and within the legitimate original index range because the support includes 0 and its maximum offset. Let R_j=R(J_j) be its number of consecutive runs and N_j=|J_j|. For any consecutive run in J_j of length L, the entire actual averaged-guard range of these L starts has length at most
  L(δ_j+e W/w_min).                               (7)
Indeed their consecutive averaged-stock intervals all tap only B_j original gaps; each is bounded in width by δ_j+e W/w_min by positivity, and their total span is their sum. It is essential here to run-decompose the erosion J_j, not simply the original narrow gap set B_j, since the latter's runs need not correspond to legitimate contiguous guard starts for a support with holes. We do not assert all potential guards in J_j are actually selected; enlarging to them only weakens an upper bound.

Partition all retained full windows by the d-tuple of consecutive J_j runs to which their individual guard indices belong. There is a unique such run per selected guard. Within each such run tuple, all full intervals lie in a common enclosing interval of length at most the sum of the bounds (7), and each has width≥W. Hence the number of its disjoint full intervals is bounded above by
  Σ_j (δ_j/W+e/w_min)L_j.
Summing over every possible run tuple (including those with no selected window, which only increases a nonnegative upper) gives
  P'≤ Σ_j (δ_j/W+e/w_min) N_j ∏_(i≠j) R_i.       (8)
By the definition of ρ(S) and because 0∈S,
  R_j≤ρ(S)|B_j|,   N_j≤|B_j|.
These inequalities and Σ δ_i/W=1 imply from (8)
  P'≤ (1+d e/w_min) ρ(S)^(d−1) ∏_j |B_j|.
Using (6), on every no-tiny tuple,
  p'≤ [ (1+d e/w_min)/(1−ε_k)^d ] ρ(S)^(d−1) ∏_j b_j.    (9)

This is a general morphology-dependent bound: local averaged guard runs give only one axis's guard-count contribution, and all the other axes require separate eligible run choices. Its coefficient depends on the actual erosion run density of the finite support, not its span alone. No conjectural global optimal local run shape is assumed.

The estimate is uniform on no-tiny tuples, though the B_j sets/costs were selected from a particular pack. Only b_j in its resulting right-hand side are intrinsic iid statistics.

## 3. Small-C argument for all common iid laws

Let τ=C^(1/d) and choose C→0 with the large-k limit at each fixed C, selecting near-superior laws within o(Cτ) of the envelope along arbitrarily large k. The previous correlated-run lower ensures
  (C−E p)/C=O(τ)
for these laws (with constant depending only on fixed d,S), since even the isolated-run ℓ=1 construction has deficit coefficient at most |S|. Set e=√τ. Equation (4) gives
  E(p−p')/C=O(τ/e)=O(√τ)→0,
so
  E p'/C→1.                                      (10)
Here p,p' both lie in [0,C] by (2), and the removal is controlled in expectation even on tuples with unusually high deficit.

For d≥3, the previously proved physical two-tiny exclusion gives p=o_k(1) whenever at least two axes are tiny. At large k relative C, the probability of this event is O(τ) using the near-leading deficit. Independence of three minimum-gap draws and the conditional-square argument then give probability O(√τ) of any tiny axis. This argument applies to the present kernel directly because actual guard widths are ≥original δ_j and their spans ≤original diameters. Hence no-tiny tuples occur with probability→1.

For d=2 we use the already proved scale-band substitute. A pair with ratio δ_D/δ_Y>2k has A δ_Y/δ_D<C/2, and its fixed-D slice length argument gives p≤1/k+C/2≤3C/4 at sufficiently large k. Thus such pair probability is O(τ)→0. There is an anchor interval [δ0/(2k),2k δ0] containing 1−o(1) of the scale mass. For large k at each fixed C its multiplicative spread (2k)^2 can be covered by at most four consecutive bands of ratio ≤A/R_k=C k^(3/4), since (C k^(3/4))^4≥(2k)^2. Two draws in the same band have no tiny axis. The bands depend only on the law and k, and thus can be used for iid events even if intrinsic volume deficits correlate with scale.

Let κ=ρ(S)^(-(d−1)/d). Suppose for some fixed η>0 the marginal event b≤(κ−η)τ retained a positive probability along a small-C sequence. In d≥3 the event that all d iid statistics are this low then also has positive probability, and intersecting it with no-tiny removes only o(1). In d2 almost all such low mass lies in the four scale bands, so one band has positive marginal low mass; both independent draws from that same subevent have positive probability and no tiny axis. In either case we obtain a positive-probability set of tuples on which all b_j≤(κ−η)τ and (9) holds.

Choose k sufficiently large at each C that ε_k→0 (all limits are in the envelope order), and recall e=√τ→0. On these tuples,
  p'/C ≤ (1+o(1)) ρ(S)^(d−1) (κ−η)^d <1−constant(η)
for all sufficiently small C. This contradicts (10), since p'≤C globally. Hence for every η>0,
  Pr(b≤(κ−η)τ)→0.
With probability tending to one all d statistics exceed (κ−η)τ. The exact *original* width cap (2) now yields
  [C−E p]/(Cτ) ≥ E[min_j b_j]/τ
                 ≥ (κ−η)(1−o(1)).
Letting η↓0 proves (0) along all near-superior sequences, so for the unrestricted superior envelope.

The finite errors in the proof can always be made sufficiently small by choosing arbitrarily large k at each fixed C, as required for the inferior/superior asymptotic definition. We make no assertion for unrelated simultaneous limits with the support or kernel weights changing. In particular w_min is fixed positive throughout each C-limit, and e/w_min→0.

## 4. Contiguous support and comparison with the previous lower

For contiguous support S={0,...,q−1}, an original consecutive run of B of length L≥q contributes exactly one erosion J run of length L−q+1, and smaller B runs contribute none. Thus R(B⊖S)≤|B|/q, with equality for B one interval of length q. Hence ρ(S)=1/q. Substituting this in (0) gives the new lower inequality of (1). The earlier periodic equal-run construction with ℓ adjacent guards in each local cluster has exactly q+ℓ−1 required narrow original gaps, and a true correlated d-fold local pack of ℓ disjoint diagonal intervals. The tuple-reserved global code therefore gives the second-order deficit upper (q+ℓ−1)/ℓ^(1/d) for every positive integer ℓ. Its optimal asymptotic for large q is
  d(q−1)^((d−1)/d)/(d−1)^((d−1)/d).
Together with the new converse this proves the sharp support-span order in (1). The actual coefficient could lie between these bounds; equal-run periodic resource patterns may or may not be globally optimal.

Compared with sparse supports, this theorem identifies a real difference: if support offsets all lie in a nontrivial common residue modulus, the already proved exact coefficient stays one regardless of support span, while fully contiguous support has a coefficient growing at least q^((d−1)/d). Thus the number of filled consecutive taps, not merely their span, qualitatively governs the small-C response. This does not establish a monotonic relation for arbitrary supports, where gaps in the support can interfere with the contiguous-run argument.

The bound agrees with the earlier Bézout/adjacency coefficient at q=2 (both give 2^((d−1)/d)), and strengthens it for q>2. It is a lower bound on deficit, not an upper construction or a claimed exact q exponent for simultaneous q,k,C.

## 5. General support arithmetic and comparison

The invariant ρ is positive, since B=S has at least guard start 0 and finite positive size. It is ≤1 since R(B⊖S)≤|B⊖S|≤|B|. For support lying in a nontrivial common residue modulus h≥2, take B to consist of a long finite sequence of multiples of h. Its erosion is contained in those multiples (since 0∈S), and contains all except a fixed number of boundary indices, so each is isolated and the ratio tends to one. A singleton also has ρ=1.

For gcd-one support, any Bézout representation of length L gives for J=B⊖S the bound R(J)=|J|−|J∩(J+1)|≤L(|B|−|J|), by the same symmetric-difference argument of the previous arithmetic dichotomy using J+S⊂B. Also R(J)≤|J|. Optimizing these bounds yields ρ≤L/(L+1)<1. Thus ρ sees the same arithmetic dichotomy; for contiguous support it sees the exact length q. The prior product-cell bound may be stronger for some supports, so both independent lower deficit bounds apply.

## 6. Exact finite automaton computation of ρ(S)

Let Q=1+max S be the span, not necessarily the tap count. Encode finite B⊂Z by its indicator bits b_j, zero outside a bounded interval. Write j_i=AND_{s∈S} b_(i+s). Then R(B⊖S)=Σ_i j_i(1−j_(i−1)). A run birth depends on exactly the Q+1-bit window b_(i−1),...,b_(i+Q−1). Construct the directed binary de Bruijn graph on all Q-bit states, with an edge deleting the first bit and appending z∈{0,1}. For each edge's Q+1-bit word assign numerator a=j_i(1−j_(i−1)) and denominator b=z, both in {0,1}. Every finite zero-padded B corresponds to a closed walk from allzero to itself, whose total numerator is exactly the number of erosion run births, and whose denominator is |B|: each bit is appended once and omitted leading/trailing zero windows contribute nothing.

Decompose any such walk into directed simple cycles. A cycle of denominator zero appends only zero bits, hence is the allzero self-loop and has numerator zero. The ratio of a positive-denominator closed walk is the denominator-weighted mean of its positive-denominator cycle ratios, so does not exceed the maximal simple cycle ratio. Conversely the graph is strongly connected (appending Q desired bits reaches any state). Go from allzero to a maximizing cycle, repeat it m times, and return to allzero. The fixed connectors contribute O(1) to both weights. The finite-set ratios tend to the cycle ratio. Thus ρ(S) is precisely this maximum simple directed cycle ratio. It is rational with denominator at most 2^Q (simple cycle length), and a periodic word certificate is furnished by any maximizing positive-denominator cycle. The numerator≤denominator of any cycle follows either from the finite-set density bound and the repetition/connector argument or directly because run births imply currently occupied tapped sites.

For a direct exact algorithm, at a test ratio a/b assign signed integer edge weight b·numerator−a·denominator. There is a positive directed cycle iff some ratio exceeds a/b. Initialize longest-path potentials at zero at every vertex and perform synchronous Bellman–Ford relaxation: an improvement at the vertex-count-th step detects a positive cycle, since in its absence every walk can lose nonpositive repeated cycles to obtain a simple path of no smaller weight. Binary search the finite rational candidates in [0,1] with denominator ≤2^Q for the smallest with no positive cycle. It equals ρ. At the optimum the converged potential gives tight directed edges dist[v]=dist[u]+weight; a zero-total maximizing cycle consists of tight edges (sum the nonnegative slacks). Recover a positive-denominator cycle by finding a tight directed path returning from the endpoint to the start of a tight edge with positive denominator, as implemented in the checker. The repeated periodic bit word is the exact rational witness. This is an explicit finite algorithm; it does not claim polynomial complexity in Q itself (the graph has 2^Q vertices).

The exact morphological cycle optimum is a certificate for the run-density upper, not automatically a sharp physical lower: the optimal word's number of eligible runs may exceed independently adjustable broad variables. Nothing here asserts it is realizable by the earlier equal-run controllable phase construction.

## 7. Independent native controls

The standard-library checker constructs real rational contiguous and holey-support stocks, enumerates their actual averaged guard windows and a maximal disjoint full pack, computes exact width-excess deletion, the union B_j of all retained tapped indices, the actual erosion and consecutive potential-guard runs, verifies per-run span lengths and the global run-tuple inequality (8), and verifies (9) when no-tiny holds. It includes arbitrary unequal positive rational weights and widely varying scales, plus independent exact rational cycle ratios and maximizing periodic words on finite support banks. These finite controls do not assume equality in the proved upper or replace the analytic iid limit argument.
