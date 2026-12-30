# Measured low residue width: factorization-free acquisition of a cut tree using integer submodular branch-width

2026-12-28. Pure arithmetic/combinatorial addendum to B4 actual residue cut/intersection conditional moment DP and factorization-free direct-sum atom acquisition. New bridge removes supplied tree requirement beyond independent blocks under measured existence of small subgroup-intersection cut. Uses exact known general connectivity-function branch-width algorithm (not claimed new). No universal small width, small physical energy, source parser or complexity inclusion.

**Primary theorem checked:** Tuukka Korhonen and Sang-il Oum, *Branch-width of connectivity functions is fixed-parameter tractable*, arXiv:2601.04756, 8 Jan 2026, main Theorem in §1, https://arxiv.org/abs/2601.04756 (checked 2026-12-28). It applies to arbitrary integer-valued symmetric submodular f with f(empty)=0, without singleton≤1 restriction. Given oracle evaluation cost γ on n leaves, finds a branch decomposition of width≤k or certifies width>k in time 2^{O(k)} γ n^6 log n + 2^{O(k²)} γ n. We use its stated theorem only. Classical finite subgroup identities and valuation submodularity proof below are explicit.

## 1. Measured residue cut problem

Actual atom shift residue generators modulo common denominator Q (full physical integer-readout representation from prior actual disjoint-plane product chart). For atom set S let H_S generated subgroup in (Z/Q)^N; H_all for all atoms. Desired tree leaves actual atom labels, each cut S|complement has interface cardinal h(S)=|H_S∩H_out|. Previous exact additive residue DP with target-coset filtering and conditional vector norm moments runs with tables≤max cut h, no global group enumeration. Need acquire tree from actual generators.

Given integer K≥0 and desired width bound H0=2^K. Suppose exists some tree with every h(S)≤H0. We will mechanically obtain tree with every h(S)≤2^{2K} (or certify no tree at threshold if relevant tests fail), time 2^{O(K²)} poly(input). For K=O(log input) this is QP, for constant K polynomial. This is conditional acquisition from measured existence, not promise general.

## 2. Factor-free treatment of denominator under bounded target width

Need not factor entire Q. Trial divide by all integers 2..H0 (prime detection by usual sieve or remove factors in increasing order); collect Q_small product of full powers of primes≤H0 and their factors, Q_big remaining. They coprime, known exactly; all prime factors of Q_big > H0. Division time polynomial in H0 and bitlength Q, hence dominated by target complexity. No general integer factorization bound assumed.

By CRT, actual residue mod Q decomposes into small and big components. For any set S, generator subgroup H_S similarly decomposes as product of its projected subgroups on the coprime components: a single modular generator coefficient tuple can be set independently in both components by CRT. Hence intersections split product, and their cardinalities multiply.

If any cut's big-component intersection nontrivial, its order divisible by a prime of Q_big (finite subgroup of exponent Q_big), hence size>H0. In particular any singleton atom cut with nonzero big intersection would rule out EVERY tree of max cut≤H0, because leaves give singleton edges. Use preceding factorization-free diagonal multiplier gcd algebra modulo Q_big to test whether all atoms are independent singleton blocks. Precisely: every singleton mask preserves big relation lattice iff H_{atom}∩H_other=0 for all atoms; if all, every union mask preserves by algebra, so ALL big-component cuts have intersection order1. If decomposition has a nonsingleton block, at least one leaf cut nontrivial => no tree with threshold H0 (method premise rejected, not source NO). No factoring Q_big needed. Q_big=1 trivially passes. For single atom no cut problem, handle directly.

If passes, big component contributes factor1 to EVERY cut, so width oracle can ignore it. Original target residue filtering remains in full modulus Q (or unique independent big target components can filter each atom separately); this does not enlarge state count, since big interface singleton. Thus large denominators/primes handled at no global enumeration cost.

## 3. Integer symmetric submodular oracle approximating log cut

For each small prime p dividing Q_small, define r_p(S)=v_p(|H^small_S|) (nonnegative integer valuation). For any S,T, H_S+H_T=H_(S∪T), and H_(S∩T)⊆H_S∩H_T. Finite abelian identity |H_S| |H_T|=|H_S+H_T| |H_S∩H_T|, take p-adic valuations and subgroup containment to obtain

r_p(S)+r_p(T)≥r_p(S∪T)+r_p(S∩T).

Thus r_p submodular, monotone, zero empty. Connectivity c_p(S)=r_p(S)+r_p(out)−r_p(all)=v_p(|H_S∩H_out|) is nonnegative integer symmetric submodular (complement of submodular function also submodular). Define exact integer-valued connectivity

f(S)=∑_{p|Q_small} ceil(log2 p) c_p(S).

Integer coefficient ceil(log2 p) computed by bit length with power-of-two handling. No real logarithmic oracle approximations. f(empty)=0, symmetric, submodular by positive sum; qualifies precisely for Korhonen–Oum arbitrary connectivity theorem. Since ℓ_S integer lattice generated by Q_small I and actual shifts, compute its exact HNF determinant, order |H_S|=Q_small^N/|det HNF|; p valuations by exact divisions, known small primes. Thus oracle γ polynomial in actual matrix input dimensions, bit lengths, number of small factors (≤log Q). HNF generator entries bit polynomial; orders bit≤N log Q. No state enumeration necessary.

After big cut trivial test, full h(S)=small h(S), and

log2 h(S) ≤ f(S) ≤ 2 log2 h(S)

because for each prime p≥2, log2 p≤ceil(log2 p)≤2 log2 p (equality for powers accordingly). So any tree of h≤2^K has integer f-width≤2K. Run primary algorithm with k=2K. If it reports f branch-width>2K, no tree of original threshold h≤2^K (only premise failure). Otherwise acquired actual tree has f≤2K, hence ACTUAL h(S)≤2^{2K} every cut, verified independently by exact subgroup cardinal oracle. Even if optimal h slightly exceeds target threshold, returned tree still valid at measured doubled-log bound, no incorrect promise claim. For Q_small=1 f=0 and any tree valid after big test.

Total tree acquisition time 2^{O(K²)} poly(input) plus small-prime trial division O(2^K*polybit). Then previous actual residue moment DP tables≤2^{2K}, child-pair products≤2^{4K}; exact prefix conditional extraction polynomial overhead and complement branch enumeration 2^q. Thus supplied or existence-assumed K=O(log N) and q=O(log² N) yield deterministic QP acquisition+measured legal energy rounding; constant K and q=O(log input) polynomial. Failure at threshold or high mean energy permits UNKNOWN, not generic source NO. All actual risk/energy/physical verification conditions from prior theorem still necessary.

## 4. Strict previous controls and attribution scope

Actual shared parity-gate bank has Q2, each pair independent subgroup generator, global group order2^m, optimum h=2 (each atom leaf shares its pair generator, pair-glued tree max2). Thus f(S)=log2 h(S), optimum integer width1, exact theorem acquires a width≤2 tree at K1 (can directly run k1 since Q2, or previous diagonal split obtains optimal pair tree). No primary algorithm code run here; existing actual paired-gate physical DP controls used earlier, tree guarantee analytical. Big-component observation: if a prime>H0 generator appears in two dependent atoms, singleton cut intersection includes that prime and exact gcd-algebra class nonsingleton rejects threshold; if every such atom independent, even huge global big group contributes no interface states. This is arithmetic, not assuming small global modulus.

Prior symmetric submodular cut-rank and branchwidth algorithms are known; new application is actual finite abelian residue-order width, weighted valuation oracle and factoring-free handling of all too-large prime factors under measured width target. No generic claim residue gate charts have small treewidth or NP inclusion.
