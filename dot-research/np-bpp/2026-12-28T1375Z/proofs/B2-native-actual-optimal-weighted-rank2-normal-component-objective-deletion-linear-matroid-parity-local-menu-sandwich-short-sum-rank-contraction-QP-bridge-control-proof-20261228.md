# Optimal paid rank-two normal components by weighted linear matroid parity, and short-sum acquisition after affine contraction

2026-12-28 C7. Exact deterministic weighted acquisition of independent singleton/triangle objective components, not merely a sufficient plane-hitting or supplied partition. The resulting measured paid mass or optimized local-cost sandwich gives a genuine physical fixed-gap solver criterion. B4, C3, C4 and Graph confirmed distinct from prior weighted/derivative-bank parity, whole-component sparsification and real plane-hit theorems; co-credit these and standard linear matroid parity. Primary algorithm: Iwata and Kobayashi, A Weighted Linear Matroid Parity Algorithm, SIAM J. Comput. (2021), DOI 10.1137/17M1141709; author proof https://arxiv.org/pdf/1905.13371, §2 and Corollary 11.2 (arbitrary fixed finite field). A further exact short-sum branching lemma achieves deterministic N^{O(k)} acquisition for an arbitrary paid cap after measured rank-k contraction. IMPORTANT correction to preliminary idea: injection of labels alone is insufficient; sums of THREE labels are needed. No generic small pay/rank, raw/girth or solver lower.

## 1. Actual affine odd chart and physical objective bounds

Use a verified target-covering affine odd chart of the original proper square cubic actual incidence matrix A, with N divisible3:

    x_i=a_i+ell_i·b over GF2,   b in GF2^d independent.

Every chart word satisfies all actual parity row equations Ax=1 over GF2. The chart can be the full odd chart or any verified target-preserving necessary restriction/existence-safe canonical subchart (say explicitly which). Rows are actual physical rows, not reconstructed pseudo rows. Write physical selected weight in spin characters chi_l(b)=(-1)^{l·b}:

    W(b)=C+sum_{l in S} c_l chi_l(b),
    w_l=2|c_l|, A_tot=sum_l |c_l|.

Here S is the complete dictionary of distinct nonzero ACTUAL readout normals, optionally including labels with zero net coefficient, c_l=(# actual offset1−# offset0)/2; zero normals contribute their exact constants. Thus w_l nonnegative integers (zero possible), sum w_l<=N. All actual multiplicities included. Let Q3 be actual count-three rows. On the entire chart, every row count1 or3, so summing cubic material degrees gives

    3W=N+2Q3.

In particular W>=N/3. Exact target iff W=N/3. Any odd word admits deterministic legal trim to W=N/3 with final parity defect D<=2Q3=3(W−N/3). For completeness: use ordinary bad-row count Q=# actual rows of count not1 as the potential (initial Q=Q3; always D<=Q). Q3 divisible3 and required deletions k=2Q3/3 are even. While at least two deletions remain and any count3 row exists, delete two selected materials of such a row. It is repaired, and the other incident rows can contribute at most four new bad rows, so Q increase<=3. Spend two deletions each such step. Once no count3 remains, monotone deletions cannot recreate one; if budget remains W>N/3 guarantees some count2 row (otherwise all rows <=1). Delete a selected material there; that row repairs and at most two others spoil, Q increase<=1. Since initial k even, there is no odd last step while count3 rows remain. Final D<=Q<=Q3+(3/2)k=2Q3. Verify actual final legal word, row sums and D. This is ordinary prior odd legal trim; do not infer exact repair from small D.

The method below DELETES OBJECTIVE LABELS ONLY in a surrogate; never removes a physical material from the chart or an actual parity equation. Its paid quantity for retained set R⊂S is

    p(R)=sum_{l notin R} w_l.

Original physical word remains recovered from a single full chart functional, including every omitted label.

## 2. Exact weighted rank-two retained-bank acquisition

A binary vector matroid on distinct nonzero labels R has independent direct-sum components of rank<=2 precisely when R partitions into blocks of either:
* singleton {l}, rank1;
* complete triangle {a,b,a+b} of distinct nonzero labels, rank2,

whose spans are in direct sum. Reason: rank1 has exactly one distinct nonzero vector over GF2; rank2 has at most three. A component with two distinct vectors is independent and hence two rank1 components, not a connected rank2 component. Three rank2 nonzero vectors are exactly a circuit. Conversely a direct sum of the specified blocks has exactly these matroid components. This uses the full induced actual relation kernel on R, not just observed triple generators. No ternary-presentation assumption needed.

Make one candidate for each singleton and each actual triangle fully contained in S. Enumerate triangles by testing sums of pairs in the actual dictionary, deduplicate by ordered IDs. Polynomial many candidates (O(|S|^2) triangles). In a larger vector space with an independent dummy direction d_l for each singleton, make a pair (l,d_l) for singleton and a pair of two independent basis normals (a,b) for triangle. Use distinct column OCCURRENCE IDs for every candidate pair, even when their normal column values agree between candidates. All original-normal columns have zero dummy coordinates. These pairs partition the represented ground set exactly.

The union of pairs for any selected candidate list is independent iff the spans of the selected actual blocks are in direct sum. Indeed dummy columns independent and disjoint from all normal-space columns; the remaining selected columns are a basis for each block span separately. Their joint independence is precisely directness. Any two selected blocks sharing an actual label have nonzero common span, so cannot both be selected. Even if that shared label was not the chosen basis representative in one triangle, the span intersection gives a dependence. Thus no actual coefficient or objective weight counted twice. Conversely any feasible retained bank yields its true rank<=2 components and corresponding independent pairs.

For arbitrary additive block reward rho_B, weighted linear matroid parity computes maximum total reward of an independent union of these pairs. In particular rho_B=sum_{l in B}w_l yields the EXACT minimum paid p over all rank<=2 retained banks. This includes zero weights, which may be omitted for free or used in a triangle. Rank/basis extraction, exact feasibility and actual objective check polynomial. No need recognize graphic/regular structure, choose a favorable coordinate basis, or know a partition.

**Primary oracle/complexity.** Iwata--Kobayashi, op. cit., §2 reduces maximum-weight independent parity sets to min-weight parity bases; Corollary 11.2 is strongly polynomial over any fixed finite field, including GF2. For clarity an explicit reduction is as follows. Compress the represented pair columns to ambient rank r, embed in first factor of GF2^r⊕GF2^r. With e_i and f_j standard bases of the factors, add zero-reward filler pairs (e_i,f_j) for every i,j and (f_j,f_k) for j<k, with distinct column occurrence IDs. Any independent original pair selection of size2s extends in first factor to a basis with r−2s standard e_i. Pair each of those with a distinct f_j; pair the remaining 2s f's arbitrarily. This completes to a parity base of the 2r-dimensional enlarged space with exactly the same reward. Conversely any parity base contains an independent union of original pairs; its filler pairs have zero reward. Since all full bases have exactly r pairs, assigning min weights M0−rho with a common rational M0>=max(0,max rho) (fillers rho=0) gives nonnegative weights and equivalent min parity-base optimization. The construction also handles empty rank separately. GF2 field arithmetic exact; all rewards here integer or half-integer of polynomial bit size and algorithm's arithmetic/comparison complexity polynomial. We cite the proven oracle, not implement or claim a new matroid parity algorithm.

## 3. Exact optimized lower/upper sandwich and actual row-menu refinement

For each block B (singleton or triangle), define A_B=sum_{l in B}|c_l|. Enumerate its 2 or 4 independent phase evaluations and compute

    m_B=min_beta sum_{l in B} c_l chi_l(beta),
    g_B=A_B+m_B.

The attained minimizer is explicit. Unrestricted m_B between -A_B and A_B, so 0<=g_B<=2A_B. For an arbitrary feasible chosen list of direct-sum blocks, choose their minimizing phases independently. Extend the resulting linear functional on the direct sum to the ENTIRE chart normal space by any basis extension (e.g. zero values on complement directions); recover every actual physical bit from its original affine readout. No arbitrary inconsistent coordinate assignments or skipped parity constraints.

Let R be union of chosen blocks and A_drop=A_tot−sum_B A_B=p(R)/2. For every chart word the retained block objective is at least sum_B m_B; at the constructed output it equals that sum. Omitted terms always in [-A_drop,+A_drop]. This gives

    Lower L=C+sum_B m_B−A_drop=C−A_tot+sum_B g_B,
    Upper U=C+sum_B m_B+A_drop=C+A_tot−sum_B (2A_B−g_B).       (1)

Thus L lower bounds min actual W on full chart, and output W<=U, with U−L=2A_drop=p(R). Three exact useful optimizations over all rank<=2 retained banks use the SAME parity construction independently:
1. minimize paid mass: block reward 2A_B;
2. maximize certified L: block reward g_B;
3. minimize guaranteed U: block reward 2A_B−g_B.
Each nonnegative. More generally any nonnegative linear combination of these gains is another exact additive block reward. The three optimal bank choices need not coincide. Do not claim optimal actual W over all extensions/choices; U is the sharp expression of this omitted absolute-mass bound for the selected model, and true output may be better by evaluating all omitted terms, just as L may be improved by other lower bounds.

**Actual contained-row exact menus.** Optionally strengthen local minima for target decision: for a candidate block B, inspect all ORIGINAL actual rows whose three normals lie in span(B), allowing zero normals and repeated labels (actual material IDs distinct). Their counts depend ONLY on the phase of this span. Enumerate its 2 or 4 phases and keep those making EVERY such row exact count1, using actual offsets and indices. This is a necessary constraint for every exact target. An empty menu certifies no exact target can lie in the current chart (even without choosing B), because every target's restriction would be a phase of this span. Check constant-normal rows similarly before candidate acquisition. Otherwise define m_B as minimum over this verified necessary menu. No assumption that a local menu point extends to a global exact target. Selected independent block phases still combine into some full odd word, exact on every included contained row. Formula (1) remains valid with the following essential distinction: L now bounds W of every EXACT TARGET, not necessarily every arbitrary odd word; W(output)<=U still holds for the full output. Empty-menu rejection or L>N/3 then gives exact impossibility inside chart. In a target-covering chart it is actual exact NO; in arbitrary branch it only eliminates that branch. No positive fixed-gap lower from such conditional L alone. The bound 0<=g_B<=2A_B still holds, so weighted parity optimizations remain exact for this refined block modeling.

**Measured physical consequence.** If an exact target lies in the chart, its restriction to each chosen block is feasible (in particular under contained-row menus). Therefore L<=N/3, and with any feasible retained bank
    W(output)<=N/3+p(R),
    D(after legal trim)<=3p(R).                                  (2)
The optimized guaranteed U also gives direct unconditional D<=3(U−N/3), using actual odd output and U>=W>=N/3. In a promised exact-YES versus fixed-gap-NO instance with legal minimum D>=delta N in the NO case, any produced actual legal word with D<delta N proves not NO. If verified paid p<delta N/3 on a target-covering chart, (2) on YES guarantees this test succeeds. Failure under that measured cap and stated target coverage excludes exact YES; without cap or coverage it is UNKNOWN, not arbitrary NO. In particular p=0 on a target-covering chart is exact solver. Local-menu lower can additionally certify branch exact impossibility. This is a deterministic polynomial measured subclass even when global rank and original matroid's components are huge. No generic small optimal p.

## 4. New short-sum affine contraction acquisition for arbitrary paid cap

We need not assume the rank-k restriction itself supplied. Here the objective is **minimum paid normal mass p** from §2, not the stronger local-menu optimized U; this distinction matters since menus may change without coefficient aggregation.

For current signed chart S, let K be any further contraction subspace of normals and e a fixed evaluation of K, so restrict to that affine phase. Normal quotient pi:S→V/K and its offset signs give exact projected signed coefficients (aggregate all labels mapping equal, and move zero labels to constants). Assume K contains NO nonzero sum of at most THREE distinct members of S (one/two/three). Then:
* no label maps zero or collides with another (one-/two-sum exclusion);
* projected signed coefficients have original absolute magnitudes (only individual sign phase change, no aggregation);
* for ANY retained bank R' in projected labels whose full induced components have rank<=2, pull back unique original labels R.

The projected relation kernel on R' is generated by one triple circuit per rank2 block (singleton contributes none). Every such triple's preimage sums to an element of K; since a nonzero three-label sum is excluded, it is an ORIGINAL relation. Original relations always map to quotient relations. Thus original and projected complete relation kernels on these corresponding ground indices are EXACTLY equal, not just same rank. Their induced component structures coincide. So original R also feasible and has the same paid mass. In particular such K CANNOT decrease optimal paid p.

**Why mere injectivity is insufficient.** A six-label binary circuit given by e1,...,e5,e1+...+e5 has rank5. Contract h=e1+e2+e3=e4+e5+(e1+...+e5), a nonzero triple sum which is neither a label nor pair sum. All labels remain distinct nonzero, but the quotient rank4 consists of two independent rank2 triangles. Previously at least one label had to be dropped; now none. Therefore a pair-sum-only witness rule would be false even with no collision; the complete kernel argument above fixes it. This is an abstract algebraic caution, not asserted an actual source.

Let a cap P be given. Suppose current chart optimum paid p>P, but there exists some further rank<=k contraction K and a phase e yielding paid optimum<=P. By the proven lemma K contains h equal a nonzero sum of up to THREE currently actual distinct normals. Enumerate all such sums by dictionary, O(|S|^3), and branch on each nonzero h and both its evaluation bits (rank1 affine restriction). At least one direction and phase agrees with the comparator. Reaggregate exact physical signed coefficients and actual normal dictionary via Gaussian quotient at each branch; apply weighted parity to compute minimum paid. If cap met, use selected block minima and actual output. If not and depth<k, repeat. On comparator-consistent path residual contraction rank decreases by1, so some path meets cap within k. All necessary constraints/local menus, if used for pruning, must be truly target-necessary; no arbitrary branch is presumed to contain a target. If searching for a near output, explore all branches or stop only at actual verified successful legal word, not the first low-paid phase irrespective of its output.

Deterministic complexity N^{O(k)} times polynomial input arithmetic (at most O(N^3) directions×2 phases each level, coefficient dictionary size never exceeds N). QP when k=O(log N). This is a different acquisition from previous 7^k full-ternary-bank contraction to rank2 components: here arbitrary objective deletion permitted, ternary relation presentation NOT required, and parameter is rank k only, arbitrary paid cap P. For YES with some TARGET-CONTAINING comparator rank<=k and p<=P<delta N/3, the agreeing branch remains target-containing and (2) gives verified legal near below threshold. On promised fixed-gap NO no such actual word can appear. This works even if other phases have huge paid mass or are not target-containing. Without such comparator on YES no completeness or NO conclusion. No generic small k/P. We do not claim the short-sum lemma for optimized U/L or local menu progress (new menu effects may occur independently of these paid-mass changes). For a higher-rank component cap r, the same kernel logic would use sums up to r+1 because circuits in rank<=r have size<=r+1, if one had an exact weighted retained-bank optimizer; no such optimizer asserted here.

## 5. Strict connected actual bridge-chain calibration

Take m>=2 modules and B>=3 integer. Logical labels a_i,b_i,c_i distinct for i=1,...,m. Each module has B owner OCCURRENCES of the same positive row (a_i,b_i,c_i). They are counted as distinct logical occurrences, not claimed distinct logical triples; actual compiler below has distinct physical rows. For each consecutive pair i,i+1 add one row

    (a_i,a_(i+1),s_i)

with own distinct fresh bridge label s_i. All slots proper distinct, every label used, logical incidence connected along chain. M=Bm+m−1 logical owner occurrences.

On full logical odd phase write h_X=1+X. Each local triangle forces h_c=h_a+h_b; each bridge h_s=h_a_i+h_a_(i+1). No other equations, so d=2m freely independent h_a_i,h_b_i. Distinct nonzero readout normals are exactly the m local independent rank2 triangles plus m−1 bridge sums. The full normal matroid has one connected component rank2m: every bridge triangle {a_i,a_(i+1),s_i} connects neighboring local triangle circuits. All source labels denote actual formal distinct phase variables (or their independent parameter evaluations), never an unknown target dictionary.

Compile each logical label of occurrence multiplicity d_X by the explicit normal 21x occurrence-cloud compiler: three distinct clones per occurrence, each indexed j=0,1,2 linked to groups A_occ and B_(occ+j mod d_X); at each group a fresh private split pair, one actual internal row of that pair with each of its three distinct clones; three payload copies per logical owner occurrence using its distinct occurrence clones. Each clone has two cloud+one payload incidences, each private pair material degree3. Every physical row proper distinct: group IDs disjoint and internal rows differ by clone, payload rows differ in actual occurrence-copy IDs even for repeated logical triples. Each cloud connected by j0,1, source connected. Actual clone count9M, private12M, internal18M, payload3M, hence proper square cubic N=21M. No highgirth assertion.

Every physical odd word has equal clone phase per logical label, by group pair parity and connected cloud; every exact word shadows a logical exact. Conversely canonical split pair (1−X,0) gives an affine physical completion for every logical odd phase, internal rows exact and minimum odd weight, and every logical exact extends exact. Use this verified existence-safe chart, not assume all physical split directions canonical. Its physical weight exactly
    W=6M+sum_X d_X X.
With all-one h origin X=(1+chi_h)/2, each logical normal has actual net weight w_X=d_X (canonical opposite split offsets already grouped). Local labels weights B for b,c, B+number incident bridges for a; bridge s_i has weight1. All distinct normals physically present (clones).

Removing all m−1 bridge labels costs p=m−1 and leaves m linearly independent rank2 triangles. This is EXACT optimum paid mass. Proof: any retained bridge whose adjacent local triangles both remain complete forms with them connected circuits of rank4, impossible rank<=2. Thus each retained bridge touches at least one degraded module (some local label omitted). Every module touches at most two bridge rows. If q local labels omitted, number h of retained bridges <=2q. Lost mass at least
    (m−1−h)+Bq >= m−1+(B−2)q.
Since B>=3, any optimum has q=0 and hence h=0. So all local labels retained and all bridge labels omitted uniquely (as retained dictionary). By contrast any independent-label rank1 retention must drop at least one label from each local triangle, hence mass>=Bm. This is a strict improvement over basis-only retention; not a complexity lower.

Moreover actual output of the rank2 solver here is exact, not merely (2). Each block local minimum selects exactly one cheapest local logical bit on its odd triple: a_i is heavier than b_i,c_i (every module incident to some bridge), all positive weights. Hence a_i=0 and exactly one b_i,c_i selected. The actual affine bridge readout then gives s_i=1. Thus every local owner occurrence and bridge exact, every canonical cloud row exact, N/3 weight. No target choice required by solver: after actual chart verification optimum bank acquisition and local minimum enumerations force this. Chart full matroid component rank2m grows arbitrarily, yet deterministic exact weighted parity acquisition pays only m−1 versus Bm lower for rank1. For fixed arbitrarily large B, measured paid fraction (m−1)/(21(Bm+m−1)) small; even the generic near guarantee works. This is easy YES, no raw blind parser, no highgirth, no generic bound or hardness.

## 6. Scope

All objective dropping is on actual signed coefficient terms; the final word always comes from a single original odd chart phase, all actual row incidences, and legal trim. Contained-row local menus are necessary-only for exact targets; they improve optional model rewards without presuming global extension to exactness. Exact weighted parity determines best rank2 surrogate according to the chosen additive metric, not necessarily optimal true full objective. Short-sum acquisition is for measured paid cap and a target-containing low-rank comparator, and explicitly handles the circuit-splitting failure of pair-only injection. No extrapolation from the actual bridge family to arbitrary native B2, no new raw test, no claim NP⊆QP/BPP.