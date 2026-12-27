# Rank-light compiler lifts: all exact targets fiberconstant, and physical ultranear-to-exact amplification

Frozen 2026-12-27. Pure finite actual incidence mathematics on the good events of the previously proved randomized typed-lift rank-control theorem. This makes raw quotient pins target-safe for ALL exact native words on the favorable distribution, and gives a mechanical majority decoder from an actually supplied sufficiently low-defect native word. It does NOT provide an algorithm to acquire such a low-defect word or prove NP inclusion.

Mother proofs:
 root-b2-native-iid-cubic-lift-robust-entropy-separated-cycle-ranklight-switch-repair-joint-distribution-proof-NAV-20261227.md
 root-b2-native-feige-ranklight-uniform-mode-heavy-normal-frequency-blind-fiber-quotient-polynomial-recovery-proof-NAV-20261227.md
 root-b2-native-feige-triple-deficit-compiler-exact-base-GF2-real-chart-zero-pin-gradient-raw-ranklight-source-reconstruction-NAV-20261227-proof.md

Let base be the actual cubic Feige compiler of N0=210M rows/materials, L=N0^C sheets, C>=64 fixed, total N=N0 L. A denotes original independent random typed lift incidence matrix over GF2, A' repaired actual matrix. Write K'=ker A', K0 repeated base homogeneous kernel, H=ann(K0) in K'^*. On the favorable distribution H is recovered mechanically by the heavy raw normal frequency rule (prepin chart). Let eta=L^(-1/8), Kcap=floor(L^(1/4)). The repair theorem gives at most Kcap actual same-type swaps, all nonbase homogeneous modes of A' near uniform in every material fiber, and the initial robust profile dichotomy for all words with homogeneous syndrome <=2Kcap. Rank-light accepted r<=1 gives exact raw H acquisition on these good events. Allones is a repeated odd word because actual rows ternary.

## 1. All exact words are repeated, not merely one witness

If x is ANY native exact-one word on A', the sum of its incident selected bits over all N rows is N. Every material has degree three, hence weight W(x)=N/3. Set z=1+x over GF2. Since every row odd, z is homogeneous, z∈K', and W(z)=2N/3. If z were outside K0, the uniform-mode theorem says every material fiber has one-count between (1/2-eta)L and (1/2+eta)L. Its overall weight would be <=(1/2+eta)N, contradicting 2N/3 for large L. Therefore z∈K0 and x is precisely the repeat of a base exact word. There are no extra nonbase exact targets on this good distribution.

Consequently the raw recovered heavy-normal pins H(z)=0 are genuinely necessary for EVERY exact target in the actual accepted good lift, not just a hidden repeated witness. This improves the earlier conditional existence-safe chart statement. No arbitrary off-distribution heavy-frequency graph is implied to have the same property.

## 2. Actual ultranear defect D<=Kcap implies exact repeated-base reconstruction

Let x be ANY physical binary word of the repaired native inventory, not necessarily a legal packing or an odd word. Write D for its actual number of non-onehot original rows, i.e. count of rows with 0,2,3 selected materials. If D<=Kcap, there is a deterministic raw-only exact word decoder under the stated good events, as follows.

We may (target-independently) require at most Kcap/4 repair switches: the actual short cycle expectation is O(N0 3^G)=o(Kcap) in the repair proof, so Markov gives this stronger event with probability 1-o(1). All previous repair steps remain possible and rank controlled; the number of switches is no greater than the initial short cycle count. This condition can be verified by the reduction when accepting a sample. Let s<=Kcap/4 be its switch count. For z=1+x, syndrome under A' is A'z=A'x+1, because A'1=1. The parity-violating rows (counts 0 or 2) are a subset of the actually failed rows; count3 fails exact-one but is still odd, and is not falsely counted in the syndrome bound. Thus |A'z|<=D. Each same-type switch changes at most two actual row equations, so |Az|<=D+2s<=3Kcap/2<=2Kcap. Apply the proved initial robust profile dichotomy to this actual word z.

If every fiber of z were in its uniform band, W(z)<=(1/2+eta)N. But the actual row sum identities for x with D failures give
       N-D <= 3 W(x) <= N+2D,
since each good row contributes exactly one and a failed row contributes between zero and three. It follows W(z)=N-W(x)>=(2N-2D)/3, greater than (1/2+eta)N for sufficiently large N since D=o(N) and eta tends to zero. Uniform band impossible.

The deterministic band gives a nearest bit pattern b on the BASE material types with even parity in every base row. In each fiber z differs from the repeated b bit on at most 2eta L physical labels. Thus y=1+repeat(b) is a repeated odd word of the actual repaired lift, and x differs from y on at most 2eta L labels in EACH individual base fiber. No deck labels are yet used to construct the decoder; this is the correctness argument.

Prove y is exact-one. If its base word has a failed base row type, it has odd count and is not one, hence has count THREE. All L physical copies of that row type in y have their three bits selected, even after typed switches. Each of its three material fibers has at most 2eta L discrepant bits in x. Same-type incidence bijections mean that each discrepant material copy can touch exactly one of this particular row type's copies. Hence at most 6eta L of these L physical rows have any discrepant bit (union bound, not assumed independent or disjoint). All other copies still have count3 in x and are genuinely failed, giving
       D >= (1-6eta)L.
This contradicts D<=Kcap=o(L). Thus every base row exact, and y is a true exact native word (indeed repeated source completion). No base target supplied.

**Raw decoder:** compute the actual projected normal classes using recovered H. Two physical labels sharing the same projection of their homogeneous evaluation normal modulo H have the same value in ANY repeated odd word y=1+repeat(b), because p_u|K0=p_v|K0 and the allones particular bit is the same. Each such projected class is a union of entire actual base material fibers; in every one of those fibers x differs from y on fewer than half the physical copies. Therefore in this whole class the actual value of y is the STRICT majority of the physical x bits. Set every label of the class to that majority. The result is precisely y, with no deck-label information: all that is computed is the actual kernel, raw heavy-frequency H, its projected normal classes, and physical majority counts. Confirm all N original rows exact-one. This exact decoder is polynomial in N. It requires the actual input word with <=Kcap failures, and the stated good-event conditions; it is not a method for finding that word. An arbitrary proposed word/graph outside these proved events can still be majority-rounded and checked, but failure is UNKNOWN and a false candidate is never accepted.

## 3. Stronger optional ultranear threshold L/log N from the same profile estimate

A useful extension is a longer error threshold, requiring one additional high-probability entropy event but no change in rank repair. Fix small absolute eta0=1/1000. Define
       tau = floor(eta0^2 L /(100 ln(eN))).
We prove that with probability 1-o(1) on the original independent typed random lift, EVERY binary word with |Az|<=tau lies in a global uniform or deterministic band with parameter eta0 instead of eta, by reusing only the robust row-type dichotomy estimate.

For completeness: arbitrary row pattern distribution q on eight triples, parity error fraction delta_r, entropy deficit D'_r=(2/3)sum h(p_i)-H(q) satisfies
       D'_r >= (1/3)sum_{pairs} I(X_i;X_j)-h(delta_r).
With mu_i=1-2p_i, parity-error indicator and Pinsker give
       |mu_k-mu_i mu_j| <= 2delta_r + sqrt(2 I(X_i;X_j)).
If total syndrome t<=tau then delta_r<=tau/L<=eta0/4 for large N. If any row has one defect |mu_k-mu_i mu_j|>eta0, the associated mutual information is >=eta0^2/8. Consequently sum_r D'_r >= eta0^2/24 - sum_r h(delta_r), with L sum h(delta_r)<=t ln(eN/t)<=tau ln(eN)<=eta0^2 L/100. The exact expectation type bound of the mother theorem (sum over all actual profiles and eight-pattern row types) gives probability of any such word at most
       exp(11 N0 ln(L+1) - eta0^2 L/24 + eta0^2 L/100)=o(1),
since L polynomially larger than N0 ln L and eta0 a fixed positive constant. Thus all near-homogeneous words below this larger threshold have every row defect <=eta0. The same elementary connected base dichotomy gives either every |mu|<=2eta0, or every |mu|>=1-3eta0 with correct base parity signs. No sparse-exclusion or repair cluster theorem is needed for THIS extra profile statement; those were separately essential for maintaining uniform nonbase homogeneous modes during rank repair.

Intersect this extra high-probability event with the prior favorable lift distribution (including verified/measured r acceptance). At most Kcap repair switches are already sufficient, and Kcap=o(tau). For any x of actual defect D<=tau/2 on the repaired output, original homogeneous syndrome of z=1+x obeys |Az|<=D+2Kcap<=tau for large N. Weight again excludes uniform band (D=o(N), eta0 small). In deterministic band x differs by <=2eta0 L labels in each actual base fiber from a repeated odd y, and any failed base row type would create at least (1-6eta0)L actual failed physical rows in x, which is much larger than tau/2. Therefore y exact and the same raw H-class majority decoder gives its exact native bit word.

This yields an actually defined larger threshold Theta(L/ln N) for exact amplification. With the fixed polynomial blowup N=N0^(C+1), L=N0^C, one has L/ln N=N^(C/(C+1))/ln N. For any specified constant a<1 one could choose a sufficiently large FIXED polynomial exponent C so that this threshold eventually exceeds N^a; this is not superpolynomial padding and does not weaken the parent's fixed positive soundness gap. It does not produce a word with that defect bound, and the threshold is still sublinear relative to N, not an arbitrary fixed positive fraction. The original D<=Kcap theorem already followed from the prior robust event and the stronger small repair-count event without this extra entropy lemma; the larger threshold uses the explicitly additional high-probability estimate above.

## 4. Odd-word weight quantization

On the original favorable repair event without the extra eta0 condition, every actual odd word x (A'x=1) has z=1+x in the homogeneous kernel. It is either repeated (all physical fibers constant), or its weight is in [(1/2-eta)N,(1/2+eta)N] by uniformity of nonbase modes. In the repeated case W(x) is an integer multiple of L, and its base odd word has W_base>=N0/3 by row counting. Since N0 divisible by three, base weight excess obeys
       3(W_base-N0/3)=2·(#base rows of count3).
Thus a positive excess is an even positive integer, at least 2. In particular for sufficiently large base N0 (so the uniform lower band is greater than N/3+2L), any odd raw word with W(x)<N/3+2L is necessarily exact-one. This is a genuine coarse spacing of odd-word weights near the legal optimum, not an algorithm for minimizing that weight. A legal exact target has W=N/3. No conclusion about words not satisfying odd parity is taken from this spacing; Section 2/3 handles their actual row failures instead.

## Scope and remaining bottleneck

The accepted favorable random lift now has exact raw semantic chart, all exact targets fiberconstant, and strong conditional near-to-exact/odd-weight amplification. Raw majority extraction needs no deck labels. But a general method to find an actual native word of defect <=Theta(L/log N), or odd word of weight <N/3+2L, remains unresolved. The original absolute fixed positive gap reduction needs a genuine actual approximate solver, not merely an exact decoder once such a word is supplied. We make no claim of such solver from the amplification. The random high-probability conditions and row-count arithmetic are explicit, sense of D is actual physical failed one-hot rows, not parity alone. Independent audit requested. No new numerical run, no ETH or general complexity lower bound.
