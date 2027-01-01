# A1 ANN: endpoint-adapted nonuniform residual codes, with sharp iterated-log alphabet size

## Scope and result

The previous A1-ann-normal-code-extreme-precision-phase theorem showed that **equal-width** scalar normal residual quantization needs order D_h code values to keep expected fixed-k exact rereads bounded in a specified iid outside-query model. This is not a lower bound for nonuniform precision. Here we prove a much stronger constructive alternative, and an exact order lower bound in the contiguous interval-code model.

In the same flat q-dimensional mesh h, iid scalar uniform residual law and fixed k as before, let δ_h≥2σ_h>0, d_h=δ_h−σ_h, A_h=d_hσ_h/h²→∞ and h^q d_hσ_h→0. Put
      B_h=(4d_hσ_h h^q)^(2/(q+2)), ρ_h=√B_h,
      D_h=(ρ_h/h)^q=(4A_h)^(q/(q+2)).
The quantizer is allowed to know this query-conditioned scale (or a controlled range of it). It partitions the scalar normalized normal slack [0,D_h] into finitely many **contiguous ordered intervals**, with global cutpoints known by the query. It does not encode the data jointly or depend on actual residual values of other labels. A query knows all projected radii and each label's interval code, and reads individual actual residuals as needed for exact top-k.

**Theorem.** The sharp order of the smallest interval-code alphabet allowing uniformly bounded expected exact reread counts is
                            Θ(log* D_h),                  (1)
with fixed q,k and constants depending on a chosen bounded expectation target for the lower bound (the upper realizes some finite constant). Hence per-label bits can be log₂(log* D_h)+O(1) in this idealized query-scale-aware model. This is dramatically below the equal-bin alphabet Θ(D_h). The result holds for exact scores if one uses the lower-score scan, and for exact IDs alone the same order lower follows from the individual oracle indistinguishability. A simpler and much more robust practical geometric-bin construction already gives O(log D_h) code values, O(log log D_h) bits, and bounded expected reads.

This is an asymptotic statement in a mathematically specified iid continuous noise/oracle model. The small global cutpoint table is not charged per label; exact real/arithmetic cutpoint comparisons are assumed. Query-conditioned scales, independent residuals, scalar endpoint geometry and exact read semantics are crucial. This does not say arbitrary finite encoders, HNSW, joint codes, unknown query distributions, or actual production indexes have this law. The previous worst-case finite-code adversarial lower still applies outside this random model.

## 1. Exact model and tail facts from the previous proofs

Write normal slack t_i=σ_h−z_i∈[0,2σ_h] uniform iid. In the normalized coordinates
      y_i=x_i/ρ_h,   W_i=2d_h t_i/B_h,
      κ_h=B_h/(4d_h²),
the W_i are independent uniform on [0,D_h] and the actual normalized excess scores are
      S_i=||y_i||²+W_i+κ_h W_i².
The normalized projected grid has lattice density D_h because (ρ_h/h)^q=D_h. Also κ_h D_h=σ_h/d_h≤1. Let S_{k,h} be the kth true normalized score. The companion probability theorem proved the finite actual tail bound
       Pr(S_{k,h}≥t) ≤ exp(k−c t^a),   t≥1,               (2)
with a=min(q/2,1)>0 and c>0 independent of sufficiently small h, including possible large-score saturation. Briefly the expected number of successes at threshold t is bounded below by
 c' min(t^(q/2), L²/B_h to the q/2 power) min(t,d_hσ_h/B_h).
The maximal possible score is ≤qL²/B_h+8d_hσ_h/B_h, so at least one of the minima has order t^its power, and the other is ≥1. The independent Bernoulli Chernoff bound then gives (2); beyond the maximal score the probability is zero. This was proved without assuming a fast A_h divergence.

Let the nonuniform cutpoints be 0=a₀<a₁<...<a_M=D_h. If a_j≤W_i<a_{j+1}, its exact code lower normalized score is
                     ℓ_i=||y_i||²+a_j+κ_h a_j².
Use stable IDs and process lower tuples in ascending order, reading actual scores until the next lower tuple exceeds current kth exact tuple. As proved before, the read count C_h is exactly the number of lower tuples≤the actual final kth tuple. Every possible non-output label whose lower is strictly below the true kth could be changed within its own code interval to the lower slack endpoint, entering the answer; thus any individually-read always-correct exact-ID algorithm must read at least C_h−k labels almost surely (continuous iid scores); exact-score lower-order scan reads C_h. These statements hold for arbitrary nonuniform ordered intervals just as for equal bins.

In the following tail arguments we can ignore a measure-zero stable-ID boundary or use inequalities with the ordered tuples; the constructed lower event is strictly separated in score.

## 2. A sufficient growth rule on bin upper boundaries

For t≥0 define Q_h(t) as the upper endpoint of the last bin whose lower cutpoint is ≤t (if t≥D_h take D_h). Suppose the cutpoint construction has a uniform upper growth bound
                         Q_h(t)≤C₀ exp(ε₀ t^a),          (3)
where a is from (2), ε₀<c/4 and C₀ independent of h. We claim this alone yields a uniform bounded expected read count for fixed k.

If S_{k,h}≤t, every read label has projected ||y||²≤t and lower cutpoint ≤t, hence actual W≤Q_h(t) (up to the irrelevant endpoint equality). Let Z_h(t) count all such possible labels with these two relaxed conditions. It is a sum of independent Bernoulli events for deterministic t. The lattice count is at most C D_h(1+t^(q/2)), and a normal uniform mark has probability min(Q_h(t)/D_h,1). Thus
       E Z_h(t)≤C(1+t^(q/2)) Q_h(t),
       E Z_h(t)² ≤ E Z_h(t)+(E Z_h(t))².                  (4)
No independence between Z_h(t) and the random stop score is assumed.

On S_{k,h}∈[j,j+1] we have C_h≤Z_h(j+1). By Cauchy–Schwarz, (2), (3), and (4),
   E[C_h 1_{j≤S_{k,h}<j+1}]
       ≤ [E Z_h(j+1)²]^(1/2) Pr(S_{k,h}≥j)^(1/2)
       ≤ C'(1+(j+1)^(q/2)) exp(ε₀(j+1)^a − (c/2)j^a),
for j≥1, absorbing fixed k. Since a∈(0,1] and ε₀<c/4, the series in j converges uniformly. The j=0 term is bounded by (4). Therefore E C_h is uniformly bounded. This proof accounts for the finite support/saturation and the dependence of the adaptive stop with the marks; it is not a heuristic independent quantization-error assumption.

A geometric special case: take a_j=2^j−1, j≥0, clipped at D_h. Then Q_h(t)≤2t+1, which satisfies (3) for any fixed ε₀>0 with a constant depending on it. It uses O(log(D_h+1)) code values and bounded expected reads. In fact if ℓ_i≤S_{k,h}, geometrically W_i≤2a_j+1, and κ_h W_i≤1 globally, so the actual normalized score
   ||y_i||²+W_i+κ_h W_i² ≤ ||y_i||²+2W_i
       ≤ ||y_i||²+4a_j+2 ≤4ℓ_i+2.
This gives a transparent deterministic interpretation: the read candidates all have true excess score within a fixed factor/shift of the eventual kth excess, not arbitrary huge marks. The expectation proof above already suffices.

## 3. Tower cutpoints give O(log* D_h) code values

Define natural iterated logarithm log* x as the number of repeated natural logs needed for x to become ≤1 (take zero for x≤1). Choose a large fixed starting endpoint A≥1 and a constant ε₀<c/4. Set a₀=0, a₁=min(A,D_h); thereafter before clipping choose
                      a_{j+1}=exp(ε₀ a_j^a),
stopping at D_h (clip any step beyond it). Take A large enough that this function f(x)>x and f(f(x))≥exp(x) for every x≥A. Such a fixed A exists for any a,ε₀>0: f(f(x))=exp(ε₀ exp(a ε₀ x^a)), whose logarithm eventually exceeds x. Real cutpoints suffice for the theorem; if desired choose rational/integer cutpoints within a fixed relative slack after enlarging A, keeping both growth inequalities with slightly changed constants.

This quantizer satisfies (3): if t is in a bin starting at a_j≥A, its upper endpoint is ≤f(a_j)≤exp(ε₀ t^a); the initial bin uses the fixed constant A, and clipping preserves the bound. Thus Section 2 proves bounded expected reads.

For the alphabet count, every two unclipped iterations dominate one ordinary exponential. The tower exp^(m)(A) exceeds D_h after at most log* D_h+O(1) such exponential iterations. Therefore the number of bins is ≤2 log* D_h+O(1). This proves the upper in (1). The code concentrates its precision at the favorable endpoint while permitting astronomically coarse bins far into exceptionally rare bad-extreme tails; this is precisely why counting bits by uniform width would be misleading.

## 4. Any contiguous interval code with bounded expected reads needs Ω(log* D_h) bins

We now show the alphabet order is sharp in the stated code family. Suppose an interval quantizer and some always-correct per-label exact-ID algorithm have expected reads bounded by K uniformly for sufficiently small h. By the per-instance lower from Section 1, the expected lower-order scan count E C_h is at most K+k. If exact scores are requested the same implication holds. Thus assume E C_h≤K' for a fixed constant K'.

Consider any bin [a,b) with start a≤D_h/8, for sufficiently large D_h. Put T=2a+1. The special event H is that **no actual normalized true score is ≤T** over the entire finite stock. For any site, its probability p_i of having score≤T is at most T/D_h (since S_i≥W_i), hence ≤1/2 for large D_h in this range. Only sites with ||y||²≤T have nonzero p_i. The enclosing lattice cube bound gives
               μ=Σ p_i≤ C (1+T^(q/2)) T ≤C' (a+1)^p,
where p=q/2+1. By independence and log(1−x)≥−2x for 0≤x≤1/2,
                 Pr(H)=Π(1−p_i)≥exp(−C''(a+1)^p).       (5)
This is an actual finite probability lower, not just a limiting Poisson probability, and is uniform for all the stated bin starts and small h.

There are at least c₀ D_h projected sites with ||y||²≤1, by the inscribed grid cube (ρ_h→0, h/ρ_h→0); fix any such label i. If its mark W_i∈[2a+2,b), then it belongs to the current bin and its code lower score satisfies
        ℓ_i=||y_i||²+a+κ_h a² ≤1+2a=T,
because κ_h a≤κ_h D_h≤1. Its actual score is strictly larger than T since W_i≥2a+2. Thus this high-mark event automatically avoids the small-score event at its own label. On H the kth true score is >T, so label i MUST be counted in C_h.

The high-mark event has probability (b−2a−2)_+/D_h and is independent of all other labels' no-low-score events. Therefore
 Pr(i counted by this witness) ≥ [(b−2a−2)_+/D_h] Π_{j≠i}(1−p_j)
                            ≥ [(b−2a−2)_+/D_h] Pr(H).
Summing over these near-projection labels and using (5),
                     E C_h ≥ c₀ (b−2a−2)_+ exp(−C''(a+1)^p).
This is the key lower: no false independence between the adaptive threshold and candidate labels, and no need to infer a bound from a conditional asymptotic. It follows from E C_h≤K' that every bin starting at a≤D_h/8 obeys
                  b ≤ 2a+2+C_K exp(C_K(a+1)^p).          (6)
If b≤2a+2 it holds trivially. Constants are independent of h and all cutpoint choices.

For fixed p,C_K, the function on the right of (6) increases log* by at most a fixed constant per application: for large x it is bounded by exp(exp(2x)), and log*(2x)≤1+log* x for x sufficiently large; on a fixed bounded x interval enlarge the additive constant. Starting from a₀=0, to reach the first cutpoint ≥D_h/8 needs at least c_K log*(D_h/8)−O(1) bins, since each preceding bin has start within the range of (6). As log*(D_h/8)=log*D_h−O(1), this proves the Ω(log* D_h) lower. It applies also to encoders which tune all cutpoints to h,δ,σ, because (6) holds for every such choice. Together with Section 3 this proves (1).

The lower is for ordered contiguous interval codes. A general non-contiguous code, shared joint data encoding, or other oracle information is not covered. The fixed expectation target changes constants, but the asymptotic alphabet order does not.

## 5. Robust engineering variants and limitations

The sharp tower design knows the query-conditioned scale B_h/d_h. It is deliberately aggressive at improbable tails and is not automatically suitable for a workload whose scale changes unpredictably. The simpler geometric precision is more robust.

For example, if the scalar normal query may face either direction, mirror the same endpoint-adapted cutpoint set around the residual interval. Their common refinement has at most twice as many bins. Refining any interval code only increases its lower score for a fixed actual residual and query direction, so the exact lower-order scan candidate count cannot increase. Thus the two-sided construction retains the respective upper guarantees with at most one extra bit, for the same offset magnitude/scale.

If the positive d_h range differs by a bounded fixed ratio, then normalized mark scale 2d_h/B_h is proportional to d_h^(q/(q+2)) (with h,σ_h fixed), and the corresponding normalized boundaries differ by that bounded factor. Tower growth can use a smaller fixed ε₀ absorbing the ratio in (3), so the same order theorem still supplies an upper when designed for that bounded range. For geometric bins, a stronger monotonic robustness holds: design the geometric cutpoints in the normalized scale associated with the largest d in the supported range. A smaller d rescales all normalized cutpoints by λ≤1, so their upper-end map is ≤2t+λ≤2t+1. Provided the previous model's high-noise and local-mesh conditions continue to hold, the bounded-expectation proof remains uniform; no tower-sensitive exponent adjustment is needed. This is a useful practical reason to try geometric residual buckets before extreme tower bins.

The cutpoint alphabet/bits result treats the global table and its scale as known. Actual finite-machine arithmetic, storing/computing endpoint scales, data-dependent vector normals, nonuniform query directions and candidate enumeration all require engineering evaluation. We do not alter the user's database or propose this as a proven general ANN latency optimization. It is a concrete mathematical alternative to equal-width residual bins within the specified iid model. The adversarial finite-code lower of the earlier A1 packet remains a crucial independent boundary: no such finite scalar code offers a universal low exact-read guarantee for arbitrary continuous near-tie data.

## 6. Native controls

The verifier checks exact rational finite lower-order scan behavior and the deterministic geometric-bin score inflation bound on actual scalar-normal flat stocks. It also checks exact integer/rational examples of nonuniform tower cutpoint growth/iterated-log order and the finite lower-event mass/probability product arithmetic. These controls test the relevant algebraic and finite-score identities, not asymptotic performance claims or any production benchmark.
