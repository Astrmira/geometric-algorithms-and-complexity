# Local rank-two deletion robustness in the last two-universal sigma-two branch

## Statement

Use the established final residual hypotheses for a smallest counterexample to J≥n with sigma=2: roles1 and 2 are universal at P,Q, role0 not universal; every bank has a nonloop; the two unique inner compatibility pairs are (F,G) in roles0/1 and (H,F') in roles2/0. Only the triples (F,G,Q),(F',P,H) are outside the three extreme lines, and no counted box contains both g≠P,h≠Q.

Under minimum-counterexample J=n−1 and single-deletion J preservation, the following four actual restricted rank-two posets each retain height two under every root deletion:
   role0 on c≤in(G),
   role1 on c≥out(F),
   role0 on a≥out(H),
   role2 on a≤in(F').
In particular each of these four subsets contains two vertex-disjoint ordinary comparable pairs. This is a local chain-packing condition beyond robustness of the three global maximum heights.

In addition the central-height-three branch cannot have the same nonloop as both F and F'. The result is a necessary structure theorem, not a resolution of this last residual.

## 1. Why every old fixed-other-pair bucket rank is singly deletion-robust

For completeness we recall the exact conditional counting and monotonicity argument. In role0 variable f=(u,v), fix arbitrary other two arcs g=(C,D), h=(E,A), whose coordinates are actual ordinal stage values, and a witness stock S. If D>E, the pair bucket is empty. Otherwise consider the two families
   W_L={x∈S:a_x≥A,d_x≥D},
   W_H={x∈S:c_x≤C,d_x≤E}.
If either is empty the bucket is empty. Else put
   C*=min(C,max_{x∈W_L} c_x),
   A*=max(A,min_{x∈W_H} a_x).
Then a counted f must, and suffices to, have u≥A*, v≤C*: these are precisely the remaining overlap conditions and the separate lower and upper witness inequalities. Its count is therefore the canonical rectangle rank L0(A*,C*) by the unit critical-arc cumulative identity.

Hold the witness stock S fixed, and replace only the role0 arc bank by the genuine critical bank of a substock S'. Every rank rectangle is monotone nonincreasing under vertex deletion (it counts a longest ordinary chain restricted to the same rectangle). Therefore for every fixed outer pair, the counted multiplicity does not increase, irrespective of the actual change of critical endpoints. A strict rank drop in any one of the old buckets strictly lowers the total. The exact same argument works for replacing the other two banks successively: at each step their fixed partners can be any genuine arcs from either the full or smaller stock, and the witness stock is still fixed S. After all banks have been replaced, replacing the witnesses by the actual substock S' can only remove counted triples. Thus a decrease in the first single-bank step cannot be compensated by subsequent updates in the other banks or in witness sets.

In a smallest counterexample n, monotonicity gives J=n−1 and all single deletions leave J=n−1: all smaller nonempty stocks satisfy the desired inequality, so J(S−x)≥n−1 while J(S)≤n−1. This argument also handles the rank-preserving delete of an actual single root irrespective of its participation as witness or partner; the minimum counterexample has n>1. Consequently any occupied bucket's genuine fixed-threshold rank in its own role must be preserved by deleting any one root. This is an exact local statement, not only full-height preservation.

## 2. Identify the four rank-two rectangles

With the third universal Q fixed, every overlap pair f/g is a counted box. Its two witnesses can be chosen as g's output root and f's input root: lower corner (a_min,v,D), upper corner (u,C,d_max). For fixed G,Q, the varying f count is exactly the number of f with out(f)≤in(G), because Q's minimum a and maximum d make all other requirements automatic using those actual endpoint witnesses. The rank is two, O0 and F, by uniqueness of the inner pair. This equality continues to hold when only the role0 bank is replaced by a substock bank while retaining the old witness stock S and the fixed G,Q: each new arc has its true ordinary endpoints in S. Thus the exact fixed rank is the ordinary0 maximum-chain height of c≤in(G).

For fixed F,Q the same overlap characterization gives exactly the number of g with in(g)≥out(F), equal to two, P and G. This is the ordinary1 rank of the suffix c≥out(F). Its equality remains true under the single-role replacement in the same way.

With P fixed and the f/h compatibility pair, the analogous endpoint witnesses (f's output root and h's input root) give exactly the overlap condition out(h)≤in(f). Thus fixed P,H counts f with in(f)≥out(H), namely I0,F', the ordinary0 input-suffix rank on a≥out(H). Fixed F',P counts h with out(h)≤in(F'), namely Q,H, the ordinary2 output-prefix rank. Both statements hold under the respective single-bank substock replacements. All four fixed-bucket ranks are therefore exactly two and, by Section 1, singly deletion-robust.

## 3. Two disjoint actual ordinary pairs

For any finite ordinary poset of height two, its graph of distinct ordinary comparable pairs is triangle-free (a triangle would be a three-element totally ordered set, and transitivity would yield height at least three). If this graph has no two disjoint edges, all edges pairwise intersect. A nonempty simple triangle-free graph with pairwise intersecting edges is a star: take edge uv; either all edges incident to u, or an edge not incident to u is vw with w≠u. Any edge at u not through v would have to be uw to intersect vw, creating triangle uvw. Hence in the latter case every edge is incident to v. Thus some vertex meets every edge. Deleting it would lower height two to at most one. This contradicts the single-deletion rank robustness. Hence each of the four local restricted posets has two disjoint ordinary comparable pairs (equivalently the elementary height-two case of the maximum-chain Menger packing result).

In particular the first two posets supply two distinct ordinary0 pair last roots and two distinct ordinary1 pair first roots in the shared c-band [out(F),in(G)]. For the first, the prefix bound is two and before out(F) only O0 is counted; for the second, above in(G) only P is counted. The latter two posets similarly supply two distinct ordinary0 pair first roots and two distinct ordinary2 pair last roots in the shared a-band [out(H),in(F')]. These bands can overlap in root labels and need not produce eight distinct roots.

## 4. The g0=3 nonloop coincidence is impossible

If g0=3, the nonuniversal role0 has at least two loops and, by hypothesis, a nonloop. Thus E0 consists exactly of O0, I0 and a nonloop N=(u_N,v_N) with distinct ordinary input root p and output root q. The first inner compatible F is the second-smallest output arc of E0: the inner compatibility relation is a Ferrers downset in nonanchor f outputs ascending, g inputs descending, so the unique cell must use the first nonanchor output. Likewise F' is the second-largest input arc of E0 by the dual Ferrers order at the other stage.

If F=F'=N, then v_N<out(I0), because O0 is the least output, and u_N>in(O0), because I0 is the greatest input. Since N is nonloop, a_q>a_p=u_N and c_q=v_N. Thus a_q>in(O0) and c_q<out(I0). No F0-maximal root can dominate q: the only maxima are precisely the two loop roots O0 and I0; O0 has too small an input a to dominate q, and I0 has too large an output c to dominate it. This violates the fact that every root of a finite poset lies below some maximal root. Therefore F and F' cannot both equal N.

## 5. Replay

Run node check.js. For every filtered two-universal sigma-two stock in the complete normalized pair-consistent order census through six roots and bounded actual/abstract banks, it reconstructs the four pair buckets and checks both their actual size two and the equivalent restricted positional rank. It computes every single deletion's local ranks by ordinary chain DP, verifies the elementary star/pair-packing equivalence for the actual restricted rank-two subsets, and checks the height-three nonloop distinction. Finally it compares every replaced-bank bucket count to its new rank, preserving old witnesses during the check. The number of tested stocks where all four local ranks survive deletion is a finite observation, not the analytic impossibility of that case.
