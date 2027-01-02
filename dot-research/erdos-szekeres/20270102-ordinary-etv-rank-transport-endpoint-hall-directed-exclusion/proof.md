# Rank-transport Hall for actual witnesses and extremal chain endpoints

This is a different Hall theorem from the open raw rank-word deletion conjecture. It gives a genuine matching on physical witness endpoints, derived from monotone rank transport after deletions.

## 1. General witness-target matching theorem

Let P be a finite strict GP ordinary stock, with exact outgoing Ferrers ideals D_i contained in Q=[p]×[q]. Let L be the full ideal lattice of Q and F={D_i}. They are distinct. A hole is an element of L minus F.

Fix an upward-closed subset U of L under inclusion, and let S={i:D_i∈U}. For each source s∈S suppose a target relation G(s)⊆P minus {s} is defined with the following witness-deletion property: if all labels in G(s) are deleted while s itself remains, recomputing the outgoing ideal in the surviving physical stock moves s outside U. This property must hold for the actual relation chosen, not for an abstract rank possibility. Let h be the number of original holes outside U.

**Theorem.** The bipartite graph from a left copy of S to a right copy of P, with edges s→t for t∈G(s), admits a matching covering at least |S|−h sources (or zero if this expression is negative). Equivalently every X⊆S satisfies |X|≤|N(X)|+h.

Proof. For X⊆S write T=N(X). Delete all T from the actual stock, recompute its ranks in the same containing Q, and let f map each surviving old type to its new type. This is an injection with f(D)⊆D. It is the special case h=v=0 of the earlier rank-window transport lemma, or follows immediately because deleting points cannot increase outgoing ranks. The nonidentity arrows decompose into disjoint descending chains ending at distinct missing old types. The missing types consist of the original holes and the types of the deleted labels T.

For any surviving s∈X minus T, G(s) is contained in the deleted set T, so its arrow crosses from U to outside U. Because U is an upset, a descending chain can cross that boundary at most once, and its terminal missing type must be outside U. Consequently
|X minus T| ≤ h + |T minus S|.
The removed sources satisfy |X∩T|≤|T∩S|. Adding yields |X|≤h+|T|, including when a label can appear in both copies of the bipartite graph. The usual Hall theorem with h added universal dummy targets now gives the claimed matching. QED.

In a tight deficient set |X|=|T|+h, both displayed inequalities are equalities. In particular every originally missing type outside U is reached as the terminal hole of a nontrivial deletion-transport chain; each such chain crosses U at a surviving source of X. Also T∩S⊆X. For h=1 this supplies a concrete actual deletion with a chain ending at the unique low-side hole. This tight-set structural statement is useful in an augmenting-path approach, but it does not assert that a particular source can be matched to a particular desired target.

## 2. Physical instances

(a) Fix a cap length ℓ in edges. Let U be the ideals of height at least ℓ. For each s with such an outgoing rank, let G(s) be all endpoints of actual ℓ-edge caps starting at s. Removing all those endpoints destroys every such cap, and destroys every longer one (its first ℓ-edge subcap would already end in G(s)). Thus there is a matching of distinct actual cap endpoints covering at least |S| minus the number of missing types of height <ℓ. Exactly the same theorem applies to cup endpoints with width in place of height.

This is not just a first-edge rank condition: each matching edge certifies a whole actual chain with the asserted endpoints and length. Different matched chains may share intermediate labels; there is no claim of disjointness of all path vertices.

(b) Fix an outgoing rank cell (u,v). Let U be ideals containing that cell. Choose G(s) to be all possible first successors j of s with actual first-edge ranks U(s,j)≥u,C(s,j)≥v. Deleting all these first successors destroys the cell's membership. Hence the same matching bound holds with holes not containing the cell. Each matched first successor carries simultaneous actual cup/cap witnesses sharing the first edge. Their far endpoints need not coincide.

(c) More generally let U express any monotone Boolean combination of outgoing rank-cell memberships, and choose a target relation with the actual deletion property. Section 1 applies unchanged. Incoming variants follow by reversing x, or using the ascending rotated-complement map and downward-closed properties.

For the complete physical rank census there are no holes, so all these particular source sets have exact Hall saturation. For a nearly complete census the missing-rank error is localized to the *opposite side of the selected rank threshold*, rather than charged indiscriminately to all holes.

## 3. Consequence for the simultaneous-identity row-boundary pool

In ordinary d=2 with row-boundary pool consisting of all full-width p, height<q types except A, recompute ranks in that pool in the rectangle [p]×[b], b=q−2. If both local transport maps are identity, exact local rank types are the prescribed truncated types, and the incoming types are their exact rotated complements.

Let S be the local full-height b types (sources of maximum-length b-edge caps). Let T be the local types of width<p, equivalently endpoints that can have a b-edge incoming cap by the complementary identity; in fact every such endpoint has one. Let Γ connect a source to a target exactly when an actual b-edge cap joins those two endpoints. Section 2(a) gives a matching covering |S|−1 sources, and covering all S if the unique missing type itself has full height b. The dual incoming theorem covers |T|−1 targets, and all T if the hole has width<p. In the no-hole case |S|=|T|=binom(p+b−1,p−1), and Γ has a full matching. With one hole the source/target size differs by at most one, and the above deficit bounds are exact in terms of which slice lost the label.

The canonical row spines of doubles specify particular source/target pairs in Γ. A near-perfect matching in Γ alone does not force any particular canonical pair, because endpoints of different chains may be exchanged. The unresolved step is to couple this real matching and the independent p-edge column cups so as to force a shared-endpoint p+q-gon or an actual raw deletion augmenting path.

## 4. Actual rank-layered geometric exchange of maximum chains

The following structure may be used to couple such endpoint matchings. Consider two actual full b-edge caps P,Q in any stock with maximum cap length b. Their labels are P_0,...,P_b and Q_0,...,Q_b in x order. Suppose the interiors of edges P_i→P_{i+1} and Q_j→Q_{j+1} cross properly, with the first edge's slope strictly larger than the second's. Their endpoints are distinct at that crossing.

Then the path consisting of P's prefix through P_i, the single straight edge P_i→Q_{j+1}, and Q's suffix from Q_{j+1} is a true cap of b+i−j edges. Indeed both partial edge vectors through the crossing point have increasing x, so the cross edge's slope is strictly between the two original slopes. Every preceding prefix slope is larger, and every following suffix slope is smaller. The splice is strictly x-monotone, so no label is repeated. It follows that i≤j, and in the equal-layer case i=j the new cap is itself maximum-length with swapped endpoint pair P_0→Q_b. If the first slope is smaller, exchange P,Q in the assertion. A proper crossing has unequal slopes; the statement does not cover contact at a shared endpoint or coincident collinear edges. For cups, reverse the slope inequality (or reflect vertical coordinates).

This gives a genuine directed uncrossing rule with rank-layer constraints; it is not ordinary undirected path splicing, and the other cross edge may fail the cap inequalities. In particular we do not claim that an arbitrary endpoint matching can be made planar or that all alternating cycles can be repaired. The possible application to Γ requires an argument forcing equal-layer crossings with the right direction and compatible column cups.

## 5. Exact maximum-cap endpoint matching recurrence under separated joins

For completeness the complementary counterexample's binary-padding family has a sharper guarantee than the generic one-hole bound. Let ν denote the maximum matching for full-bound cap endpoints. In a high join of nonempty L:(p−1,q), R:(p,q−1) with tight bounds, every q-cap that crosses the join must cross on its first edge (a higher cross slope cannot follow an internal L cap edge). Its remaining q−1 edges are wholly in R. Thus every L label can be joined to every R endpoint of a maximum (q−1)-cap. All other q-caps are wholly in L. The parent source set is all L, its target set the disjoint union of the maximum-q-cap endpoints in L and the maximum-(q−1)-cap endpoints in R, and its exact matching number is

ν_parent = min(|L|, |T_R| + ν_L).

The matching upper bound is immediate by separation of the target sets, and the lower bound takes a largest internal L matching and then uses arbitrary remaining L sources for the complete cross graph. For the low join L:(p,q−1),R:(p−1,q) the crossing is on the last edge, and the dual exact formula is

ν_parent = min(|R|, |S_L| + ν_R),

where S_L are sources of maximum (q−1)-caps in L and ν_R is the internal maximum q-cap matching.

Consequently every complementary exact type stock in the preceding one-hole counterexample's padding family has a full maximum-cap matching saturating the smaller of its source and target sets. For the base nine-point stock this is independently checked by exact fixed-endpoint ranks (and it can also be read as the zero-deficit side of Section 3 because its hole has full height). Inductively the other child is complete and has a full matching by Section 2. In the high-join recurrence write S_L,T_L for the internal q-cap source/target sets. Their full-census sizes are equal, and a single missing child type changes each by at most one. If ν_L=|T_L| the formula directly saturates the smaller parent side. The only remaining case is |S_L|=|T_L|−1, i.e. the hole removed a full-height type but not a width-deficient type; then |L|=|T_L|+|T_R|−1, so the formula again attains the smaller side. If the hole is in R, L is complete and no internal deficit occurs. The low-join argument is the incoming dual. This proves the scoped padding-family refinement, not a general perfect-matching theorem for arbitrary pointwise complementary stocks.

## 6. Directed forbidden endpoint relation from the ordinary d=2 column spine

Let the original stock have global cup/cap bounds p,q with p,q≥3 and no convex p+q-gon. Let R be its actual row-boundary pool (first row p, last row zero), and put b=q−2. Recompute the pool's exact local outgoing and incoming ranks in [p]×[b]. Let an interior E be padded with E_q=0 as before; W_E=(p,E_1+1,...,E_{q−1}+1). Define its boundary start S_E=(p,E_1+1,...,E_b+1,0). For any interior F define boundary end T_F=(p,F_2,...,F_{q−1},0). These are actual labels only when their types are occupied. The two boundary types may coincide for some pairs; in that case they cannot be joined by a positive-length cap, and no assertion of a path is made.

### A column-only hybrid lemma (larger than the rook-strip lemma)

Assume E⊆F, and F minus E has at most one extra cell in each ROW. Multiple additions in the same column are allowed. If W_E and F are occupied and all hybrid column types between them are occupied, there is an actual p-edge cup W_E→F.

Indeed in the transposed rectangle the row widths satisfy F^T_i≤E^T_{i−1} for i≥2, since each old row can increase in width by at most one. Also F^T_1≤q−1. The transpose of W_E has rows (q,E^T_1+1,...,E^T_{p−1}+1). Thus every hybrid column path step removes a nonempty interval. Its C rank lies in [F^T_i+1,(W_E)^T_i], with preceding C maximum at most the next C minimum because E⊆F. All p cup turns follow by the exact rank implications. The intermediate types have full height q and width<p; hence complete column-boundary occupancy automatically ensures their presence. This proof requires no row-hybrid availability.

### Directed cap-exclusion theorem

Fix u∈[1,p]. Consider the source set S_u of pool labels whose exact local outgoing ideal contains (u,b). Its witness graph Γ_u uses as targets the endpoints of actual b-edge caps from these sources whose first edge has local outgoing U≥u. The target may be any local b-edge incoming-cap endpoint. Section 2's rank Hall theorem applies: deleting all such targets kills the outgoing cell (u,b).

If the original labels W_E,S_E,T_F,F exist, S_E∈S_u, E_{q−1}+1≤u, F_1=p−1, and the column-only hybrid lemma applies to E,F, then Γ_u has NO edge S_E→T_F.

Proof. Suppose such a local b-edge cap exists. The global edge W_E→S_E removes only the last row, and so its global U is at most E_{q−1}+1≤u. The first edge of the local cap has global U at least its local U≥u (deleting labels never increases the first-edge cup rank). Thus prepending W_E produces a genuine cap turn in the original geometry.

The global edge T_F→F removes only the first row, with global U in [F_1+1,p]={p}. Since the last edge of the local cap has global U≤p, appending F provides another genuine cap turn. The order of both appended labels follows from the strict containing ideal differences, so all q=b+2 edges have distinct x-ordered vertices. Combined with the p-edge hybrid column cup W_E→F this is a forbidden convex p+q-gon. QED.

For u=1 the source-side condition is simply E_{q−1}=0, and no additional restriction on the maximum local cap's first U is needed.

There is a two-sided symmetric statement for any F_1 provided E_{q−1}=0. Fix r∈[1,p], let the sink-side witness property be local incoming cell (r,b), and restrict to b-edge caps whose last edge has local incoming cup rank at least r. Require r≥p−F_1. Such an edge's global outgoing U is at most p−r+1≤F_1+1: concatenate the local incoming cup witness through that last edge with its global outgoing cup witness (sharing the edge), so their total length cannot exceed the global bound p. Hence appending T_F→F makes a cap, while prepending W_E→S_E has exact global U=1 and is automatically valid. The incoming rank-Hall theorem bounds the reverse matching loss by the number of missing local incoming types not containing (r,b). This argument imposes the restriction on the last edge only; it does not assert simultaneous arbitrary first and last restrictions.

### Global forbidden-biclique and matching inequalities

Let T be the actual pool labels with maximum possible local incoming cap b. Define an explicit allowed supergraph G_u on S_u×T by deleting every pair certified forbidden by the directed exclusion theorem (if many E or F share one pool endpoint, count the endpoint once; the existence of one certifying pair suffices). Then any actual no-(p+q) stock must satisfy
ν(G_u)≥ |S_u|−h_u,
where h_u is the number of missing exact local outgoing ideals not containing cell (u,b). More explicitly, if X⊆S_u and Y⊆T form a fully forbidden rectangle, N_{Γ_u}(X)⊆T minus Y, so
|X|+|Y|≤ |T|+h_u.
These inequalities follow directly from the real witness Hall theorem and subgraph inclusion Γ_u⊆G_u. Analogous reversed inequalities hold for last-edge restrictions.

In the simultaneous-identity row-pool regime with one originally missing boundary type A, the local outgoing type census is the prescribed full [p]×[b] lattice minus the truncated A, and local incoming is the rotated complement. Thus
|S_u| = binom(p−u+b,b) − 1_{A_b≥u},
h_u = 1_{A_b<u},
|T| = binom(p+b−1,b) − 1_{A_1<p}
(where A now denotes the truncated type).
Consequently the necessary allowed-graph bound simplifies to
ν(G_u)≥binom(p−u+b,b)−1,
and every certified forbidden rectangle satisfies the above explicit bound |X|+|Y|≤binom(p+b−1,b)−1_{A_1<p}+1_{A_b<u}.

This is a global directed geometric constraint on any occupation census including different outer and inner choices, not only original doubles. It directly includes longer vertical-strip exchanges along a shared-row-hole plateau. It is stronger than merely bounding the number of independent available paths because the entire forbidden relation must be avoided by an actual endpoint matching. The condition is necessary, not sufficient for geometric realization. In particular it has not been shown that all overfull middle censuses violate one of these matching tests, or that it gives distinct original raw rank-word subsequences.
