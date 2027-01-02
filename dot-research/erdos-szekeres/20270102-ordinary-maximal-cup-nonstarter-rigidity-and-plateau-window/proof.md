# Earliest nonstarter rigidity for maximal cups, and a two-column shared-vacancy window

## 1. A geometric extremal-endpoint lemma for arbitrary cup length

Let P be an actual finite strict GP planar stock in x order, with maximum cup length p in edges, p≥2. Say a label starts a maximum cup if a p-edge cup begins there. Let w be the earliest label that does not start a maximum cup (it exists, since the last label does not). Then **no 3-cup ends at w**. Equivalently its exact incoming cup maximum is at most one edge. The mirror statement says the latest label that does not end a maximum cup starts no 3-cup.

Proof. Suppose a,b,w is a 3-cup. The earlier point b starts a maximum p-edge cup, say b,u_1,...,u_p. Write s(i,j) for slope. The no-(p+1)-edge-cup condition gives s(b,u_1)<s(a,b), because otherwise prepending a to that entire maximum cup gives p+1 edges (all slopes strict by GP). Consequently s(b,u_1)<s(b,w).

If u_1 lies after w, then by elementary chord averaging s(w,u_1)<s(b,u_1); replacing b by w in the maximum cup gives another p-edge cup, contradiction. Equality u_1=w is impossible by the strict slope bound. Thus u_1 lies before w, and s(u_1,w)>s(b,w).

Now every point before w starts a maximum p-cup. At u_1 choose its own maximum cup first step u_1→u'_1. Prepending b to that cup would exceed p if s(u_1,u'_1)>s(b,u_1), so the new first slope is smaller than s(b,u_1), and therefore smaller than s(u_1,w). The same argument forces u'_1 strictly before w, and permits iteration. This creates a strictly x-increasing finite-stock sequence that must stay before w indefinitely, impossible. QED.

Reflection in a vertical line reverses x order and negates slopes, so reversing the cup preserves its increasing-slope condition and proves the mirror. Reflection in a horizontal line gives cap analogues as well. For p=2 this improves the simple statement that a no-4-cup stock has a point that is neither a 3-cup starter nor a 3-cup ender: its earliest nonstarter is such a point, as is its latest nonender.

## 2. Special missing-type rigidity in a pointwise complementary stock

In [p]×[q], p≥2,q≥1, suppose a true stock has exact outgoing ideals D and exact incoming ideals I with D=Q minus rot(I) at every label. Then it necessarily occupies BOTH vertical strip types
D=((p−1)^q) and D=(1^q).

Indeed the earliest nonstarter of a maximum p-edge cup has outgoing width≤p−1 and incoming width≤1 by Section 1. Complementarity forces every outgoing row width to be ≥p−1, hence exactly p−1. The mirror latest nonender has incoming width≤p−1 and outgoing width≤1, giving every outgoing row width exactly one. In fact these two particular labels are forced to be the earliest nonstarter and latest nonender, respectively. For p=2 they are the same unique type (1^q). The horizontal-strip analogues follow by interchanging cup and cap.

This is distinct from the FALSE general conjecture that a complementary stock fills its entire rank lattice. The previously frozen 9-point complementary counterexample is entirely consistent with these two necessary vertical strip types.

## 3. Exact two-column window of the nearest two-cut shared-hole plateau

Use the ordinary d=2 notation p,q,E,W_E,A_i(E), with forbidden convex p+q. Assume all row-boundary types (first row p, last row zero) except A are occupied, and all column-boundary types are occupied. Suppose two interior endpoints F⊂E are doubles (both their inner labels and their W labels occur), with canonical row paths sharing A at cuts j<k. Here we restrict to the following precise minimal plateau case:
A_j=c+1, A_{j+1}=...=A_k=c, A_{k+1}=c−1;
E and F coincide outside rows j,...,k, on which E has width c and F has width c−1.
Also A=A_j(E)=A_k(F). Necessarily 1≤j<k≤q−1 and c≥1. Put L=k−j.

Consider the rank window consisting of columns c,c+1 and rows j+1,...,k, varying these row widths and holding all outside cells of A fixed. The row immediately above has width c+1, and the one immediately below width c−1. Thus every local [2]×[L] ideal is permitted (truncated local row widths are obtained by subtracting c−1), and its embedding is a full-width-only row-boundary type. All such actual labels are present except the single local type M=(1^L), corresponding to A. Recompute ranks within this local stock; by rank-window transport they satisfy bounds 2,L, with monotone injective outgoing and rotated-incoming maps f_-, f_+ on the prescribed types.

The actual types
S_t=(2^t,1^{L−t}) for 1≤t≤L
are all true local L-cap sources, and
T_s=(1^s,0^{L−s}) for 0≤s≤L−1
are all true local L-cap sinks (incoming cap length L). Indeed the only prescribed missing type M lies inside BOTH the full-height source slice and the width<2 incoming-complement sink slice. In the downward rank-transport chains no source can cross to smaller height, because such a chain would have to end at a missing type of smaller height. Dually no sink can lose its full incoming cap. These are also exactly the source and sink sets, since the rank monotonicity cannot create new ones from outside the corresponding prescribed slices.

Consequently the actual L-edge cap endpoint graph Γ on these L sources and L sinks has a perfect matching by rank-transport Hall: the unique missing *recomputed* outgoing type is still full height (the source slice cardinality is unchanged), so the deficit bound is zero.

For every 1≤t≤L−1 there is also a canonical actual L-cap S_t→T_t: remove one row cell at a time from bottom to top, first removing low cells in rows below t, then high cells in the first t rows. The global U ranks are first c then c+1 (one-cell differences), so all turns are cap. No intermediate is M because the high prefix stays nonempty until zero rows already exist, and T_t has a zero suffix. A perfect matching in Γ yields a directed path of index transitions L→...→0, where t→s means a real maximum L-cap S_t→T_s. Indeed follow the matched target index from L; if it is not zero use the source of that index. Distinct matched targets prevent entering a cycle, and L is not a target index. This is a physical cap-endpoint augmenting path.

If t<L, any such maximal cap from S_t must have first global U exactly c (not c+1): otherwise prepending S_{t+1}→S_t, whose global U is c+1, forces an (L+1)-edge cap wholly in the rank window, impossible. Dually if s>0, its last global U must be c+1; otherwise appending T_s→T_{s−1} of global U=c yields the forbidden longer cap. These are global first-edge-rank statements, independent of whether the local maps shift.

## 4. Neutral surrogates and a rigorous crossed-order reduction

If both local maps in this window were identity, the stock would be pointwise complementary exact in [2]×[L] but lack M=(1^L), contradicting Section 2. Thus at least one map moves.

The outgoing nonidentity map has its unique chain ending at M, with all moved labels among S_t (the only types strictly above M), and its unique surrogate Z=S_t with f_-(Z)=M. The incoming nonidentity map's moved labels are among T_s (the only types strictly below M), with unique surrogate Z'=T_s satisfying f_+(Z')=M. Every type incomparable with M is fixed by both maps. All S_t and T_s are x-ordered in descending index within their own families, and every source precedes every sink by strict original-type containment.

There is additional localization when only one map moves. If f_- is identity, all S_t are maximum 2-cup starters, all types incomparable with M are starters as well, and every T_s is a nonstarter. The earliest nonstarter is T_{L−1}, which must be a nonender by Section 1; thus f_+(T_{L−1})=M. Dually if f_+ is identity, f_-(S_1)=M. The local width bound 2 is truly attained for L≥2: S_L and possibly other sources exist, and a one-hole outgoing chain cannot drop all width-two labels to width one; likewise for incoming. If L=1 the statements about a length-two maximum may degenerate and we do not use this argument for the following lift.

Define external gate labels B_F=A_{k+1}(F) (A plus the lowest extra cell at row k+1, column c) and C_E=A_{j−1}(E) (A minus the highest cell at row j, column c+1). In the following statement assume L≥2.

(a) If f_- has surrogate Z and B_F precedes Z, there is a forbidden p+q-gon. Indeed all T_s are fixed by f_-. In local outgoing types, Z (M),T_{L−1},...,T_0 is a real L-cap since their first-coordinate ranks are all one (the local low column). Prepend the original canonical F prefix through B_F and then Z. The global edge B_F→Z removes only the low external cell (column c), so its U=c, and the preceding prefix has U≤c. This joins to any first edge of this local cap, whose global U≥c. The last edge T_1→T_0 has global U=c because those prescribed types differ one low cell, and L≥2 ensures that edge is present. T_0 equals A_j(F), and the next canonical F suffix step has U≥c. Thus all joins are cap and the entire cap has q edges. The original full column cup W_F→F closes the convex p+q-gon. QED.

(b) If f_+ has surrogate Z' and Z' precedes C_E, there is a forbidden p+q-gon. All S_t are fixed by f_+. Via rotated incoming rank implications, S_L,...,S_1,Z' (local M) is an actual L-cap, with all its local rotated U equal to two (the high column). Its first edge S_L→S_{L−1} has exact global U=c+1, since L≥2. Prepend the canonical E prefix through S_L=A_k(E), whose final U≤c+1. The global edge Z'→C_E removes only the upper external high cell, so its U=c+1, safe after every edge within the window. Append the original E suffix out of C_E, all of whose first following U ranks are ≥c+1. The resulting actual q-edge cap combines with the full E column cup. QED.

All path labels are distinct: the global prefix edges move through original nested types earlier than the window entrance, external/surrogate order is verified, and the suffix is later than the exit. The cap edge totals in (a) and (b) are respectively q−(k+1)+1+L+j=q and q−k+L+1+(j−1)=q.

In particular in a no-(p+q) stock satisfying these assumptions, every outgoing surrogate must precede B_F, and every incoming surrogate must follow C_E. Recall the two crossed cases of the preceding boundary-spine exchange:
* If B_E=S_1 precedes B_F, and C_F=T_{L−1} precedes C_E, the outgoing map MUST be nonidentity. Otherwise the forced incoming surrogate T_{L−1} violates (b). Any incoming surrogate, if also present, must be a later T_s than C_E (therefore not the earliest sink).
* If B_F precedes B_E=S_1, and C_E precedes C_F=T_{L−1}, the incoming map MUST be nonidentity; otherwise the forced outgoing surrogate S_1 violates (a). Any outgoing surrogate, if also present, must be an earlier S_t than B_F.

This excludes a concrete half of the one-map-shift choices in the difficult crossed regime and constrains all two-map shifts. It does not resolve the remaining allowed directions or the nonminimal/multiple-hole model. In particular the endpoint matching path L→...→0 can have large index drops, and there is no claim that its steps all correspond to existing compatible global column cups.

## 5. Intermediate occupied words and endpoint-edge constraints

For t=0,...,L+1 define G_t as F with the first t cells of the c-column vertical strip in rows j,...,k added (so G_0=F, G_{L+1}=E). For 1≤t≤L, S_t=A_k(G_t) and T_{t−1}=A_j(G_t), using the embedded window labels.

If W_{G_t} and G_{s+1} are occupied, and t≤s+1 for t=1..L,s=0..L−1, then the endpoint edge S_t→T_s is forbidden in Γ. The prefix W_{G_t}→S_t outside the window ends with global U at most c, since its last removed row k+1 has W width G_{t,k}+1=c; the suffix T_s→G_{s+1} begins with global U at least c+1, since row j is already increased to c. Thus any local L-cap extends to a full q-cap. The difference G_{s+1} minus G_t is a vertical strip, so their actual outer-to-inner p-cup follows the column-only hybrid lemma. This also includes diagonal pairs t=s+1 (the same interior type).

If all intermediate middle words G_t have at least one occupied preimage, and none is a double (obvious from its intact row/column spines), then adjacent cross-splice shows their selected orientation is monotone: inner-only choices followed by outer-only choices, never an outer-only G_t followed by inner-only G_{t+1}. The intermediate G_t canonical row paths avoid A, and the adjacent hybrid is the splice of those paths. This is a chain-level occupancy constraint. It does not rule out a directed augmenting path with large backwards index jumps t>s+1. No full raw Hall or general one-hole closure is asserted.
