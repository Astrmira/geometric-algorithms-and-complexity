# Mixed-class vacancy debt and terminal-record structure of the missing-hook residual

This is a supplement to sector-b-census-insertion-saturation and sector-one-vacancy-duplicate-chain. It does not eliminate the remaining hook or general vacancy cases. Assume GP, d1 sector ranks a,b≥2, whole ordinary cap≤b+1, convex size≤K=a+b.

## 1. General mixed-class vacancy debt

Let D be an occupied small outgoing B-ideal type. List all labels of this type as p_1<...<p_r in X order. Every such pair is C by B separation, hence the sequence is a strict C cap. Choose any occupied outer type W whose inner type is simultaneously interlaced with D in row and column coordinates. Let k_S,k_V be the respective numbers of missing intermediate types on its canonical source cap and sink cup spines. Their endpoints W,D are occupied.

Skip the missing source slots. By the interval merging and full-width actual-order argument proved earlier, there is a whole ordinary cap of b−k_S edges from W to p_1, even when this endpoint has C incoming and the last cap edge is negative. Append the C track through p_r. Its slopes strictly decrease, using d1 whenever two consecutive negative edges meet. The extra cap bound gives
    (b−k_S)+(r−1) ≤ b+1,
equivalently r−1≤k_S+1.

If p_r has any C successor z, append it too. The bound strengthens to r−1≤k_S. In this case no cup argument is needed. If p_r instead has no C outgoing, skip the missing sink slots: full-height actual-order argument and transposed rank intervals give a true B-cup of a−k_V edges from the same W to p_r. Its union with the cap has strictly opposite interiors relative to their common chord, hence is convex. Therefore
    (b−k_S)+(r−1)+(a−k_V) ≤ K,
or r−1≤k_S+k_V.

Combining cases, **for every such actual occupied simultaneous outer start W, the extra multiplicity of D satisfies r−1≤k_S+k_V**, with the stronger cap-only bound r−1≤k_S whenever its last label is mixed/outgoing-C. The earlier C5 vacancy debt required actual pure source/sink endpoints for the two full paths. This supplement handles arbitrary equal-type classes, including all-middle classes, using the extra whole cap assumption. It is not a global charging proof: several classes may involve the same missing type.

## 2. General terminal-record partition lemma

An empty outgoing B ideal is exactly a point with no B successor, i.e. a right-to-left record maximum of Y in the X-sorted stock. Let these records be r_1<...<r_m; their Y values strictly decrease and r_m is the global last X label. A nonrecord p has at least one later larger-Y point, and hence a later record larger in Y (take a maximal Y among its suffix). Assign p the index j(p) of its rightmost later record reachable by a B edge. Assign r_i the index i.

Every B edge p→q weakly decreases this index: if q is record, it is a B-reachable record of p; otherwise its own designated B-reachable record is also B-reachable from p since both coordinates strictly increase along the two B edges. Consequently any B path from p remains in classes of index≤j(p).

Suppose the stock has the following rank property:
    no label of nonempty SMALL outgoing type starts a C-chain of length two.
Then every early class j≤m−2 consists only of its record r_j.

Indeed a nonrecord p in that class lies before r_j, hence before r_(j+1),r_(j+2), and has Y strictly larger than those later records (they are not B-reachable from p by maximality of j). Therefore p→r_(j+1)→r_(j+2) is a true C-chain length two. Its outgoing Bcap≤b−1 because it has a C outgoing edge. By the rank property, its nonempty outgoing type cannot also have width≤a−1. It must have full width a.

Induct on early class j. If it has a nonrecord, take its rightmost nonrecord p. Every B successor of p has class index≤j. Earlier classes consist only of their terminal records by induction; class j has no later nonrecord. Any B successor is therefore itself a terminal record, with no B continuation. This gives outgoing Bcup≤1, contradicting its full width a≥2. Thus no such p exists. This is a structural theorem with explicit rank-property premise, not a universal assertion about record classes.

## 3. Application to the one-missing-hook overage

Assume precisely the remaining outer-hole case of the previous packet: the sole absent outgoing type is the hook M=(a,1,...,1) in row-width coordinates, and only the empty type can have multiplicity more than one. An overage n>F forces m≥3.

The nonouter source hook S=(a,1,...,1,0), of height b−1, is occupied. Its row-wise removal path to empty has b−1 edges, all nonendpoint slots full width a and present. The cup-coordinate intervals are weakly nondecreasing because all upper row widths are one; the last edge may be negative as in the strengthened cap endpoint proof. It gives an actual whole ordinary cap of b−1 edges ending at r_1. Appending the record C-chain length m−1 gives b+m−2 whole cap edges. Thus m≤3 by extra cap, and overage forces **m=3 exactly**.

Every nonempty small type D has its own-inner outer W_D present, since its W_D≠M; all its corresponding cap intermediates nonouter are present. The full b-cap to any label of type D forbids a further C-chain length two. Thus the premise of Section 2 holds. In particular the first record class is a singleton:
    {p:j(p)=1}={r_1}.
The first record r_1 is the global Y maximum. Its successor record r_2 is also the global SECOND Y maximum. Every label before r_1 is below r_2, for otherwise it could reach r_1 but neither r_2 nor r_3, contradicting singleton class. Every other label after r_1 and distinct from r_2 is below the suffix maximum r_2. These are exact strict statements because all Y values are distinct.

Consequently the negative slope r_1→r_2 is the least negative (largest) among all outgoing edges of r_1. For an intermediate X label between them, its Y is below r_2 and its X closer to r_1, so its slope is strictly smaller. For a label t after r_2, the C-chain r_1→r_2→t has strictly decreasing slopes by d1; its direct slope r_1→t, the weighted average, is again strictly smaller than r_1→r_2.

## 4. A rank-preserving deletion property

Under the general rank premise of Section 2, delete the early records r_1,...,r_(m−2). Every surviving B-cap rank on a particular surviving B edge is unchanged, and every surviving label's total outgoing Bcap maximum is unchanged. A maximal B-cap using a deleted record can use it only as the last vertex (a record has no B successor). Its penultimate point p has a B edge to that record r_i. Since p is not a record, it belongs to class≥m−1 by the lemma, and hence has a B edge to r_(m−1) as well (p precedes r_i<r_(m−1), and reaches r_(m−1) or a still later, lower record). Replacing its last vertex by r_(m−1) strictly decreases the last slope: the new endpoint has lower Y and larger X while both slopes are positive. Thus any preceding cap turn stays strict. The path length is preserved. If its first particular edge was surviving, the path of length at least two still starts with that same edge; for the per-label maximum a one-edge path can of course redirect similarly. Deletion cannot increase any rank, so equality holds.

In particular the one-hook residual's deletion of r_1 preserves all B-cap edge ranks among survivors and all cap maxima. Cup ranks can shrink; no equality for them is asserted. The full-height outgoing type layer stays injective (no C-source has height b) and has its original number of labels. This suggests a monotone missing-type transport in that layer, not yet a contradiction.

The native replay verifies the general terminal partition lemma and cap-rank preservation whenever its actual rank premise holds on GP stocks. The actual one-hook overage remains hypothetical; no such counterexample has been found or asserted.
