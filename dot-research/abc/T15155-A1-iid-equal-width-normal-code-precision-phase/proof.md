# A1 ANN: sharp residual-code precision phase for a specified iid normal-noise workload

## Scope

This develops the previous A1-ann-normal-noise-extreme-dimension stochastic flat-grid theorem into an exact precision/reread model. It gives an explicit transition between projection-only exact reranking, coarse residual bits, and code-only certified labels for finite-margin random workloads. It complements the earlier adversarial theorem that no finite independent code guarantees uniformly few exact reads over arbitrary near-tie datasets.

We work in the flat q-dimensional projected grid of mesh h, normal scalar residual z_i iid Uniform[−σ_h,σ_h], query offset δ_h≥2σ_h>0, d_h=δ_h−σ_h. As before assume A_h=d_hσ_h/h²→∞ and h^q d_hσ_h→0, in a fixed projected cube. Define
      B_h=(4d_hσ_h h^q)^(2/(q+2)), ρ_h=√B_h,
      D_h=(ρ_h/h)^q=(4A_h)^(q/(q+2)).
The prior proved normalized unit-intensity marked Poisson limit and fixed-k true excess score S_{k,h}=E_{(k)}/B_h→S_k with
      Λ(s)=2V_q s^((q+2)/2)/(q+2),   Λ(S_k)~Gamma(k,1).
Its uniform tail proof is strengthened for the code count below.

Quantize the scalar normal slack t_i=σ_h−z_i∈[0,2σ_h] by M_h equal bins of width w_h=2σ_h/M_h (e.g. M_h=2^{b_h} bits). The code is fixed and gives an interval for this actual scalar, independent across labels. Query-specific lower/upper scores can then be computed exactly from the normal offset. The natural dimensionless precision parameter is
                    η_h=2d_h w_h/B_h = D_h/M_h.            (1)

We prove three regimes at fixed k:
- η_h→η∈[0,∞): an exact limiting random read count and explicit expected extra-reread integral.
- η_h→∞: sharp expected reread cost Θ(η_h), with exact limit constant; broad residual codes save a factor M_h versus projection-only reads in this model.
- η_h→0: expected exact-score reads→k, while **exact IDs alone can be certified with zero residual reads with probability→1 and expected fallback reads→0**.

Hence a necessary/sufficient order of finite precision for uniformly bounded expected exact reread count at fixed k in this iid model is M_h=Ω(D_h), equivalently b_h≥(q/(q+2)) log₂ A_h−C for a fixed constant C, with the stated interpretation below. This is not a statement about actual HNSW connectivity, correlated/product residuals, arbitrary adaptive vector codecs, or measured production latency.

## 1. Exact finite lower-score scan and the exact-ID read lower bound

The actual excess normal score is f_h(t)=2d_h t+t². It is increasing on the slack interval. A code j implies t∈[j w_h,(j+1)w_h), with the rightmost endpoint included in the last bin. We may use the closed interval endpoints for certified lower/upper scores. Define the actual excess and its certified lower:
       E_i=||x_i||²+f_h(t_i),
       L_i=||x_i||²+f_h(w_h floor(t_i/w_h)),
with the bin index capped at M_h−1 at the upper endpoint. All assertions are almost sure under continuous t, and stable IDs handle arbitrary finite boundary tests.

Process labels in ascending ordered lower tuple (L_i,ID_i). Read exact scores; stop when the next lower tuple exceeds the current kth exact tuple. The proof from the previous A1 packet applies without change: this reads exactly
           C_h = # {i:(L_i,ID_i)≤ true kth exact tuple}.    (2)
It always obtains exact top-k labels and actual scores of the reported labels. Any label with larger lower tuple is impossible to improve the final kth score. Ranked candidates tied at score/ID are handled by that fixed order.

Moreover, for almost every actual dataset in this continuous residual model, every non-output label counted in (2) has lower score strictly below the true kth score. The only equality possibilities have a true score equal to one of the finitely many possible code lower endpoint scores or projected lower scores; the actual iid continuous score laws give probability zero for those equalities (unless the score is exactly the label's own lower endpoint, also probability zero). For a non-output label with strictly smaller lower score, changing its hidden scalar to the bin's included lower endpoint (or arbitrarily close above) leaves its code unchanged and makes it a true top-k winner. Thus any always-correct exact-ID algorithm in the per-label read oracle, on this actual code-and-data input, must read every such non-output label. If it does not, the altered input has the same observed transcript. Hence its reads are at least C_h−k. This does not claim the same lower if metadata depend jointly on full vectors. Reading all C_h is the upper. For randomized worst-input correctness 1−ε, the same paired-input coupling from the prior packet gives expected lower (1−2ε)(C_h−k) on each such baseline, for ε<1/2.

## 2. Normalized code marks and the finite-η limit

Put y_i=x_i/ρ_h and W_i=2d_h t_i/B_h. Each W_i is uniform on [0,D_h] by normalization. The prior rare-event/Riemann theorem gives unit-intensity Poisson process Π on R^q×[0,∞) in these coordinates. Let
      κ_h=B_h/(4d_h²)→0,
      W_i^flat=η_h floor(W_i/η_h).
The true and lower excess scores normalized by B_h are exactly
      S_i=||y_i||²+W_i+κ_h W_i²,
      ℓ_i=||y_i||²+W_i^flat+κ_h(W_i^flat)².               (3)
The formula respects the finite code endpoint cap almost surely. The first score limit has previously been proved.

Suppose η_h→η>0. Define on the limiting Π
    C_{η,k}=# {(y,W):||y||² + η floor(W/η) ≤ S_k},          (4)
where S_k is kth actual score ||y||²+W of the same Π. Then
                          C_h ⇒ C_{η,k}.                 (5)
Indeed on events with S_{k,h} bounded, counted points lie in the fixed compact range ||y||²≤S_{k,h}, W≤S_{k,h}+η_h. The floor discontinuity levels W∈η Z have zero intensity and thus almost surely no limiting points there. Almost surely no distinct point's lower limit equals the kth score: for finitely many points in the compact region their continuous joint positions and marks make those equalities null hypersurfaces (the kth point itself has a strict lower unless on a bin boundary). Coupled order statistics and this almost sure continuity give (5) by the point process convergence on bounded continuity sets. Equivalently one can approximate the finitely many relevant bin thresholds and true score levels by arbitrarily fine rectangular partitions, avoid their null boundaries, and use the joint independent Poisson count limits. The bounded-S restriction is removed using the tightness of S_{k,h}. All boundary comparisons are exact algorithm comparisons, not numerical tie smoothing.

If η_h→0, define C_{0,k}=k. The same conclusion holds directly: on bounded marks ℓ_i−S_i→0 uniformly; the limiting kth and (k+1)th actual scores have strictly positive gap almost surely. Thus no nonwinner lower tuple can fall before S_{k,h} with nonvanishing probability in the limit. Every winner is always read. Hence C_h→k in probability. In fact the global score interval width bound in Section 5 also implies this.

## 3. Exact conditional extra-read expectation in the Poisson limit

For η>0, every point with actual score≤S_k is counted in (4), and there are exactly k such points. Conditional on the kth score S_k=s, the Poisson points with actual score>s form an independent process with the same intensity restricted to that region. One can see this by mapping the process to its one-dimensional score intensity Λ'(s)ds with the independent conditional spatial marks: independent counts on disjoint score intervals give the usual inhomogeneous Poisson ordered process, whose future above the kth arrival has unchanged independent increments. This conditional statement uses the regular conditional density of the kth arrival, not a nonzero probability at a fixed exact score value.

For a given y with ||y||²≤s, put a=s−||y||²≥0. A further point is counted iff its true W>a but its code lower η floor(W/η)≤a. The allowed mark interval has length
                   η(floor(a/η)+1)−a
in (0,η]. Hence conditional on S_k=s, the extra count is Poisson with mean
  J_η(s)=∫_{||y||²≤s} [η(floor((s−||y||²)/η)+1)−(s−||y||²)]dy.    (6)
In particular
                 0≤J_η(s)≤η V_q s^(q/2),
                 E C_{η,k}=k+E J_η(S_k).                 (7)
This distribution is exact for the limiting marked process, not an independent approximation of the marginal standard ANN rank. For q=2 there is a convenient explicit piecewise-polynomial expression: if s=nη+r, 0≤r<η, then
              J_η(s)=π(n η²/2+η r−r²/2),
by integrating the residual bin width in the variable a.

As η↓0, (7) implies E C_{η,k}→k. As η↑∞, for each fixed s eventually floor(a/η)=0 throughout, so J_η(s)/η→V_q s^(q/2); dominated convergence uses J_η/η≤V_q s^(q/2), whose expectation is finite by the earlier gamma law. Thus E C_{η,k}/η→V_q E S_k^(q/2). We next prove that these conclusions commute with actual h-dependent coding regimes, rather than only an iterated Poisson limit.

## 4. Actual expected counts, including arbitrary η_h→∞

### 4.1 Uniform score-tail and moment controls

Write A₁=L²/B_h and A₂=d_hσ_h/B_h. Both tend to ∞. All actual normalized scores have finite upper bound q A₁+8A₂, because the projected cube radius squared is qL² and the maximum normal excess is 4δ_hσ_h≤8d_hσ_h. For t≥1 use true-score successes among the projected sites satisfying ||x||²≤min(B_h t/2,L²/C_q) for a fixed geometric constant. Their count is at least c D_h min(t^(q/2),A₁^(q/2)) for small h. Each succeeds with probability at least F_h(B_h t/2)≥min(B_h t/(16d_hσ_h),1), as proved from ξ≤4d_h t_i in the preceding theorem. Hence the mean true-score success count obeys
      μ_h(t) ≥ c' min(t^(q/2),A₁^(q/2)) min(t,A₂).
The identity D_h B_h/(d_hσ_h)=4 was used. For t≥1 up to the maximum possible normalized score qA₁+8A₂, at least one of A₁,A₂ is ≥ a fixed multiple of t, and the other minimum factor is ≥1 for sufficiently small h. Thus μ_h(t)≥c'' t^a with a=min(q/2,1)>0, uniformly. The independent Bernoulli Chernoff bound gives
          Pr(S_{k,h}≥t) ≤ exp(k−c t^a)                    (8)
up to a harmless boundary convention. Above the maximum the probability is zero. This uniform global tail is valid even if A_h grows arbitrarily slowly.

For a deterministic t≥1, every counted label at a threshold ≤t must have
                 ||y_i||²≤t, W_i≤t+η_h.
Let Z_h(t) count those labels. It is a sum of independent Bernoulli events with mean
   E Z_h(t) ≤ C D_h(1+t^(q/2))·min((t+η_h)/D_h,1)
              ≤ C(1+t^(q/2))(t+η_h).
Its second moment is at most μ+μ². Thus for bounded η_h, E[Z_h(t)²] is bounded by a fixed polynomial in t, uniformly in h. For η_h≥1, the same is true of E[(Z_h(t)/η_h)²]. These are ordinary independent-event second moments; no conditional independence on S_{k,h} is asserted.

On S_{k,h}∈[j,j+1], C_h≤Z_h(j+1). Cauchy–Schwarz together with (8) bounds the expectation on each large j range by a fixed polynomial in j times exp(−c' j^a). Summing gives uniformly small tail as j→∞. This proves uniform integrability of C_h in the bounded η_h regime and of C_h/η_h when η_h≥1 (on bounded S ranges the uniform second-moment bound also directly yields UI). Consequently (5) yields
                         E C_h→k+E J_η(S_k)
for finite-limit η (and k for η=0). This handles the dependence of actual kth score and code counts, rather than replacing the random stop threshold by an independent one.

### 4.2 The unbounded η_h regime

Suppose η_h→∞; note η_h≤D_h since M_h≥1. On S_{k,h}≤K for any fixed K, eventually η_h>K, so no nonzero bin lower can be in the counted set (3). Only bin 0 matters and its lower noise score is exactly zero. Thus on that event C_h counts the grid points inside ||y||²≤S_{k,h} whose true mark W lies in [0,η_h), with at most a fixed-ID boundary selection.

For each deterministic t, that bin-0 count X_h(t) has expectation
   E X_h(t)/η_h = # {i:||y_i||²≤t}/D_h → V_q t^(q/2)
and variance after dividing by η_h² at most E X_h(t)/η_h²=O(1/η_h) on bounded t. Hence it converges in probability at every fixed t. Monotonicity of the count and continuity of V_q t^(q/2) upgrade this to uniform convergence in probability on each compact t interval by a finite deterministic partition and its upper/lower interpolation. The same argument covers strict-radius counts, so a boundary-specific ID filter does not affect the limit. Evaluating at the tight random S_{k,h} therefore yields
                     C_h/η_h ⇒ V_q S_k^(q/2).             (9)
The UI proved in Section 4.1 gives the exact expected limit
                E C_h/η_h→V_q A_{q,1}^{−q/(q+2)}
                                     Γ(k+q/(q+2))/Γ(k),
where A_{q,1}=2V_q/(q+2) is the constant in Λ. This proves the asymptotic expected order and constant for h-dependent η_h→∞, including the projection-only case M_h=1. By the exact-ID lower C_h−k from Section 1, no always-correct ID-only oracle algorithm can improve this leading expected order in the unbounded regime; the same randomized factor applies for bounded-error worst-input correctness.

## 5. Code-only certified IDs at high precision

If η_h→0, there is an even stronger exact-ID-only consequence. Since 0≤t≤2σ_h≤2d_h, the score derivative 2d_h+2t≤6d_h. Hence any per-label code score uncertainty width is at most
                        6d_h w_h =3η_h B_h
uniformly over every possible mark and site, not just near the extreme. The joint Poisson score-order limit gives a nonzero limiting gap S_{k+1}−S_k almost surely. Thus with probability tending to one the actual normalized kth/(k+1)th score gap exceeds 6η_h.

On this event every actual top-k label's certified upper score is strictly below every outside label's lower score. Pure code interval comparison (kth upper tuple plus lower candidate test) therefore certifies the exact ID set with NO residual reads. The algorithm can test this condition itself without knowing the true scores: if the code candidate union consists of exactly k labels, report them; otherwise fall back to the exact lower-order scan in Section 1. The failure probability of the no-read branch tends to zero, and C_h in this η_h→0 regime is uniformly integrable from Section 4.1, so the fallback expected reads tend to zero by Cauchy–Schwarz or uniform integrability. This differs from reporting exact actual distances, for which the lower-order procedure always reads k outputs and E C_h→k.

## 6. Precision law and scope

Using (1), bounded η_h is exactly M_h=Ω(D_h). The bounded-η estimates above give a uniformly bounded expected read count for fixed k; if η_h is unbounded along any subsequence, (9) and its leading exact-ID lower imply expected reads diverge along a further unbounded subsequence. Thus in this iid continuous scalar normal model the necessary/sufficient order of independent equal-bin code resolution for O(1) (equivalently fixed-k O(k)) expected exact rereads is
             M_h ≳ (4d_hσ_h/h²)^(q/(q+2)).
In bits this is b_h≥(q/(q+2)) log₂(d_hσ_h/h²)−C for some fixed C, in the asymptotic-order sense. More bins than this make the ID no-read probability tend to one; fewer bins yield read order D_h/M_h. For η_h with no limit but bounded, compact subsequences or the uniform moments suffice for bounded expectation; no unjustified unique limiting η is assumed.

This is a concrete precision-allocation principle conditioned on random residual tails and local projected mesh scale. It does not supersede the earlier finite-code adversarial lower, which exhibited highly correlated near-tie patterns valid for every finite independent code. Here the probability of such near ties vanishes in the high-precision iid regime; that stochastic assumption is essential. Actual ANN indexes with topology and metadata built jointly from complete vectors are outside our oracle model, and ordering compressed candidates by lower scores has its own computation cost, not included in exact-read counts. No production performance claim is made.

## 7. Native controls

The accompanying exact verifier checks the finite code lower-order scan identities, stable tuple ties and code-only certification on rational physical flat normal-noise examples; the exact conditional extra-width integral for q=2 via independent slice sums; and analytic scale/bit identities on rational mesh choices. These controls are finite arithmetic verifications, not Monte Carlo claims about the limiting law. The Poisson limit and UI are the proofs of the stochastic asymptotics.
