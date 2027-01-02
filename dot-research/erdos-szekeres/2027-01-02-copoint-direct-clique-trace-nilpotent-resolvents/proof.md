# Direct positive clique coefficient polynomial as a trace of three nilpotent resolvents

## 1. Exact formulation in stage orders

Let n roots carry the three strict stage permutations σ0,σ1,σ2 of the common labels, with the established actual/weak-order pair class compatibility. In the actual additive model these are a increasing, c=a−b decreasing, b decreasing. A set of roots selected for one role r is compatible exactly when it is an increasing chain in both σ_r and σ_(r+1); cross-compatibility of a role r root with a role r+1 root requires the former's σ_(r+1) position ≤ the latter's position (equality possible only for the same root). All role indices are cyclic.

Give each distinct copy (v,r) its independent weight t_{v,r}. For any compatible copy set S using all three roles positively, weight it by ∏_{(v,r)∈S} t_{v,r} z_r. The sum F⁺(z0,z1,z2;t) over all such compatible copy sets is exactly the direct positive coefficient polynomial from the Jacobian conjecture packet. Its positive degree support is the actual D⁺, not the already disproved critical-support triangle proxy.

For each role r, define an n×n matrix K_r(z) indexed by the starting root's integer position i in σ_r and the next stage's threshold position j in σ_(r+1). Its entry is the weighted generating polynomial of all nonempty increasing chains in the two orders whose FIRST root has σ_r position exactly i and whose LAST root has σ_(r+1) position at most j. A chain of length k contributes z^k times the product of its role-r copy weights.

**Theorem.**
F⁺(z0,z1,z2;t) = tr(K0(z0) K1(z1) K2(z2)).

Proof: every compatible copy set with positive counts in all roles selects a nonempty chain for each role, and has a UNIQUE triple of first-root positions p_r in their own stage orders. The condition that every role r root precedes or equals every role r+1 root in their shared σ_(r+1) order is exactly that its last position is ≤p_(r+1), because each chain increases in both its orders. Thus the chosen chains contribute independently to K_r(p_r,p_(r+1); z_r), and their product occurs exactly once in the cyclic trace term indexed by these three starts. Conversely, any three chains in such a trace term meet all same-role and cross-role compatibility conditions, so give a genuine compatible copy set. If the same root appears in different role chains its copies are distinct variables and this is correctly counted; the shared rank equality causes no prohibition. In particular the full triple at one root is represented once, with its three stage positions as the starts. The trace term uses a uniquely determined first-root triple, so no overcount from choosing spare thresholds. This gives the exact polynomial, with all monomial multiplicities correct.

## 2. Matrix resolvent identity

For each r let A_r be the strict upper triangular 0/1 comparability adjacency in the own σ_r order: A_r(i,j)=1 iff i<j and the corresponding two roots are also increasing in σ_(r+1). This includes every comparable pair, not only covering relations. Let D_r be the diagonal matrix of t_{v,r} in own-order coordinates. Let P_r be the permutation matrix with P_r(i,j)=1 when the root at own position i has position j in the next order. Let J be the upper triangular all-ones prefix-incidence matrix J(j,q)=1[j≤q].

A length k chain is a path of k vertices in this acyclic transitive comparability graph, and its ordered vertex sequence defines a unique such path. Consequently

K_r(z) = Σ_{k≥1} z^k D_r (A_r D_r)^(k−1) P_r J
       = z D_r (I−z A_r D_r)^(-1) P_r J
       = z (I−z D_r A_r)^(-1) D_r P_r J.

The sums are finite because both weighted adjacency matrices are strictly upper triangular and nilpotent. P_r J converts the path's final own-order position into the requested upper prefix cutoff in the next stage. Multiplying the three K matrices uses the stage coordinates cyclically as in §1.

Write L_r=D_r A_r, B_r=D_r P_r J. At nonzero weights, B_r invertible. Then, conjugating L1 by B0 and L2 by B0B1, positive degree coefficients can equivalently be written

f_(i+1,j+1,k+1)=tr(L0^i (B0 L1 B0^(-1))^j ((B0B1)L2(B0B1)^(-1))^k B0B1B2)

for i,j,k≥0. This is an ordered three-Krylov trace of conjugated nilpotent matrices. It is an exact bridge to matrix observability and noncommutative polynomial invariants; invertibility of the B matrices alone does not imply the desired coefficient Jacobian rank n.

Also
det(K0 K1 K2)=(z0 z1 z2)^n ∏_{v,r} t_{v,r}.
Indeed nilpotent resolvent determinants and det J are one, product P0P1P2 is identity between cyclic stage orderings, and the diagonal determinants multiply to the displayed product. Whether this determinant or enough other cyclic-power invariants can be recovered from the ORIGINAL trace coefficient functions is a new unresolved question. We do not substitute additional traces of powers of the matrix product into the coefficient map, since that would change the direct D problem.

In a common root-label basis, one may instead express A_r as T_r∘T_(r+1), where T_r is the strict total-order comparison matrix and ∘ is entrywise product; P_r J becomes the appropriate next-order prefix matrix. For a weak-order-consistent stock every distinct pair has one agreeing pair of stage orders and no unanimity, so the three oriented comparability graphs partition the unordered root pairs. This extra geometry/sequence structure is available for a future observability argument, not already a proof of its rank conclusion.

## 3. Exact coefficient and lex-leader computation without subset enumeration

All coefficient matrices of K_r can be generated by ordinary DAG path dynamics. For each start i, initialize the weighted path count of length one at i. For a fixed length, the value at endpoint j for the next length is its weight times the sum of preceding endpoint values u with own position u<j and next position(u)<next position(j). Processing j in own order, a Fenwick prefix-sum tree on next positions computes this recurrence in O(n log n) for one start and length. Prefix sums over endpoint next positions give the K coefficient entries for every j cutoff. Thus O(n³ log n) arithmetic operations and O(n³) storage suffice for all role coefficient matrices (naive O(n⁴) also works). Contract the three matrices for each degree triple to obtain the full positive coefficient polynomial. The algorithm is polynomial in n, unlike 2^n selected-subset enumeration; output support may have up to n³ degree triples. Modular evaluation and exact integer/rational arithmetic are distinct from bit-complexity bounds.

Exactly the same dynamic can compute the lex leaders of each coefficient: encode an individual-copy priority order by distinct bit weights, powers of two. A chain uses each role copy at most once. In the path recurrence replace summation by maximum of bit scores, multiplication by addition of a disjoint copy's bit, and missing paths by a sentinel. Fenwick prefix maxima give each K coefficient's lex maximal chain for its fixed start and endpoint cutoff. Since each role factor uses disjoint copy variables, the leader of a product is the product of its individual leaders; the global largest among trace terms is the unique lex leader of that degree fiber. This holds for arbitrary interleaved copy priorities as well as grouped role blocks. Thus the lex-incidence certificate can be searched on larger stocks without explicitly enumerating every compatible copy set.

The weighted coefficient map and this max-plus leader map are two semiring evaluations of the same exact chain-trace decomposition. This does not assume a relationship between their ranks beyond the earlier proven unique-leading-monomial log-Jacobian limit lemma.

## 4. Independent tests and scope

Run node check.js, compare JSON to control.json. It recomputes actual rank orders from integer coordinates and the full clique coefficients modulo 1000003 and bitmask leaders through the independent old selected-subset/mask enumeration on 700 stocks with n=1,...,10. These match the trace dynamic exactly for every degree coefficient and each lex leader. For larger n=12,16,20,24,28,32,40 it directly generates the polynomial coefficients and grouped-stage lex leaders by the matrix-path dynamic and independently eliminates the leader incidence matrix mod the prime. In these seven observed stocks the rank is ≥n; this is finite evidence only, not the unresolved generic rank theorem.

The verified coefficient identity, algorithm, determinant and nilpotent-resolvent representation are rigorous for all actual/weak-order common permutations under the stated compatibility. The broader conjectures that their exact coefficient Jacobian has generic rank n or a suitable grouped-stage lex leader incidence rank has rank n are open and explicitly distinct.
