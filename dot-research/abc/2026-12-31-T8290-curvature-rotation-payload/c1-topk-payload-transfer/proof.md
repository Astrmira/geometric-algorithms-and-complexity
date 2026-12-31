# Stable top-k geometry still retains linear payload information: a ball-net / ANN aggregate transfer

This is a rigorous cross A1/C1–C3 consequence of the existing prediction-message theorem. It separates geometric rank stability from the information needed for uniform exact-neighborhood aggregate scores. It is NOT a lower bound on the recall, expansion count, latency or throughput of ordinary approximate nearest-neighbor indexes; the requested distance-aggregate precision is explicitly small and the new payload dimensions are part of the constructed input.

## 1. Strict physical balls are true top-k score sets

Let physical P={p_1,…,p_N}⊂R^d and a finite family of real ball queries with centers q_j and actual nonempty proper hit sets F_j⊂[N], size k_j=|F_j|. All scores obey the actual chosen open/closed membership convention. For every j,
    min_{i outside F_j} ||p_i−q_j||²
               − max_{i in F_j} ||p_i−q_j||² = g_j >0,
because one side of the original ball sign comparison is strict. Define g=min_j g_j>0 by finiteness. Thus F_j is EXACTLY the Euclidean top-k_j set of the actual query center, independent of tie convention at its top-k boundary. Internal equal distances are harmless; no tie at the in/out boundary. Variable k_j across original balls is permitted; a fixed-k original bank gives a fixed-k version.

Give each original label m independent binary payload entries y_{i,l}∈{0,1}, l=1,…,m. Form the new physical points in R^(d+m)
          p_i(y)=(p_i, δ y_{i,1},…,δ y_{i,m}),
for a common real δ>0 chosen so
                         (m+4) δ² < g .                     (1)
For query j and payload channel l use TWO actual Euclidean query centers
          q_{j,l}^{±}=(q_j, ±δ e_l).
Their true squared distances are exactly
  ||p_i(y)−q_{j,l}^{±}||²
      =||p_i−q_j||² +δ² Σ_s y_{i,s}+δ² ∓2δ² y_{i,l}.        (2)
For each pair i in F_j, i' outside, the added score differences cannot reduce the original positive in/out gap by more than (m+2)δ², since each payload sum has range m and the one channel adjustment range two. By (1) the new gap remains strict. Hence under ALL 2^(mN) possible payload assignments, and BOTH new queries for EVERY channel, the actual top-k_j label set remains EXACTLY F_j. There is no decision-path change or recall loss needed to create the payload effect; indeed an oracle may supply the correct top-k set for free.

## 2. Distance sum or mean encodes the true row averages

Denote the actual top-k_j squared-distance sums at the two query centers by D^{±}_{j,l}(y). Summing (2) over their common true F_j gives
             D^-_{j,l}−D^+_{j,l}=4δ² Σ_{i∈F_j} y_{i,l}.
All original Euclidean scores, all other channels, and the common δ² term cancel exactly: this is not a linearization around small δ. For the actual mean squared distance A^{±}_{j,l}=D^{±}_{j,l}/k_j,
           (A^-_{j,l}−A^+_{j,l})/(4δ²)
                        = (1/k_j) Σ_{i∈F_j} y_{i,l}.        (3)
Thus any system that gives approximate true top-k **distance aggregates** for both signed queries simultaneously gives a prediction of the original ordinary average of each independent payload bit channel on each true range. For example absolute mean error at most ε δ² per query implies error at most ε/2 in (3). Equivalently allow absolute sum error at most ε δ² k_j. Use squared Euclidean distances, not mean unsquared distances or just list of returned IDs. The construction allows flexible additional payload dimension m; it starts from d=3 if using a C-family hard sphere system, but the physical target lives in d+m dimensions.

## 3. The actual geometric transfer of the message lower bound

Use the proved Proposition "Cost of a prediction" in paper/geometric-transversals/chapters/12-messages.tex. For a fixed family F_j on N labels, with ordinary normalized row averages (By)_j=|F_j|^-1 Σ_{i∈F_j} y_i and uniform independent bits y_i, that proposition states
     H=−ln sup_z Pr(||By−z||_∞≤ε_0)
          implies τ(F)≤K(2ε_0 N+sqrt(NH))
for 0<ε_0<1/4 and an absolute K. Hence if the original genuine ball family has transversal τ(F)≥cN for some fixed c>0, choosing ε_0 sufficiently small depending on c gives a fixed β>0 with
                  sup_z Pr(||By−z||_∞≤ε_0) ≤ e^(−β N).
This is a theorem about the actual range sets as combinatorial averages and requires no smoothness of the prediction map.

For m independent uniform channels of N bits each, any FIXED collection of aggregate-derived predictions z_{j,l} has simultaneous ε_0 accuracy probability at most exp(−β mN), by the independent channels. Now consider any encoder/read-free summary of the payloads y into at most B bits, followed by any decoder (even unbounded computationally) that answers all the physical query aggregates from that summary and the known original P, balls, δ. Conditional on the summary message, its decoder outputs one definite prediction vector in (3); there are at most 2^B possible such prediction vectors. If the true approximate aggregate target is absolute mean error ≤2ε_0 δ² on every signed query, then (3) yields ε_0 row-average error. The probability that all those actual geometric aggregate targets are met is thus bounded by
                     2^B e^(−β mN).                          (4)
For success probability at least any fixed positive constant, one needs B=Ω_c(mN) bits. Randomized schemes with random coins independent of the input obey the same bound after conditioning on their shared/decoder coins and averaging; arbitrary prediction computations are allowed. For a decoder that has additional access to exact unrecorded data/payloads at query time, (4) is no longer a pure summary-size lower because those reads are extra information. We make no claim excluding such reads.

This gives a concrete lower bound in the actual Euclidean/vector setting: even with completely invariant correct top-k memberships, a read-free compressed index cannot in general answer uniformly accurate actual top-k squared-distance aggregates about independently perturbed vectors without retaining linearly many bits per payload channel. Strong original nets of transversal size Θ(N), for example critical-threshold full-log hard ball families, supply that message hardness. The proof intentionally does not deduce a nearest-neighbor-ID lower from it: those IDs are all fixed and reveal nothing about these payloads, and may be stored/derived separately at no information cost. Nor does it assert hardness at a fixed relative distance tolerance; required mean accuracy is O_c(δ²), tied exactly to the genuine original top-k separation scale.

## 4. Precision and interpretation

For rational b-bit original physical rows and original query centers, the true squared gap g (if all F_j proper nonempty) has a positive lower bound 2^(−O(b+1)), since each squared-distance difference between fixed-dimensional original points uses bounded-height rational arithmetic. Choose δ dyadic of O(b+ln(m+2)+1) bits satisfying (1). The constructed physical coordinates and signed query coordinates remain rational of that order, so this is not a trick using infinite precision beyond the actual separation budget. For arbitrary real inputs simply use their observed positive g. If original family includes full stock ranges, those sets remain full automatically; they can be handled too but are not needed for the stated proper-range result.

The mathematical link to A1 is that perfect decision stability (the same complete true ranking membership at top-k) does not imply that every downstream numerical objective can share its tiny comparison certificate. The query objective and desired tolerance matter; exact top-k IDs versus uniform approximate distance aggregates are fundamentally different contracts. For practical ANN/metadata systems this is a warning not a performance prediction: it motivates distinguishing ranking/recall, exact distance output and aggregate payload fidelity in evaluation. The independent controls use synthetic data only, no production system.

## 5. Exact independent physical control

Run node check.js. It uses eight actual integer 3D points and five genuine physical ball queries of several sizes with minimum true squared in/out gap 3. For four payload dimensions 1,3,8,20 and 24 independent deterministic-bit fixtures each, choose actual δ=1/1000 and represent all coordinates at a common exact integer scale. It directly computes all distances to both signed Euclidean query centers, reorders points to verify unchanged exact top-k sets, checks every individual perturbation formula (2), and verifies every true aggregate difference (3). The replay confirms the physical transfer but is tiny and intentionally not an empirical information-hardness lower instance; the latter follows from the already proved message theorem.
