# Existential full common-response rank at a paid minimum for ALL two-wing domino orders

Status: PROVED. Complements the exact-price two-wing arbitrary-order theorem. Although the all-minima C−t response-rank conjecture is false even on this family (eight-root and arbitrary-mass true minimum counterexamples), every feasible order of two complete bipartite wings sharing one old edge has SOME actual minimum-price witness of full generic common-response comparison rank C−t. This is a scoped positive existence theorem, not a general minimum theorem or a claim that a particular witness's rank is geometric invariant.

## 1. One isolated circular run witness: rank after deleting one observed pair

Use the canonical r-bank complete-bipartite two-color run construction of the prior packet. Let N be the number of old roots in one wing; each color has at least two roots (common root plus a nonempty private group). For r=1 the comparison graph is a single bank with one stub per old root. The common response is a rank-one matrix of source and sink stub products, so log-Jacobian has rank N−1=C−t, by the connected bipartite degree-incidence matrix. If one particular source-sink response is omitted from observation, no rank is lost: the complete bipartite graph minus one edge remains connected for both sides of size≥2. This is an observation deletion, NOT a physical comparison deletion or an exact demand support change.

For r≥2 the canonical r-bank witness is one smooth directed cycle with source/sink root fans at the successive paired runs. Its physical comparison graph is a cactus, so apply the established analytically locally invertible positive reweight to simple-path weights. Each old-pair response is the product of its two stub weights and the clockwise effective comparison arc on the cycle from the source's bank to the sink's bank (empty if same bank). Fix a cut, number bank positions \(0,\dots,r-1\). If s is the source bank index and j the sink bank index, the directed arc logarithm is the prefix difference along the cycle plus the cycle log-gain \(y\) multiplied by \(w_{sj}=1_{j<s}\). Absorb the two prefix terms into independent source/sink stub coordinate logs \(u_x,v_z\). This gives the exact linear log-coordinate description
\[
 \log R_{xz}=u_x+v_z+w_{s(x),j(z)}\,y .
\]
The adjusted stub coordinates are freely variable, since each old root has an independent comparison stub; the cycle holonomy y is independently variable. The adjusted stub sum column space over the observed pair edges has rank N−1 (connected bipartite graph, one opposing-color gauge). The holonomy column lies outside that span iff its alternating sums on pair graph even cycles include a nonzero one. In particular a 4-rectangle alternating sum of w differs from zero if two source indices s<s' and two sink indices lie on opposite sides of the half-open interval [s,s'). Every cycle bank type has nonempty source and sink run, so for every r≥2 such a rectangle exists in the full observation graph. Thus full generic rank N=C−t, consistent with C=N+r.

Drop the one observed response ab between the common source and common sink. The stub subspace still has rank N−1. We claim the holonomy direction remains observable except in the following case:
\[
 \boxed{r=2\text{ and the a-source run and b-sink run are both singletons}.}
\]

For r≥3 choose two distinct source-run indices not containing a's run (there are at least two others), and one sink bank in the intervening half-open interval and one outside; the nonzero wrap-sum rectangle uses neither the source a nor the deleted pair. For r=2, a wrap-sum distinguishing quartet takes one source and sink from each of the two run types. If the a-source run has another source or the b-sink run another sink, use that alternative representative in the corresponding run so the quartet does not use deleted ab. Conversely if both a,b are singleton respective types, deleting ab removes the entire quadrant of one source-run and one sink-run type in the 2×2 type-pair graph. The remaining type-pair graph is a tree on its four type nodes. Every real assignment of edge values to a bipartite tree is of additive source+sink potential form (pick one potential arbitrarily, then integrate along the edges). Thus the remaining wrap column is additive in type potentials and hence belongs to the ordinary old-root stub incidence column span (assign same potential to all roots of a type). It supplies no extra rank. This proves the precise rank-deletion claim. We include r=1 as an already handled zero-drop case.

All of these rank conclusions hold for the actual original rational response by the analytic inverse reweight near zero; no finite weights or specialized characteristic is used in the proof.

## 2. Rank of the separated two-wing realization

Use the two canonical wing constructions drawn in disjoint subdisks meeting only at a,b. Physical comparison variables (including the distinct old-root comparison stubs at a,b in each subdisk) are disjoint. The shared old roots cannot be transit, so every demand except ab receives paths in its own wing only. The common ab response is
\[
 R_{ab}=R^{(1)}_{ab}+R^{(2)}_{ab}.
\]
Let \(d_i=C_i-t_i\) be the full generic pair-response rank of wing i (N_i−1 for one bank, N_i for r_i≥2), and \(\delta_i\in\{0,1\}\) the drop on omitting ab from observation as proved in Section 1. The rows for all nonshared responses have direct-sum generic rank \(d_1+d_2-\delta_1-\delta_2\), since their comparison coordinate sets are disjoint. In raw response derivatives, the remaining combined row has in each parameter block the derivative of that wing's own ab response. Its class modulo those other rows is nonzero exactly if at least one of the two classes is nonzero. Multiplying individual rows by a positive scalar to use log derivatives does not change this criterion; the combined row just acquires positive normalized factors in the two disjoint parameter blocks. Generic nonvanishing holds simultaneously on the independent parameter spaces. Thus
\[
 \boxed{\operatorname{rank}_{\rm gen} D\log R
   =d_1+d_2-\min(\delta_1,\delta_2).}
\]
The separated construction has C−t=d_1+d_2. Its only generic rank defect occurs if BOTH local deletions drop one dimension. By Section 1 this is exactly when both r_i=2, and both common roots a,b are singleton on their own respective runs in both restricted words. Then the defect is one.

## 3. Choose an actual full-rank minimum in every price case

Use the prior exact arbitrary-order price theorem. A feasible two-wing instance has the wings on opposite open a–b arcs and price \(r_1+r_2\), except its explicit two r=2 sharing cases \(\mathsf{Share}_a\) or \(\mathsf{Share}_b\), when price3.

If the separated construction has minimum paid price and its two local deletion drops are not both 1, Section 2 already proves it is an actual full-C−t minimum.

If the price is the special shared value3, take the three direct-star construction. For common-source sharing the star rectangles' source sets are disjoint (a, private A_1, private A_2) and each provides a nonempty complete bipartite submatrix, with no shared demand pair. All their physical comparison variable sets are distinct even at common old sink vertices. No hidden-hidden comparisons or old transit. Thus the log-response row matrix is direct-sum over stars; on a star with k source stubs and l sink stubs its rank k+l−1 equals its comparison count minus one paid bank. The three-bank witness therefore has exact full C−t rank. Common-sink sharing is symmetric.

The sole remaining case is a separated-minimum construction with \(\delta_1=\delta_2=1\). Then r_1=r_2=2 and both a,b singleton in their runs in each wing. Since both private groups of a wing fill its own consecutive a–b arc, these singleton conditions force the grouped circular order \(a,B_1,A_1,b,A_2,B_2\), up to interchanging the two arcs or reversing the circle. There are precisely four private runs, with all group masses nonempty. The price is four in this remaining case (not either sharing exception). The previous mass-family construction gives an alternative actual 4-bank witness: realize complete upper wing with two smooth-cycle banks and realize the lower wing M_2\{ab} by a two-bank directed chain, with private A_2 entering X, X output b and connecting to Y input, a entering Y, and Y output all B_2. Shared ab supplied ONLY by upper wing. This chain's actual disk geometry is possible in the grouped order; it does not transit old a/b or create any cross-wing pairs. Full price and reach proof and exact fan rotations are in the earlier two-wing mass theorem. Here C=n+5,t=4, and the representative-rank/clone argument in that packet gives common rank n+1=C−t, for arbitrary group masses. Thus a full-rank minimum exists in the last case too.

Together these cases prove the promised existential minimum-rank theorem for the entire exact two-wing price family. The defective true minimum earlier has C=n+6 and generic rank n+1<C−t; its full-rank alternative has one fewer comparison at same price. This does not establish that every lexicographic (t then C) minimum graph in the family has full rank; it proves existence of a price-minimum full-rank representative for each order. General ordinary B5 existential or lexicographic rank conjectures remain open.

## 4. Independent native controls

The replay audits each isolated local canonical run stock with exact literal Green derivatives modulo 1009, comparing its full rank to its response rank with the row ab removed. It computes the predicted separated common rank from the two local deletion indicators and checks actual separated graph rank independently. For the price-minimum witness it chooses one of the three analytic cases above and separately verifies its actual support/price and modular rank C−t. Multiple modular weights are tried to avoid exceptional evaluation points. Full proof is characteristic-zero; these finite checks witness consistency, not a replacement for the algebra.

Default native covers exactly the 2796 feasible slot-order constructions of the prior price theorem, checks each distinct isolated word's local row deletion criterion, verifies all separated rank predictions, then all 2796 exact-price selected witnesses have full common response rank. Strictly defective separated representatives are replaced by the shared three-star or the complete-plus-missing-ab-chain geometry as appropriate. No generic rank conclusion outside this exact two-wing family is inferred.
