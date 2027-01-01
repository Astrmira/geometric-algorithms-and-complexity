# Arbitrary-arity physical sum-window packing: finite bound, computable iid variational law, and heterogeneity

This is a stand-alone generalization of the physical C4 conic interval-sum model, not an assertion that arbitrary d-contact ellipsoid palettes in higher ambient dimension equal this additive problem.

For an integer d≥1 and each axis j=1,...,d, take a strictly increasing finite real motif U_j=(x^(j)_0,...,x^(j)_(k_j−1)). Its physical guard intervals at interior sites i=1,...,k_j−2 are
  W^(j)_i=(x^(j)_(i−1)+x^(j)_i, x^(j)_i+x^(j)_(i+1)).
These are consecutive open intervals with common breakpoints at the adjacent-pair sums; widths are g^(j)_(i−1)+g^(j)_i for positive successive site gaps g. A d-axis request I=(i_1,...,i_d) corresponds to the real open Minkowski sum W_I=W^(1)_(i_1)+...+W^(d)_(i_d). Let b_d(U_1,...,U_d) be the maximum number of pairwise-disjoint such windows. This is the real-line packing number, also the finite open interval piercing number; the latter equivalence follows by the usual earliest-upper-end greedy selection choosing hits sufficiently close inside chosen right endpoints, preserving all intersections on a finite stock. Only disjoint packing is needed below.

**Theorem A (all arities, physical finite stock).** For d≥3 and m_j=k_j−2≥2 on every axis,
  b_d ≤ [2/(11·3^(d−2))] ∏_(j=1)^d (m_j+2) − 1.    (1)
For d=2, the latest exact potential implies b_2≤(2/11)(m_1+2)(m_2+2)−1 except the 2-by-2 main-diagonal matching with b_2=2. (This slightly stronger finite constant is an immediate inspection of that verified table; its main theorem had allowed the general constant −8/11.)

**Theorem B (ordered iid motif coefficient).** For d,k let
  G_d(k) = sup_π k^(−d) E_(U_1,...,U_d iid π) b_d(U_1,...,U_d),
where π ranges over finite probability distributions on strictly increasing k-site motifs. The limit Γ_d=lim_(k→∞) G_d(k) exists, equals sup_k G_d(k), is a computable real, and for every k≥3 satisfies
  G_d(k) ≤ Γ_d ≤ [k/(k−2)]^d G_d(k).                (2)
Moreover Γ_1=1 and for all d≥2,
  1/(2·3^(d−1)) ≤ Γ_d ≤ 2/(11·3^(d−2)).             (3)
For d=2 the earlier complete conic motif law identifies Γ_2=2C: the factor two is the conversion from ordered cross motif pairs here to unordered physical pair-palette terms in that theorem. No corresponding higher-dimensional ellipsoid identification is assumed.

**Theorem C (heterogeneity is not innocuous).** For the separately defined heterogeneous ordered coefficient Λ_d=limsup_k sup_(π_1,...,π_d) k^(−d) E_(independent U_j∼π_j) b_d(U_1,...,U_d), the five-row physical strip of the preceding theorem implies
  Λ_2 ≥ 6/35 > 1/6.
This already holds for deterministic equal-size motifs along an infinite subsequence. It does not establish Λ_2>Γ_2 with currently proved bounds, nor refute a proposed Γ_2=1/6: the iid restriction matters.

The coefficient identification and proof of existence in Theorem B are new general-arity versions of the two-axis motif framework. An exact all-arity law is a separate conjecture, not part of these theorems.

## 1. Sharper pair finite endpoint from the existing verified potential

The prior full thin-strip four-flag certificate for d=2 used X=A−55(A/5−1−P), with size quotient c(m), c(n) exact through seven and parity thereafter, and a four-bit guaranteed blocked-side mask. The verified rational potential V bounds X for every physical stock state. Inspection of the exact supplied 643 table entries shows that among the 580 states having both dimension categories ≥2 and excluding (2,2,15), the maximum is zero. The single exceptional state (2,2,15) has V=5. Hence for every physical stock with both dimensions ≥2 not in that exceptional state,
  P ≤ (2/11)A−1.
At the exceptional state both dimensions are exactly two; by local conflicts a pack has at most two cells, and if two they must be the main diagonal, with their intervals touching at a shared endpoint. (A stock with fewer than two cells satisfies the same strengthened bound anyway.) This checks the d=2 assertion everywhere. The present native checker reads the exact identical potential file, verifies its published byte hash and these state maxima. The predecessor's full transition replay remains the proof that the table bounds X, and is cited as a dependency, not silently replaced by merely inspecting its values.

## 2. Arbitrary-dimensional width-debt separator

In any nonempty contiguous index box I_1×...×I_d of a disjoint selected family, let r_(j,i) be the number of selected requests in its slice at index i of axis j. Every selected window of this box lies inside the interval with lower endpoint the sum of all the box's lower axis breakpoints and upper endpoint the sum of all its upper axis breakpoints. Their lengths are additive because they are pairwise-disjoint open intervals. Summing them gives
  Σ_(j=1)^d Σ_(i∈I_j) (r_(j,i)−1) a^(j)_i ≤ 0,      (4)
where a^(j)_i=g^(j)_(i−1)+g^(j)_i. The right upper length is precisely Σ_jΣ_i a^(j)_i; no product of physical widths appears in this length accounting.

For one axis I_j={p,...,q}, the corresponding exact gap-basis coefficients in (4) are
  r_(j,p)−1,  r_(j,i)+r_(j,i+1)−2 (p≤i<q),  r_(j,q)−1.
All gaps are strictly positive. If all coefficients across all axes are nonnegative, they must all vanish. Along each axis its boundary count is one and the internal recurrences imply every slice count is exactly one. Hence the selected set is a matching in the full Cartesian d-box: all side lengths are equal to its number of selected cells. In particular if the box has both/each dimensions at least two, the matching size t≥2.

Otherwise some coefficient is negative, revealing either an empty outer boundary slice or two consecutive slices in some axis carrying at most one selected request in their union, i.e. a guillotine separator of that literal box. This argument does not depend on arity; it is valid on every contiguous restriction. Selected slices are counted with multiplicity one per original tuple, so no pair-only graph assumption is involved.

## 3. Exact d-dimensional induction and the extra positive-width effect

Write
  α_d = 2/(11·3^(d−2)),   V_d(m)=α_d ∏_j(m_j+2)−1.
We prove (1) by induction on d≥3 and on the sum of side lengths within a fixed dimension. Start with all side lengths ≥2, and whenever one dimension becomes 0 or 1 stop at that rectangle; the remaining d−1 lengths therefore stay ≥2 throughout these terminal cases.

Empty-axis terminal: no request is present. Its padded volume is at least 2·4^(d−1), and α_d times this volume exceeds one already at d=3 and grows by factor 4/3 per further d. Hence 0≤V_d.

One-axis terminal: fixing that axis's one physical guard interval translates and expands every projected (d−1)-axis window by the same strictly positive width. The original selected tuples project injectively because the suppressed coordinate has only one value. If two projected open windows overlap *or touch with one upper endpoint equal to the other's lower endpoint*, their expanded windows necessarily overlap: write the common extra interval as (u,v) with v>u; equal endpoints become a strict overlap of length (v−u) around the shifted wall, and preexisting overlap remains. Therefore the projected selected family is a valid disjoint pack, with touching furthermore forbidden.

For d>3, induction in arity bounds its size by
  α_(d−1) ∏_(other j)(m_j+2)−1
  = α_d·3 ∏_(other j)(m_j+2)−1
  = V_d(m)
because the suppressed dimension has padded size three. For d=3 use the sharpened pair finite theorem of §1. The only possible pair exception is a 2-by-2 main-diagonal matching of two touching intervals; it is specifically forbidden by the positive expansion just explained. Thus its projected size is at most one, which is at most α_3·3·4²−1=21/11. All other pair projections obey the strengthened pair bound directly. This is the genuine positive-width mechanism that removes the only exceptional finite state; simply projecting disjointness would not suffice for that case.

If all width-debt coefficients are nonnegative, the matching of size t has every side length t. For d=3 and t≥2,
  α_3(t+2)^3−1−t ≥0:
at t=2 its value is 29/33 and it increases on t≥2 by the elementary cubic derivative (or integer differences). For d>3 the volume term grows by factor (t+2)/3>1 per additional dimension, so the bound holds as well.

If an outer boundary slice is empty, remove it. All requests remain in a smaller box, and V_d is nondecreasing in each side length, giving the conclusion by induction. If two adjacent slices carry at most one selected request, remove those slices and split into the two remaining smaller contiguous boxes, allowing an empty child. Their padded volumes sum **exactly** to the parent's because the cut axis child lengths m′,m″ satisfy m′+m″=m−2 and hence (m′+2)+(m″+2)=m+2, with all other factors unchanged. Writing b≤1 for the separator's request count, the inductive accounting is
  P≤V_d(child1)+V_d(child2)+b
   ≤α_d∏(m_j+2)−2+1 = V_d(parent).
These are all cases; induction proves (1). Notice that the box-volume bookkeeping is purely in index dimensions, distinct from the real-length argument (4).

## 4. Existence of the ordered iid variational coefficient

Define G_d(k) as in the theorem. We first prove the limit exists and equals sup_k G_d(k). Fix k and a finite distribution π on k-site motifs whose objective is within any chosen tolerance of G_d(k). By translation each motif begins at zero, and because this support is finite all are contained in [0,D] for some finite D>0.

For a desired large motif length N, write N=qk+s with 0≤s<k. Choose a positive integer r≥d of auxiliary labels. For label ℓ place q contiguous k-site blocks at centers t R_ℓ, t=0,...,q−1, independently drawing each block motif from π. Pick R_1≫dD and successively hugely increasing R_ℓ with ratio >100dq (for finite q,r); simple powers suffice. Append the s leftover sites far to the right beyond the last block. This defines a finite distribution on N-site motifs by drawing label uniformly and drawing its q submotifs iid. The block boundaries and padding are true stock sites; every interior site's immediate neighbors within its own k-block are unaltered by other blocks or leftover sites.

Draw d independent N-site motifs from that distribution. Conditional on distinct labels, for each d-tuple of block indices translate the local b_d pack of those drawn submotifs by the sum of twice the block centers. Different block-index tuples have different sum centers: at the largest label where their block indices differ, its term dominates the sum of all smaller-label differences by superincreasing R_ℓ. This gap can be made >4dD uniformly in all block-index tuples, so their full local real window ranges are pairwise disjoint. Hence for each distinct-label draw the true large-motif pack is at least the sum of the local packs over all q^d block-index tuples. The chosen interior tuples uniquely identify the blocks, and no request is double-counted.

In expectation, the local d submotifs for each such tuple are independent π samples (because the d big motifs were independent and labels distinct), so linearity gives
  G_d(N) ≥ Pr(all labels distinct) · (q k/N)^d · [objective of π].
First take N→∞ at fixed r,k, then r→∞, then let the objective tolerance tend to zero. This shows liminf_N G_d(N)≥G_d(k) for every k. The reversed limsup≤sup_k G_d(k) is tautological. Consequently the limit Γ_d exists and equals that supremum. All normalizations here are by ordered d independent samples; no unordered d! factor enters.

For the upper finite approximation in (2), fix k≥3 and partition the **interior request indices** of an arbitrary N-site motif into consecutive cores of exactly k−2, except fewer than k−2 residual indices. Pad each full core by its actual immediate site on either side; this gives a k-site local motif and its interior guard windows are literally the original ones. Across d independently sampled motifs of any finite distribution on N-site arrays, any actual disjoint selected family splits by the d core indices, plus tuples involving a residual index in at least one axis. The latter number is at most d(k−3)(N−2)^(d−1). For every combination of d full cores the selected restriction is a valid pack on their k-site motifs. A uniformly sampled full core of one sampled large motif has some finite distribution π′. Because the d large motifs are independent and the core choices independently uniform, the d local padded motifs have distribution π′^⊗d when averaging over all combinations. Thus, if each large motif has q≈N/(k−2) full cores,
  N^(−d) E b_d ≤ (qk/N)^d G_d(k) + O_d(k/N).
The estimate is uniform in the original finite distribution. First supremize it then take N→∞ to obtain Γ_d≤[k/(k−2)]^d G_d(k). The earlier replication gave the other bound in (2). No independence of different cores *within* one large motif is needed; only the d input motifs are independent.

## 5. Computability without assumptions on metric separation

For fixed d,k and tolerance, it suffices to optimize over empirical distributions of r equally weighted motifs. To see this, sample r independent motifs from any candidate finite π and form their empirical distribution. For d independently sampled labels uniform on those r indices, the terms whose labels are distinct have, in expectation over the original r draws, exactly the original π^⊗d objective. The other terms are nonnegative. The probability of distinct labels is at least 1−d(d−1)/(2r) by the elementary pair-collision bound. Therefore some empirical distribution attains at least this factor times the original objective. Since 0≤G_d(k)≤1, this gives uniform additive error ≤d(d−1)/(2r).

For fixed r,d,k, each possible interval endpoint on each of the r^d ordered motif selections is a rational integer linear form in the unknown coordinates of the r motifs. The objective for equal weights is determined exactly by the finite collection of endpoint weak orders (including equality). Enumerate all sign patterns of their differences, with the strict increasing coordinate constraints, and decide each pattern's feasibility by exact rational linear-inequality elimination, allowing strict and weak equalities. Rational feasibility suffices because a nonempty real relatively open cell of a rational polyhedral arrangement has rational points (choose a rational basis for its affine hull and approximate strict inequalities inside it). On each resulting pattern all interval pack cardinalities are fixed and computable by greedy, so the normalized objective is a rational value and one maximizes over finitely many feasible patterns. This is a deliberately inefficient but fully effective procedure. Combining the support truncation with the explicit multiplicative approximation (2) yields a computable real Γ_d to any prescribed tolerance: choose k so [(k/(k−2))^d−1] is small, then r so the collision error is small. No quantitative gap-separation assumption is introduced.

## 6. Hierarchical d-distinct-type lower bound

For fixed d≥2 and m≥2 set k=3m. For each finite type j=1,...,r choose δ_j=(100d)^(−j) and R_j=(100dk)^j. Its motif has the m successive triples
  (tR_j, tR_j+δ_j, tR_j+2δ_j),   t=0,...,m−1.
Take any d distinct types and order their indices j_1<...<j_d. For the broad axis j_1 choose every other interior site starting at index1, i.e. floor((k−1)/2) guards. The gap between consecutive selected broad guard windows is x_(i+2)−x_i≥2δ_(j_1), since all positive gaps in that motif are at least δ_(j_1). On every other axis j_l>j_1 select the middle site of each of its m triples: its narrow guard window has width 2δ_(j_l) and center 2tR_(j_l)+2δ_(j_l) in the double-coordinate convention.

For any fixed choices of narrow triples the total extra width is 2Σ_(l>1)δ_(j_l)<δ_(j_1) by the geometric sequence choice. Hence adding these narrow intervals to all chosen broad ones preserves their strict disjointness. Across distinct tuples of narrow triple indices, their centers' difference is dominated by the largest indexed scale R where the indices differ: the magnitude is at least 2R_l−2(m−1)Σ_(smaller)R_j ≥R_l, by the chosen ratio ≥100dk. This is at least R_(j_1+1), much larger than the entire range of all broad windows (≤2(m−1)R_(j_1)+4δ_(j_1)) plus the tiny added widths. So all combinations of broad requests and distinct narrow-index tuples remain mutually disjoint. This is a direct physical construction with all positive gaps, not a combinatorial assignment lacking real intervals.

Therefore every distinct-type d-tuple has pack size at least
  floor((k−1)/2) · m^(d−1).
For π uniform on the r types, the probability all d labels distinct is (r)_d/r^d→1. At fixed d,m first take r→∞ (the supremum ranges over finite but arbitrarily large supports), then m→∞. The density tends to
  (1/2)(1/3)^(d−1).
This proves the lower in (3). The upper follows from the physical finite bound (1) for k≥4 and the d=2 certificate, since all padded axis lengths are exactly k, and then taking the limit. For d=1 the k−2 consecutive open guard intervals merely share successive endpoints; all k−2 are pairwise disjoint. Thus b_1=k−2 and Γ_1=1. The every-other selection in the preceding lower is intentionally only for d≥2, where adding positive narrow widths would turn touching adjacent broad intervals into overlap.

## 7. Heterogeneous equal-size lower strictly above 1/6

The earlier five-row strip provides first array pattern of seven sites with gaps (1,1,1,9,1,1). The second array uses gap period (25,1,3,1,1), and every five request columns contribute six exactly disjoint windows with masks (1,18,0,21,0); their six local open windows lie in [0,62] and the next period translates them by 62.

To make the *two input arrays equal in cardinality*, take N a multiple of seven tending to infinity. For the first array concatenate N/7 copies of the seven-site pattern, with gaps between block centers so large (e.g. center step 1000N) that the entire sum ranges of distinct blocks against the second array are disjoint. All six usable first-array gaps and five interior sites of each block are unchanged. The second array has exactly N sites with the above periodic gaps, hence floor((N−2)/5) complete usable column periods. Each block supplies 6 floor((N−2)/5) disjoint requests against the whole second array, and different block contributions are disjoint by the large center separation (the second array diameter is O(N) with fixed small constant). Altogether
  b_2 ≥ (N/7) · 6 floor((N−2)/5),
implying the normalized heterogeneous lower Λ_2≥6/35. At N=350 the exact selected count is 20,700, density 207/1225>1/6, verified by actual real interval comparisons. Thus even equal-size physical pair rectangles cannot all obey the factor-three conjectured iid bound. The finite approximation and mixture average are substantive constraints, not removable bookkeeping.

## 8. Controls and scope

The reproducible standard-library checker verifies the predecessor pair table hash and exact finite-state maxima, checks the actual touching main diagonal becoming impossible after adding a positive extra-axis guard interval, generates 150 physical random grid stocks for d=3,4,5, verifies the exact positive-gap width-debt expansions on 4500 contiguous boxes, reconstructs valid guillotine trees and checks their volume bound. It checks hierarchical d=3,4,5,6 exact lower packs of 175,875,1280,5120 real intervals, respectively. The heterogeneous equal-size construction N=350 is checked on all 20,700 requested windows with exact arithmetic. These controls support the analytic arguments; no finite test is presented as an all-d proof.

The normalization in Theorem B is *ordered iid motif tuples*, not the worst arbitrary rectangle and not directly a higher-dimensional geometric ellipsoid palette. The finite stock packing theorem (1) does not assert the lower is attained for arbitrary stocks. The separate exact-law conjecture is restricted to arities d≥2 and is not claimed proved. No external priority claim.
