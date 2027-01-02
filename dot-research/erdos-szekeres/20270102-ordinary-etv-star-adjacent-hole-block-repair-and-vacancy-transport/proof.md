# Many adjacent row holes on one double: block repair and distinct-vacancy transport

This extends the many-isolated-hole theorem to arbitrary lengths of consecutive missing-cut blocks in a natural incidence architecture. It also obtains exact genuine middle-vacancy charges for mixed helper pairs. It does not settle the unrestricted many-hole count.

## Model, architecture, and outcomes

Use ordinary strict-GP x-ordered points, budgets p,q≥2 for cup and cap lengths in EDGES, outgoing rank ideals, no convex p+q polygon, and the complete fullheight-only column bank. All notation A_j(D), W_D, I_j(D)=[D_j+1,W_{D,j}] is as in the preceding isolated-hole theorem. Rank difference and nondecreasing-U cap turns are actual geometric consequences.

Let D be an actual double. Assume every missing fullwidth-only row type lies on the canonical row path of D. Denote those cuts by J⊆{1,...,q−1}, so h=|J|. Assume every other actual double shares its missing row type with D at the SAME cut.

The conclusions are:

* d≤h+1 automatically. If d=h+1, there is exactly one other double E^v at every missing cut v; it differs from D only in coordinate v. Write s_v=E^v_v and let the helper sign be plus if s_v>D_v, minus if s_v<D_v.
* If every consecutive run of J has a uniform helper sign (each adjacent pair of missing cuts has the same sign), then d≤h. No restriction on the length of a missing block is imposed.
* For any two cuts a<b in J under d=h+1 with signs minus at a and plus at b, there must be a genuinely missing middle type differing from D only in coordinates a,b, smaller at a and larger at b, provided either b≥a+2, or b=a+1 with s_a>D_b and s_b<D_a. Each such ordered pair requires a DIFFERENT missing middle word. Thus in this case even one such pair gives d−m≤h, the ETV count.
* In particular, any counterexample to the count within this star architecture must have d=h+1,m=0. Its sign pattern is plus then minus, except possibly a single adjacent inverted minus-plus pair, and that exceptional pair must have s_a=D_b or s_b=D_a. It must also have an adjacent mixed-sign block. The remaining outward adjacent switch, and the degenerate inward switch, are not closed by this proof.

## 1. Unique common row type and helper count

Two distinct inner ideals can share at most one canonical row type. If A_j(E)=A_j(F), then E,F differ only in coordinate j, so there is no other common same-cut type. If A_j(E)=A_k(F) with j<k, the support formulas from the shared-boundary-spine theorem show E>F, with strict coordinate differences at every row j,...,k and nowhere else. Thus the two distinct cuts are uniquely determined as the first and last differing coordinate; same-cut equality is impossible here. A second distinct-cut equality would have to use the same j,k and hence is the same row type. This also excludes a distinct-cut equality in the original same-cut case. QED.

Every actual double has at least one absent row type on its canonical path, since the full column cup is available. As every hole is on D's row path, every other double shares exactly one hole with D, and has all other row path types occupied. By the same-cut hypothesis it differs in exactly that row coordinate.

Two other doubles cannot share the same hole: their full row spines apart from that hole are available, so the earlier same-cut two-step exchange repairs one and gives a forbidden polygon using its column cup. Thus at most one helper per hole and d≤h+1. If some hole lacks a helper, d≤h immediately. We may henceforth assume every hole has exactly one helper.

## 2. True simultaneous block repair when each block has uniform sign

For each missing cut v, choose a substitute at layer v in D's canonical q-edge path as follows.

For a plus-helper E^v choose L_v=A_{v−1}(E^v). It differs from A_v(D) only by lowering row v from W_{D,v} to s_v, where D_v<s_v<W_{D,v}. For a minus-helper choose R_v=A_{v+1}(E^v). It differs from A_v(D) only by raising row v+1 from D_{v+1} to s_v+1, where D_{v+1}<s_v+1<W_{D,v+1}. Both substitutes are actual because their helper has only the single absent type A_v(D). For occupied cuts retain the actual canonical type, including endpoints.

We prove that for every consecutive pair of selected layer types along decreasing layers, the actual edge exists in the required direction and has U in the corresponding original interval I_j(D).

If neither layer is substituted this is canonical. If only layer v is substituted, the elementary same-cut exchange gives the needed edge: for plus, whenever B_D=A_{v+1}(D) is present, its actual edge to L_v must be LOW (row v+1), because the HIGH branch repairs the plus-helper via B_helper,B_D,L_v; the helper's other row path types are all present. The LOW interval is precisely I_{v+1}(D). The outgoing edge L_v→A_{v−1}(D), when this endpoint is present, has difference only in row v and U∈[D_v+1,s_v]⊆I_v(D). For minus, the edge A_{v+1}(D)→R_v has difference only in row v+1 and U∈[s_v+2,D_v+1]⊆I_{v+1}(D). If C_D=A_{v−1}(D) is present, the actual edge R_v→C_D must be HIGH (row v), because the LOW branch repairs the minus-helper via R_v,C_D,C_helper. Thus U∈I_v(D). These are local two-step implications even if the other neighbor of D is absent.

It remains to check edges between two consecutive missing cuts v and v+1.

### Both plus

Write s=D_v,t=D_{v+1}, low helper width s_L=s_v>s, high helper width t_H=s_{v+1}>t. The latter must satisfy t_H≤s. The selected L_{v+1} strictly contains L_v; the difference consists of row v+1 strip U∈[t+1,t_H] and row v strip U∈[s_L+1,W_{D,v}]. The actual x order is therefore correct. If the edge had its rank in row v, repair the low helper E^v by the path of two edges
A_{v+1}(E^v) → L_{v+1} → L_v=A_{v−1}(E^v).
The first proper inclusion differs only in row v+1, U∈[t_H+1,s_L+1]⊆I_{v+1}(E^v), and the second hypothesized interval is I_v(E^v). This replaces the only missing A_v(E^v) and completes its actual cap, contradiction. Thus the selected edge must lie in row v+1, and its U∈I_{v+1}(D).

### Both minus

Write low helper width s_L=s_v<s, with s_L≥t, and high helper width t_H=s_{v+1}<t, with t_H≥D_{v+2}. The selected R_{v+1} strictly contains R_v. Their difference consists of row v+1 strip U∈[s_L+2,s+1] and row v+2 strip U∈[D_{v+2}+1,t_H+1]. If the edge had its rank in row v+2, repair the high helper E^{v+1} by
R_{v+1}=A_{v+2}(E^{v+1}) → R_v → A_v(E^{v+1}).
The first interval is I_{v+2}(E^{v+1}), and the second strict inclusion differs only in row v+1 with U∈[t_H+1,s_L+1]⊆I_{v+1}(E^{v+1}). The repaired cap and existing column cup are forbidden. Thus the selected edge must use row v+1, U∈I_{v+1}(D).

Every needed edge is now covered since each adjacent missing pair has the same sign. The selected path is strictly x-increasing (each edge is actual in the demonstrated direction), so all vertices are distinct. Its q edge U ranks lie in the original ordered intervals. It is a genuine q-cap W_D→D, contradicting the full column p-cup. This proves the uniform-block count, even with arbitrarily long adjacent missing runs.

## 3. Genuine distinct middle vacancy for an inward helper pair

Take missing cuts a<b, E=E^a with minus sign, F=E^b with plus sign. Put s=D_a,t=D_b. These helpers have E_a=s_a<s and F_b=s_b>t. All other coordinates equal D. Thus E⊂D⊂F. Both are actual doubles, each with its unique missing row type at its own same cut.

Suppose b≥a+2, or b=a+1 and s_a>t, s_b<s. Construct a descending-coordinate-compatible ascending unit-cell chain of inner Ferrers ideals from E to F, changing ONLY rows a and b. The first step raises row b by one; the last raises row a to s. All strict intermediates can be chosen with row a <s and row b>t. For nonadjacent rows the increments are independent: E and F's validity gives enough room in their unchanged neighboring rows. For adjacent rows, the stated strict slack allows first raising b by one, then raising a to s−1, then finishing b to s_b≤s−1, then the final step in a. Every intermediate remains a Ferrers ideal in the inner rectangle.

Each strict intermediate G is incomparable to D, since it decreases one row and increases the other. All types supporting the same row hole are totally ordered by inclusion (as follows from the common-cut coordinate formula and the distinct-cut ordered difference interval). Since every hole belongs to D's canonical row path, G supports NO hole. Its canonical row path and column path are therefore complete. G cannot be a double.

Suppose all strict intermediates have at least one occupied preimage, inner or outer. Each then has exactly one.

For the first intermediate G_1, E→G_1 adds one cell in row b. If G_1 is inner-present, W_E→G_1 has both canonical hybrid spines (the earlier single-cell splice theorem): the row splice at b uses E's row prefix through cuts ≥b, avoiding its unique hole at a<b, and G_1's intact row suffix; the column splice uses only occupied column boundary labels. This is forbidden. Thus G_1 must be outer-only.

For the last intermediate G_last, G_last→F adds one cell in row a. If W_Glast is occupied, the same single-cell hybrid row spine for W_Glast→F switches at a and uses only F's cuts ≤a, avoiding F's unique hole at b>a. Complete columns again give a forbidden polygon. Thus G_last must be inner-only.

Along the chain of strict intermediates, an adjacent outer-only to inner-only transition is impossible: both associated full row and column spines allow the same actual one-cell hybrid. Since the first intermediate is outer-only and last is inner-only, contradiction (also when they coincide). Thus some strict intermediate is genuinely missing, neither inner nor outer occupied.

Such a missing middle G differs from D in EXACTLY those two rows a,b, strictly in the two directions. Consequently the missing-middle sets supplied by distinct ordered pairs (a,b) are pairwise disjoint, even when the proof chains themselves use different free widths. One obtains m at least the number of qualifying inward pairs.

## 4. Remaining sign geometry and exact count consequences

The inventory identity is |P|=binom(p+q−2,p−2)+binom(p+q−2,p−1)+binom(p+q−2,p)−h+d−m. Since d≤h+1, only d=h+1,m=0 can exceed the ETV count.

With m=0, every minus at a followed by plus at b must have b=a+1 and at least one of s_a=D_b, s_b=D_a. There can be at most one such inverted pair: any additional lower minus or higher plus would give another pair separated by at least two. Hence the signs are plus-then-minus in increasing cut order, possibly with exactly one adjacent inverted minus-plus pair at the central transition. Also the uniform-block theorem forces an adjacent mixed-sign pair. This is a true localization of the remaining star obstruction, not an assumption that those few residual switches are impossible.

## Scope

This theorem assumes that all holes are on a fixed double and that each helper meets its hole at the same cut. It permits the number of holes to grow arbitrarily, and handles many adjacent holes when helper signs align. The previous isolated-hole injection covers more general incidence graphs but required no neighboring missing cuts. Neither theorem implies arbitrary multi-hole ETV, nor raw two-deletion Hall in these new multi-hole families. The actual 14-point sharp sole-hole example has two different supporting cuts, and remains compatible with all statements here.

## Reproducible controls

The verifier checks 36 rectangles p,q=2..7 with 7,091 plus and 7,091 minus adjacent helper pairs, 81,760 rank cells, 20,755 qualifying inward pairs, 44,431 strict intermediate types and 475,984 adjacent hybrid identities. Nine literal BigInt full Pascal stocks p,q=2..4 independently check forty actual selected-edge cases: twenty choose the intended rank and twenty instead restore the appropriate helper cap, with 54 exact cap turns. These complete type stocks intentionally allow convex p+q; no actual missing stock is inferred from marking a type unavailable. The analytic contradiction is the general proof.
