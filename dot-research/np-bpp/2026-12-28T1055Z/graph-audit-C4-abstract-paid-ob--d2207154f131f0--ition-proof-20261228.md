# Deterministic FPT derandomization of dual obstruction acquisition by rank-density peeling

Pure finite-dimensional and submodular optimization addendum to C4's exact class-private obstruction LP and randomized dual branching. C4 independently confirms this dual-candidate rank-density peeling is distinct from its prior generic rank-density SFM and fixed-dictionary methods. The theorem gives deterministic 2^{O(k²)} polynomial-overhead acquisition under the SAME hidden rank/paid-mass comparator, with the same measured paid factor. It does not assert that a comparator universally exists.

## 1. Exact dual candidate distribution at an unresolved node

Use C4's verified actual setup: distinct plane relation vectors r_P, owner weights w_P, ambient relation space R0, current rank-limited K⊂R0, and actual size-at-most-four class-private obstructions with recorded center P and failure witnesses. The exact weighted covering LP has dual weights α_E≥0, total A, with per-plane load <=w_P. If A≤2η, pay every plane with primal z_P>=1/4, giving actual class-private model with paid mass<=8η; verify it exactly and accept. If rank cap k is reached unresolved, reject this branch (structural failure, not target NO).

For A>2η at rank<K cap, each obstruction E has a nonempty list of at most four actual nonzero quotient candidate additions in R0/K, namely kill center r_P and merge r_P+r_Q for every recorded distinct-class witness Q. All are checked actual vector representatives; each raises rank by exactly one. For each positive α_E distribute its mass equally among its distinct candidate additions (or among its actual candidate list with repetitions, either works). Aggregate over E to obtain nonnegative rational masses μ(v) on actual distinct nonzero quotient vectors v, totaling A. Retain any actual preimage generator of each quotient vector. If two candidates coincide modulo K, adding either gives exactly the same new subspace.

Suppose for analysis that K⊂K* for a hidden feasible retained comparator of rank<=k, paid owner mass<=η. Set W*=K*/K. The original dual load proof shows dual mass of obstructions wholly retained by that comparator is at least A−η>A/2. For every such obstruction, at least one of its <=4 actual candidate additions lies in W*: its center becomes zero, or its true final class-private witness forces a merge of the recorded different-class planes. Therefore

μ(W*) := sum_{v∈W*} μ(v) >= (A−η)/4 > A/8,
dim W*<=k.

This statement is conditional on compatibility, not a measured oracle recognizing W*. The aggregate distribution itself is computed entirely from actual LP dual and candidate lists, regardless of compatibility. All rational masses and candidate tables have polynomial bit size in the displayed data.

## 2. Exact rank-density peeling gives a small deterministic branch list

Assume k>=1 (k=0 handled by initial LP check). Let λ=A/(16k), fixed using the total initial mass at this node. On the current remaining finite quotient candidate set T, maximize

g(S)=μ(S)−λ rank(S),   S⊂T.

This is exact standard deterministic submodular minimization of λ rank(S)−μ(S): vector-matroid rank is submodular, mass is modular, and values are exact rational numbers with polynomial-bit evaluation. Membership/rank are ordinary binary elimination. One can multiply by a common positive denominator of polynomial bit length if needed. No non-submodular shared-cost objective is being optimized.

If the maximum score is below A/16, stop. Otherwise take an exact maximizing set, record it, and remove every vector of that set from T. Repeat with the same λ and initial A.

Every recorded set S satisfies μ(S)>=A/16, because rank nonnegative, and λ rank(S)<=μ(S)−A/16<=A, so rank(S)<=16k. Thus there are at most sixteen recorded sets (removed masses are disjoint and total A), including the possibility of earlier exhaustion. Each such set has at most 2^{16k}−1 distinct nonzero vectors over GF(2), even if the original list was much larger. The union B of the recorded actual quotient vectors is a deterministic candidate branch list of size <=16·2^{16k}.

Completeness at a compatible node: suppose no recorded set contains a vector in the hidden W*. Then none of the hidden compatible mass has been removed. Whenever any such peeling iteration is attempted, take S*=T∩W*, which has mass >A/8 and rank <=k. Its score is strictly above A/8−A/16=A/16. Therefore the peeling cannot stop for insufficient score as long as no compatible vector has been removed. Nor can it remove sixteen disjoint sets with mass >=A/16 while leaving the positive hidden mass untouched. Contradiction. Hence B contains an actual nonzero vector in W*. Its recorded preimage lies in K*: since K⊂K*, any representative of that quotient vector differs from a compatible lift by an element already in K. Adding this actual representative is a valid rank-increasing compatible branch.

No step takes the entire peeled span as a new K. Such an addition could introduce many incompatible directions. We branch on individual ACTUAL candidate generators in the peeled sets, preserving the earlier rank-one branch proof. The use of a low-rank span is solely to bound the number of distinct binary candidate vectors.

## 3. Deterministic FPT acquisition and physical scope

At each node solve the exact covering LP. Accept on A<=2η by the earlier primal rounding and actual witness verification; if at rank k unresolved, terminate that branch. Otherwise compute the deterministic branch list of §2, recursively add each listed actual generator in separate branches, and recompute all quotient classes/obstructions/LPs. Each branch rank increases by exactly one; depth is at most k.

Start K=0, compatible with every hidden K*. At every compatible unresolved node the branch list contains a compatible next step. At rank dim K*, compatibility forces K=K*, at which the hidden retained set satisfies the class-private property and its paid complement of weight<=η covers the actual obstructions. Thus A<=η and acceptance occurs, possibly sooner. This proves completeness under the same declared hidden comparator; no hidden data are used by the actual algorithm.

The node count is bounded by (1+16·2^{16k})^{k+1}=2^{O(k²)}. Each node has polynomially many exact LP, rank, quotient and candidate operations and at most sixteen nontrivial polynomial SFM calls plus a stopping check. Consequently total deterministic time is

2^{O(k²)} poly(N).

For k=0 the LP either accepts or fails structurally without branching. For k=O(log N) the bound is conditional deterministic quasipolynomial; for k=O(sqrt(log N)) conditional deterministic polynomial. It is genuinely FPT in k, rather than the preceding N^{O(k)} exact-span scan, although the randomized 2^{O(k)} acquisition remains faster in k. The deterministic exhaustive algorithm may certify absence of the declared comparator if every branch fails, by its conditional completeness, but that is a statement about this structural criterion only, not exact physical NO. Merely stopping a search early gives UNKNOWN.

Any accepted model still uses C4's exact retained class-private witnesses, omitted anchor bits, rank<=k sparse retained parity equations and actual offset-aware retained pair clauses. It is solved by the previously proved 2^{O(k)} partial-bit enumeration plus 2SAT, with the same actual reconstruction. True targets compatible with the verified initial chart always satisfy this necessary model; a complete contradiction can prove exact chart NO under the same necessity/existence-equivalence premise. Otherwise all actual wrong rows lie among paid owners of mass L<=8η. The true native legal trim (including paid count3 rows) gives D_legal<=2L+(N mod3)<=16η+(N mod3), verified on the actual inventory. With an exact-YES versus fixedgap-NO promise and a sufficiently small declared η, this yields the same conditional promise acceptance criterion. No universal YES-comparator existence or generic complexity-class inclusion is claimed.

The exact 21× and canonical simplex comparator lower boundaries from C4 concern this same hidden model; deterministic rank-density branching cannot create comparators where none exist. This theorem improves acquisition, not structural availability or actual optimal defect.

## 4. Optional threshold tradeoff, no generic approximation claim

For any fixed rational c>1 one can use LP acceptance A<=cη (paid<=4cη), and unresolved compatible candidate mass fraction at least (1−1/c)/4. Choosing a density price half of that mass fraction times A/k repeats the same peeling proof with a constant depending only on c. In particular the method does not require testing the unobservable exact hidden rank or mass, other than the declared parameter k and budget η. The explicit c=2 constants above suffice; no limiting c→1 polynomial bound is asserted when the mass fraction vanishes.

All statements use the actual finite obstruction family and actual rational dual capacities. The underlying use of SFM is standard submodular rank minus modular weight, not a new general-purpose exact solution of arbitrary low-rank subspace selection. No raw test or new physical inventory is needed for this proof.
