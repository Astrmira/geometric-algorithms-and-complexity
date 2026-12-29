# Signed matching-support VC bound for B5 old cliques

## Theorem

In the arbitrary signed B5 feasible hidden sign bank on t paid matched pairs, take a clique of nonempty pairwise disjoint old traces. Select any m degree-two old vertices whose two-pole contact sets are pairwise disjoint as actual physical pole sets; equivalently their suppressed degree-two S edges form a matching. No original pure-poset assumption or physical planarity hypothesis is needed for the following state-count lemma.

Let k=t−m. The residual bank W0 obtained by excluding those m selected old traces satisfies

    |W0| <= floor(t/2)+1                     if k=0,
    |W0| <= 2^{k−1}(t−k+2)                  if k>=1.

All other old traces remain disjoint nonempty subsets of W0, so n<=m+|W0|. In particular

    a matching of t−1 degree-two old contact edges ==> n<=2t.

This extends b5-mixed-support-residual to arbitrary signed hidden comparisons. It uses a finite set-family cardinality principle (VC dimension at most one) instead of the pure-poset chain-order property. In a pure sign bank all mixed degree-two words automatically form a physical matching, recovering that theorem. It does not assert that the original W0 parity families are totally ordered in the arbitrary signed case.

## 1. Normalize only the selected contact matching

The original W is majority-closed, being the satisfying bank of binary forbidden sign pairs. Recall the pair-consistency consequence: a finite collection of individually feasible requirements that are pairwise jointly feasible has a simultaneous witness. An elementary induction takes witnesses omitting each of three selected signs, then their majority satisfies the full requirement set (for sets of size at most two this is the starting assumption). We will use this only for the four requirements of two feasible mixed old words.

Let M be the physical matching of the t pairs, and S0 the selected matching of m old contact pairs. An S0 edge never joins opposite poles of the same paid pair (its old trace would be infeasible). The graph M∪S0 has maximum degree two, with alternating edges; its components are paths and even alternating cycles. Hence it has an ordinary bipartite coloring of actual physical poles with both M and S0 edges joining opposite types. Choose each variable's bit convention according to its two colored physical poles, so in these normalized coordinates a selected old trace is of the form x_a=1,x_b=0. This choice of normalization is **solely for the selected matching**. It does not assume that other original comparisons become pure; the original bank remains an arbitrary signed majority-closed bank.

The ordered arcs a→b of these selected mixed words have indegree and outdegree at most one, because S0 uses each actual sign pole at most once. There are no loops. Thus they form k=t−m directed paths (including isolated variables) and c directed cycles of length at least two, with path j having L_j edges. The cycles contain at least 2c variables, so t>=sum_j L_j+k+2c.

Avoiding the word x_a=1,x_b=0 is exactly imposing x_a<=x_b. In W0, every support path therefore has a nondecreasing bit string (a cut k_j in 0,...,L_j+1), and every support cycle has one constant bit. These cuts and cycle bits determine all t variables uniquely. No original preorder comparability of distinct cycles or paths is claimed.

## 2. Threshold encoding after fixing path-cut parities

Fix the parity vector e of the k path cuts. In each path j the allowed parity-class cut indices form a sequence l,l+2,l+4,... in the original path-cut range. If there are d_{j,e} such indices, encode its ordinal cut value by the d_{j,e}−1 nested threshold bits between consecutive possible values.

For a threshold between consecutive parity values i and i+2, use the selected support arc between path vertices v_i,v_{i+1} (path vertices indexed 0,...,L_j). This is an actual selected old word, since i+2<=L_j+1 implies i<=L_j−1. If the cut index lies on the low side (<=i), the tail requirement x_{v_i}=1 holds. If the cut lies on the high side (>=i+2), the head requirement x_{v_{i+1}}=0 holds. Thus each binary threshold selects one of the two actual literal requirements of a specific selected old word. On each directed support cycle, choose any selected arc, and use the cycle's one binary bit: its two outcomes likewise select respectively the source or sink requirement of that arc.

This is an injective encoding of W0's given parity class by binary strings with

    d = c + sum_j (d_{j,e}−1)

coordinates. The threshold coordinates in one path are nested; distinct components use different selected old words.

## 3. No pair of threshold coordinates can be shattered

A pair of binary coordinates is shattered if all four of its 0/1 combinations occur among the encoded states. Two nested thresholds of the same path cannot be shattered. Suppose instead two coordinates from different components were shattered. They refer to two distinct selected old words. The four realized combinations would give, within W0 (and hence in the original W), simultaneous witnesses for every one of the four cross pairs of their two literal requirements: each bit value corresponds to one required literal at its designated selected arc.

The two requirements inside each selected word are jointly feasible because its original trace was nonempty. Thus all six pairs of requirements from the two old words would be feasible in W. Pair consistency of the original binary sign bank would then give a simultaneous witness for both old words, contrary to their disjoint traces. This argument also covers pairs of cycle-bit coordinates and one cycle bit paired with a path threshold. It uses neither a pure original preorder nor a sign-concatenation orientation for cross conflicts.

Consequently the encoded family has no shattered pair of coordinates, i.e. its VC dimension is at most one. The elementary cardinality bound for a binary family on d coordinates with this property is |family|<=d+1: induct on d. Project away the last coordinate; the projected family has no shattered pair and by induction has at most d prefixes. At most one prefix has both possible last bits, because two such distinct prefixes would differ somewhere and shatter that coordinate together with the last bit. Thus the full family has at most one more member than its projection, giving d+1 (the zero-coordinate base is immediate).

It follows that each fixed parity class of W0 contains at most

    1+c + sum_j (d_{j,e}−1)

states, exactly the same chain-cardinality formula as the pure proof, but now justified by an elementary VC-one bound rather than comparability.

For k>=1, sum over all 2^k parity vectors. Since each path has L_j+2 cut values and its even/odd counts sum to this, we get

    |W0| <= 2^k(1+c)+2^{k−1}sum_j L_j
          <= 2^{k−1}(t−k+2).

For k=0, the c chosen cycle-bit coordinates alone form a binary family with no shattered pair; hence |W0|<=c+1<=floor(t/2)+1. This proves the announced signed theorem.

## 4. Consequences for the planar old-clique ceiling

If a clique of n olds has at least t−1 selected degree-two words with disjoint actual pole supports, choose exactly t−1 of them (or all t if available). Every other trace lies inside W0 and is disjoint from the others, so their count is at most |W0|. For k=1 this yields n<=t−1+t+1=2t; for k=0 it yields n<=t+floor(t/2)+1<=2t when t>=2. The t=1 case is also immediate from its two feasible sign states.

For the eight-pair frontier, the physical face argument in b5-t8-pure-k18 up through exclusion of m=7 used arbitrary signed constraints and shows any K18 on eight pairs requires at least eight degree-two old words. The current theorem excludes it whenever their suppressed edge graph S has matching number at least seven, even with no global pure normalization. Thus a possible K18 must have both m>=8 and a physical contact-pole matching number nu(S)<=6. This is a new necessary structural restriction, not a general K18 exclusion. Merely counting unsigned hidden variable-disjoint pairs would give the wrong criterion: the matching is on actual poles, and a single variable may appear with opposite required signs in different selected old words.

## 5. Exact controls

The replay creates 2,500 arbitrary signed binary forbidden-pair banks, of which 2,489 are satisfiable and 528 have no complementary feasible state pair (so cannot have a global pure normalization). In each it selects actual degree-two old contact words with nonempty disjoint traces and a literal-level matching, then two-colors only M∪S0 and normalizes the witness states accordingly. A distinct control uses 1,560 structured support path/cycle families, adds arbitrary extra signed forbidden pairs while preserving the selected traces, and checks the state bounds. Across 9,027 matching-support families, there are 50,239 old-pair incompatibility checks, 380,763 original-state visits and 113,946 residual states. The encoding is checked injective in each of 75,828 parity classes; all 56,238 tested threshold coordinate pairs fail to be shattered, and the elementary projection/double-prefix VC-one induction is independently checked. There are 1,348 zero-path and 1,166 one-path cases (2,514 complete 2t ceiling controls), with maximum bound ratio exactly one. These finite tests control the exact majority/threshold and cardinality steps, not general planar realizability.

**Scope.** This theorem belongs solely to the B5 sign-bank and physical contact matching problem. It permits arbitrary signed hidden comparison graphs, arbitrary old words beyond the selected degree-two matching, and arbitrary planarity; the geometric task remaining for unrestricted B5 is to force such a sufficiently large matching or handle the low-matching contact configurations.
