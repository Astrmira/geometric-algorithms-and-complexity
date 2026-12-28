# Poset module substitution syndrome DP and exact near-series-parallel deletion acquisition

Independent abstract mathematics. This extends the established series/parallel syndrome algorithm for simultaneous GF2 parity equations on actual implication-poset charts. Two precisely verified structural routes are given: (i) bounded nondegenerate quotient arity in a module substitution tree (mechanically acquired), with exact empty/full/partial syndrome sets; and (ii) small vertex deletion to series-parallel order structure, acquired by an exact induced-P4 branching proof. Both support hereditary coordinate pin queries and exact conditional affine-fiber recognition. No existence of a small parameter is asserted.

## 1. Actual poset syndrome problem

Let P be a finite poset on the actual representative coordinates of a HARD 2CNF implication-poset chart. Forced bits and signed aliases were substituted and an actual hard-domain sign gauge verified so its hard words are exactly the upsets of P. No objective gaugeability is needed for this feasibility work. There are simultaneous affine GF2 equations, reduced by Gaussian elimination to a consistent r-dimensional syndrome target b. Label each actual poset element v by a_v∈GF2^r, including all constant shifts from the hard coordinate chart. The target problem is existence of an actual upset U satisfying

    syndrome(U)= XOR_{v∈U} a_v = b.

The prior work gives general hard-2CNF rank-XP feasibility, a stronger series-parallel syndrome DP, and the following exact recognition principle: any exact joint parity feasibility oracle under ≤2 ordinary coordinate pins yields all ACTUAL unary/pair menus of the target fiber. Construct their hard 2CNF hull H; it contains the actual fiber and is contained in the old hard domain. Then all parity rows must be constant at their targets on H, testable in polynomial time by its forced/signed-alias quotient and full GF2 affine hull theorem. Equality iff they all are constant gives the exact 2CNF fiber recognition. We extend the joint-feasibility backend here, and use only this previously proved recognition principle. Feasibility and bijunctivity remain distinct.

Ordinary coordinate pinning has exact hereditary form. A true pin forces its upward closure I included; a false pin forces its downward closure O excluded, using actual poset reachability. If I∩O nonempty, infeasible. Otherwise the remaining free set R=P\(I∪O) has induced order, every permitted upset is exactly I∪W for W any upset of R, and the new syndrome target is b XOR syndrome(I). This was proved earlier and follows directly from I upward-closed, O downward-closed and original pins. We will ensure the new structural parameters inherit under these actual deletions, not an arbitrary projection.

## 2. Poset modules and bounded substitution arity

A nonempty subset M of an induced poset H is an actual module (autonomous set) if every outside element has a UNIFORM strict-order relation to all elements of M: it lies below every member, above every member, or is incomparable to every member. Do not confuse this with merely having uniform unoriented comparability.

A substitution node partitions H into nonempty actual modules M_1,...,M_q. The quotient Q on the modules has i<j iff all elements of M_i are below all of M_j. This relation is well-defined and a poset: module uniformity on both sides gives consistent cross comparisons, and transitivity follows by choosing actual representatives. The full order in H is exactly its internal module orders plus these quotient comparisons. A substitution tree has singleton leaves; every internal node uses such an actual partition and quotient. At a parallel node Q is an antichain; at an ordinal node Q is a total order. We allow arbitrary arity at these two degenerate types. The nondegenerate quotient arity w of the tree is the maximal q over all other nodes (0 if none). It is a structural parameter of a verified decomposition, not the poset width and not assumed small.

Checking a supplied tree is direct: singleton leaf labels cover actual vertices exactly once; each child block is uniform in actual relation against every other child block of its parent; the recorded quotient comparisons agree. All checks use the actual transitive poset order, not just cover arcs.

### Exact inheritance

For any induced subposet H'⊂H, restrict the tree by deleting absent leaves. At each node remove empty child blocks and restrict its quotient to the surviving nonempty child indices; collapse unary nodes, and handle an empty resulting tree separately. A child module intersected with H' is still a module in the remaining parent because all original external comparisons were uniform. All cross relations are unchanged on surviving elements, so the quotient restriction is exact. Ordinal nodes remain ordinal, parallel nodes remain parallel (unless trivial). Thus nondegenerate quotient arity does not increase. This proves that existence of a substitution tree of arity ≤w is an induced-hereditary property, and also supplies a concrete inherited tree for every pin query.

## 3. Mechanical complete acquisition of minimum bounded nondegenerate arity

We give an elementary polynomial acquisition method instead of assuming access to a modular-decomposition black box.

**Closest module containing a pair.** For two distinct elements u,v in H, start M={u,v}. If some outside element x distinguishes two current members (its <,>,incomparable relation to them is not uniform), add x. Repeat until no such distinguisher remains. The process stops after at most |H| additions, giving an actual module by definition. Moreover every module containing u,v must contain every added distinguisher inductively; otherwise its external relation would not be uniform on the already contained members. Thus the resulting set is exactly the smallest module containing that pair (in particular unique). Testing every pair finds a proper nontrivial module iff one exists: any such module contains some pair whose closure is a subset of it. Direct scanning of actual relation tables is polynomial.

**Degenerate splits.** If the unoriented comparability graph of H is disconnected, its components have no comparisons across them and give a genuine parallel node. If its incomparability graph is disconnected, every cross-component pair is comparable and comparisons between any two whole components are uniform. To prove uniformity, an outside vertex w comparable to two incomparable neighbors u,v cannot satisfy u<w<v or v<w<u by transitivity. Its orientation relative to them is therefore identical, and propagates along an incomparability path. Applying the same observation while varying w in its own component gives uniform orientation between whole components. They are ordered totally (all pairs comparable, transitive), yielding an ordinal node. Recurse on these actual induced components.

**General recursive acquisition.** On a singleton, stop. On either degenerate split just described, recurse on its components. Otherwise find a proper nontrivial module M by pair closure, if one exists. Recurse on the induced poset M and on the quotient obtained by keeping one representative u∈M and deleting M\{u}. This quotient is literally an induced subposet of H, and is exact because all external order comparisons to M are uniform. In the quotient's acquired tree substitute the entire acquired tree of M for its leaf u. This is a valid substitution tree of H: comparisons from any external element to the old representative are precisely its comparisons to every member of M. Every ancestor block containing u may be expanded to contain M without changing its quotient relations to siblings, and the new internal relations are exactly those within M. Thus ancestor quotient type/arity is unchanged.

If there is no proper nontrivial module, and no degenerate split, call the node prime and use singleton children in its actual quotient H. For a prescribed bound w, reject this node if |H|>w.

**Completeness for bounded arity.** Suppose H admits some substitution tree of nondegenerate arity≤w. Every induced subposet inherits such a tree by Section 2. Consequently ANY choice of proper module M in the recursive procedure is harmless for this property: both M and the quotient keeping one representative are smaller induced posets, hence inherit some bounded tree. Likewise each degenerate component inherits. Inductively the recursive acquisition succeeds and combining acquired child trees does not increase their nondegenerate arities. In the prime case, no nontrivial proper child block could occur at the root of any substitution tree, because such a block would be a module. Thus any valid nontrivial root must have all singleton children and quotient H itself; it is not ordinal/parallel (no degenerate split), so |H|≤w is necessary. If a prime node exceeds w, its induced occurrence certifies that H (and the original containing poset) cannot admit the prescribed bounded arity. Conversely a returned tree is an actual positive certificate. Running the recursion without a bound and measuring the obtained largest prime quotient therefore yields the minimum achievable nondegenerate quotient arity under this model.

The recursion is polynomial-sized. A general nontrivial module contraction splits size h into m and h−m+1, both smaller and ≥2, and the weights size−1 add exactly to h−1. Degenerate splits divide into disjoint smaller children with total weight at most h−1. In the recursion tree on positive-weight (nonsingleton) subproblems, binary/multiway branch nodes are bounded by the number of positive-weight leaves (≤n−1); a node with only one positive child must lose at least one unit of weight to singleton branches, so total such nodes also O(n). Singleton calls are at most a polynomial number (at worst the sum of actual parent sizes). Each pair-closure and graph split operation is polynomial, hence total polynomial. This is a simple constructive acquisition, not an appeal to an unspecified chosen modular tree.

Important limit: if an alternative original tree has small LOCAL LABEL-SPAN rank at its parallel/nondegenerate nodes, the arbitrary module contraction acquisition is NOT asserted to preserve that hidden rank bound. A quotient representative is expanded later into all labels of M, potentially increasing an ancestor label span. The arity inheritance proof is combinatorial and unaffected; local label rank must be measured on the final EXPANDED actual tree. If a preferred verified tree with good rank is supplied, use it. We distinguish these two parameters.

## 4. Exact THREE-status syndrome DP on a substitution tree

For every nonempty subtree H, let t_H be the XOR of all its element labels. Separate actual upsets by three statuses:

    0 = empty;
    1 = nonempty proper;
    2 = full.

Write E_H^j for the set of actual syndromes attainable with status j. Thus E_H^0={0}, E_H^2={t_H}; E_H^1 may be empty and needs actual computation. The SAME syndrome can occur in multiple distinct statuses, even empty and full if t_H=0. We must retain all such statuses separately, because a neighboring module can distinguish empty from nonempty/full via its order comparisons. Deduplicating solely by syndrome across statuses is unsafe.

A singleton has E^0={0}, E^1=∅, E^2={a_v}. An empty induced problem is handled separately by its sole actual empty upset with syndrome0; within an internal node we remove empty child modules before performing the status recurrences.

For a substitution node with nonempty child modules H_1,...,H_q and actual quotient Q, choose statuses s_i∈{0,1,2}. Their compatibility is exactly

    i<j in Q and s_i>0  =>  s_j=2.

Necessity: any selected element in the lower module forces every actual element of the upper module selected. Sufficiency: choose a true internal upset of each stated status; every cross-order successor of a selected element lies in a full upper module, and all internal successors are already present. Thus the union is an actual upset. For each compatible status vector, the syndrome set is the XOR Minkowski sum of the chosen E_i^{s_i} (empty choice list means no contribution). Its parent status is 0 iff all statuses 0, 2 iff all statuses 2, and 1 otherwise. Take exact union of these contributions into the respective parent lists. Store one constructive provenance per syndrome PER STATUS (status vector and actual child syndromes); repeated syndrome in different statuses keeps both provenances. By induction every reported syndrome has an actual child backfill and every actual upset is covered.

At a nondegenerate node of arity q enumerate its ≤3^q status patterns, and for each combine the selected syndrome lists one at a time. Every intermediate set lies in GF2^r and has at most 2^r values, so each pair addition takes at most 4^r candidate XORs with exact deduplication. Time poly(input,r)·3^w·2^{O(r)} for a verified tree of width w.

Arbitrary-arity degenerate nodes do not require 3^q enumeration:

* Parallel (antichain quotient): combine children successively. All two-status pairs are allowed between an accumulated disjoint union and next child. Combine the 9 status pairs by XOR set addition, assigning resulting status 0 for both empty, 2 for both full, 1 otherwise. This is associative status accounting for all-empty/all-full/nonempty-proper and exact.
* Ordinal (total-order quotient): order the q children from lowest to highest. Every parent upset consists of a full suffix of children, an optional single partial child immediately below it, and an empty prefix. This follows from quotient compatibility: two comparable partial children are impossible, and any chosen lower child forces all higher full. Thus, writing t_{>i}=XOR totals of children strictly above i,

      E_parent^1 =
        union_i (t_{>i}+E_i^1)
        ∪ { t_{>k} : 1≤k≤q−1 }.

  The last terms are the nontrivial all-full suffix boundaries. Empty/full parent statuses are deterministic as before. Each partial-child offer or suffix boundary stores an actual backfill choice. This formula remains correct when different boundary syndromes coincide, since they are still genuine partial upsets. It gives simple list unions and shifts, not combinatorial status enumeration.

At the root, target feasibility is membership of b in ANY of the three actual lists, and backfill follows the stored provenance to the actual elements. Thus the exact joint parity solver is rank-FPT combined with bounded nondegenerate quotient arity w. The prior SP solver is the case without nondegenerate nodes (but did not need this status distinction). We have extended the structural class, not assumed arbitrary posets have small w.

## 5. Measured local label rank, and hereditary coordinate queries

Let s be the maximum rank of the label span of an ENTIRE expanded actual subtree H at a node of the acquired expression that is parallel or nondegenerate (all nonordinal combination nodes). Set s=0 if there are none. Ordinal-only nodes can have arbitrarily large total label rank.

At a nonordinal node every child/intermediate/output syndrome list lies in the parent label span, hence has at most 2^s values. Nondegenerate nodes enumerate at most3^w patterns, each using O(q) pair additions of sets of size≤2^s. Parallel nodes use successive 9-status combinations within the same span. At an ordinal node the exact partial list size is at most sum of child partial-list sizes plus q−1; no rank-dependent multiplication. Across the tree the sum of child counts minus one is at most the leaf count minus one, and each nonordinal subtree output can be bounded by 2^s. By induction all partial lists have size O(|H|·2^s+|H|) (if s=0 interpret 2^s=1); leaf partial lists are empty. Empty/full status lists always have one value even if equal to some partial syndrome. Thus time

    poly(input,r) · 3^w · 2^{O(s)}

with no assumption that total equation rank r is small (labels still have their r-bit encodings). This is a measured structural parameter of the actual expanded tree, not a claim that arbitrary tree acquisition achieves the best local rank. The proof uses exact status-list enumeration, including all coincident-syndrome labels.

Coordinate pins force upward/downward sets and leave an induced remaining poset, as in Section 1. Restrict the EXISTING actual substitution tree by leaf deletion and removal of empty blocks. The nondegenerate arity cannot increase. Any surviving nonordinal node has a subset of original leaf labels, so its local span rank cannot increase either; an ordinal node cannot become nonordinal by taking an induced quotient. A previously nondegenerate node might become ordinal or parallel, already covered by its old nonordinal rank bound. Ignore/collapse singletons. Therefore the fixed tree supplies a uniform solver for EVERY ordinary pin query used in actual joint-fiber menu extraction, with these same measured w,s (or w,r). The target is shifted by forced included labels. No fresh favorable decomposition need be assumed.

Consequently the simultaneous affine fiber recognition procedure of Section 1 is exact with this structured oracle: run it for each unary/pair assumption, obtain the actual fiber hull, test all equations constant on that hull by the full GF2 quotient theorem. If exact2CNF, one can acquire its hard clauses and actual new pins/aliases; if not, an actual hull witness violating some equation proves nonbijunctivity. A feasible syndrome decision alone is not a positive bijunctivity result.

## 6. Self-contained comparability P4 equivalence and near-SP deletion acquisition

The earlier series-parallel poset class uses only parallel/ordinal nodes. We now prove a precise alternative parameter: deleting t actual elements makes such a poset. Both structural acquisition and syndrome optimization will be conditional FPT in t plus rank.

Let G be the unoriented COMPARABILITY graph of a poset (all strict comparable pairs, including transitive comparisons; not only cover edges). Say G is P4-free if it has no induced path on four vertices. We prove the graph lemma:

**Every connected P4-free simple graph on at least two vertices has disconnected complement.**

Choose any vertex v. If it is universal, the complement has an isolated vertex, done. Otherwise let A=N(v) and B be its nonneighbors other than v. In a connected P4-free graph every vertex is at distance at most 2 from v (otherwise the first four vertices of a shortest path induce a P4). Consequently each b∈B has a neighbor in A.

For a∈A, its adjacency to any connected component of G[B] is uniform. If it were adjacent to b but not an adjacent b' in B, then v-a-b-b' is an induced P4 (the three path edges exist, v has no B neighbor, a-b' absent). Propagate along paths in B.

For a,a'∈A which are nonadjacent in G, their neighbor sets in B must coincide. If b∈B were adjacent to a but not a', the path b-a-v-a' would be induced (b-v and b-a' absent, a-a' absent). Thus along a complement path within A, neighbor sets in B stay identical. Partition A into the connected components of its induced complement. Distinct such components are complete to each other in G, and within each component every member has the same B-neighbor set.

Those B-neighbor sets are nested by inclusion. If sets of two components C,D were incomparable, choose b adjacent to C but not D, and b' adjacent to D but not C; choose a∈C,a'∈D. The two selected B vertices cannot belong to the same G[B] component by the uniform-adjacency fact, so b,b' nonadjacent. Distinct A-components give a-a' adjacent. Hence b-a-a'-b' is an induced P4, contradiction. Therefore a maximal component-neighbor set contains the union of all such sets, which is all B (every b has an A neighbor). That A-component is complete to all B, to all other A-components, and to v. It is a nonempty proper subset with no complement edges outside, proving the complement disconnected.

As immediate consequence, a nontrivial P4-free graph splits by disconnected graph or disconnected complement, and its induced subgraphs stay P4-free. Conversely P4-free graphs are closed under disjoint union and complete join: an induced P4 and its complement are BOTH connected, so an induced P4 cannot straddle a disconnected union or a complete join split; if all its vertices are in one child this contradicts that child's property.

Apply this to the actual comparability graph. Disconnected comparability means genuine parallel poset split; disconnected incomparability (complement) means genuine ordinal poset split by the uniformity proof in Section 3. Thus a P4-free comparability graph yields a full series/parallel poset decomposition recursively. Conversely these compositions correspond to disjoint graph union and complete graph join, so SP posets have P4-free comparability graphs. This proves exact equivalence without needing an external forbidden-poset characterization. An actual comparability induced P4 necessarily has alternating edge orientations, since two consecutive path edges in directed sequence would impose a transitive comparison/chord. It is the four-element N (or dual) poset.

**Near-SP deletion acquisition.** To decide whether ≤t actual vertices can be deleted from P to obtain a series-parallel poset, find any induced P4 in its comparability graph (brute inspect all four-element subsets is polynomial). Any successful deletion MUST hit that four-vertex witness, because deleting other elements leaves this induced comparison relation unchanged: induced poset deletion retains all comparable relations, including transitive ones. Branch on deleting each of its four vertices, depth t. If no P4 remains, mechanical SP recursion succeeds; return the actual deletion set X. If all branches exhaust t unsuccessfully, no such X of size≤t exists. Complexity O(4^t·poly(input)) and exact. This is a verified vertex-deletion algorithm, not an assumption of a small deletion count.

**Joint parity solver using the acquired deletion set.** For a valid X of size≤t, enumerate all 2^|X| assignments to its actual variables. Apply exact hard upward/downward force closures from these pins and any additional menu-query pins, discarding inconsistent patterns. The remaining subposet is an induced subset of P\X, hence SP with an inherited tree. Shift the syndrome target by all forced-in labels; solve its exact syndrome feasibility by the previous SP rank-FPT DP and backfill. Every actual upset belongs to one branch, and every backfill is genuine. Thus total parity feasibility time

    poly(input,r) · (4^t + 2^t · 2^{O(r)})

including acquisition (or just the second term if X supplied). All additional coordinate-pin queries for fiber recognition can reuse X and its SP tree: after pinning X their free poset is still an induced SP subset, no fresh search needed. If using the earlier measured parallel local-rank parameter s on the acquired residual SP tree, its further induced queries inherit that bound; use 2^{O(s)} in place of rank-list enumeration when favorable. Acquiring an X with a hidden favorable local label rank is not asserted when the arbitrary acquired X does not exhibit it.

This gives another exact conditional rank/structure solver and multi-equation fiber recognition route on actual implication posets. It is parameterized by verified near-SP deletion count, not valid for unrestricted arbitrary signed hard 2CNF unless it first supplies the actual poset chart.

## 7. Strict structural controls and status caveat

**Status overlap is real.** A singleton with zero label has syndrome0 for BOTH its empty and full upsets; an all-zero-labeled module of size>1 can also have the same syndrome for a nonempty proper upset. At an outer quotient order relation, replacing the actual status with only a syndrome value loses whether a lower module forces an entire upper one to be selected. The algorithm therefore keeps exact status-separated sets and constructive provenance, even where the values coincide. The finite controls below directly count many such overlaps.

**Bounded quotient arity need not imply small near-SP deletion.** Take an ordinal sum of m actual N-blocks, each the four-element poset with comparabilities a<b,c<b,c<d and no others. Its comparability graph has an induced P4. The ordinal top node over m modules and four-singleton quotient within each has nondegenerate arity at most4. It is exactly4 because N is prime (also follows from the path module argument below) and the bounded-arity property is hereditary. Yet every block contains a distinct induced P4, so any deletion to SP must hit all m blocks: t≥m. Deleting one chosen vertex in each block leaves smaller P4-free blocks, whose ordinal sum is SP, so t=m. This is a connected order/comparability family for m≥2 with bounded modular arity but unbounded near-SP deletion. The modular DP handles it structurally without relying on a small deletion count.

**Neither parameter is generically bounded.** Let P_n be the height-two alternating orientation of the ordinary n-vertex path graph: along a path the comparisons alternate low-high, so its actual transitive comparability graph is exactly the path (there is no directed length-two path creating extra comparisons). For n≥4 this graph has no proper nontrivial module. Proof: in a connected path any proper nonempty module M has an outside neighbor of some M element. Uniform adjacency forces this outside vertex adjacent to ALL of M, so |M|≤2. If a nontrivial module has size2, its members must be the two path neighbors of that outside internal vertex; for n≥4 at least one of these two neighbors has its other path neighbor outside this pair and outside the original vertex. That other vertex is adjacent to one member and not the other (the only exception with both neighbors path endpoints would give n=3), contradicting uniformity. A poset module implies an unoriented comparability graph module, so P_n is prime as a poset. The minimum nondegenerate quotient arity is n. Its near-SP deletion number is floor(n/4): disjoint consecutive blocks of four vertices each induce P4 and must be hit; deleting every fourth vertex leaves path components of size at most three, which are P4-free. Both parameters are linear in this simple height-two family. This gives strict structural scope limitations, not a general computational lower bound.

These examples complement the earlier rank and affine-piece counterexamples. The present algorithm requires the stated actual parameters to be small; neither a poset chart nor low height guarantees them.

## 8. Independently executed predeclared finite controls

The fixed exact implementation compares the structural and syndrome algorithms against direct enumeration, with no choice of favorable samples.

**P4 graph lemma:** all labeled simple graphs on n=1,...,5 vertices (1,099 total) were enumerated; 267 connected nontrivial P4-free graphs all had disconnected complement. No discrepancies.

**Mechanical acquisition:** all 4,473 labeled posets on n=1,...,5 (1,3,19,219,4231) were enumerated. The acquired module tree was verified to reconstruct every actual comparison. Its maximum nondegenerate quotient arity was compared against an INDEPENDENT exhaustive dynamic program over ALL actual module partitions of every induced subset, minimizing possible maximum quotient arity. All 4,473 comparisons agree. For every such poset, actual comparability P4-freeness agrees with recursive series/parallel recognition. Branch-acquired minimum SP deletion count was compared to direct enumeration of all vertex subsets and series/parallel testing; all 4,473 comparisons agree. There are 195 SP out of219 n4 posets and2791 out of4231 n5, confirming nonstructured cases are present.

**Status syndrome DP:** on all labeled posets n≤4 with every GF2² label assignment, compare true empty/full/nonempty-proper syndrome sets by direct upset enumeration against the acquired substitution-tree status DP. There are 57,332 comparisons; 56,375 actual cases have overlaps of a syndrome across distinct statuses, all retained correctly. For every actual assumption pattern of at most two coordinate pins, compare inherited residual-tree status lists against direct fixed-word restrictions; 1,668,572 feasible pin comparisons all pass. For every label assignment also acquire the minimum near-SP deletion set, enumerate its pin assignments, compute residual SP syndromes and sum shifts; 57,332 direct full-domain syndrome comparisons all pass.

**Fixed strict examples:** ordinal m=1,2,3 N-blocks have acquired width4, deletion count exactly1,2,3; alternating path posets n=4,...,8 have acquired width n and deletion floor(n/4). No discrepancies.

Frozen replay/result:
`b4-modular-poset-status-DP-near-SP-control-20261228-replay.js`
`b4-modular-poset-status-DP-near-SP-control-20261228-result.json`

## 9. Scope and complexity summary

With actual implication-poset hard chart and measured/acquired nondegenerate module arity w, exact joint parity feasibility costs poly(input)·3^w·2^{O(r)} by the status theorem; if the expanded tree has measured local nonordinal rank s, replace r in list enumeration by s. All ordinary pins inherit the tree and its bounds. Alternatively an actual near-SP deletion set of size≤t is acquired by 4^t polynomial work and permits 2^t·2^{O(r)} polynomial feasibility, with hereditary pin queries. Multiplying by O(n²) for exact actual fiber menus and polynomial row-constancy recognition gives a precise conditional simultaneous-parity fiber solver/recognizer. A nonbijunctive fiber is correctly reported, not falsely treated as infeasible; a bijunctive fiber can use a further verified gauge/mincut objective solver if applicable.

Module arity acquisition is complete for its structural definition; the expanded label rank is measured on the ACTUAL obtained/supplied tree and is not guaranteed preserved from a hidden alternative under arbitrary acquisition. Near-SP deletion is a structural parameter of the actual induced poset; neither it nor modular arity is generically small. All syndrome algorithms depend on the actual implication-poset assumption, not arbitrary negative-pair conflicts from general 2CNF (for which prior rank-XP remains the scoped backend). No general rank-FPT or complexity inclusion is claimed.
