# Digit-slot precedence scheduling: exact grid acquisition and resource path-decomposition certificate

2026-12-28. Pure finite combinatorics for the previously frozen mixed-radix carry DP of literal binary finite abelian residue choices. Gives exact low-width order acquisition for measured number of cyclic coordinate chains, and an independently verifiable path-decomposition interval certificate. Ordinary pathwidth alone is insufficient because coordinate digit precedence matters. No universal favorable width, general layout complexity or solver claim.

## 1. Actual slot chains, prefix state and order acquisition

Use the previous cyclic-factor mixed-radix representation of the finite character group. Coordinate j has e_j ordered digit slots (j,0),…,(j,e_j−1), with its exact radix at each slot. Each literal nonzero binary contribution item i has a prescribed set T_i of slots at which its coefficient digit is nonzero; zero items handled separately as before. A valid total slot order respects the increasing order of each coordinate's slots. No precedence between different coordinates unless explicitly added (the theorem here covers just these chains).

Any valid prefix is uniquely identified by a progress vector u=(u_1,…,u_r) with 0≤u_j≤e_j: processed set P(u)={(j,l):l<u_j}. Conversely any monotone grid path from all-zero to (e_1,…,e_r), increasing one coordinate by one each step, defines a valid slot order. For that cut compute
 w(u)=#{i:T_i∩P(u)≠∅ and T_i\P(u)≠∅},
 a(u)=#{j:0<u_j<e_j}.
These are exactly live binary choices and unfinished coordinate carries of the earlier counting DP. They depend only on u, not the previous path/order. Thus for prescribed caps W,A, exact reachability on this monotone grid, retaining only states with w(u)≤W and a(u)≤A, decides existence of an order meeting BOTH caps and recovers one by predecessor pointers. There are ∏_j(e_j+1) states, each at most r successors, with widths computed from actual digit incidences in polynomial time. Failure is exact nonexistence for the specified scheduling caps of this presentation, not a general lower on residue counting.

One can instead minimize any specified scalar cost of the cut counts, e.g. structural state capacity 2^{w(u)}(m+1)^{a(u)}, by minimax grid recurrence: value at u is min over predecessor v of max(value(v), cost(u)); reconstruct optimum. Integer capacity comparisons have polynomial bit length because w≤m and a≤r. More elaborate actual transition bound can include:
- newly starting persistent choices at the next slot (known from its event and prefix), at most the outgoing live width;
- local-only item count z_t= #{i:T_i={t}}, intrinsic to slot, independent of order;
- exact local digit convolution bound min(2^{z_t},1+m(beta_t−1)) from the previous theorem.
Such a specified cut/transition minimax or additive bound is optimized by ordinary DAG DP on the same progress grid. This optimizes the explicit structural upper bound, NOT necessarily the number of actually reachable arithmetic carry states or true runtime. Slot count E=Σe_j is at most encoded modulus bit count for radices≥2. The grid computation is polynomial if r constant, quasipolynomial if r=O(log input length), no generic bound for large r. Subsequent actual counting still uses the previous measured lifetime/carry/local-cost runtime, not automatically small just because acquisition succeeds.

## 2. Resource graph and exact supplied path-decomposition precedence certificate

Define resources as all nonzero literal item IDs and all cyclic coordinate IDs (carry resources). For each actual slot t=(j,l), let R_t be its resource set: coordinate j and every item whose digit at t is nonzero. Make an undirected graph G on resources, joining every pair in each R_t; thus each slot's resources form a clique. Coordinate vertices occur at their own slots even if those digits are all zero.

For any total valid slot order, put in bag at slot t every resource whose first occurrence in the order is at or before t and whose last occurrence at or after t. These are INCLUSIVE lifetimes; local-only resources first=last occur in that one bag. Bags form a path decomposition of G: each resource appears on a consecutive interval, every resource occurs, and every co-occurrence edge is covered at the corresponding slot. Across a cut, live items plus unfinished carries are a subset of nearby inclusive bag resources. Thus max inclusive bag size bounds w+a but can be larger, especially due many local-only items whose digits can be convolved without retaining their bits.

Conversely suppose a path decomposition B_1,…,B_h of this actual resource graph is supplied, with maximum bag size q. Verify path-decomposition axioms exactly. Every resource v has a nonempty interval [L_v,R_v] of bag positions. For each slot t its resource clique has pairwise intersecting intervals (each graph edge appears together in some bag), hence all intersect by the elementary Helly property for real/integer intervals: max left endpoint ≤ min right endpoint. Define its permitted bag-position interval
 [l_t,r_t]=[max_{v∈R_t} L_v, min_{v∈R_t} R_v].
Choosing any position in it puts every slot resource in that bag.

The precedence question for THIS supplied decomposition is exactly whether each coordinate's slot sequence can choose these positions nondecreasing. It is decided independently per coordinate by greedy earliest placement:
 p_{j,0}=l_{j,0},     p_{j,l}=max(l_{j,l},p_{j,l−1}).
If ever p_{j,l}>r_{j,l}, no such assignment for this chain exists in the supplied bag order: inductively every feasible nondecreasing position is at least the greedy one. Otherwise all chains have valid positions; sort slots by position, breaking ties to preserve each coordinate chain order. Since no precedence between chains, ties always allow this (e.g. coordinate order then l).

For the resulting total order, any resource whose lifetime includes a slot assigned position p has some first and last occurrences with assigned positions bounding p, by sorting. Those two occurrence positions both lie inside its resource interval, so p also lies inside and resource belongs to B_p. Hence every inclusive lifetime bag of the resulting order is contained in the supplied B_p and has size≤q. Similarly every cut's live items and unfinished carries lie in a bag at its boundary (choose last processed assigned position; trivial at empty cut), since occurrences straddle that position. This is a rigorous sufficient measured width certificate and yields a valid digit order. Together with the forward construction, minimum possible maximum INCLUSIVE lifetime size equals minimum maximum bag size of a precedence-compatible path decomposition in this specific sense. It does not say ordinary graph pathwidth alone solves the chain-constrained problem, nor that every decomposition of a favorable width passes the interval test.

The previous arithmetic DP still uses CUT lifetime widths w,a and handles local-only item distributions separately; inclusive certificate may therefore be conservative. Supplied decomposition/placement verification is polynomial in actual graph, bags and digit input.

## 3. Strict star obstruction to ignoring precedence

Take the single cyclic factor Z/2^(2m) with ordinary radix2 digits, m≥2. For i=0,…,m−1 let the binary contribution g_i=2^i+2^(m+i). Each item has two distinct nonzero slots, one in the first half and one in the second. Every slot has exactly one item and the common coordinate resource. The actual resource graph is a STAR with center the carry coordinate and leaves the m item vertices, ordinary pathwidth1 (bags {coordinate,item} in any leaf order). The group itself has generator rank1 (g_0 odd).

Nevertheless there is only ONE permitted coordinate slot order, ascending digit indices. At the halfway cut all m items have appeared once and must appear again, so w=m and a=1. Consequently any precedence-compatible path-decomposition certificate must have a bag of size at least m+1, despite ordinary graph pathwidth1. The small star decomposition cannot admit the required nondecreasing slot-placement sequence. This rigorously separates unconstrained graph layout width from actual digit lifetime scheduling, even with each item two-sparse and one carry. It is NOT a lower bound on arithmetic solving: in this example the literal sums have a simple special formula and target may determine its bits early. It only refutes automatic low scheduling width from those simpler graph/rank parameters.

No claim of generic small width, generic acquisition faster than measured grid or supplied certificate, arbitrary precedence extension, or general counting complexity result.
