# Actual cross-field rank-discordance via an exclusive expensive-rank cut

This is a second conditional acquisition addendum to the C4-C3-B4 cross-field material rank-discordance theorem. It is independent of the expensive-matroid bounded-partition acquisition. It uses only exact Gaussian rank queries and ordinary submodular function minimization. It imposes a different, stronger comparator than ordinary high expensive rank. No raw or new synthetic inventory was generated.

## 1. The exclusive rank comparator

At a jointly valid pair of current affine GF(2)/GF(3) physical charts, choose an actual material candidate bank E. The homogeneous readout normals give represented cheap and expensive rank functions r_c, r_e on the **same actual physical material IDs**. The two affine offsets for every material are kept separately. The charts must contain the same true targets or share the same verified existence-equivalent recourse. The argument does not identify scalars in distinct fields.

Set d_E=r_e(E), which may be smaller than the full expensive chart dimension d_e. For H⊂E define its exclusive expensive rank

	Δ_e(H)=d_E−r_e(E\H).

Equivalently, Δ_e(H) is the dimension of the expensive span of E after quotienting by the expensive span of its complement. It measures the expensive rank actually *lost* on removing H. Subadditivity of rank gives Δ_e(H)≤r_e(H).

The function Δ_e is monotone supermodular: rank of a complement remains submodular, and changing its sign gives supermodularity. Suppose some unknown H_*⊂E satisfies

	r_c(H_*)≤k,    Δ_e(H_*)≥R>0.

Here k is an integer and R a stated positive threshold (possibly rational). Immediate impossible thresholds R>d_E may be rejected structurally; no exact-target NO follows merely from failure of this assumption.

For k>0 choose λ=R/(2k). Exactly minimize

	F(H)=λ r_c(H)+r_e(E\H).

Both summands are submodular on subsets of E, so standard polynomial submodular function minimization applies. The ranks are polynomial Gaussian oracles; λ can be cleared by its positive rational denominator, making an exact integer oracle of polynomial bit length. Equivalently maximize the score

	G(H)=d_E−F(H)=Δ_e(H)−λ r_c(H).

At a minimizing H, the comparator guarantees

	G(H)≥R/2;
	Δ_e(H)≥R/2;
	r_c(H)≤d_E/λ=2d_E k/R.

In particular, r_e(H)≥R/2. This gives a deterministic polynomial acquisition of a useful ordinary cross-field pin bank without any bound on expensive multiplicity, arboricity, or number of independent-bank classes. If the score threshold G≥R/2 fails, then no stipulated exclusive comparator exists in E; one may still directly use any other independently verified ordinary cross-field pin bank.

For k=0, just take H_0={i:r_c({i})=0}. Every cheap rank-zero H is contained in H_0, and Δ_e is monotone. Check Δ_e(H_0)≥R. No phase branching is needed for a cheap loop because its value is already affine-constant; a nonbinary constant rejects the corresponding exact target branch. Expensive loops need not be removed in this theorem: their inclusion has zero effect on the exclusive drop, and the rank objective remains valid. Removing them or carefully replacing duplicate readouts by actual representatives is optional, but comparator measurement and Δ_e must use that same resulting ground set, since deletion of redundant copies changes the exclusive rank.

## 2. Interface interpretation and a stronger scored test

Let V_e(H) denote the span of expensive normals of H and V_e(E\H) the complementary span. The usual represented connectivity function

	t_e(H)=r_e(H)+r_e(E\H)−d_E
	      =dim(V_e(H)∩V_e(E\H))

is nonnegative, symmetric and submodular. This is the same intrinsic rank-intersection quantity used in matroid direct-sum and subspace-separator arguments (cf. Graph's actual normal direct-sum method). In particular,

	Δ_e(H)=r_e(H)−t_e(H).

Thus an ordinary discordance bank with expensive rank at least R_0, cheap rank at most k, and expensive interface at most βR_0, β<1, supplies an exclusive drop at least (1−β)R_0. The matroid could be highly redundant but an almost-direct-sum bank still passes. In a genuinely direct-sum cut, t_e=0 and rank and exclusive drop agree on that bank.

By contrast, large expensive rank alone says nothing about Δ_e. If the complement also spans every expensive direction, Δ_e=0 even when H spans them all. For example, the abstract represented matroid whose expensive normals consist of two copies of each basis vector has H equal to one full basis copy, rank_e(H)=d_E but Δ_e(H)=0. If such vectors are realized by actual cheap and expensive readout pairs, ordinary rank-discordance may succeed while the whole corresponding expensive-exclusive test cannot certify that H. This is a linear algebra illustration, not a new physical carrier or a hardness claim.

One can explicitly require a small shared interface by using μ≥0 and minimizing instead

	F_μ(H)=λ r_c(H)+r_e(E\H)+μ t_e(H).

This is still submodular. With a comparator r_e(H_*)≥R_0 and t_e(H_*)≤b, its score d_E−F_μ(H_*) is at least R_0−(1+μ)b−λk. If that value is positive, the exact minimizer certifies at least the same scored exclusive decrease minus cheap rank and shared-rank penalties; in particular Δ_e(H) is at least the positive score and λr_c(H)+μt_e(H)≤d_E minus that score. For a positive rational μ, this gives an extra quantitative interface check without changing the SFM oracle. This is optional; taking μ=0 and the exclusive threshold R recovers the sharper pure drop statement. Neither version asserts a favorable comparator.

## 3. True physical branching

Use the mother's exact material-pin procedure: select r_c(H) independent actual cheap material normals, enumerate their actual binary value profiles, derive all remaining H values by the cheap affine equations, reject nonbinary or inconsistent profiles, and physically pin the same values in both charts. A true target remains in its own profile. Any consistent expensive branch has dimension reduced by exactly r_e(H)≥R/2, not merely Δ_e(H). The exclusive drop was a device for acquiring the bank; no outside-material deletion or change to actual row equations is carried out.

If every unresolved node above a small-rank terminal cutoff admits such an exclusive comparator with r_c≤k_0, R≥α(d_c+d_e), fixed α>0, choose R accordingly at each node. Since d_E≤d_e, acquisition returns cheap rank ≤2k_0/α and expensive rank drop ≥α(d_c+d_e)/2. Thus depth O(log(N+1)/α), branch exponent O(k_0 log(N+1)/α²), deterministic polynomial acquisition per node. In particular fixed α and k_0=O(log N), with terminal rank O(log² N), yield the intended conditional N^{O(log N)} exact target decision. For fixed k_0 and logarithmic terminal rank the bound is polynomial.

The exclusive comparator is distinct from the previous independent-bank comparator. The latter permits arbitrary complement span if expensive ground-set arboricity D is bounded; this one has no D bound but requires the sought bank to lose a large expensive-exclusive dimension when removed. The prior complete N^{O(k)} span search requires neither additional condition. These are alternative verifiable acquisition mechanisms with explicit per-node hypotheses. No general favorable hypothesis, fixed-gap transfer, or NP inclusion is established.
