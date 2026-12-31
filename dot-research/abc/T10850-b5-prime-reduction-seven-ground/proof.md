# B5 compatible interval covers: hereditary and consecutive-substitution closure, prime reduction, and exact seven-ground classification

**Status: proved general closure/reduction laws, plus complete finite physical feasibility at seven ground roots.** This packet gives a genuine structural reduction of the arbitrary-ground universal-center problem to ordered stocks with no proper nontrivial contiguous module. It does not prove the general prime case.

The underlying necessary condition R4 was proved from actual literal hinges in the sibling packet:
- the exact ground edge set is covered by at most one nonempty adjacent-interval rectangle [l,k]×[k+1,r] per consecutive ground gap k;
- for each pair of chosen rectangles [l,k]×[k+1,r] and [p,q]×[q+1,s], k<q, none of
  (i) l<p≤k,
  (ii) q+1≤r<s,
  (iii) p<l and r>s
  holds.
Equivalently, for every pair of distinct-gap rectangles and alternating quadruple a,b,c,e in their respective sides, at least one of the four actual descendant-membership conditions PP,SS,PS,SP holds. Thus R4 is a necessary support-exact interval compatibility cover property, defined without a physical layout.

The fixed order is the order of ground roots cut at one universal old center x. All ground-ground statuses exact, no old self, old transit or direct old-old comparison wire allowed.

## 1. R4 is hereditary under arbitrary ground induced restriction

Take any ordered graph G having an R4 cover. Delete any subset of ground labels, retaining their relative linear order and the universal center. Restrict both sides of every chosen rectangle to the retained labels. Discard a rectangle if one side becomes empty. Every surviving rectangle is still a complete product of two nonempty adjacent intervals in the reduced ground order: the original sets were intervals, and every original root between the two sides belonged to one side; deleting roots leaves their restricted union contiguous. All surviving ground edges remain covered and no new edge is introduced.

The only possible issue is that several distinct original gaps may collapse to the same reduced gap. We claim all their surviving restricted rectangles are nested by product inclusion and so can be replaced by one of them.

Consider original gaps k<q which have become the same new gap and whose rectangles both survive. There is no retained root in the old interval (k,q], because any such root would leave the two gaps at different positions in the new order. Both surviving left sets end at the same retained root with index at most k; both right sets start at the same retained root with index at least q+1. Thus the new left sides are individually nested and the new right sides individually nested.

Could the nesting be anti-aligned? Suppose the first restricted left side strictly contains the second, and the second restricted right strictly contains the first. The strict left containment requires l<p in the original index order. Since the second left side survives and its greatest retained root is at most k, p≤k. Hence l<p≤k, contradicting original pair condition (i). For the other anti-aligned case, second restricted left strictly larger and first restricted right strictly larger, original starts/ends satisfy p<l and r>s, contradicting pair condition (iii). If either side ties, product rectangles are nested. Therefore all rectangles surviving into one new gap have a largest product rectangle, equal to one existing restricted rectangle, and this covers exactly their original union.

Retain that largest restricted rectangle for each new gap. For any two chosen rectangles in different new gaps and any four distinct alternating retained roots, the same four roots alternated originally. Their memberships in the original and restricted interval sets are identical, since all four retained. Thus the appropriate original PP/SS/PS/SP condition still holds; by the earlier exact arithmetic characterization, the chosen reduced rectangles are pairwise R4-compatible.

This is an R4 cover of the full exact induced ground support. Therefore R4 is hereditary under arbitrary deletion, not only contiguous-block deletion. No physical realization was assumed in this graph-level argument.

## 2. R4 is closed under consecutive vertex substitution

Let two ordered ground graphs B and T have R4 covers. Pick one old ground label v of B. Replace that label by a nonempty consecutive block S whose induced ordered graph is T. Every vertex of S receives precisely the outside neighbors that v had in B. All other old pairs remain; the universal center remains universal.

Expand every B rectangle by replacing v, if present, by the entire block S in its appropriate side. Each side still is a contiguous interval; every expanded gap is an external gap outside S, and those gaps remain in the same order. The expanded rectangles cover all outside-outside and S-outside demands exactly, without introducing S-internal edges. Add T's rectangle set on the internal gaps of S, which covers exactly the internal edges.

External rectangles remain compatible by the three arithmetic inequalities. Indeed map old index i to its new first index α(i) and last index β(i). For a rectangle the left start l becomes α(l), gap k becomes β(k), and right end r becomes β(r). The inequalities α(l)<α(p)≤β(k), β(q)+1≤β(r)<β(s), and α(p)<α(l),β(r)>β(s) are respectively equivalent to the original l<p≤k, q+1≤r<s, and p<l,r>s because the blocks for consecutive original labels are disjoint and ordered. Thus forbidden inequalities are not introduced, whether an endpoint is expanded or not. Internal rectangles are compatible by T's own cover.

It remains to check an external rectangle against an internal one. If the external gap lies to the left of S, its span either is disjoint from S or includes the entire block on its right side (it could not stop partway through the expanded proxy). For k_ext<q_int, we have p_int>k_ext, so (i) cannot occur; if there is any overlap, the external right end is at least last(S) and hence r_ext≥s_int, so (ii) cannot occur (if no overlap, r_ext<q_int+1 instead). Also p_int>l_ext, so (iii) cannot occur. If external gap lies to the right, use labels with internal rectangle first. Its span either is disjoint or contains all S on the external left side. Hence the external left start is either greater than internal gap (disjoint) or at most first(S)≤internal left start (overlap), ruling out (i). The internal right end is before the external gap, ruling out (ii); and it is less than the external right end, ruling out (iii). These cover all possible external/internal pairs.

Thus the combined cover is R4-compatible and its support exactly the substituted graph. This theorem is purely at graph level and does not assume that arbitrary R4 stocks are physically feasible.

## 3. Physical consecutive-module substitution is exact

Here assume actual feasibility of both B and T-with-universal-center in the single-disk signed matched-pole model, with all demanded/forbidden statuses exact. We prove the consecutive substitution graph has an actual feasible network, by a separate physical construction.

Start with an actual network for B with old proxy v (to be replaced by S). Replace that old terminal by a hidden pole p, preserving all its former comparisons, and add its matching mate q. Place q toward the old boundary exterior sector of that proxy, so its actual matching edge leaves through the sector formerly reserved for the boundary. In a small boundary collar at this proxy, insert a separate actual realization of the local graph on S plus a universal old singleton dummy, with that dummy located at q. Identify the dummy's old contact pole with the hidden gate q. The matching edge p-q lies outside the local disk except at q. All local hidden comparison and matching edges stay inside the collar; all base edges outside stay in their original embedding; only the gate matching edge joins the pieces as a physical edge. Local old roots of S are in their required order along the replacement boundary interval, and all other old labels retain their original order. The local and outer hidden pairs other than p/q are distinct. This is a topological disk gluing and yields a valid actual plane comparison graph.

Here is an exact **literal** verification, not merely an informal shared-bank argument. Before substitution, the base proxy old state was a source with no incoming implication, and its old negative mate was a sink with no outgoing implication. In the glued graph these become p and q. All base arcs remain identical after the relabeling; in the base piece p is still a source and q a sink when considering just its base arcs. The local piece, formerly with old dummy q, has q as source and p as sink in its own arcs. The new physical matching edge is not an implication, so no additional gate arc is created by it. The only literal states common to both pieces are p and q.

A path from an outside old root through the base may enter the local piece only at q, because p has no incoming base implication. To return to the base piece it would have to exit at p, yielding a local path q→p. But that is precisely a forbidden old dummy self conflict in the original local network. There is no base-exit other than q and no local-return other than p; the reversed roles give the same argument for a path originating in the local piece and attempting to go through the base then return, which would require a forbidden proxy self p→q in the original base network. Thus a path between old roots on the same side cannot create a new internal demand by transit through the other side. All original inside-inside and outside-outside old relations survive exactly, including absence of self.

For an outside old root a and any S-root b, a cross demand a^+→b^- can exist only as a^+→q in the base followed by q→b^- in the local. The second relation always exists because the local dummy is universal; the first exists exactly when a is a demanded neighbor of the old proxy in B. Conversely every such pair of relations concatenates to an actual cross demand. The reverse demand follows by contraposition, or equally by b^+→p and p→a^-. No other cross paths can arise since a return through a piece would need its old self. Thus exact cross support is precisely uniform substitution adjacency, with no local or outside self. This proves physical substitution exactness for the signed model without treating the matching edge as a free literal traversal.

The native implements the geometric gluing directly at the vertex rotation level. The outer old proxy's retained inside fan becomes the p rotation with q appended as the mating edge into its exterior sector; the local dummy's inside fan becomes q rotation with p appended into the opposite exterior sector. All other hidden rotations are transported unchanged and the final boundary order spliced at the original proxy position. The outer cycle and literal BFS are rebuilt from the final true physical comparison/match lists; no prior projected support is trusted in this check.

## 4. Consecutive modules and prime reduction

A consecutive module S in an ordered ground graph is a contiguous nonempty block such that every ground vertex outside it is adjacent either to all its vertices or to none. A nontrivial proper module has size at least two and strictly smaller than the ground count. The universal center is automatically uniformly adjacent to S. Compressing S to one retained representative v gives an induced smaller ordered graph B: because S is a module, this graph's external adjacency is exactly the substitution adjacency needed to recover G. Its internal graph T is also an induced smaller ordered graph (with inherited universal center used as its dummy when constructing the local realization).

By Section 1, if G satisfies R4, both B and T satisfy R4. If both physically feasible, Section 3 glues their actual witnesses to realize G. Thus:

- Any minimum-ground-size counterexample to the conjectured sufficiency of R4 must have NO proper nontrivial consecutive module.
- If every R4 graph with no such module is physically feasible, then arbitrary R4 graphs are physically feasible, by induction on ground count using the above compression and exact substitution. The converse necessity of prime sufficiency is immediate.
- Hence general R4 sufficiency is exactly reduced to the ordered prime class with respect to consecutive modules. The statement is a structural reduction, not a proof that prime stocks are feasible.

The graph-level hereditary/substitution laws also clarify why consecutive modules are particularly natural: they preserve the same interval compatibility condition by construction, rather than requiring a new ad hoc test for every decomposition.

## 5. Exact seven-ground physical classification

Here use general necessary R4 and the exact d≤6 classification from the two prior packets. For d=7 ground roots (eight total old labels including x), enumerate all 2,097,152 labeled ground demand masks in the fixed ground order, no triangle filter. As previously, J passes 19,938, J+F* passes 12,215, and R4 passes exactly 11,631. Every real stock must be among those 11,631.

### 5.1. Direct actual constructions

Using the fixed-order straight-chord sign search from the six-ground packet (actual oriented-incidence reachability, sound monotone pruning of partial sign assignments, at most five generic exact rational layouts, independent physical comparison/matching rotation and literal audit on each successful witness), 11,553 distinct R4 stocks receive actual direct witnesses. Of these 11,401 succeed on the first layout, 76 on the second, 32 on the third, 27 on the fourth, 17 on the fifth. Actual physical audit totals: 331,049 paid pairs, 2,611,066 plane darts. The fixed-layout search consumed 516,272 old-literal reachability checks and 18,064 DFS nodes, no cap hits.

Exactly 78 R4 survivors do not receive a witness in these tested straight layouts. None is called nonrealizable.

### 5.2. All remaining 78 stocks have modules and real substituted witnesses

For each of these 78 stocks, enumerate all nontrivial proper contiguous blocks and test uniform outside adjacency. All 78 admit a consecutive module, so the general Section 4 reduction applies. Because their two smaller induced graphs satisfy R4, the already exact d≤6 classification guarantees feasible base and local graphs. Thus each original stock is physically feasible by exact substitution, with no inference from its straight-layout failure.

Moreover the native actually constructs both smaller physical networks and glues them for all 78. In this run the two smaller witnesses are all realized by direct signed chord construction (allowing up to 100 generic layouts for each smaller stock); the code retains a fallback to the previously known multipartite two special d6 witnesses if needed. Each glued network is fully re-audited for exact old pairs, no-self and physical plane rotation. Module sizes chosen:
- size 2: 19 stocks;
- size 3: 41 stocks;
- size 4: 11 stocks;
- size 5: 7 stocks.

Exactly 78 genuine glued stocks, 624 old labels, 1,578 paid pairs, 12,968 physical darts, zero failed support or rotation assertion. The summary retains selected explicit full merged comparison/matching/rotation witnesses and records the chosen module and counted result for every stock; the source independently reconstructs all 78.

Therefore all 11,631 possible R4 survivors are physically feasible, 11,553 direct plus 78 substituted. All other ordered ground supports are ruled out by the universal necessary results. Combined with the previously established d≤6 classification, this proves that R4 together with the earlier J/F necessary conditions is exact for the entire arbitrary-ground fixed-order universal-center model through seven ground roots. We are not asserting R4 sufficiency beyond this range.

### 5.3. Prime inventory

As an independently enumerated inventory, generate naturally labeled posets by adding the last ground label and choosing its predecessor set to be a downset of the previous poset. The complement is exactly the ground incomparability relation ordered by the given labels. This independently covers every graph passing the nonedge-transitivity part of J. Check remaining J, F* and pure R4 compatible rectangle-cover search. There are 96,428 such poset orders at d=7, then exactly the same J=19,938, F*=12,215, R4=11,631 counts.

Of the R4 survivors, 11,150 have a proper nontrivial consecutive module and 481 are prime. Since every one of the 78 limited straight-witness failures above had a module, all 481 prime stocks have actual straight-chord signed witnesses in the full positive audit. This is a finite exact structural observation, not a general theorem that prime stocks always have straight realizations.

Native reproduction: run `node replay.js` to reconstruct the stated complete fixed-order scan, the 78 module substitutions, and the independent prime count. Random seeds are reset between the direct scan and module reconstruction so each reported witness procedure is deterministic. The native finite budget counts describe these actual constructions only; no minimum paid number is claimed.

## 6. Scope

The closure and prime reduction hold for arbitrary ground size; the exhaustive physical sufficiency is finite through d=7. Unrestricted B5 with multiple old centers or the general single-center prime case remains open. A natural conjectural target is that every R4-compatible ordered prime graph admits some actual network, possibly even a generic straight-chord crossing-split realization. This conjecture is not asserted as a theorem; the proven prime reduction shows precisely why its resolution would settle R4 sufficiency in the single universal-center model.
