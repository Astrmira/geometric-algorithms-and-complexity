# Blind physical readout-class majority correction of legal near words on accepted exact-rank full-iid logarithmic-girth native lifts

2026-12-28. Concise consequence of two prior frozen actual proofs:
- c3-native-actual-full-iid-fixedgap-loggirth-exact-rank-both-shore-uniform-mode-same-pool-series-class-connectivity-rank-up-compensation-proof-20261228.md;
- c3-native-actual-full-iid-uniform-legal-only-majority-trim-decoder-linear-log-entropy-stability-integer-near-exact-fixedgap-loggirth-addendum-20261228.md.

The new point is that the near-to-exact decoder does not need the stored lift dictionary, nor distinct source normals. It mechanically uses the actual homogeneous kernel's readout classes and the returned physical near word. No new raw stock run, hidden source word or near-word acquisition guarantee.

## 1. Scope and raw algorithm

Let B be the actual connected proper square cubic base inventory with n divisible by 3, and A* an accepted width-L full independent-permutation lift after the verified separated girth repairs and exact rank compensation of the mother theorem. Let N=nL, L>=n^C for the fixed sufficient C>=100000 (or the relevant inherited smaller exponent under its established connectivity condition). In particular K=floor(L^(1/4)) and at most K+1 switches were executed. The accepted actual matrix satisfies exactly
       ker_F2 A* = J ker_F2 B,
with J true repeated base coordinates, and its measured physical incidence graph is connected and of genuine Theta(log N) girth. The raw repair algorithm is not given J, B, the base labels, the original random permutations or any solution.

In addition to the mechanical acceptance attributes, the sampled original iid matrix has the simultaneous all-word entropy event of the second mother proof with probability >=1-(L+1)^(-n). Since acceptance probability >=1/3 asymptotically, this event still holds with probability >=1-3(L+1)^(-n) conditional on an accepted trial. It is a distributional legality/near-word condition, not a consequence of rank and girth alone.

Given any actual legal physical word x, compute a full GF2 basis of the actual homogeneous kernel of A*. For each actual material coordinate v let lambda_v be the vector of its readings on that basis, i.e. a row of the material-by-nullity generator matrix. Partition all actual material IDs into classes of identical lambda_v. A zero readout class is permitted and included. Any duplicate base normals, even if their original types are not separately recovered, yield one combined actual class. These are exact identities, not finite-sample similarity or guessed aliases. Because the all-one physical word is an odd particular solution of every actual cubic inventory, every actual odd word has the form 1+Gz (G the chosen generator); identical readouts therefore have identical physical bits in EVERY odd word, including every exact-one word. The readout partition does not depend on the chosen full basis.

The raw correction assigns each class the majority bit of x on its actual material members (arbitrary ties), then verifies the resulting word z on all actual physical rows, including its weight. If z is legal and A*z=1, return the verified exact-one word; otherwise return UNKNOWN. This is a polynomial computation in the actual input size: Gaussian elimination, exact vector equality, physical weight/row verification. If the nullity is zero, all readouts are the same empty vector and this rule is still well-defined.

## 2. Uniform correctness on sufficiently close legal words

In the accepted IID distribution, on the simultaneous all-word entropy event, EVERY actual legal physical word x having actual final defect
                   D_A*(x) <= L/[2000 ln(en)]             (1)
is corrected to an actual exact-one word by the above blind algorithm, for sufficiently large n at the fixed polynomial lift size.

Proof. Use the stored true typed dictionary only in the mathematical analysis. The legal majority modulus of the mother proof applies with
    epsilon' = [D_A*(x)+2(K+1)]/N,
    gamma_L = 12 ln(L+1)/L,
    hbar = (1/n) sum_base_v min(p_v,1-p_v),
where p_v is the actual fraction selected in the base material's fiber. The unknown typed majority rounding has Hamming distance hbar N from x. We may overestimate the initial physical defect by 2(K+1) because each actual switch changes at most two rows. Since L>=n^C with fixed C>=64, both
  n gamma_L ->0,
  2(K+1)/N = O(L^(-3/4)/n)=o(1/[n ln(en)])
hold. From (1) we consequently have epsilon'<=1/[1000 n ln(en)] for sufficiently large n, in the valid binary-entropy range epsilon'<=1/3.

The prior modulus (not merely a fixed-gap statement) yields
  hbar <= 40 epsilon' ln(e/epsilon')+5 gamma_L,
  epsilon'+6hbar <= 241 epsilon' ln(e/epsilon')+30 gamma_L.
By monotonicity of t ln(e/t) on [0,1],
  n(241 epsilon' ln(e/epsilon')+30 gamma_L)
  <= (241/1000) ln(1000en ln(en))/ln(en)+30 n gamma_L
  ->241/1000 <1.
Thus n(epsilon'+6hbar)<1 and, since epsilon'≥0, n hbar<1/6.

The mathematical typed majority word y differs from x by hbar N repeated-material flips. Because |x|<=N/3, the weight of y on the base can exceed n/3 by at most n hbar; trim such excess by at most n hbar base material flips (integer since n divisible by3; if excess is zero trim nothing). The mother proof's legal trim bound shows the resulting actual base legal word has defect at most n(epsilon'+6hbar)<1. Its integer defect is exactly zero, hence it is a true base exact-one word. Its repeated word Z on A* is therefore a true physical exact-one word, by typed completeness, and
                   dist(x,Z) <= 2 hbar N < L/3.          (2)
This uses triangle inequality and costs at most L times the number of trimmed base bits; no trim operation is performed by the blind algorithm itself.

Now every actual homogeneous readout class is a union of entire true base material fibers, because every actual homogeneous kernel vector is repeated by the measured exact-rank property. This holds for arbitrary duplicate or zero base readouts: classes may merge multiple actual base fibers, but cannot split any of them. Consequently every nonempty class contains at least L physical materials. The true Z is an odd word so its bit is constant on that whole class. If the class-majority of x differed from Z, at least half of that class's members (>=L/2) would differ from Z. This contradicts (2), which is a GLOBAL Hamming upper bound <L/3. Thus every class has an unambiguous correct majority, and the blind algorithm outputs exactly Z. It also verifies Z by its actual full physical row counts and actual legality. This conclusion is uniform over every legal x satisfying (1), including an adaptively obtained near word; no selection of a known correct near solution was used.

The proof only uses the unknown typed majority/trim as an existence argument for a close true word. The actual correction is source-dictionary-free and does not require recovering one representative of every distinct original base material type. A zero readout in the odd affine chart forces physical bit one, and the same majority argument still returns that bit. Multiple base types with identical nonzero normals also agree on all odd solutions and are correctly handled without splitting.

## 3. Raw threshold, exact-NO consequence and algorithmic limits

The source size and width need not be known to run the raw correction. A conservative sufficient threshold expressible using only N and the fixed construction exponent C is
                   D_A*(x) <= N^(C/(C+1)) / [2000 ln(eN)].
Indeed L>=n^C implies N^(C/(C+1))<=L, and ln(eN)>=ln(en), so this raw bound implies (1). If the exact dictionary width is known, (1) is stronger. No estimate from the measured minimum class size is assumed: class merging can inflate that minimum.

For an exact-NO base, no legal near word satisfying (1) can exist on accepted outputs with the simultaneous type event, because the blind correction would produce a true physical exact-one word, contradicting measured exact odd chart repetition and base exact-NO. The resulting absolute gap is order L/ln n, NOT a universal fixed fraction. No independent fixed-gap assumption on the base is needed for this particular exact-near transfer. On bases with an actual fixed legal gap, the earlier independent entropy theorem provides the stronger constant-fraction NO lower bound as well.

For context, suppose one later proves a randomized polynomial (or quasipolynomial) algorithm which, on YES outputs in this accepted high-girth IID class, produces an actual legal word of defect O(N^(1-delta)) with fixed delta>0 and adequate success probability. Choose the fixed lift exponent C sufficiently large that C/(C+1)>1-delta. Then for sufficiently large n this near-word error is strictly under the raw threshold, and blind class-majority correction returns a fully verified exact physical word; typed backfill can recover the base solution if desired. On exact-NO accepted outputs no exact physical word can pass verification. Together with the existing exact reduction from the NP-hard base class, bounded randomized sampling/rejection and composition would give the corresponding polynomial (or quasipolynomial) NP decision and witness algorithm. This is only a precise sufficiency condition on a hypothetical near-word acquisition algorithm, not a proof such an algorithm exists. The previously established fixed-gap reduction already makes sufficiently small constant-fraction YES near error enough for decision on that gap promise; the present result adds a direct actual exact witness correction and does not require a fixedgap assumption for the exact-near criterion.

The simultaneous entropy event fails with probability at most (L+1)^(-n) in the original iid trial, and at most three times that conditional on accepted trial. Bounded independent retries and unknown/exhaustion are treated exactly as in the exact-rank theorem. If actual raw verification fails, the repair says UNKNOWN, not a claimed NO. There is no guarantee for arbitrary deterministic rank-preserving highgirth lifts (the earlier cyclic gap-collapse examples warn against this), arbitrary nonlegal words, or arbitrary unit syndromes. There is no claim of finding an input near word, general NP subset BPTIME(n^{O(log n)}), or NP subset BPP. No raw rerun; peer proof audit requested.
