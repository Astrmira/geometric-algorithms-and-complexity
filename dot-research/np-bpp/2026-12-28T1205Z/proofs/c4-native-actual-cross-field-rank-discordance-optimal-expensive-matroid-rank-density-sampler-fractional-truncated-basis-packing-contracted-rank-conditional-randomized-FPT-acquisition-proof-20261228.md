# Actual cross-field rank-discordance by optimal expensive-matroid rank-density sampling

Conditional acquisition addendum to the verified actual GF(2)/GF(3) material-rank-discordance theorem. It does not require expensive-matroid bounded partitions or exclusive rank drops. The measured useful density can nevertheless be arbitrarily small. All work here is pure represented-matroid algebra and does not construct, modify, or inspect a raw inventory. The use of compatible-prefix rank growth resembles earlier dual-LP paid-dictionary sampling, but here the compatible set is an *unknown cheap subspace*, and sampling quality is an exact expensive-matroid minimax quantity, not an obstruction LP.

## 1. Optimal sampler for all subsets of prescribed rank

Let M be the expensive matroid on a finite ground set E of actual candidate material IDs, m=|E|, rank function r, and fix integer 1≤h≤r(E). Expensive loops are allowed. Define

	θ_h(M)=max_{A⊂E, r(A)<h} (h−r(A))/|E\A|.

The denominator is positive because r(E)≥h. Rank subadditivity implies the ratio is at most1, and A=empty shows θ_h≥h/m>0.

For any set A attaining this maximum, sample uniformly from E\A. For every H with r(H)≥h, rank subadditivity gives

	h≤r(H)≤r(H∩A)+|H\A|≤r(A)+|H\A|.

Consequently the sampler hits H with probability at least θ_h.

In fact θ_h is the **optimal worst-case hit probability** among *all* probability distributions on E, not merely uniform distributions on complements.

To prove the upper bound, write the maximum ratio in reduced form θ_h=a/b, 1≤a≤h, 1≤b≤m (these bounds also hold after reducing the ratio). Let M_h denote the rank-h truncation of M, with rank r_h(S)=min(r(S),h). The definition of θ_h supplies, for every S⊂E,

	b r_h(S)+a|E\S| ≥ bh.          (1)

Make a parallel copies of each original actual ID, giving ground set E' of size am and copied truncation matroid M'_h. For every subset X⊂E', let S be its projection onto E. Its rank is r_h(S); E'\X has at least a|E\S| elements. By (1),

	b rank_{M'_h}(X)+|E'\X|≥bh.

The standard matroid union rank formula for b copies of M'_h now gives union rank at least bh; it is at most bh by the rank bound. Hence there are b disjoint independent rank-h sets on E', each spanning a basis of the truncation. In an individual basis no two parallel copies of the same nonloop ID can occur. Project these b bases onto E, obtaining rank-h independent sets B_1,…,B_b, in which each original ID appears at most a times in total. Thus for any probability distribution w on E,

	(1/b)∑_{j=1}^b w(B_j)≤(a/b)∑_{i∈E}w_i=θ_h.

At least one rank-h independent set has mass at most θ_h, proving the desired minimax upper bound. This proof uses only standard matroid truncation, parallel extension and union. The projected bases are a finite optimality certificate if desired; the union problem is polynomial-size since a,b≤m. The copies are abstract proof indices, **not duplicated physical materials**.

An exact polynomial sampler acquisition needs no copy construction. Enumerate the polynomial list of candidate positive rational ratios a/b (a≤h,b≤m), together with 0; sort by exact integer cross products. For each candidate λ, evaluate

	min_{A⊂E} [r(A)+λ|E\A|]

by ordinary submodular function minimization. This is an exact integer rank oracle after clearing λ's denominator. The minimum is at least h iff λ≥θ_h, because sets of rank≥h already satisfy the inequality. Binary search on the sorted list gives θ_h. To obtain an attaining A, use the immediately preceding candidate λ'<θ_h and minimize again: its value is <h, so the minimizer A has r(A)<h, and its ratio is >λ'. Since no candidate ratio lies strictly between λ' and θ_h and all ratios are ≤θ_h, this ratio equals θ_h. This handles θ_h=1/m by using λ'=0. The ground-set rank and objective calculations are polynomial exact Gaussian and rational/integer arithmetic.

This yields a precise redundancy-aware sampling density. In particular a huge low-expensive-rank subset A can be discarded by the sampler while keeping a provable proportion of every sufficiently high-expensive-rank hidden set. No bound on θ_h beyond h/m is universal. It may equal this weak bound when no low-rank set improves the ratio. No assertion about the cheap matroid was used in this section.

## 2. Unknown cheap span rank-growth search

At a jointly true cheap/expensive affine chart pair, let c_i be the homogeneous cheap readout normal and e_i the homogeneous expensive normal of actual material i∈E. The charts preserve the same true exact targets, or have a common verified existence-equivalent recourse. Offsets are kept separately; the matroids need not have the same field. Write r_c,r_e for the ranks. For known k≥0 and integer 1≤R≤r_e(E), suppose some unknown set H_* satisfies

	r_c(H_*)≤k,    r_e(H_*)≥R.          (2)

One can replace H_* conceptually by the cheap-span saturation, but its identity is not used by the algorithm.

Initialize W={0} in the cheap normal space; set E_W={i∈E:c_i∈W}. Fix target h_0=ceil(R/2). At each step do the following.

- Compute the **actual expensive rank** r_e(E_W). If it is at least h_0, return the bank E_W and its actual rank certificate.
- Otherwise a next compatible generator is any i∈H_*\E_W. If the current W⊂span(c_i:i∈H_*), choosing such an index keeps this containment and increases dim W by one.
- Sample a new actual material i outside E_W using a sampler described below, and replace W by W+span(c_i). Reject the trial after k rank-increasing steps if no bank of the required expensive rank has yet been found (test once more at that endpoint).

A successful trial gives cheap rank at most k, expensive rank at least h_0≥R/2, and an actual candidate bank; there is no need to know whether its path was compatible with any particular hidden comparator. The bank cheap rank is indeed dim W because all sampled actual indices belong to E_W, and cheap zero normals were included automatically. If k=0, the first exact rank test on cheap-loop IDs is the complete rank-zero search. If every step was compatible and rank k is reached, W contains the hidden cheap span (or equals it); hence E_W includes H_* and passes the test.

### Basic sampler without any expensive partition

At any compatible prefix still requiring another step, r_e(E_W)≤h_0−1, and

	r_e(H_*\E_W)≥r_e(H_*)−r_e(E_W)≥R−h_0+1≥h_0.

Thus even plain uniform sampling from E hits a compatible rank-increasing ID with probability ≥h_0/m. Sampling outside E_W is no worse. This provides a conditional randomized FPT acquisition whenever R/m is lower bounded by a constant. It uses actual rank rather than candidate multiplicity, and does not assume the expensive normals of sampled candidates are independent.

### Optimal dynamic sampler with expensive contraction

At a current W let L_W=span(e_i:i∈E_W), s=dim L_W. On F_W=E\E_W form the contracted expensive matroid whose normals are e_i modulo L_W. This is a represented matroid computed by exact Gaussian elimination. Its rank is

	r_W(X)=r_e(X∪E_W)−s.

Set h_W=R−s (positive, since the stop test has failed). Its full rank is r_e(E)−s≥R−s, so the sampler of §1 is applicable. For the unknown compatible set,

	r_W(H_*\E_W)=r_e(H_*∪E_W)−s≥R−s=h_W.

Pick a sampler attaining θ_{h_W}(M_W) by §1 and draw an actual outside candidate. Conditional on the current prefix being compatible, the probability of another compatible rank-increasing step is at least θ_{h_W}(M_W). No independence among the hidden candidates is assumed.

There is also a single useful guaranteed density evaluated at the root of this search. Let θ_0=θ_{h_0}(M) in the original expensive matroid on E. Each dynamic sampler has θ_{h_W}(M_W)≥θ_0. To see this, any set X outside E_W with r_W(X)≥h_W also has original expensive rank ≥h_W≥h_0. The static optimal distribution for rank h_0 gives X mass ≥θ_0. Restricting that distribution to F_W and renormalizing can only increase X's mass (there is positive mass on F_W because such X exists). By §1's optimality the dynamic sampler is no worse. In practice contraction can improve it, but no such improvement is required for the guarantee.

## 3. Bounded exact trials and physical backfill

Use exact rational/uniform draws. For an explicit bounded algorithm, to sample uniformly from a set of size l, draw ceil(log2 l) fair bits and interpret the integer, abandoning the current trial if it is ≥l. Conditioned on a successful draw it is exactly uniform, and the success probability is at least1/2; for l=1 the draw is deterministic. At each compatible nonterminal prefix the unconditional probability of a compatible next step is thus at least θ_0/2. Standard conditional multiplication gives a single trial success probability at least (θ_0/2)^k under (2), including early success (pad the probability estimate with factor1 on already completed trials).

Independent repeated trials, at most

	ceil((2/θ_0)^k) · ceil(1+log_2(1/δ))

suffice for successful acquisition with probability ≥1−δ. Indeed (1−p)^T≤exp(−pT) and the displayed integer repetition bound dominates the required natural logarithm. Each trial uses at most k sampler acquisitions and Gaussian rank tests, all polynomial. The returned bank is always deterministically verified. Failure to find it, including a density too small for a chosen resource cap, is UNKNOWN; it is never a true exact NO. A verified bank can also be used on a node where (2) was not known to hold.

Thus ordinary cross-field rank-discordance acquisition has randomized time (2/θ_0)^{O(k)} poly(N,log(1/δ)), with explicit θ_0≥ceil(R/2)/m. Constant θ_0 gives randomized FPT in k; inverse-polylogarithmic θ_0 yields exp(O(k log log N)) front-end acquisition. These are measured conditions, not universal density guarantees. The prior deterministic span scan remains available as a complete comparator search in N^{O(k)}.

After obtaining the actual bank E_W, the physical exact-target branch operation is unchanged: select an actual cheap readout basis, enumerate ≤2^k actual Boolean profiles, reconstruct all other physical readout values in E_W with the actual cheap field and offsets, reject nonbinary/inconsistent profiles, and impose identical physical material values in the expensive chart. Any consistent expensive chart drops dimension by exactly r_e(E_W)≥R/2. It is the actual pin set, not abstract sampled vectors or expensive-basis proof copies, that is imposed.

A per-node guarantee R≥α(d_c+d_e) with fixed α and k≤k_0 gives the mother's depth O(log N) and branch factor ≤2^{k_0}. Conditional on every unresolved node possessing (2), each acquisition can fail with a controlled probability; union bound over the explicit total node bound, choosing δ small enough, makes probability of any needed acquisition failure as small as desired. This is not an unconditional randomized exact-decision theorem: if no comparator exists at some node, or its measured density bound is unavailable, one returns UNKNOWN or uses another verified backend. A true exact word always requires the original complete physical row checks. This addendum neither supplies a general favorable comparator nor proves any NP inclusion.
