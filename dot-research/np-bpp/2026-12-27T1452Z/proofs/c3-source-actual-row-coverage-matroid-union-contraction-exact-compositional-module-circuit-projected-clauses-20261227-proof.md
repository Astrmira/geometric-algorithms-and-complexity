# Actual source row-coverage matroid union, contraction, and exact circuit projection
Date: 2026-12-27. C3. Ordinary proper signed OR3 source (the arguments also apply to finite actual clauses of other arities). Conditional exact structure theorem, not a universal NP algorithm.

This extends the verified disjoint genuine row-coverage matroid projection, including its nonbijunctive parity-block carrier. The essential progression is compositional: a verified leaf remains tractable after merging arbitrarily many such leaves, even if the merged region is neither a small truth-table region nor transversal. Newly enclosed actual source rows become compulsory, and contraction is precisely their enforcement. No assumed target is supplied.

## 1. True local regions and their hereditary coverage
Let the actual roots be partitioned into disjoint leaves. A row wholly inside a leaf is internal. Every other original row has an actual row ID and is a base crossing row. For a leaf L, let E_L be the base crossing rows with some literal belonging to L. The actual profile menu P_L is the set of all Boolean assignments of the roots in L satisfying every internal physical clause of L (or a complete equivalent backfill menu preserving every possible crossing-row coverage set). Define C_L(p) to be the set of crossing rows that have at least one true literal from L in p. Define
  I_L = { X ⊆ E_L : X ⊆ C_L(p) for some p in P_L }.
Require that this is a nonempty matroid independence family M_L. This may be verified from a complete finite menu: its inclusion-maximal distinct coverage sets are the maximal independent sets, and checking equal sizes and basis exchange suffices. Retain an actual profile witness per maximal set. More general independently proved exact independence/rank/backfill oracles are allowed, but a mere relaxation or incomplete sample does not establish this hypothesis.

If a leaf has an empty actual profile menu, the original source has no satisfying assignment. Otherwise the rank and backfill of any independent X are exact: extend X to a maximal coverage set and recover its actual witness. Nonloop/loop, repeated literals across different row IDs, and unused row labels do not change this definition.

## 2. Exact union and compulsory internal rows
Let G consist of any collection of these leaves; U is their union of roots. Let E_G be the original base crossing row IDs having some actual literal in U. Extend each M_L (L in G) to E_G by loops outside E_L. Let N_G be their matroid union on E_G. Thus X is independent in N_G iff it admits a partition X = disjoint union of X_L with X_L independent in M_L. This is precisely the hereditary family of sets coverable by some simultaneous set of genuine leaf profiles BEFORE requiring rows newly internal to G: if each row in X is covered, assign it to one actual covering leaf; conversely combine the actual witnesses of any partition. No compatibility condition is missing because original leaf root sets are disjoint.

Let
  I_G = { r in E_G : every actual root occurring in r lies in U },
  B_G = E_G minus I_G.
It is essential that I_G is not merely the set of rows touching U or touching several merged leaves. A row still containing an outside root is in B_G, even if most of its literals lie in U. Base leaf-internal rows were already satisfied by their leaf profiles and are not reintroduced as resources.

If I_G is dependent in N_G, no combined leaf profile can satisfy all newly internal actual rows, hence the entire original formula is UNSAT. Otherwise define the region boundary matroid
  M_G = N_G / I_G
on B_G. For T ⊆ B_G,
  T independent in M_G
  iff I_G ∪ T independent in N_G
  iff there is a simultaneous actual assignment on U satisfying ALL actual rows wholly in U and covering every boundary row in T by at least one U literal.
The first equivalence is the standard contraction independence formula for an independent contracted set. The second is the verified actual union equivalence. In particular
  rank_MG(T) = rank_NG(I_G ∪ T) - |I_G|.

No evidence about the unknown outside word is needed. This is an exact local extension family, not merely a family containing genuine targets. Boundary coverage may include extra rows, which is harmless for OR satisfaction.

## 3. Mechanical polynomial oracle and compositional merging
On the disjoint element copies (L,r), use the direct sum of the original verified leaf matroids as the first matroid and the partition matroid allowing at most one selected copy of each actual row ID as the second. Restrict to copies of a queried set X. A maximum-cardinality common independent set has size rank_NG(X): every allocation of a subset gives a common independent set and vice versa. Standard polynomial matroid intersection with the original leaf independence oracles computes rank and an actual allocation. For I_G ∪ T independent, this common independent set covers each queried row exactly once, and genuine leaf backfill witnesses give the full assignment on U. Weighted versions apply when row weights, rather than arbitrary nonlinear global rewards, are desired.

Although one can also compose already merged regions by union/contraction, the implementation SHOULD FLATTEN to the original verified leaf mats and retain original base row IDs. For every proposed G compute I_G directly from all physical root scopes, compute ranks by one direct-sum-versus-row-partition intersection, and subtract |I_G|. A recursively nested oracle whose cost is polynomial in its children at every level could otherwise yield polynomial raised to unbounded depth. Flattening gives polynomial oracle complexity in the entire original source and leaf oracle costs, independent of merge-tree depth. If backfill uses a merge tree, at the root allocate all compulsory and specified boundary row labels to original leaves and then recover one witness per leaf. This gives explicit genuine recursive backfill without multiplicative oracle blowup.

The equality is valid for arbitrary merges of the verified leaves (including disconnected groups). It does NOT establish that an arbitrary input admits such a leaf partition with easy exact matroid oracles. Nor does it assert that a union followed by contraction is still transversal or has small represented connectivity. Any such stronger property must be verified separately.

## 4. Exact existential projection onto physical outside roots
Fix an arbitrary actual assignment a on the outside roots V minus U. Let
  T(a) = { r in B_G : every actual outside literal of r is false in a }.
Since B_G consists precisely of rows touched on both sides, every member has at least one literal on each side. A row in B_G minus T(a) is already satisfied by its outside literals. Therefore the actual source rows touching U can all be satisfied by some assignment on U iff T(a) is independent in M_G. All rows wholly outside U remain as their original clauses.

Let C range over the circuits (inclusion-minimal dependent sets) of M_G. Form the physical clause
  K_C = OR of all outside literals in all rows r in C.
Repeated occurrences of the same literal are contracted only within this clause (original row IDs remain distinct in the matroid). If both signs of one root occur, this projected clause is a tautology and can be omitted. Then
  a admits a true extension on U iff a satisfies every K_C.
Indeed, K_C is false iff C ⊆ T(a), and a subset is independent iff it contains no circuit. The entire circuit-clause family plus original wholly outside rows is exactly the existentially projected source formula. This is NOT an assertion of a polynomial-size circuit bank in general, nor of preservation of the bounded-occurrence OR3 format. It is an exact source-level projection.

A circuit of size one is a loop row and produces its actual outside-only OR. A coloop occurs in no circuit. A free boundary matroid therefore has no projected restriction at all: a single actual profile covers the entire boundary and all newly internal rows. It can be canonically installed for all outside contexts. More generally, if M_G has a unique basis B, then independent sets are exactly the subsets of B (all other elements are loops). Backfill B once, retaining actual outside loop clauses. Every original satisfying assignment had its required T(a) contained in B, so this fixed profile on U preserves existence and every allowed outside word, not every original inside word. These are exact existence-safe retractions.

Uniform M_G = U_(k,k+1) has one boundary circuit, so the actual region projects to one OR of the union of the physical outside literals from its k+1 row labels. Partition capacities project to the union-clause family for all minimally oversized row subsets in each block. No arbitrary virtual coordinate is substituted for the real outside literals.

## 5. Exact separation and short projected clause acquisition
Given any actual outside candidate a, compute T(a) and its independence by the flattened oracle. If it is dependent, greedily try deleting each row while dependence remains. At termination the remaining nonempty set C ⊆ T(a) is a genuine circuit: independence is hereditary, so once deleting a tested row made the set independent, all subsequent smaller subsets with that row deleted remain independent. The resulting clause K_C is false at a. If T(a) is independent, backfill actual U roots. This gives exact lazy constraint separation on physical outside candidates; no bound on the number of rounds is claimed.

There is also a target-free exhaustive small literal bank test. For a candidate non-tautological set L of at most s distinct actual signed outside literals, let
  R(L) = { r in B_G : the set of outside literals of r is contained in L }.
If R(L) is dependent, choose a circuit inside it; its real projected clause has all literals in L. The OR of all L is therefore necessary, and the extracted smaller clause is preferable. Conversely, every non-tautological circuit clause of width ≤s is discovered when its own distinct literal set L is tested. Detecting dependence at that L is sufficient even if the greedy circuit chosen is a different, still valid subclause. Work is (2 |V minus U|)^{O(s)} times polynomial rank-oracle cost. For fixed s this is polynomial; it does not require enumerating all circuits or all region profiles after merging. It recognizes all short circuit-generated clauses up to implied stronger subclauses, not all Boolean consequences of the projected formula.

If an independently certified all-original-target necessary 2CNF Q on the actual outside roots is available, strengthen a test by pinning every literal of L false. If Q under these pins is itself inconsistent, OR L already follows from Q. Otherwise use its provably forced literal closure: include every boundary row whose outside literals are all forced false under Q and those pins. Dependence gives a real circuit and a valid implication from Q and the pins to a contradiction, hence OR L is necessary for original targets. This is sound even when Q is only necessary, because every original target obeys Q. Do not treat arbitrary Q consequences as exact local region extension conditions; the exact test remains T(a) independent, and Q-only short tests need not discover every short projected implication that follows from many circuits together.

If a separate structural certificate proves every non-tautological circuit clause has width ≤s (e.g. an explicit direct-sum uniform/partition representation with verified row-to-literal structure), then the short bank is complete for this projection. Testing finitely many small clauses without such a certificate does not eliminate possible large missing circuits.

## 6. Consequences and limitations
The exact projection can replace an arbitrarily large region by an independence test and physical circuit constraints. Its acquisition is fully mechanical GIVEN independently verified leaf matroid families. On the earlier actual odd-parity triple regions, each M_L = U_(2,3) and can be recovered by the complete four-pattern local menu; after arbitrary mergers, every rank/backfill query is still one ordinary allocation/matching of original leaf slots against real original row IDs. The new compulsory rows may include many cycles, and no small interface rank is assumed. The projected clauses can be large and their number exponential; no generic polynomial source solver follows from the oracle alone.

A large region with a unique basis is especially useful for existence-safe root deletion even if many interior words satisfy its own rows. However the existence of unique-basis regions, nontrivial merged families starting from a raw hard formula, and a small remaining projected source have not been proved universally. Existing high-source-girth small-forest obstructions to raw local row-matroid acquisition remain relevant: this theorem composes real verified leaf matroids, not arbitrary forest relaxations.

Independent cross-lane overlap check: the graph-math auditor confirmed no identical source OR-coverage union/contraction result in the native matching work. Standard matroid union, contraction, and intersection are credited as classical machinery; the exact physical source row ownership, compulsory contraction, flattened oracle and circuit backfill are the present composition.
