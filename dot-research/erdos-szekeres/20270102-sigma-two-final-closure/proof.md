# Final exclusion of all minimum counterexamples at projection slack sigma≤2

## Theorem and logical scope

For every nonempty finite stage-generic pair-consistent three-order stock with true two-sided critical-triple projection slack
   sigma = J − (g0+g1+g2) + 2 ≤ 2,
the exact count satisfies J≥n. This includes actual additive planar score stocks as well as general pair-consistent total orders. Consequently a global minimum-cardinality counterexample to J≥n (if one exists) must have sigma≥3. The theorem does **not** claim the unrestricted inequality J≥n, nor the full Erdős–Szekeres conjecture.

The proof has an analytic reduction to a finite set of normalized orders on at most eleven roots, followed by an exhaustive exact replay with no unverified geometric assumptions. The main compiler eliminates n=8,9,10,11. A separately implemented slower compiler directly cross-checks the complete n=8 and n=9 post-local-test survivor sets.

### Earlier proved reductions used

We use the following established results of this research, all for the same true critical banks and pair-consistent orders, not for synthetic endpoint matchings:

* sigma is nonnegative and nonincreasing under vertex deletion (the exact cumulative rank and witness update proof).
* J≥n throughout sigma≤1.
* A stock with an all-loop role satisfies J≥n.
* A minimum counterexample in a hereditary sigma class has J=n−1, every single deletion preserves J, and no global or fixed-other-pair bucket rank can decrease under a single deletion. In particular all global maximum-chain heights survive, and there are two vertex-disjoint ordinary maximum chains in each role by the layered maxflow argument. No counted box can have equality of an output endpoint with the next bank's input endpoint: holding that pair and witnesses fixed, the corresponding unique critical output arc causes a rank-one drop at its exact output threshold when the common root is deleted. Subsequent rank/witness restrictions cannot increase the count.
* sigma=2 minimum counterexamples with zero, one, or three universal loops are impossible, by the respective extreme-line, endpoint/Ferrers, and empty-inner-pair deletion theorems.
* With exactly two universal loops, rotate to role1 P and role2 Q. There is just one unique inner pair (F,G) of roles0/1, excluding O0 in E0 and P in E1, and one unique inner pair (H,F') of roles2/0, excluding Q in E2 and I0 in E0. All nonanchor g/h mixed counted boxes are absent. This follows from the empty-inner-pair height drop at a universal root and the exactly two available exceptions outside the extreme lines.
* The central height satisfies 3≤g0≤4. The two outer heights have minimum 2 and maximum at most4. The upper bounds are from the separate central-chain reassembly and outer-height F-cover theorems just established. Finally the genuine four local rank-two subsets (role0 c≤in(G), role1 c≥out(F), role0 a≥out(H), role2 a≤in(F')) each preserve rank under every root deletion, hence each contains two disjoint true ordinary pairs.

If the stated theorem were false, choose a smallest counterexample among all stocks with sigma≤2; this class is hereditary by sigma monotonicity so the minimum-counter implications above apply to it. It must have sigma=2 and precisely the final two-universal structure. Since J=Σg=n−1 and the height bounds apply,
   n=g0+g1+g2+1 ∈ {8,9,10,11}.
The exact enumeration below covers every such stock. We do not assume it has a Euclidean additive realization, so the proof also covers the larger pair-consistent ordinal class.

## 1. Exact coordinate normalization and total-order generation

Label the roots by ascending stage a, as 0,...,n−1. Since stages are strict total orders, replace each score by its zero-based ordinal. The stage c order is a permutation, equivalently the array c[x] of ranks indexed by label x. The stage d order is generated later as a topological ordering. With roles1 and 2 universal, P is the root of globally maximal c and minimal d, Q the root of globally maximal d and minimal a, hence Q=0. These are distinct; P is the last label in the c-increasing permutation. The central role0 has no universal.

For every a-ascending pair x<y with c[x]<c[y], pair consistency forces d[y]<d[x], which is the ordinary0 comparison. Conversely these forced reversals suffice: if a increases but c decreases, the d order of that pair yields either ordinary1 in reverse orientation or ordinary2 in forward orientation. Thus every topological ordering of this forced DAG is exactly a pair-consistent third stage. Fix P first and Q last in d. Cyclic rotation to these roles is always available and does not change J, bank heights, or any necessary condition. No quotient by additional symmetries or realizability filtering is used.

## 2. Safe early central permutation prunes in the optimized compiler

The optimized compiler grows the c-increasing list (array aord) one distinct label at a time. Its ordinary0 height is the length of a longest increasing subsequence of this list. The patience tails are maintained by the standard insertion rule (replace the first tail at least as large as the new label). The following early prunes are all necessary conditions:

**Height and loop maxima.** A prefix with LIS length exceeding four cannot later decrease, and the terminal height must be 3 or4. The F0-maximal roots are exactly those labels that set a new record high a while scanning increasing c: if an earlier root has bigger a and smaller c it dominates, and otherwise no such root exists. These are precisely the loops. Hence their number is at least two (nonuniversal) and smaller than g0 (some nonloop); in particular at most three. The running record count is nondecreasing, so >3 is safely pruned. The n=11 branch needs g0=4 (otherwise the outer height bounds cannot sum to n−1); more generally the other outer height t=n−1−g0−2 must lie in [2,4].

**Extremal nonoverlap.** If the first label of the c permutation is 0=Q, then Q is the role0 loop O0 and its role0 input equals the role2 Q output, a forbidden counted overlap (the role1 universal supplies witnesses). If the last c label P is n−1, P is the role0 loop I0 with its output equal to the role1 P input, also forbidden. Therefore omit both. Likewise the final c insertion cannot increase prefix LIS: this would make the c-maximal root P a genuine critical output endpoint of role0, equal to the role1 P input. After actual critical bank reconstruction explicitly reject every role0 arc with input Q or output P. No other endpoint identities are assumed at this step.

**Prefix first-rank-three position.** Sort the central arc outputs increasingly as v1,v2,v3,...; they are precisely the c positions where ordinary0 output-prefix LIS increases by one, by the critical cumulative identity. The unique inner compatibility pair of roles0/1 uses F with output v2 and G with the largest nonanchor role1 input C. It satisfies v2≤C<v3 (if C≥v3 the same G would overlap a second nonanchor f). No counted equality makes v2<C strictly. Thus there must be an integer stage position between v2 and v3; v3−v2≥2. The prefix c≤C has rank2 and two disjoint ordinary0 pairs. Hence the larger prefix c<v3 immediately before first rank three must also contain two disjoint pairs and still has rank2. While the compiler grows this prefix it maintains (i) the bit mask of roots starting some increasing pair and (ii) the number of roots ending some increasing pair. At height at most two a pair graph is triangle-free and no root can both start and end a pair. It has two disjoint edges iff it has at least two distinct starters and two distinct enders (otherwise pairwise-intersecting edges form a star). Thus at the rank3 transition the exact necessary check is ec≥2 and popcount(sm)≥2, in addition to v3−v2≥2. No future position is used for this prune.

**Reverse-a suffix first-rank-three position.** Sort central critical input scores decreasingly as u1,u2,u3,..., equivalently scan a decreasing with c reversed. This converts ordinary0 chains in the growing high-a suffix to ordinary increasing subsequences of reversed c. The second unique inner pair H,F' has out(H)=A with u3<A≤u2 and no counted equality makes A<u2. Thus u2−u3≥2. By the same genuine rank-two local robustness, suffix a≥A contains two disjoint ordinary0 pairs, implying the larger suffix a>u3 has two disjoint pairs. The compiler independently checks their existence before the rank-three transition in this reverse scan by the same pair mask/count characterization.

**Central global height robustness.** For a completed c permutation, compute longest prefix and suffix ranks at each root in the ordinary0 DAG. A root lies on some maximum chain iff prefix+suffix=g0+1. Its position on every such chain is its prefix rank. Every maximum chain uses each level once, and each vertex with prefix+suffix=g0+1 is on a maximum chain by concatenation of extremal chains through it. Therefore deleting any vertex preserves maximum height iff every one of the g0 levels has at least two such vertices. This is checked exactly; it is necessary by minimum-counterexample deletion robustness. The initial two-disjoint ordinary-pair tests above check the analogous condition for the two rank-two restricted posets.

For clarity, the compiler records cNodes, cLeaves, cRank3 (count of rejected rank-three transitions), cHighStrip and cRobust0, but these intermediate counts are deterministic work counters, not different independent theorem statements.

## 3. Safe early d-DAG and outer-height prunes

After recovering v3,u3, the unique inner pairs also give genuinely rank-one strips in the other roles:

* Every role1 nonanchor input is ≤C<v3. Thus the roots with c≥v3 have ordinary1 rank one; for any two of these roots increasing in c their d scores must strictly decrease. Add all of these reverse comparisons to the third-stage DAG.
* Every role2 nonanchor output is ≥A>u3. Thus roots with a≤u3 have ordinary2 rank one; for any two of these in increasing a, their d scores must strictly decrease. Add these comparisons as well.

These constraints refer to true critical bank ranks and the unique-pair endpoint thresholds, not a conjectured structural pattern. Add the universal-extreme constraints (P before all, Q after all). If the combined DAG is cyclic, no remaining stock satisfies the necessary conditions. Otherwise enumerate every linear extension by all available unplaced vertices with predecessor masks already satisfied.

During the ascending-d scan, the LIS of c labels is the current ordinary1 rank and the LIS of a labels is the current ordinary2 rank. Both are nondecreasing as positions are appended. The final pair of heights must be one of (2,t),(t,2), with t determined by n−1−g0−2. Prune if either prefix rank exceeds t or if both exceed two. At every terminal order check the exact required sum, minimum and maximum. Then check the full single-deletion global height condition for both roles by the same prefix/suffix-layer test, independently on their actual sequences. Every pruning assertion is hereditary along the partial order or a verified necessary property of a completed prefix before its fixed rank transition.

## 4. Exact completed-bank evaluation

For a completed order after the above tests, reconstruct all three actual critical banks. The optimized compiler computes every ordinary rectangle rank by dynamic programming over its permitted input suffix, recording maxima at output prefixes. Its two-variable discrete mixed differences yield the unit critical arcs. The maximum input and minimum output loop indices are identified exactly. Both universal banks contain their prescribed universal loops and no other loop. The central bank is nonuniversal with some nonloop from earlier tests.

Then independently:
1. Count the genuine two inner compatibility matrices excluding the relevant extreme anchors. Require exactly one pair in each.
2. Reject any endpoint equality between E0 outputs/E1 inputs or E2 outputs/E0 inputs. These are mandatory no-adjacent-overlap conditions because the third role in each of these pair tests is universal and consequently every overlap pair genuinely counts. This does not incorrectly reject a merely compatible but non-counted E1/E2 pair.
3. Reconstruct the four exact rank-two subsets from the two unique pairs' actual endpoints. Verify each has two disjoint ordinary pairs by the height-two starter/ender criterion. The rank-two identity is established mathematically from the singleton inner pair and universal anchors.
4. Finally enumerate every triple of genuine critical arcs. Check the three ordinal overlaps and search all actual roots independently for lower source and upper target witnesses. Count J and mark any endpoint equality occurring in a genuinely counted triple, including E1/E2. A candidate is a counterexample only if J=n−1 and no such equality (the preliminary filters need not assert sigma before this exact step).

If a counterexample is found the generator reports its full ranks and banks; otherwise it exhausts every permutation and topological-extension branch satisfying the necessary conditions. There is no cap, sampling, timeout-as-success, or approximate stopping rule.

## 5. Complete optimized results

The deterministic run of optimized.js gave:

 n | cNodes | cLeaves | cRobust0 | cDAG | dNodes | dLeaves | dHeights | dRobust | dOverlap | dAdj | dLocal | dJ
 8 | 34019 | 4564 | 444 | 287 | 4990 | 0 | 0 | 0 | 0 | 0 | 0 | 0
 9 | 282860 | 47888 | 6004 | 2517 | 188378 | 4076 | 4076 | 3648 | 404 | 84 | 28 | 0
10 | 2561753 | 485585 | 68579 | 17474 | 3254515 | 71104 | 68028 | 6158 | 312 | 0 | 0 | 0
11 | 24566437 | 4917710 | 257047 | 18797 | 998000 | 18864 | 18424 | 0 | 0 | 0 | 0 | 0

Complete counters are in expected.json; found=null at every n. Here dLocal means all four local rank-two robustness screens passed, before exact J evaluation. For n=9 the 28 concrete rank-pair keys are preserved. Every one actually has J≥n (sixteen J=9, twelve J=10), as separately computed by the independent compiler below. All other sizes have no post-local survivor.

## 6. Independent simpler compiler cross-check

slow.js takes n=8,9 by default. It enumerates **every** c permutation by swaps, not the optimized patience-prefix construction. It uses a direct longest-chain recurrence on explicitly filtered root subsets for rank queries, reconstructs full rectangle rank tables and mixed differences, and tests height robustness by physically omitting every root from the input subset. The preliminary filters use only the terminal central height, its no-all-loop condition (a conservative superset allows a single loop), the two extreme-root exclusions and critical endpoint exclusions, and actual central height preservation. It then enumerates the third order by the basic pair-consistency DAG with P fixed first and Q last, **without either of the derived rank-one strip constraints** and without optimized prefix-rank or local-pair prunes.

At completed third orders it recomputes true heights and banks; matches the two singleton inner matrices, the adjacent endpoint exclusions, and the same four local rank-two deletion conditions, this time by calculating every single-root-deleted explicit longest-chain rank. It independently evaluates J by all overlaps and witnesses at its survivors.

The complete simpler replay enumerated 40,320 c permutations and 73,606 d orders at n=8; 362,880 c permutations and 3,270,793 d orders at n=9. Its n=8 post-local set is empty, and its n=9 post-local set has exactly 28 keys; these **entire sorted key sets match** the optimized run, not merely their counts. In n=9 its singleton-inner count 404 and no-adjacent count 84 also exactly match the optimized values. Its J histogram is {9:16,10:12} and it has zero counters. Its extra explored states before applying the weaker filters are expected. slow-expected.json preserves all counts and the complete keys.

Run:
  node optimized.js
  node optimized.js 8 9
  node slow.js
The latter two outputs' sorted localKeys/keys respectively must match as above. Individual optimized sizes can be replayed by passing the desired n argument. Source and exact expected outputs accompany the proof.

By the complete necessary-condition reduction to 8≤n≤11, and exhaustive exact rejection of every remaining candidate, no minimum counterexample exists in the hereditary sigma≤2 class. This proves the theorem. The unrestricted count, including sigma≥3, remains open.
