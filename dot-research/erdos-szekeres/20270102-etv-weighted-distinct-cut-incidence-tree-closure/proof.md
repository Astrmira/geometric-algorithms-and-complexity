# Weighted rooted-incidence-tree closure with arbitrary hole degrees

This extends the prior degree-two buffered incidence tree theorem in two substantial ways: the hole degrees may be arbitrary, and genuine missing middle words need not vanish. It uses a disjoint geometric charge plus a weighted subtree induction, rather than assuming a single unit of global slack.

## Theorem

Use ordinary strict-GP x-ordered points, outgoing Ferrers rank budgets p,q≥2 in edges, and no convex p+q vertices. Assume the fullheight-only column boundary bank is occupied.

Form the bipartite incidence graph with all actual doubles on one side and all missing fullwidth-only row types (holes) on the other, an incidence whenever the canonical row path of that double contains the hole. Assume:

1. The incidence graph is connected, and every hole has a distinguished cut, the same cut in ALL its supporting actual doubles.
2. Distinct holes have globally distinct cut indices.
3. There is a root double such that, on rooting the incidence graph, every nonroot double's parent-hole cut differs by at least three from each of its other incident cuts.

There is NO restriction on the degree of a hole or double. Then with d actual doubles, h holes and m genuinely missing middle types, **d−m≤h**, proving the three-term ETV count for this incidence class.

It follows from conditions 1–2 that the incidence graph is a tree (proved below), so condition 3 is well-defined. The result allows missing-middle counts m arbitrarily large and d−h larger than one. It replaces the earlier degree-two connected-tree assertion, which only needed to exclude m=0 because d=h+1 there.

## 1. Incidence tree and strict coordinate rule

For a shared row type A=A_j(X)=A_k(Y) of distinct inner ideals, same-cut equality means their only differing coordinate is j=k. Different-cut equality j<k implies X>Y, with strict differences at exactly the consecutive rows j,…,k. In particular any other support of a hole at cut c of X must differ strictly in coordinate c. This is the previously proved support formula, and also gives uniqueness of a common hole.

Along any simple incidence cycle, consecutive double vertices at a hole differ only in its distinguished coordinate and do so strictly. Different holes have different coordinates. Thus each traversed coordinate changes nontrivially exactly once in this alleged cycle, impossible on returning to the starting inner type. The bipartite incidence graph is acyclic; connectedness makes it a tree. Its paths change precisely the distinct cut coordinates of the hole nodes traversed, once each.

## 2. Mixed-type availability and disjoint central charges

For each actual double D define M_D to be the set of ALL valid inner ideals G differing strictly from D in exactly TWO coordinates a,b, each a distinguished cut of a hole incident to D. No sign restriction is imposed in this definition. We will charge genuinely missing middle types among M_D. The following two statements are deliberately different.

### A. Availability for the mixed types used in the repair proofs

No G in M_D equals any actual double vertex. Indeed a unique path from D to another double could not traverse both different hole edges incident to D (two distinct first branches) without returning to D. Since coordinate changes are globally unique along the path, matching G would require traversing exactly those two holes.

If a third hole C has cut c distinct from a,b, the unique neighbor double X of C nearer D has X_c=D_c: the unique path from D to X does not traverse C and no other hole changes coordinate c. Hence G_c=X_c, and G≠X. The strict coordinate rule proves G cannot support C, at any cut.

For the two altered holes at a,b, if G is incomparable to D it cannot support either (all supports of one hole form a chain). If the two changed coordinates are nonconsecutive, their strict difference set cannot be the interval required for mixed-cut sharing or the singleton required for same-cut sharing, again excluding both holes even if G is comparable to D.

Thus EVERY such mixed G (opposite-sign changes, or two nonconsecutive changed coordinates) has all canonical intermediate row and column spines actually available. It is not a double. If it is not genuinely missing, it has exactly one real preimage; that occupancy comes from the latter hypothesis, NOT from the spine availability. Adjacent outer-only→inner-only transitions remain forbidden by the actual one-cell hybrid when both spines are intact.

Also if a type G′ differs from D in just one incident coordinate a, and is not an actual double, then it cannot support ANY other hole by the same nearer-endpoint argument; its possible shared hole at a can only be at cut a. If G′ IS an actual double, its unique tree path from D uses only that hole, so it is one of the other neighbors of that same hole, not necessarily the selected helper. When D is the parent double of that hole in our rooted tree, all those other neighbor doubles have that hole as parent and their adjacent canonical layer labels are present by the buffer hypothesis. Therefore every one-coordinate intermediate boundary label used one step away from that cut is actually occupied, just as in the prior degree-two proof.

### B. Disjointness of central charges, even for unneeded mixed directions

The sets M_D are pairwise disjoint across all distinct actual doubles D. Suppose G∈M_D, changing its two incident cuts a,b, and also G∈M_{D′}. Consider the first hole on the unique tree path D→D′, of cut x.

If x is different from a,b, then D′ differs from D in coordinate x (changed once) and G does not. Hence x is one of the two coordinates in which G differs from D′, and so the hole with cut x is incident to D′. As this is also D's first path hole, the unique path must be D→that hole→D′, changing only x. But then G differs from D′ in all three coordinates x,a,b, contradiction.

If x=a (symmetrically b), the path cannot traverse the other D-incident hole b without creating a tree cycle. Thus D′_b=D_b, while G_b≠D_b. Hence b is a changed coordinate of G relative to D′, and the unique hole at cut b must be incident to D′. That would make the unique path D→hole b→D′ start at b, incompatible with x=a. Contradiction.

This proves pairwise disjointness regardless of the signs of the two coordinate changes or adjacency of their indices. Put m_D equal to the number of genuinely missing middle types in M_D. These are actual absent inner+outer preimages, and their disjointness proves Σ_D m_D≤m.

## 3. Weighted subtree excess and partial paths

Root the bipartite tree as assumed. Each nonroot double has one parent hole, each hole has one parent double and zero or more child doubles, and each double has zero or more child holes.

For a double D let its descendant subtree (including D) contain d_D double vertices and h_D hole vertices; the parent hole, if any, is OUTSIDE this subtree. Let μ_D=Σ_X m_X over its double vertices. Define e_D=d_D−h_D−μ_D (an integer, not necessarily nonnegative).

We prove inductively:

* e_D≤1;
* if e_D=1 and D is nonroot, there is an actual partial cap path containing every canonical row layer except the parent hole, with every originally occupied canonical layer unchanged, with all child missing layers replaced by actual labels, and every present adjacent edge preserving its original U interval I_j(D). If D is the root with e_D=1, the same construction gives a complete cap, forbidden.

A leaf double has e_D=1−m_D≤1. At equality m_D=0; its canonical path except its parent gap is already the required partial object.

For a child hole A of D, let E_1,…,E_k be all its child doubles. Inductively e_{E_i}≤1. At most ONE of them can have e=1: if two did, their actual partial paths already repair every other hole, with their parent-cut neighbors A_{a+1},A_{a−1} unchanged and present by the parent buffer. Apply the exact same-cut two-step exchange to these two E_i's at A. It repairs one of the parent gaps in the original two slots. The repair uses those actual neighbors and preserves their U rank intervals; it splices into its already repaired path. The complete resulting q-cap and canonical p-cup give the forbidden polygon. Thus at most one child is positive, and since these are integers, Σ_i e_{E_i}≤1 (also if k=0).

Counting the subtree vertices and charges gives the exact recurrence
e_D = 1 − m_D + Σ_{child holes A} (Σ_{child doubles E of A} e_E − 1).
Every parenthesized term is nonpositive, and m_D≥0. Hence e_D≤1. If equality holds, m_D=0 and every parenthesized term is zero. In particular each child hole has exactly ONE child double of excess 1, and all its remaining child doubles have excess zero. Select that unique excess-one child as helper at this hole. No condition is imposed on the already unselected subtrees: they do not enter this node's local repair.

## 4. Construct the equality partial path

The construction is the prior distinct-cut buffered-tree partial repair, now carried out with the selected excess-one child per hole rather than requiring degree two. Here are the reasons it transfers, including the weaker missing-middle requirement.

For any selected child helper E at cut a, all its other holes have been repaired by its inductive partial path. By the parent buffer, its canonical layers at distances one and two from a are unchanged and actual. Every local two-, three-, or four-edge helper repair from the star proof lies inside these bounds. It replaces only this buffer and preserves original U intervals, hence completes that actual partial path and is contradictory. This is independent of the other children of its parent hole.

All other row-boundary labels needed in the earlier star repair are also actual here. For an outward or inward pair of selected helpers, their mixed inner types change two incident coordinates of D with opposite signs, so §2A applies. For the long equal-connector LOW and HIGH extensions the isolated strip type changes two NONCONSECUTIVE incident rows in the same direction, or is again an opposite-sign mixed type; §2A applies to those too. The endpoint chains for true inner/outer preimage forcing run through those mixed opposite-sign types. Every such mixed type belongs to M_D, and **m_D=0** at equality. Therefore these types really have one occupied preimage and the exact one-cell chain forcing proofs from the star theorem apply even if some unrelated middle types in the stock are genuinely missing. The one-coordinate B0/C0 or B′/C′ labels used in the endpoints are occupied by the one-coordinate part of §2A; if an intermediate equals an actual unselected child of that hole, its own parent buffer suffices. No inferred preimage from full boundary spines is used.

For completeness, the needed local proof structure is the following, exactly using the intervals of the previous analytic star operations.

* Each chosen child hole is assigned the same actual substitute as before: plus helper E uses A_{a−1}(E), minus helper uses A_{a+1}(E). The two-slot same-cut and uniform adjacent-sign exchanges force their incident edges into the original allowed slots; a wrong branch repairs one selected helper's parent gap.
* If a lower minus and higher plus are a nondegenerate inward pair (distinct cuts separated by at least two, or adjacent with strict slack), the offcorner inner unit-cell chain has intact spines. The first one-cell hybrid uses the lower helper's repaired prefix, excluding its parent hole, and the last one uses the higher helper's repaired suffix; their canonical splice layers are actually unchanged since distinct global cut indices put those cuts at other holes. The joined original U intervals give genuine caps. Thus if no mixed missing type in M_D, such an inward pair is impossible. This localizes the sign pattern exactly as in the prior star proof, with at most one adjacent degenerate inversion.
* Every outward adjacent switch uses the earlier three-edge helper alternatives (or the top/bottom preimage forcing with intact mixed chains), so must give the desired original D slot, else a helper is fully repaired or a genuine mixed middle is missing.
* If an inward adjacent pair has unequal substitutes, their intended order/interval gives the correct edge under the remaining degeneracy. If they coincide, the prior exact equal-connector local exchange either repairs a helper when the external neighbor is present, or has a neighboring child hole and uses the extended four-edge repair or its endpoint hybrid. The parent's unresolved hole cannot be that adjacent external neighbor (distance≥3 from each child cut). By the unique-inversion sign localization the neighboring child has the required plus/minus sign. All endpoint forcing arguments concern mixed types in M_D, so m_D=0 gives the same forced real preimages. These alternatives exclude the equal residue also here.

The rank-window endpoints of all these ordinary helper detours are within two of that helper's parent cut: same-cut/local ±1; three-edge repairs of two adjacent holes use +1/−2 or +2/−1; extended four-edge use +2/−2. Thus they never cross a child's already substituted nonparent layers. At a shared endpoint the original label and U interval are preserved. The one-cell endpoint hybrid contradictions instead use the intact mixed type's prefix or suffix with a proved actual preimage and its full column hybrid cup. The preceding §1–3 availability and buffer arguments are the reasons those paths remain actual; we are not assuming a selected helper has a canonical full cap or has no other holes.

Consequently all neighboring actual edges of D's selected child substitutes and unchanged layers fit their original allowed U intervals. The parent layer, if any, remains an empty gap with its original neighbors; only child missing layers were substituted. This constructs precisely the equality partial path of the induction. At a root of excess 1 the path has all q slots actual; it is a genuine cap, with its full p-cup, contradiction.

## 5. Final weighted count

For the root, e_root≤1 by the induction and equality is forbidden by its complete path. Hence e_root=d−h−Σ_D m_D≤0. By disjoint central charges Σ_D m_D≤m, so d−h−m≤0.

Using the exact type inventory identity under complete columns, this proves the ordinary ETV three-binomial bound.

## Scope

The result permits arbitrary hole degrees and many central doubles, with genuine missing middles explicitly charged rather than assumed absent. Distinct global cuts are what made the incidence graph a tree and made all mixed charges disjoint. The parent buffer ensures compatibility of partial path repair windows. The theorem does NOT remove these restrictions, the same-cut support hypothesis, connectedness or full column boundary. It gives no raw word Hall assertion. The general obstruction with repeated cuts or adjacent parent interfaces is still open.

## Independent controls

The reproducible checker constructs 1,200 exact inner-lattice incidence hypertrees, 9,632 double vertices and 7,231 holes, including 687 high-degree trees and 1,043 multi-child holes. It verifies 15,663 exact incidences, all 16,730 mixed-type charge identities and disjointness across centers, 12,784 mixed types meeting the availability condition (111,332 full-spine checks), and 23,186 single-coordinate nonvertex plus 28,549 actual-neighbor buffer checks. Synthetic integer excess trials separately check the recurrence and equality selection when there are no multiple-positive-child conflicts: 2,606 valid trials, 2,194 conflict trials, 23,153 equality subtrees checked. These arithmetic controls are not geometrical existence claims.

Nine literal BigInt full Pascal stocks (p=3,q=6,7 and p=4,q=6, low/high/mixed recursive separation) independently verify actual ranks/signs on artificial incidence availability patterns. There are 1,891 such high-degree tree patterns with 2,233 multi-child holes, 8,167 actual partial paths (359 nonroot partial paths with earlier child repairs), 2,077 actual same-cut two-positive-child cap splices (40 with earlier child repairs), and 1,893/1,896 actual one-cell prefix/suffix hybrid path checks. Totals: 30,369 exact cap turns and 9,991 exact cup turns. These deliberately full stocks admit the forbidden polygons, so this is independent geometrical verification of the reparations and partial-splice compatibility, NOT a claim that removing unavailable labels preserves rank ideals. The no-convex contradiction and weighted disjoint-charge induction are analytic.
