# A1: sharp joint radius-layer and approximation degree law for ℓ1 and ℓ∞

## 1. Result

In the actual directed external-query strict-greedy sink model, the preceding arbitrary-norm result gave sharp worst per-source degree Θ_d(ε^{−(d−1)}) for ℓ1 and ℓ∞, where ε=1−λ^{-1}. Here suppose the positive distances from the current source to other actual candidate sites have at most L distinct values (L≥1, possibly depending on ε). The sharp worst required outgoing degree in both fixed-dimensional ℓ1 and ℓ∞ is
    Θ_d( ε^{−(d−2)} min{L, ε^{-1}} ).
In d=2, an equal-radius stock needs bounded degree independently of ε. The statement is a matching joint asymptotic as ε decreases to zero, independent of the sizes of the radial gaps. It concerns true selected-neighbor sinks and does not assert uniform per-step contraction, whole-graph hop count or measured index speed.

## 2. Equal-radius ℓ∞ upper

Translate source to zero, scale the common candidate radius to one. Classify each label by one occupied unit-cube face h (|u_h|=1 with its sign), and its full exact sign pattern (including zeros). Fix one j≠h for each class. Partition the remaining d−2 magnitudes |u_k|, k≠h,j, into bins of width δ=ε/4. In each occupied bin tuple retain an actual candidate v of MINIMAL |v_j|. The number is O_d(ε^{−(d−2)}).

Suppose q is a true λ-bad witness query with t=||q||∞ and some u satisfying ||q−u||∞<(1−ε)t. As ||u||∞=1, the triangle inequality gives t>1/(2−ε)>1/2. Its retained representative v has the same sign pattern and |v_k|≤|u_k|+δ in every coordinate (face equal, chosen free coordinate no larger, fine bins differ by≤δ). If u_k>0, then v_k>0≥q_k−t, and
    v_k≤u_k+δ<q_k+(1−ε)t+δ<q_k+t,
because δ<εt. For u_k<0 the upper bound v_k<0≤q_k+t holds, and v_k≥u_k−δ>q_k−t. If u_k=0 then v_k=0 and |q_k|<(1−ε)t<t. Thus every coordinate lies strictly inside its improvement interval, so ||q−v||∞<t. No bad sink remains. At d=2 there are no fine-grid coordinates.

## 3. Equal-radius ℓ1 upper: the omitted donor coordinate

Likewise scale the common candidate radius to one. For actual query q define t=||q||_1 and the true overlap
    S_q(u)=Σ_{k:q_k u_k>0} min{|q_k|,|u_k|}.
The exact distance identity is ||q−u||_1=t+1−2 S_q(u). Any bad witness satisfies
    S_q(u)>(1+εt)/2 > 1/2+ε/4,                     (1)
where again t>1/(2−ε)>1/2. Actual strict improvement is equivalent to overlap exceeding 1/2.

Retain union of the following collections. Every class keeps the full exact candidate sign pattern.
- Constant-size coarse collection: bin all d magnitudes at width 1/(16d), retain any representative of each occupied tuple.
- For every ordered pair h≠j, partition magnitude j into COARSE bins of width 1/(16d); partition the other d−2 magnitudes except h,j into FINE bins of width δ=ε/(16d²); do not record h. In each occupied tuple retain one actual label v of MAXIMAL |v_j|.

Total size is O_d(ε^{−(d−2)}). If bad u has S_q(u)≥3/4, its coarse representative differs in ℓ1 by at most 1/16; overlap changes by no more than this sum of absolute magnitude differences, so the retained overlap remains >1/2.

Otherwise S_q(u)<3/4. Define its coordinate reserves
    R_h=|u_h|−[q_h u_h>0] min{|q_h|,|u_h|}≥0.
The sum is 1−S_q(u)>1/4, so one donor h has R_h>1/(4d). Choose any j≠h and the actual representative v of that fine/coarse tuple. The j-th magnitude cannot decrease and changes by≤1/(16d); its overlap therefore cannot decrease. Every fine magnitude differs by at most δ. Since both vectors have exactly unit ℓ1 norm, the omitted magnitude obeys
    |v_h|≥|u_h|−1/(16d)−(d−2)δ≥|u_h|−1/(8d).
If h has matching nonzero query sign, its reserve says |u_h|−|q_h|>1/(4d); hence |v_h|>|q_h|, and its entire overlap |q_h| remains. If h has opposite sign or q_h=0, its overlap is zero and stays zero by the fixed exact sign pattern. Thus neither donor nor maximized coordinate decreases overlap. The d−2 fine coordinates lose at most (d−2)δ≤ε/(16d)<ε/4, so (1) ensures a true strict improvement. This covers both saturated matching and entirely nonmatching donor coordinates. It uses the exact common radius, not a synthetic score space.

## 4. Layer upper

Partition candidates by their true radius values and apply the appropriate equal-radius theorem to every layer independently, scaling by its radius. If the source is bad, some witness belongs to one layer and that layer's list gives an actual improvement. Thus degree O_d(L ε^{−(d−2)}). Take the smaller list between this union and the preceding arbitrary-norm O_d(ε^{−(d−1)}) construction, proving the joint upper.

## 5. Matching lower with only L actual radial layers

Use the previous true corner-stock grid with h=4ε, η=2ε and small ε. For ℓ∞ take v0=(1,…,1) and support coordinates y_j=u_j. For ℓ1 take v0=e1 and independent support coordinates y_1=Σu_k, y_j=Σu_k−2u_j (j≥2). Let K=floor(c_d/h) for a fixed sufficiently small c_d>0, and take potential labels
    y_j=1+h k_j  (j=2,…,d),   y_1=1−h Σ_{j≥2} k_j,
    0≤k_j≤K integers.
All original labels pull back within norm distance1/4 of v0; their support-coordinate sums equal d. For any distinct u,w some support-functional difference ℓ_j(w−u)≥h because all differences are integral multiples of h, sum zero, and some nonzero. For each designated u, solve ||u−(1−η)t v0||=t in (0,1) by continuity (at t=0 the left side is positive, at t=1 it is≤1/4+η<1). Set q=u−(1−η)t v0. The source is genuinely λ-bad since ||q−u||=(1−η)t<(1−ε)t; any other strictly improving w would have ℓ_j(w−u)<ηt<h for EVERY supporting functional, contradicting the positive grid difference. Thus each label in ANY SUBSET of the grid is individually forced from the source. Restrict layers as follows.

**ℓ∞.** All coordinates positive, y_1≤1, all other y≥1. Actual radius is 1+h max k_j. For each integer s∈[ceil(K/2),K], the layer max k_j=s contains (s+1)^{d−1}−s^{d−1}=Ω_d(K^{d−2}) labels, also for d=2. Retain all labels of any min{L, number of these s} such layers.

**ℓ1.** The inverse support coordinates are u_j=(y_1−y_j)/2≤0 (j≥2), u_1=y_1−Σ_{j≥2}u_j>0 by the chosen small c_d. Thus actual radius equals u1−Σ_{j≥2}u_j=d−(d−1)y_1=1+(d−1)h Σ k_j. For each s∈[ceil(K/2),K], layer Σ k_j=s contains binom(s+d−2,d−2)=Ω_d(K^{d−2}) labels, with k_j≤K automatic. Retain all labels of any min{L, number of these s} such layers.

Each resulting true stock has at most L positive radii from this source, and every retained candidate is individually necessary despite all other same- or different-layer neighbors being available. Since K=Θ_d(ε^{-1}), the number is Ω_d(ε^{−(d−2)} min{L,ε^{-1}}), proving the exact joint lower. For ε bounded away from zero this expression is bounded by fixed d-dependent constants and a single necessary label suffices; the order is uniform with L. No assumption on the number of radii from other sources is required for this per-source lower claim.

## 6. Independent exact controls

The native replay uses actual integer equal-radius stocks in both norms, verifies representative selection and ALL real external queries by exact strict norm-facet feasibility (the previous independent Fourier–Motzkin method with new same-radius stocks). Additional true query controls exercise the ℓ1 coarse and donor overlap regimes, including entirely nonmatching donor coordinates where available. The lower banks restrict the actual integer corner grids to designated true radius layers, check exact distinct layer count and cardinalities, and reconstruct the rational query for every designated station. Both norm-specific inverse formulas and every other candidate's actual distance are verified; the proof does not infer the asymptotic from finite experiments.


Exact replay: {"asserts":137395663,"upperBanks":8,"upperLayers":12,"upperCandidates":96,"upperSelected":36,"allQueryCases":324,"trivialWitnesses":36,"feasibleBranches":597,"prunedBranches":4875,"fullCounterexamples":0,"fmCalls":5634,"fmRows":1106181,"overlapQueries":192,"coarseCases":48,"donorCases":144,"nonmatchingDonors":96,"lowerBanks":24,"lowerLayers":48,"lowerLabels":1336,"lowerAlternativeChecks":455874}. Eight actual integer upper banks with twelve true same-radius groups prune 96 candidates to 36 selected, and all 324 bad-target/active-facet cases are excluded as actual sinks by 5,634 exact feasibility systems (zero full counterexamples). The true ℓ1 query controls handle 192 actual bad witnesses: 48 coarse cases, 144 donor cases, including 96 with entirely nonmatching donor. The 24 lower physical stocks use 48 exact radius layers, 1,336 individually forced labels, and all 455,874 other genuine candidate distances excluded exactly. Assertion count includes heavy rational Fourier–Motzkin arithmetic; the geometric proof is independent of this finite verifier's cost. The complete replay output is {stats,upper,lower}; data parts contain the bank arrays in native sequential order with common stats.
