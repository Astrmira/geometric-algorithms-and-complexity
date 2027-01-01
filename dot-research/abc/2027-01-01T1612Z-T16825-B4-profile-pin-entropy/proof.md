# B4/B3: entropy stability of the full exact-count cover relation under local pins

**Status: PROVED** in the ORIGINAL weighted fixed-count m=4n model of main 20-fixed-count.tex. This is a strengthening of existing RAP full-profile local *feasibility* to uniform exponential counting stability, independent of any worst-case reduction. All deterministic near-typical exact high/slot profiles and all locally covering sublinear pin assignments have the same leading log number of full extensions as all typical cover fits, with probability1−o(1). Quantitative loss bound for sufficiently small linear pin fraction included. No claim of exact entropy value, uniform conditional marginals, TV indistinguishability from null, efficient counting, or selected-system-to-full-table hardness transfer.

## 1. Definitions and the uniform result

Original labels IID Bernoulli(p=13/25), conditional nonempty, q=1−p. Given labels each of m=4n independent unordered internally distinct slots weighted f=(0,25/13,25/169,3925/2197) normalized by exact finite mean Z; repetitions across slots retained. Limiting slot profile P=(0,432,36,157)/625, uniform Q=Bin(3,p). For a labeling σ let H_σ=#high vertices, M_j(σ)=#slots with j high vertices (including multiplicities). Cover requires M0=0. Define deterministic δ_n→0 with δ_n≥n^-1/10. Let
 F_n(G)={cover σ: |H_σ/n−p|≤δ_n, |M_j(σ)/(4n)−P_j|≤δ_n for all j}.
 Let N_typ=|F_n|. For any admissible integer exact target (H0,M0,…,M3) in these windows with M0=0, ΣM=4n, denote exact subset F_{H0,M}(G). For W⊂[n] and bit assignment a on W, write N_{H0,M}(G;W=a) for full labelings in that subset extending a.

For every deterministic k_n=o(n), with probability1−o(1) under the original weighted graph law:
 * N_typ>0, and all pairs of exact target tuples in these windows discussed simultaneously.
 * For every W of size≤k_n and every assignment a on W, N_{H0,M}(W=a)>0 iff a hits every slot entirely contained W.
 * On all such locally covering tuples and pins,
    0≤ log N_typ − log N_{H0,M}(W=a) = o(n) uniformly in the sense that the supremum normalized by n converges to0 in probability.
Equivalently deterministic ε_n→0 can be chosen so that with probability1−o(1) all these inequalities with ε_n n hold. In particular the (possibly inefficient) uniform distribution on exact-count solutions gives every feasible sublinear cylinder W=a probability≥exp(−o(n)), uniformly, and zero probability precisely for local uncovered slots. This is stronger than mere existence but not approximate uniformity of all cylinders, equality of individual probabilities, or small TV between their normalized distributions. It controls only the exponential n-scale.

We prove in fact a dimensionless small-linear-pin entropy-loss function in §5, tending to0 with the pin fraction, from which k_n=o(n) follows directly. All counts are for labeled assignments on the entire original observed multistock, not for a chosen subsystem.

## 2. Typical posterior weights and abundance of reserve-rich source assignments

By Bayes, conditional on actual labeled graph G, hidden truth posterior mass of σ proportional to
 w_G(σ)=π(σ) Z_σ^{-4n} ∏_j f_j^{M_j(σ)},
with product prior π (constant conditioning factor for nonempty omitted; f0=0 excludes uncovered truth). At σ∈F_n, uniform
 n^-1 log w_G(σ)=−H(p)+4 D(P||Q)+o(1).
Indeed log prior determined by H/n→p; log factor product by M_j/(4n)→P_j for j=1,2,3 (all strictly positive f_j); and Z_σ→1 uniformly over label fractions in window (distinct triple empirical type counts are polynomial/hypergeometric in fraction, f bounded). Thus there exists deterministic ε_n→0 such that for every graph and any two assignments in F_n their weights ratio ≤exp(ε_n n) (when nonempty). This uses the exact finite-array normalizer, not ignoring it; log Z=o(1) suffices.

Call a source assignment σ reserve-rich if it has at least η n isolated old vertices of each label 0 and1, and at least η n isolated single-slot components of each of the three positive full slot types. An isolated single-slot component means that slot's three vertices all degree1 (no other slot copy touches them), so different such factors disjoint; isolated vertex degree0. η>0 fixed sufficiently small absolute constant. These are exactly the reservoirs used in main RAP proof (20-profiles.tex Theorem Exact projection of full cover relation), but here abundance of such source assignments, not just existence of one, matters. For completeness under true plant conditional typical truth, single vertex incidence ≈3/n by pairwise balance, joint two fixed vertices O(n^-2), so expected isolated vertex count of each label ∼π_l n e^-12. A given slot of type j isolated from all other slots with probability(1−(9+o(1))/n)^(4n−1)→e^-36; expected count ∼4n P_j e^-36 for each j>0. All positive albeit small. Changing one slot alters only boundedly many such isolated vertices/components, giving bounded-differences concentration at linear margins conditional truth; then true truth is typical and thus reserve-rich w.h.p. The specified wide δ_n window contains true high fraction/slot profile w.h.p. by prior concentration and independent slots. 
Hence under the joint planted experiment true σ belongs to Good=F_n∩{reserve-rich} with probability1−o(1). Taking conditional expectation of its indicator given G, the posterior mass of Good is ≥1/2 w.h.p. under the weighted graph law (Markov failure). On such graphs, the weighted mass of Good compared with total F_n is at least1/2 (indeed total posterior mass≥mass of F_n), and the weight ratio uniform bound above implies
      |Good| ≥ (1/2)e^{−ε_n n}|F_n|.                    (1)
Explicitly sumGood w ≥(1/2)sumAll w≥(1/2)sum_{F_n}w≥(1/2)|F_n|min_{F_n}w, while sumGood w≤|Good|max_{F_n}w. This is an exponential counting statement on the original unconditional graph law; no conditioning graph on a rare exact target profile is required. Nor is it assumed a uniformly chosen exact-profile assignment already has reserves; repair starts from any Good assignment satisfying the uniform profile windows.

## 3. Uniform small-set incidence from actual Poisson degree law

Let D_v be original occurrence degrees, Σ_v D_v=12n exactly. Under weighted plant, empirical degree frequencies for each fixed j converge in probability to Pois_12(j). This is the elementary single-root Poisson limit and two-root covariance as in B3 fixed-count local-law proof: conditional typical labels, per-slot vertex incidence≈3/n uniformly and two specified vertices probability O(n^-2), then joint binomial rare-event counts converge to two independent Poisson(12); empirical variance o(n²). Conditioning nonempty label prior irrelevant. Could also derive by finite-depth tree proof in B3. Thus for fixed integer D,
 n^-1 Σ_{v:D_v>D} D_v =12−Σ_{j≤D} j hist_j/n → τ_D=Σ_{j>D}j Pois_12(j),
an exact degree-tail identity. In particular τ_D↓0. 
For any U of ≤tn vertices, #slots incident to U ≤Σ_{v∈U}D_v≤D tn +Σ_{v:D_v>D}D_v. Consequently for every fixed t≥0 and every ε>0, w.h.p. simultaneously all such U meet at most n(ψ(t)+ε) slots, where
 ψ(t)=inf_{D≥1 integer}(D t+τ_D),   ψ(0)=0.
For fixed t choose D with deterministic expression within ε/2 of inf; tail concentration gives statement. Uniformity over actual arbitrary/adaptive U is deterministic once degree frequencies known. ψ nondecreasing, finite concave (inf of affine nonnegative-slope functions), continuous for t>0 and right-continuous at0 by τ_D→0. Thus use ψ at slightly enlarged target fractions without an unstated uniform over continuum. In particular any deterministic sublinear set size bound, all subsets of that size meet o(n) slots with high probability. This avoids crude max degree giving a log loss for k_n as large as n/log n.

For quantitative ψ(t) as t↓0, Poisson tail first moment τ_D=12 Pr(Pois_12≥D)≤12 (12e/D)^D for D>12 (Chernoff). Set L=log(1/t), D=ceil(2L/log L); then for sufficiently small t the bound τ_D≤12 t^(3/2), giving
 ψ(t)=O(t log(1/t)/log log(1/t)).
No assertion that this upper is exact extremal set mass; it is a convenient universal uniform degree bound.

## 4. Deterministic repair from every reserve-rich source and small pins

Fix graph, Good source σ, any target near-typical exact profile (H0,M), W of size≤γn, and prescribed bits a on W hitting every wholly contained slot. Choose γ>0 sufficiently small (absolute) and use the graph-wide incidence event §3 at the deterministic fractions below. 
Step 1: force all W bits. Any uncovered slot now meets W (source covered); if wholly contained W it is actually covered by hypothesis, so every uncovered slot has some vertex outside W. Turn one such vertex high for each remaining uncovered slot, skipping slots already repaired. This restores cover without changing prescribed bits. Let z be fraction of vertices whose labels were changed in these two steps combined. There are at most |W|+number slots meeting W changes, hence
 z≤φ(γ)+ε,   φ(γ)=γ+ψ(γ).
Counts of altered *labeled vertices* at most this even if some step repeated; bound on distinct touched vertices also holds. All slot-type changes caused by these operations occur among slots incident with the touched set, hence at most n(ψ(φ(γ)+ε)+ε') on the graph-wide event of §3. Use fixed ε,ε'>0 when applying the event, then let them shrink at the end. Write a_bound for this fraction.

Step 2: repair exact slot profile. Source profile and target in δ_n windows, both covered; their total ell_1/2 slot histogram difference was at most12δ_n n (three positive types, each count differs≤2δ_n·4n; half sum). Each touched slot changes type with ell_1/2 at most1. Thus number of unit surplus-to-deficit transfers needed is at most n(a_bound+12δ_n). For each such transfer j→h choose an untouched isolated single-slot component whose source (and current) type is surplus j, disjoint from W and all touched vertices, and recolor its three vertices to any type h assignment. This changes exactly one slot type, remains a cover, and never touches W. Because transfers only decrease each initially surplus type until target and increase each deficit type until target, no component needs reusing. Every source had ηn separate components of each label type, at most (γ+z)n of those can touch W or changed vertices, and at most (a_bound+12δ_n)n needed in all repairs. Choose γ, ε,ε' sufficiently small so all costs <ηn/2; this works uniformly for every Good source and target. All untouched reserve type counts in graph may differ between sources, but their lower ηn definition is enough. No common reserve *positions* across sources needed. Labels recolored in this step ≤3n(a_bound+12δ_n).

Step 3: repair exact high count on isolated vertices of degree0 disjoint W. Initial high target difference ≤2δ_n n; changes in Steps1–2 affect high count by at most n z+3n(a_bound+12δ_n). Hence enough unused isolated vertices of whichever label needs changing remain, by source ηn of both labels, and at most |W|+z n were affected before (slot component corrections never touch isolated vertices). Change needed high→low or low→high on these; no slot types affected. W unchanged.
We obtained an actual full exact-profile cover extending a. Total Hamming distance from source, even bounding touch counts pessimistically, at most
 n[2z+6a_bound+74δ_n].
Define deterministic small-gamma radius
 R(γ)=2φ(γ)+6ψ(φ(γ)).
For every fixed small γ and η-compatible correction constants, for any ε0>0, choose ε,ε' small then n large: all repairs simultaneously have Hamming distance ≤n(R(γ)+ε0). ψ continuous and δ_n→0; the same graph degree-tail events support all Good source assignments, all W,a, all integer target profiles in window. γ chosen sufficiently small ensures R(γ)+ε0<1/2 and enough reserve, since ψ→0. This is a quantitative actual local repair, not arbitrary changes to observed slots. G itself is fixed.

Choose a deterministic tie-breaking repair map for each target tuple and pin (e.g. lexicographic vertices/slots/transfers) from all Good source assignments to full solutions of that target restriction. For every output any preimage lies within Hamming ball radius n(R(γ)+ε0), whose size≤exp(n h_2(R(γ)+ε0)+O(log n)), h_2 natural binary entropy, using standard binomial coefficient bound. This is the counting step missing in ordinary RAP feasibility, justified by uniformly many source assignments with reserves. No one-to-one repair is needed. 

## 5. Uniform entropy loss and theorem

By (1) the number of restricted full solutions thus at least |Good| divided by Hamming-ball bound, so on common graph good events,
 0≤log N_typ−log N_{H0,M}(W=a)
 ≤ n[ε_n + h_2(R(γ)+ε0)] + O(log n)            (2)
for every locally covering W,a of size≤γn and every admissible exact tuple. Left bound since exact solutions in typical set. Necessity of local cover obvious: if some wholly contained slot uncovered, no full cover extends it.
For fixed sufficiently small γ, ε0 can be any arbitrarily small constant; hence uniform loss per n asymptotically in probability at most h_2(R(γ)). This yields a quantitative small-linear-pin extension entropy bound, not sharp exact γ*. Using ψ asymptotic in §3, φ(γ)=O(γ log(1/γ)/log log(1/γ)), and φ≥γ, so ψ(φ)=O(γ (log(1/γ)/log log(1/γ))²). Therefore as γ↓0,
 R(γ)=O(γ (log(1/γ)/log log(1/γ))²),
 h_2(R(γ))=O(γ (log(1/γ))³ / (log log(1/γ))²),
with fixed constants for p and m/n. This is an actual small-scale entropy stability estimate rather than the rough repeated square-root incidence bound in RAP (we do not claim the sharper degree-envelope incidence bound is tight). 

For any k_n=o(n), choose γ fixed sufficiently small to make R(γ) and entropy bound in (2) arbitrarily small; eventually k_n≤γn. Then take n→∞ and γ↓0. This proves uniform normalized log-gap→0 in probability and thus existence of deterministic vanishing error sequence as stated in §1. No fixed target profile rarity conditioning and no union bound over all W assignments required; simultaneous property comes from graph-wide incidence events and deterministic repair for every source. If N_{profile}=N_{H0,M}(W=empty), then N_profile≤N_typ and for every feasible sublinear pin
 Pr_uniform_profile(W=a)=N_{profile,pin}/N_profile ≥ N_{profile,pin}/N_typ ≥exp(−o(n)).
Thus all locally feasible restrictions have no exponential-in-n probability loss relative to the full near-typical solution entropy. This does not rule out distinctions at subexponential scales, recover labels, establish uniform local probabilities, or transfer any selected-subsystem minimization through full counts. It shows that the entropy of exact-count cover solutions is robust to any sublinear *locally feasible* assignment, not just a chosen fixed subset. 

## 6. Independent deterministic repair controls (synthetic reserves, not empirical prevalence)

replay.js constructs small actual triple multistocks with a random covered core and explicit disjoint isolated vertices of both labels plus many isolated one-slot components of each type. Random or exhaustive local pins (inner cover checked), independent feasible small integer target profile deviations, applies actual three-step repair and verifies after it that M0=0, H exactly target, all positive type counts exactly target, and every pin unchanged. Default 1,500 random repairs (3,019 actual isolated-slot transfers, 4,029 high-count isolated-vertex flips, 305 cover-restoring high additions), and exhaustive 1,308 local 3-pin/target tuple instances on one actual core stock (not all possible graphs), all exact. Largest actual Hamming distance37 in random control,31 exhaustive. Small/default fixed RNG seeds. Synthetic reservoir stock is essential for finite testing because true isolated single-slot reserves density at c=4 is ~P_j·4 e^-36, extremely tiny: an actual n~10^5 stock almost never has enough. We intentionally do not present synthetic repair success as proof of reserve prevalence or empirical random-graph entropy convergence. Asymptotic abundance proved in §2 and existing RAP argument. 
