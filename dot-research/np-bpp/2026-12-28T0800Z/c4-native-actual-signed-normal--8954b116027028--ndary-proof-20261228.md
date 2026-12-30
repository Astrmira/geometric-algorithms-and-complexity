# Actual signed normal entropy: all-phase overlap pinning, queried-rank budget and strict sparse-difference boundary

Date: 2026-12-28. C4, native B2. This extends the preceding C4 signed mass/self-shift TV monotone conditioning note (13,651 bytes) by a **different** monotone quantity that gives a phase-independent strict progress certificate from measured weighted overlap, even when sign cancellation is zero. Previous C3 approximate stabilizer/support-collision acquisition and B4 signed objective aggregation are credited as separate ingredients. No general overlap guarantee, no new raw stock or same-stock tuning.

## 1. Setup and unnormalized entropy

Use the actual nonempty odd affine chart, exact physical selected count
  W(t)=C₀−(1/2)Σ_{s≠0} c_s χ_s(t),
as in the preceding note. Each signed coefficient c_s is an integer obtained by adding actual physical material offsets on the same normal. All zero coefficients and the constant class are removed. Write w_s=|c_s|, C=Σ w_s≤N, μ=w/C when C>0. Extend by zero to every other normal (including zero), and write κ(h)=1−TV(μ,τ_hμ)=Σ_s min(μ(s),μ(s+h)) for the overlap of the probability with a nonzero shift. A genuine physical material normal with canceled signed coefficient may be absent from supp μ.

For a nonnegative weight vector w with total C>0 define
  J(w)= C H₂(μ) = C log₂ C−Σ_s w_s log₂ w_s,
with 0 log 0=0, and J(0)=0. Then 0≤J≤N log₂ N. It is coordinatewise nondecreasing on nonnegative vectors: for a positive coordinate w_i the derivative is log₂(C/w_i)≥0, and continuity provides zero-coordinate and zero-total cases. Equivalently, increasing a coordinate cannot decrease the total weighted entropy. This property is for *unnormalized* entropy; ordinary normalized Shannon entropy need not be monotone under removal of signed-canceled mass.

Given any actual affine phase on a normal subspace P, quotient normals by π:V→V/P and first sum their absolute masses into
  v_y=Σ_{s:π(s)=y} w_s.
This vector has total C and includes the zero class. In the new chart, using any feasible origin t₀ for the phase, the new nonconstant absolute weights are
  w'_y=|Σ_{s:π(s)=y} c_s χ_s(t₀)|   (y≠0),    w'_0=0.
By the triangle inequality w'≤v pointwise. Thus J(w')≤J(v), with no dependence on which phase was selected. Coarsening by grouping normal labels cannot increase J(v) above J(w). The exact unconditional decrease bound is
  J(w)−J(w') ≥ J(w)−J(v)
     = Σ_y Σ_{s:π(s)=y} w_s log₂(v_y/w_s)
     = C[H₂(μ)−H₂(π_*μ)].
Call the right side L(P). This is an actual normal dictionary quantity depending only on P, not on any particular phase. In the case C'=0 the same bound holds. Further necessary affine closure can only decrease J.

## 2. Exact all-phase progress from one actual difference

Take any nonzero h∈V, and P=span{h}. The fibers are unordered pairs {s,s+h} with potential zero weights. For one pair with a,b≥0 and a+b>0 the exact loss of J under merging is
  (a+b) h₂(a/(a+b)),
where h₂ is binary entropy. Its lower bound 2 min(a,b) follows from concavity of binary entropy and the straight lines between (0,0),(1/2,1),(1,0). Summing over unordered pairs gives
  L(span{h}) ≥ 2Σ_pairs min(w_s,w_{s+h}) = C κ(h).
Consequently both actual phases h(t)=0,1, including either phase with *no signed cancellation whatsoever*, satisfy
  J(w') ≤ J(w)−C κ(h).
This is the main theorem. It is not merely the decrease of total signed mass: merging support labels without mass loss can also remove substantial unnormalized entropy.

Any nonzero direction with κ(h)>0 appears as the difference s+s' of two support labels. Therefore a scan of at most N² pair differences can find the best overlap, exactly by integer weights. The affine equation h(t)=a is an exact coordinate/alias query on actual physical material reads whenever h is such a pair difference, with its original offsets inserted. Since h≠0 on the current homogeneous chart, both phases are attainable *on that chart*. The true exact target, if present, belongs to one of them. One may immediately apply other verified necessary row and affine closures in each phase. This preserves target completeness and cannot increase J.

This theorem is applicable even if h has canceled signed coefficient, or is not itself a physical material normal. Only the pair difference and the valid actual phase equation matter.

## 3. Fixed-gap legal near search under a measured overlap condition

Recall from the preceding C4 note: an actual odd word has 3W=N+2Q, where Q counts its genuine three-selected rows. For a chart containing an exact target, if C≤εN/3, uniform conditional expectation produces an actual odd word with W≤N/3+C/2, and deleting excess selected physical bits gives legal parity defect D≤3C/2≤εN/2. If mean self-shift TV e(μ)≤ε/6, the low-rank entropy span theorem followed by phase enumeration and conditional expectation likewise gives D≤3eC≤εN/2. The chart's signed-support span may also be enumerated directly if its *measured* rank is O(log N) (or O(log² N) for QP), irrespective of the total free chart dimension. Characters on this span determine all W; arbitrary remaining affine coordinates may be backfilled exactly. Constant C=0 is handled directly. The native legal trim here assumes N divisible by three, as in the native exact promise. Every physical output is actually verified. No legal word with D<εN exists under the promised NO; a near witness alone need not certify exact existence outside the promise.

At every unresolved chart suppose the mechanical overlap search finds κ(h)≥β for a specified 0<β≤1. Branch on that direction and recompute actual coefficients. If it does not find one and no other independently proved stop applies, return UNKNOWN. Every unresolved parent has C>εN/3, so every queried branch loses more than β εN/3 of J. Initially J≤N log₂ N. The maximum number of such queries on any path is at most
  3 log₂ N/(βε),
including the final query followed by a stopped or inconsistent child (the latter's feasible affine phase before further closure already has the measured entropy drop). Consequently an actually completed certified search has at most 2^{O(log N/(βε))} nodes times polynomial work. For fixed ε, this is polynomial if β is a fixed constant and QP if β^{-1}=O(log N). Zero overlap is NOT a progress witness. This is stronger than requiring separate minimum signed-cancellation scores in each phase. It is still only a conditional algorithm; no assertion every unresolved chart has a direction satisfying the overlap threshold.

The algorithm need not evaluate or approximate logarithms at all for the single-shift criterion: check Cκ(h) by integer weights and compare to the specified rational threshold. Entropy is solely an analytic accounting quantity.

A batch extension: for any mechanically proposed P of rank k≥1, if one verifies L(P)≥β C k, then querying all its 2^k affine phases yields the same bound 3 log₂ N/(βε) on the **sum of queried ranks** along each path, not just the number of batch steps. Indeed every phase has the L(P) lower bound before further necessary closure. The full search tree can be expanded into binary phase choices, with that bound on total depth. P may be generated by actual difference/normal labels, with independent generators chosen by Gaussian elimination. All actual phase branches must be included. To check the entropy score exactly when β=a/b with polynomial-sized integer denominator (including the usual constant and inverse-polylog thresholds), observe
  L(P) = log₂[ ( Π_{y:v_y>0} v_y^{v_y} ) / ( Π_{s:w_s>0} w_s^{w_s} ) ].
Raise both sides' positive products to integer b and compare to 2^{a C k} times the denominator product. Total bit complexity polynomial in N, b, a, k (for bounded or polynomial-sized a,b), since all exponents are actual integer weights at most N. No arbitrary exact irrational-comparison oracle is presumed. This is only a measured batch criterion, not a guarantee of any particular subspace.

## 4. Actual cubic row-incidence sufficient overlap

This is an optional mechanical certificate for overlap that never substitutes unsigned occurrence frequencies for signed weights. For each nonzero normal s, choose w_s actual physical materials with that normal and the majority affine offset sign (i.e. the unmatched excess after pairing opposite offsets). There are precisely enough such materials because c_s is the signed excess. Mark these materials, ignoring all zero normals. A material used as a sign representative still has exactly three actual physical row incidences.

Fix nonzero h. Count R_h actual rows with three distinct nonzero normals h,s,t, where both materials carrying s,t are marked. By the true odd row's normal relation, s+t=h. For fixed h, the unordered distinct pairs {s,s+h} are disjoint across all such labels. For any fixed pair the number of counted rows is at most 3 min(w_s,w_{s+h}), because each requires one marked material of each label and each marked material has at most three incidences. Summing yields
  R_h ≤ 3 Σ_unordered_pairs min(w_s,w_{s+h}) = (3/2) C κ(h).
Therefore κ(h)≥2R_h/(3C). If a specified actual chart has many such rows with a single normal h, the entropy query criterion holds in both phases. This includes h with signed coefficient zero, provided the other two materials are marked. For the unconditioned allones-origin chart, all nonzero-normal physical materials have the same offset and survive sign accounting, so rank-two rows directly supply this certificate. Rows containing a zero normal or repeated labels are deliberately excluded: they need not produce any nonconstant overlap. Further conditioning may reduce the surviving bank, so this check must be repeated on each unresolved chart. No promise of a frequent rank-two normal (or an optimal marking) is asserted.

## 5. Strict actual sparse-difference boundary, from the existing signed Hadamard carrier

Use the already frozen C4 spectral-tail/Hadamard actual signed positive proper cubic carrier, whose physical N=21(m²+2m+3), true canonical odd chart on m independent left and m independent right bits, actual force/complement and occurrence-cloud rows, physical W=N/3+2Q_log, and exact signed coefficient formula were proved in that note. The root independently replayed m=4,8,16. We neither generate another inventory nor change parameters. The following is a new analytic method boundary on the *same* already verified canonical chart, not a hardness result.

Let e₁,…,e_m and f₁,…,f_m be the actual core normal basis. The nonzero signed objective support is contained in
  S₁={e_i,f_j},       S₂={e_i+f_j}.
Every cross normal in S₂ has absolute weight exactly 1. Singleton weights are at most m (some vanish), and at least one singleton is present. Thus m²≤C≤3m² and the signed-support span has rank 2m: cross labels span the even-coordinate-sum hyperplane and a singleton supplies the remaining direction.

For every nonzero h, bound Σ_s min(w_s,w_{s+h}) by its four contributions for s,s+h in S₁ or S₂.
* Singleton-singleton: there are at most two ordered pairs for a nonzero difference of two distinct unit vectors, each with min weight ≤m; contribution ≤2m.
* Singleton-cross: at most 2m singleton candidates, each min weight≤1; contribution ≤2m. Cross-singleton similarly.
* Cross-cross: if h is a difference of two distinct cross labels, either their left coordinate agrees (so two right indices change) or their right agrees (two left indices change), or both change. The first two cases allow at most 2m ordered pairs; the last allows at most four; all other h have none. Thus contribution ≤2m for m≥2.
Consequently κ(h)≤8m/C≤8/m, uniformly over *all* h≠0, not only physical labels. Hence e(μ)≥1−8/m. For a sufficiently small fixed positive ε and growing m, C/N≥m²/[21(m²+2m+3)] is bounded away from zero, e is near one and the support rank is linear in m. Neither small signed mass, small mean TV nor low support rank stops the chart. The measured all-phase single-shift criterion with constant or inverse-polylog β fails at this chart. This is true even though the prior actual spectral-tail method succeeds with D=6 and the logical source has an easy exact word.

There is also a low-rank batch boundary. Let P be **any** rank-k original normal subspace. Every support-pair difference has ambient coordinate weight ≤4. By restricting to an information set of k coordinate positions on which P injects, the number of its distinct nonzero vectors with weight≤4 is at most
  T_k=Σ_{j=1}^4 binom(k,j)
(with binom(k,j)=0 for j>k). Each support-pair collision in a quotient by P has such a difference.

For each quotient coset containing positive weights choose one largest weight a and let B be the sum of all other weights in the coset. Its entropy loss is at most
  a log₂(1+B/a)+Σ_other w log₂(v/w)
  ≤ B/ln 2 + B log₂ C,
because original positive weights are integers at least 1 and v≤C. Also B is at most the sum of min(w_s,w_t) over all distinct unordered pairs in this coset (count just the pairs with the chosen largest weight). Summing cosets and grouping the pairs by their distinct nonzero difference h∈P, we obtain the honest global upper
  L(P)/C ≤ (log₂ C+1/ln 2) (1/2) Σ_{h∈P\{0}} κ(h)
          ≤ 4 T_k (log₂ C+1/ln 2)/m.
For k=polylog(N), this tends to zero, even though k may be larger than one. In particular no such initial rank-k batch provides a constant or inverse-polylog entropy gain *per queried rank* on this carrier. The calculation is about the analytic phase-independent pre-cancellation score L(P), not the exact total J drop of every phase.

For completeness the actual signed mass loss α(P,phase) is also small for these low-rank batches uniformly over phase. For a nonzero quotient coset the cancellation 2 min(M⁺,M⁻) is at most twice the sum of min weights over its unordered opposite-sign pairs: each weight on the smaller-total side can contribute its full weight when summed against all weights on the larger-total side. Grouping by differences gives
  α ≤ μ(P)+Σ_{h∈P\{0}} κ(h).
There are at most k singleton and at most k+binom(k,2) cross labels in P by the same information-set argument. Hence μ(P)≤[km+k+binom(k,2)]/m². Together with T_k·8/m this is o(1) for polylogarithmic k. Thus the alternative signed-cancellation branch certificate also cannot promise large initial drops on this canonical chart for such batches. A chart can have a small mass/entropy score gain and still be easy by other verified mechanisms.

The quantitative boundary is on these particular measured overlap and batch certificates, not on all affine pin strategies, other chart choices, or NP algorithms. The existing carrier has no general hardness significance. A bounded-rank sequence of special alternative operations could still expose substantial overlap, and actual necessary solutions can be obtained by its prior spectral or elementary source method. No unverified high-girth conclusion is needed for this obstruction; optional accepted exact-repeated lifts simply scale weights with their already proved actual chart projection.

## 6. Main remaining question

The new accounting gives an all-phase progress guarantee from a genuinely structural measured weighted overlap; it does not require any cancellation in the selected phase. The raw row-incidence sufficient condition explains how real repeated normal geometry can certify it. The Hadamard carrier shows explicitly why some broad rule beyond raw overlap and entropy is needed, including beyond small-rank block entropy queries. The general problem is to acquire productive nonlinear recourse or a different certified objective/low-rank chart when the weighted signed support is sparse under every difference. Universal NP⊆BPTIME(n^{O(log n)}) and NP⊆BPP remain unproved.
