# Actual cross-field rank-discordance: bounded expensive-matroid arboricity and polynomial bicriteria acquisition

**Scope.** This is a conditional acquisition addendum to C4-C3-B4's frozen cross-field GF(2)/GF(3) actual material-pin theorem. It does not prove a general low-deficit or rank-discordance premise. No raw inventory or new lift was constructed. All candidate indices below are *actual physical material IDs*, or one verified material ID for each identical pair of affine readouts. The charts must preserve the same true exact targets under the same earlier pins or common verified existence-safe recourse.

## 1. Two matroids on one material ground set

Let E be the finite bank of candidate material IDs. At the current node, the cheap and expensive affine row charts have respective dimensions d_c,d_e. Let c_i∈F_c^{d_c}, e_i∈F_e^{d_e} be the homogeneous normals of material i in the two charts (offsets are retained separately). Write r_c(X), r_e(X) for their represented matroid rank functions. The fields may differ. In the intended application F_c,F_e are GF(2),GF(3) in either order. An expensive loop e_i=0 cannot increase the expensive rank, so remove such indices from E; this does not reduce the expensive rank of any comparator and cannot increase its cheap rank. If E empty the desired positive expensive rank gain is impossible. Do not discard a cheap loop merely because c_i=0: its actual affine readout is constant on the cheap chart, so pinning that physical value may be free.

Suppose there is some unknown H⊂E with r_c(H)≤k and r_e(H)≥R>0. R is a stated positive integer or rational threshold, e.g. R=α(d_c+d_e) for a fixed rational α>0. The ordinary cross-field span search obtains a bank in N^{O(k)} time. The following improves acquisition to polynomial time under an independently verified expensive-matroid partition property.

Assume the expensive matroid is the union of D independent banks: E=I_1 disjoint-union … disjoint-union I_D, each r_e(I_j)=|I_j|. Here D can simply be supplied and all ranks checked. Or acquire a minimum such number by the usual polynomial matroid partition algorithm, i.e. matroid union of D copies of the represented expensive matroid. Test r_union(E)=|E| and obtain its partition witness; increasing D or binary search 1,…,|E| suffices. This is standard Edmonds matroid union/partition, not a new rank algorithm. The exact criterion is |X|≤D r_e(X) for every X⊂E. In particular D can grow as |E| when many material normals are expensive-parallel, even after removing loops; the condition is not a generic bounded multiplicity assertion. Calling D the arboricity of this represented matroid is merely this criterion, not graphic-planarity or a graph arboricity assumption.

One may restrict E to any verified candidate ground set; the comparator must lie in that set. If eliminating exact duplicate material IDs by a representative compression, it is enough that both homogeneous normals agree up to nonzero scalar in each of their respective fields. The rank argument then holds for representative IDs; all actual affine offsets and pin mappings are still retained, and a chosen representative is physically pinned in both charts. No identification of the two scalar normalizations across fields is assumed.

## 2. Exact SFM bicriteria

The candidate H has |H|≥r_e(H)≥R. By partitioning H among the D expensive-independent banks, some I_j contains at least R/D of its elements. Thus H_j=H∩I_j satisfies

	size(H_j)=r_e(H_j)≥R/D,    r_c(H_j)≤k.

Assume first k>0. Set λ=R/(2Dk), a positive rational. For each j maximize

	g_j(J)=|J|−λ r_c(J),    J⊂I_j,

by ordinary submodular function minimization of λr_c(J)−|J|. The represented cheap rank is an exact polynomial Gaussian rank oracle; multiply by the positive denominator of λ for an integer-valued oracle, with polynomial bit size. The empty set gives score0. Take a maximizing bank J among all j. Because H_j is admissible in one bank,

	g_j(J)≥R/D−λk = R/(2D).

Consequently

	r_e(J)=|J|≥R/(2D).

Also λ r_c(J)=|J|−g_j(J)≤|J|≤d_e. Hence

	r_c(J)≤(2D d_e/R)k.

All inequalities are real inequalities on exact integer ranks, so any appropriate ceil/floor can be applied after the calculation. If R=α(d_c+d_e), this is

	r_e(J)≥α(d_c+d_e)/(2D),     r_c(J)≤2Dk/α.

This is a genuine bicriteria improvement over enumerating every cheap rank-k span when D is small; no extreme-point heuristic or random choice of basis is involved.

If k=0, collect all cheap-loop material IDs of E and return that set directly if its expensive rank is at least R. This is the complete cheap-rank-zero comparator. If R>d_e, reject the comparator threshold immediately. For D=0 there are no remaining expensive nonloops and no positive R comparator.

The score test g_j(J)≥R/(2D) supplies a sufficient measurable witness. If no such score is found, the stipulated comparator within E and the checked D partition cannot exist. This is a structural refusal, not a true exact NO. Even without the comparator one may use any verified bank meeting the explicit rank bounds directly.

## 3. Actual binary profile enumeration and recursive consequence

The physical pin algorithm is unchanged from the mother proof. Select r_c(J) independent cheap actual readout representatives, enumerate only their actual Boolean values, reconstruct every other value in J using its *cheap affine offset* and correct characteristic, reject nonbinary or internally inconsistent derived values, then physically apply that same selected profile to both charts. In the expensive chart, either the affine pin equations are inconsistent (an exact-target contradiction in that branch) or the expensive dimension drops by precisely r_e(J). Never assume the cheap linear expression is an expensive expression. Nonzero field scalar functions and different offsets are allowed. An actual true target gives one accepted profile and is retained on its corresponding branch.

Suppose every unresolved node, with total current dimension d=d_c+d_e above a chosen cutoff, has a common exact-target-preserving pair of charts and actual candidate bank satisfying the rank-discordance comparator with k≤k_0 and R≥αd, and the expensive ground-set partition bound D≤D_0. The cheap/expensive roles may change at nodes; they are explicit. With fixed α>0,D_0≥1, expensive rank gain at least αd/(2D_0) thus total dimension contracts by that fraction, in every consistent child. Branch factor at most 2^{2D_0 k_0/α}; depth O((D_0/α)log(d_root+1)), so the elementary total node bound is

	2^{O((D_0²/α²) k_0 log(N+1))}

times polynomial front-end work per node. Here d_root≤2N. For fixed D_0,α and k_0=O(log N), this is deterministic quasipolynomial time of the intended n^{O(log n)} type (with elementary small-rank leaf enumeration as in the mother theorem). For fixed k_0 it is polynomial if the cutoff is O(log N); for logarithmic k_0 the cutoff may instead be O(log² N). This is a per-node structural assumption only. There is no claimed uniform comparator or D bound for all B2 or NP inputs. If a required bank or contraction is missing, return UNKNOWN unless another sound backend proves the branch.

This addendum does not assert that the earlier Fourier subset-mode carrier's *full raw dictionary* has bounded D. Its strict bank had low GF(2) rank and full GF(3) rank, proved independently. The present acquisition assumes a measured expensive-independent partition of the chosen candidate ground set; it is not necessary for that earlier theorem and not an additional new carrier result.

## 4. A weaker partition-free acquisition useful at very small cheap rank

For completeness, fixed cheap field F_q, any rank ≤k subspace has at most M_k=(q^k−1)/(q−1) nonzero projective rays. Include one extra class for its zero vector. Partition all actual candidate IDs by their cheap homogeneous normal ray (including a cheap-zero group), and measure the expensive rank of each group. This is a polynomial exact operation; the cheap/expensive projective gauges need not agree. If a hidden H has r_c(H)≤k, r_e(H)≥R, then

	R≤r_e(H)≤∑_{ray ρ in span(H)} r_e(E_ρ)≤(M_k+1) max_ρ r_e(E_ρ).

Therefore at least one whole cheap ray bank has expensive rank at least R/(M_k+1) and cheap rank ≤1. Pinning it requires at most two actual readout profiles, with binary/domain filtering. This does not require finite matroid arboricity D. Poor redundant rays cannot hurt the stated bound because no cardinality-to-rank surrogate is used.

A measured per-node comparator with R≥αd and k≤k_0 thus gives a binary tree of depth O((M_{k_0}+1)log(N+1)/α) by greedy maximum-ray rank. If q and α are fixed and q^{k_0}=O(log N), this alone gives deterministic 2^{O(log² N)} time (assuming the same truthful small-rank terminal backend or O(log² N) terminal rank). More generally the explicit exponent is O(q^{k_0}log(N+1)/α), not automatically the desired n^{O(log n)}. If k_0 fixed, this gives polynomial time with logarithmic cutoff. This is a much weaker per-query rank gain than the expensive-matroid partition criterion when k grows, but entirely independent of expensive multiplicities.

No method discussed here implies a universal small cheap rank, a large expensive rank discordance, an NP reduction, or NP inclusion.