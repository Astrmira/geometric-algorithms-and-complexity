# Overlapping normal block symbolic responses: exact hidden-kernel XOR selectors and measured rank compression

C3/B4/C4/NAV, 2026-12-28. Pure abstract combinatorial extension of the finite symbolic two-map template theorem. Direct-sum blocks are no longer required. New contribution is the exact compilation of all global normal-space dependency constraints into selector equations, effective rank acquisition across all template modes, and semantic local-2SAT affine-hull prefilter. **Backend credit:** the minimal SCC generator algorithm for 2SAT with bounded-rank affine XOR constraints is the earlier B4 theorem, independently used by C4/C7 and confirmed by them and NAV. The credited recent application is `c4-b4-native-actual-near-coordinate-rank2-plane-dictionary-triangle-relation-kernel-colliding-row-span-complete-acquisition-2SAT-small-syndrome-conditional-QP-strict-K4-proof-20261228.md`, §3. We reproduce its short argument solely for self-contained use, not as a new standalone result. No instance access, no generic favorable parameter.

## 1. Actual normal-space glue and two-response maps

Let V be the full measured active binary normal span, or a larger verified phase normal span. Every phase is an arbitrary functional on V, with known offsets included in local tables. Suppose subspaces V_i together span V; they may overlap and need not have pairwise-trivial intersection or direct-sum geometry. The local state set is D_i=V_i*. A verified actual nonnegative cost factorization on the true phase chart is

    Q(b) = sum_f F_f((b|V_i)_(i in scope(f))),    F_f>=0,    |scope(f)|<=2.

This is a genuine identity for all global phases, as in the prior theorem, and zero of Q means every local relation R_f={F_f=0} holds. Local factor tables can be defined on all formal tuples, or incompatible tuples can be rejected: the exact glue below ensures that only true compatible tuples ever yield a global witness. For abstract binary-state systems choose finite 0/1 tables; no unverified native meaning is inferred.

Select a template block subset B. Put U_B=sum_(i in B)V_i, d_B=dim U_B (not the sum of their separate ranks). Let H be all genuine evaluations η on U_B satisfying the selected original zero factors entirely scoped within B. Enumerate genuine evaluations of U_B; these automatically agree on ALL template overlaps and dependencies. Every global true target restricts to H. Empty H is a necessary exact obstruction, under the chart's verified target-covering premise. Nonempty H alone does not guarantee any extension, as the separate six-anchor C6 NP-complete boundary demonstrates.

For every i supply two candidate response maps

    m_i^0, m_i^1 : H -> V_i*.

For i in B require both maps to equal η|V_i. All maps are genuine per-block functionals, but different blocks' outputs may disagree on the same global normal. They may be nonlinear functions on H. The desired certificate is one assignment of the selectors t_i∈GF(2) such that *every* η∈H has a genuine global functional b_η with

    b_η|V_i = m_i^(t_i)(η) for all i,

and Q(b_η)=0. Hence the response would extend every template mode and preserve existence, not necessarily all true target words.

As in the direct-sum theorem, universal unary and binary local zero tests give a 2SAT formula on the selectors, forbidding a candidate value/pair whenever it fails some local relation at some η∈H. Add pair-overlap tests: for every pair i,j, for each candidate combination, reject it if at some η their functionals differ on a basis of V_i∩V_j. Each such forbidden combination is again a two-literal clause. All geometry, local mode and overlap tests are exact Gaussian operations and finite enumerations on the supplied maps.

The resulting local formula is necessary, but pairwise normal agreement does NOT in general guarantee one global phase. This failure is algebraic, even when all pairwise intersections are zero.

## 2. Complete hidden linear dependency equations

Form the formal vector-space direct sum D=⊕_i V_i, and the onto linear map σ:D→V sending a tuple (v_i) to sum_i v_i. Let K=ker σ. Each tuple of candidate outputs on one η is a linear functional on D, by summing its independent component evaluations. It is the restriction of a global functional on V **iff** it vanishes on K. Indeed σ induces D/K≅V, so annihilating the kernel is precisely descent to this quotient; the descended functional is unique since the V_i span V. This is true independent of any pairwise overlap hypothesis.

Pairwise overlap identities correspond to kernel vectors supported on two blocks: for v∈V_i∩V_j put v at i and j, zero elsewhere. Let R⊂K be the span of all these pair relations (generate it using intersection bases; check by Gaussian elimination). The pair overlap clauses of §1 already ensure annihilation of R at every template mode. Choose h_1,...,h_s extending a basis of R to a basis of K, where s=dim K−dim R. Any kernel vector h_j is a finite tuple (v_{j,i}) with v_{j,i}∈V_i and sum_i v_{j,i}=0. No assumption of ternary support or small hidden rank is made.

At a fixed η, writing the unknown selector as the actual binary bit t_i, the scalar chosen output evaluation is

    m_i^(t_i)(η)(v_{j,i})
       = m_i^0(η)(v_{j,i})
         + t_i [m_i^0(η)(v_{j,i})+m_i^1(η)(v_{j,i})]

in GF(2). Thus annihilation of h_j is exactly ONE affine linear equation on selectors, for each η and each j. Compute this equation literally from the candidate maps. Include all s|H| rows (or the compressed versions below), giving a system A t=b over GF(2). Unknown variables remain the same selector bits used in the local 2SAT formula. Neither the output maps themselves nor their entire functional dependence on η is assumed affine.

**Equivalence.** There is a symbolic globally exact response from the supplied two-map bank iff the combined local 2SAT formula and these affine XOR equations have a satisfying assignment. Forward: the given global functional imposes every local/overlap test and annihilates K. Reverse: for every η the selected tuple satisfies all local zero tests; agreement on pair intersections implies annihilation of R and the additional affine equations annihilate the remaining basis h_j. The descended global functional on V therefore exists uniquely and realizes those exact output restrictions. On the template it equals η because those blocks were fixed and span U_B. Its actual objective is zero by the checked factor identity. Any directions outside the measured phase span not used in the objective can be extended independently. If the combined selector search fails, this is a failure of the measured map bank, NO general target infeasibility inference.

When s=0 the 2SAT formula alone is exact, including overlapping blocks; this special case is mechanically checkable from actual span dimensions and intersection-generated relations. In particular no abstract incidence tree assumption is needed for deciding whether pair overlaps are complete.

The paid variant of the previous theorem applies unchanged: if some objective factors are deliberately omitted and upper bounded with total τ, keep ALL phase consistency equations, make all retained factors zero, and obtain Q≤τ. For actual cubic odd Q_3 with N divisible by 3 this gives a legal word after deleting 2Q_3/3 selected bits and parity defect D≤2τ. Dropping a phase-consistency equation is not such a paid objective omission; without a genuine global functional the word backfill is not justified.

### Compatibility catalogue caution

If one starts with finite explicit response catalogues, the prior signature compression by unary/pair universal compatibility can be used only after also recording the map's contribution to the hidden equations. For each map at block i include the complete vector of evaluations m_i(η)(v_{j,i}) for all chosen hidden rows and all η in its signature (or sufficient spanning profiles). Maps with identical full signatures can be replaced by a representative without changing any local test or hidden sum. If every block then has at most two classes use the theorem. Pure equality of local compatibility signatures alone does not suffice with hidden kernel constraints; it could discard a map whose contribution is needed to cancel a distant dependency.

## 3. Credited 2SAT plus rank-k XOR backend, and an exact affine hull prefilter

The number of independent selector equations is the **measured matrix rank**, not the number of normal-space hidden dependencies. Initially row reduce A and its RHS. An inconsistent augmented system gives no map-bank solution; otherwise let its rank be k. The earlier B4/C4/C7 exact bounded-syndrome 2SAT theorem gives deterministic n^{O(k)} polynomial work, where n is the number of selector variables. Here is its elementary generator proof and the useful preceding hull compression.

Solve the local 2SAT formula alone by the ordinary implication graph algorithm. If infeasible, stop with no map-bank solution. Otherwise choose any satisfying t^0 and translate y=t+t^0 over GF(2). Every translated clause holds at all-zero; after simplifying tautologies, repetitions and constants, each is of one of the following forms:

    y_i => y_j (i.e. not y_i OR y_j);
    not y_i OR not y_j;
    not y_i.

Thus feasible flips form upward-closed sets for the directed positive implication arcs, excluding all forbidden unary vertices and simultaneous conflict pairs. Collapse strongly connected components of these implications. Every feasible y is constant on each SCC. Conflicts inside one SCC make it forbidden; other conflicts are inherited on SCC pairs. The condensation is a finite partial order via reachability, and the selected SCC set is an upset. Every such conflict-free, nonforbidden upset is a valid local satisfying assignment.

For a useful exact semantic prefilter, call an SCC flippable if its upward closure itself has no forbidden vertex or conflict edge. This is mechanically checked in polynomial time. It is equivalent to being selected in any local satisfying assignment: any upset containing it must contain the entire closure and constraints excluding selections are hereditary; conversely its closure itself is a feasible set. Any successor of a flippable SCC is flippable. Hence the affine hull of *all* local satisfying selectors is exactly t^0 plus the freely allowed linear SCC switch space of the flippable SCCs. Proof in flipped SCC coordinates: the zero set is feasible. For every flippable SCC C, the indicator of its upward closure is feasible. In topological order the matrix of these closure vectors on flippable coordinates is triangular with diagonal ones (each contains its own C and only successors); hence they linearly span all those coordinates. All other SCCs are fixed zero in every feasible flip set. Backfilling member variables gives the asserted affine hull in the original selector coordinates.

Consequently restrict the hidden equations to this exact local affine hull first: shift the RHS by A t^0, sum the corresponding columns within each flippable SCC, and drop unflippable SCCs. If the resulting augmented system is inconsistent there is no map-bank solution. If every translated equation is identically zero with zero RHS, **every** solution of the local 2SAT formula already descends, even if K/R is nonzero. This is a semantic completeness certificate beyond the purely geometric pair-overlap criterion. In general recompute the coefficient rank k after this substitution; it never increases. This hull is only a prefilter; a consistent syndrome on it need not be attained by a genuine feasible upset.

After row reduction assign each flippable SCC its k-bit column label λ_C, and let b' be the shifted k-bit target syndrome. We must find a feasible upset S with sum_(C in S) λ_C=b'. Suppose one exists and take an inclusion-minimal such S. Let M(S) be its minimal SCC elements in the reachability partial order. If their labels were linearly dependent, a nonempty subset J⊂M(S) would have zero total syndrome. Delete ONLY those minimal elements J, not their entire upward closures. The remaining set is still an upset: no retained selected vertex can imply a distinct deleted minimal vertex, because that would be a predecessor of it inside S. Removing vertices preserves conflict-free and nonforbidden constraints, and syndrome is unchanged. This contradicts inclusion minimality. Thus the labels of M(S) are independent and |M(S)|≤k. Every finite upset is the upward closure of its minimal elements.

Enumerate all subsets of at most k flippable SCCs, take the upward closure, and check the actual forbidden vertices, conflicts and syndrome. At least one candidate succeeds exactly when the combined formula is feasible. The number of trials is ≤sum_(ell=0)^k binomial(n,ell)≤(n+1)^{O(k)}, with polynomial work per trial. This is the prior B4 minimal-generator theorem; the translation, SCC labels and actual hidden-selector use are explicit here. At k=0 it returns the zero flip solution after the consistency checks. The known monotone-cost variant follows by choosing an optimal feasible S of smallest cardinality for any polynomially evaluable set cost monotone nondecreasing under inclusion (in particular nonnegative additive flip costs). Deleting dependent minima cannot raise cost; it contradicts either optimum or the chosen cardinality tie. Enumerate the same candidates retaining the least cost. A general signed selector objective need not be monotone and this cost extension cannot be used for it.

Together, the overlapping symbolic template theorem is deterministic polynomial when d_B=O(log N), the finite maps and local factor tests have polynomial encoding/work, and the reduced hidden selector rank k is constant. It is deterministic quasipolynomial when d_B=O(log² N), all finite profile evaluations and table checks are accordingly quasipolynomial, and k=O(log N). The output is an actual global phase for the chosen η, followed by the separately verified physical backfill and optional legal trim. The claims depend on the finite measured map bank; there is no generic low rank or favorable bank guarantee.

## 4. Rank reductions across template modes: s is not the right parameter

Before semantic SCC-hull restriction, the hidden-selector rank is at most min(n,s|H|); this is NOT generally bounded by s. Two useful exact sufficient reductions follow from the structure of the candidate responses.

**Constant differences.** Suppose for each i the functional m_i^0(η)+m_i^1(η) is independent of η over H. This condition is checked on a basis of V_i. Then for each hidden kernel relation h_j the coefficient row on t is the same at every η. If the required RHS differs for two modes, there is no universal selection at all. Otherwise keep just one row per h_j; the coefficient rank is at most s, before further local hull reductions. Notice that the two functions themselves may both be nonlinear.

**Bounded-degree functions.** Choose fixed d_B binary coordinates for η on U_B. Suppose every component evaluation of both response maps, on a basis of its V_i, has a verified degree-≤r squarefree polynomial representation as a function on H. The polynomial may be verified by evaluation on H (it need not describe any genuine target beyond H). For fixed t and a hidden relation h_j, the kernel annihilation test is a polynomial of degree ≤r in η: linear combinations within V_i, sums across i and fixed selector bits do not raise that degree. Let P_r(η) be the vector of all squarefree monomials in the d_B coordinates of degree at most r, including 1. Find an actual subset H_0⊂H whose monomial evaluation vectors form a basis of span{P_r(η):η∈H}. Gaussian elimination gives it. Then checking each hidden equation only on H_0 is sufficient: for each fixed selector choice its degree-≤r polynomial is a linear functional on these monomial profiles, and vanishing on a spanning basis is equivalent to vanishing on the whole H. Conversely the full tests include the basis tests. Therefore

    k <= s dim span{P_r(η):η∈H}
      <= s sum_(j=0)^min(r,d_B) binomial(d_B,j).

For affine candidate maps this is s(d_B+1). This is an exact measured profile compression, not a generic bound on degree or on the rank of the combined local selector problem. The rest of the proof may still require checking local factors on all H; no implicit universal checking algorithm claimed. A nonlinear candidate difference with no low-degree representation can produce high rank even for one hidden normal dependency.

## 5. Strict abstract controls

First let V=span(a,b), with three distinct line blocks generated by a,b,c=a+b. Pairwise intersections are zero, R=0 and s=1. Template B is the a block, H its two evaluations η(a)=0,1. The b block has candidates constant evaluations 0,1, and the c block has candidates η(a),η(a)+1. The sole hidden phase equation is c=a+b, so its exact selector condition is t_c=t_b, automatically for all H. With all local factors zero, pairwise compatibility by itself admits unequal selectors even though their outputs do not come from any global phase. The XOR correctly forbids this. For an infeasible bank with perfectly permissible *local* tested profiles, add nonnegative factors I[b=1] and I[a+c=0] (the first is unary, the second is pair on a,c). The local universal tests force b=0 and c=a+1, hence t_b=0,t_c=1. These pass pair overlap and all factor checks on formal local states, but hidden consistency rejects them. On true global phases the two factors sum to 1, since c=a+b. The exact rejection is warranted here; in general rejection is of the bank, not target infeasibility. This is an abstract symbolic counter to pairwise-only gluing, no physical instance claimed.

Second, the affine-mode bound can already be tight when the hidden normal rank is one. Take m≥3 distinct nonzero line labels v_1,...,v_m with their only relation sum_i v_i=0 (independent first m−1, last their sum), separate rank-d_B template subspace U independent of their span, and no local factors. Use one block U and one line block for each label. The only kernel relation is the sum of the m line labels; pairwise block intersections vanish, so s=1. All binary template evaluations are allowed. On each line choose candidate zero and the scalar evaluation f_i(η); take f_1,...,f_m to include 1,η_1,...,η_(d_B) for m≥d_B+1 (extra options may be zero). Then the sole hidden relation, checked for every η, requires

    sum_i t_i f_i(η)=0 for all η in GF(2)^d_B.

The constant and coordinate functions are linearly independent; the resulting selector coefficient rank is d_B+1 when precisely those functions are nonzero. Thus one missing normal relation can generate many independent linear selector equations across modes; the affine-mode dimension factor is substantive rather than an artifact of counting equations. The same construction with a complete chosen list of degree-≤r monomials proves tightness of the full monomial-profile dimension when m is large enough (use zero extras for m≥3), by the usual squarefree function-basis argument. These are abstract algebra controls, not new physical sources, gap certificates or algorithm lower bounds.

## 6. Scope

Every successful extension is a real global functional on the measured normal span, not an arbitrary set of compatible local pseudo-states. All template modes share the same selectors. The exact kernel equations need not be local, and are retained rather than guessed from only pairwise intersections. The credited B4 bounded-syndrome solver makes a small measured effective selector rank useful; symbolic map functions and their finite catalogues remain a separate acquisition prerequisite. No generic small s, k, d_B, local factor rank, good response bank, or NP⊆QP/BPP conclusion follows.
