# A4: exact downward k-cap pair count for convex horizontal projections, all k and n

## Theorem

Consider n finite generic three-dimensional sites whose HORIZONTAL projections are in strict convex position (every projected label is a projection-hull vertex, no three projected labels collinear), with no four lifted sites coplanar. For integer k≥2 let N_k^↓ count unordered distinct pairs contained in a downward closed halfspace of at most k labels, with a fixed vertical direction.

The extremal count in this subclass is exactly

    max N_k^↓ =
      binom(n,2),                             n ≤ 3(k−1),
      2(k−1)n − 3 binom(k,2),                 n ≥ 3(k−1).

The two values agree at the boundary. Interpret the trivial n≤2 cases naturally. The universal upper is the independently established A4-convex-projection-all-cap-level-upper: for n≥2k−1 it bounds the count by the linear expression, while the pair count is always at most binom(n,2). We now attain these bounds for **every k**, not only k≤4. All constructed stocks are actual rational points, with integer realizations after positive common scaling. The theorem is only for convex *horizontal projection*; it does not claim the same unrestricted 3D count, weighted δ↓, or global K=3 LP gap value.

As a corollary, the minimum, over all such n-point stocks, of their maximum downward pair-cap cardinality is exactly ceil(n/3)+1 (n≥2). Indeed every pair can be covered at threshold k exactly when n≤3(k−1), from the theorem's sharp upper and construction. This makes the finite equal-weight convex-projection depth transition precise.

## 1. Lower-edge characterization

In convex projection, all sites are exposed lower vertices and remain so after arbitrary deletions. A pair belongs to a downward cap of size ≤k iff it is an edge of the actual lower triangulation after deleting at most r=k−2 OTHER labels. To verify:
- Strictify a witness cap's finite trace, delete all other included labels to make its pair first two in some affine slope ordering of site heights. Two individually lower-visible labels occupying the first two positions form a lower edge: connect the slope to another slope exposing the second; at their crossing they tie strictly below the others.
- Conversely an actual lower edge has a supporting slope tying its endpoints strictly below the other sites of that stock. Restore at most r deleted labels to obtain a cap containing at most r+2 labels. Projection noncollinearity and lifted general position guarantee these strict sign and face statements.

A lower ear means degree-two vertex of the lower triangulation. Deleting such a vertex creates no new lower edge between surviving labels: old nonincident lower edges persist (same supporting planes), and the edge count of a triangulation of the convex polygon drops by exactly two, accounting for its two incident edges. A label is called t-robust lower ear if it remains degree two after deleting ANY set of at most t other labels. Ordinary lower ear is t=0. We only use this definition where the remaining stock has at least three noncollinear projected vertices.

## 2. The insertion operation (valid across all prescribed deletions)

Let i be a projection vertex, with horizontal position u, successor position v on the counterclockwise convex polygon, height h_i. Put d=v−u and N equal to the clockwise 90-degree rotation of d. Insert new label z directly after i, at

    projection z = u+ε d+ε² N,
    height z = h_i+K ε.

Choose rational K strictly above all directional derivatives ∇L·d of planes through i and any two other old labels, and at least one larger. Such planes are affine height functions because projected triples are noncollinear. Choose positive rational ε sufficiently small.

This is the generic ear-insertion operation of A4-convex-projection-sharp-three-caps / the robust-ear extension. For completeness:

1. The enlarged projection remains strictly convex in the stated cyclic order: triples containing z but not i converge to strict old triple orientations; for any other old w the orientation of i,z,w is ε det(d,w−u)+ε² det(N,w−u), with first coefficient strictly positive for w other than successor v, and second strictly positive when w=v. Old triple signs unchanged.
2. Lifted quadruples with z but not i converge to strict old signs. A quadruple with z,i and two others has height difference from the old plane through those three sites equal to ε(K−∇L·d)−ε²∇L·N, strictly positive for small ε. Thus genericity survives.
3. Fix ANY finite family of allowed old-deletion sets D retaining i, of size at most a prescribed r. Every lower facet of P\D not containing i has its plane strictly below h_i at u, and thus below nearby z. A lower facet through i lies below z by the same displayed positive leading coefficient. With one small ε this holds simultaneously for the finite family. All old lower facets and edges survive in the enlarged deletion stock. Its projected polygon adds exactly the one exterior triangle along i's surviving successor edge, so **the only new lower edges in that deletion stock join z to i and to that surviving successor**, and exactly one new lower triangle is added. In particular z is an ear irrespective of whether i used to be an ear.
4. For any allowed deletion set D containing i, the enlarged stock with D deleted is P\(D\{i}) with i relabeled/replaced by z. As z approaches the old i, all its old strict orientation and lifted coplanarity signs remain, so its lower triangulation is exactly the original one with that relabeling.

All conditions hold simultaneously since the family of finite stocks is finite. Scaling rational coordinates by a common positive factor gives integers if desired, preserving every count and sign.

## 3. Same-order sharp growth with one robust ear

Let r=k−2≥1. Suppose i is an (r−1)-robust ear and perform the insertion with the deletion family up to size r.

Every old pair shallow at threshold k persists. Choose its witness lower edge after deleting D, |D|≤r. If i∈D, restore i: the other deletions number ≤r−1, so i was a lower ear in that restored stock, and deleting it did not create any new edge. Hence one may always use a witness D excluding i. Property 3 preserves it.

The new label z is again (r−1)-robust (in fact r-robust if the deletion family includes all sets of size≤r): with i retained it is a fresh ear; with i deleted it replaces the old i in a stock with one fewer deletion. For any sufficiently large stock, z forms shallow pairs with its first r+1 cyclic predecessors and its first r+1 cyclic successors: delete the ≤r intervening labels and obtain an actual projection boundary edge. If the enlarged size is at least 2r+3 these 2(r+1)=2(k−1) new labels are distinct. Thus

    N_k^↓(P_new) ≥ N_k^↓(P)+2(k−1).

Starting at a sharp base with n=3(k−1) and an (r−1)-robust ear therefore grows the linear maximum to every larger n. The remaining issue is to supply such bases for all k at their critical size.

## 4. Cross-order triad induction

Write m=k−1≥2. Suppose a base P of size 3m has **all pairs** shallow at threshold m+1 (old r=m−1) and three designated (m−2)-robust ears a,b,c in cyclic order, each forward cyclic distance exactly m from the next. We prove a new base of size 3(m+1) having all pairs shallow at threshold m+2 and three designated (m−1)-robust ears equally spaced by m+1.

Raise the allowed deletion size to r_new=m. Insert a new point z_a immediately after a, then z_b immediately after b, then z_c immediately after c, using §2 each time for all deletion sets of size≤m on the CURRENT stock. Do not remove any original point.

### 4a. Restore designated ears in original witnesses

Every original pair has a witness lower edge after some original deletion set D of size≤m−1. If D contains one of a,b,c, say e, restore e. In the original stock with D\{e} deleted, the remaining deletion count is at most m−2 and e is a robust ear. Removing e did not create any new edge, so the same pair edge was already present before removing e. (Neither pair endpoint was deleted.) Repeating this restores all designated ears while retaining the witness. Thus every original pair has a witness D of size≤m−1 containing NONE of a,b,c.

### 4b. Preserve each designated ear's needed robustness until insertion

Before any of a,b,c is processed, each unprocessed designated ear remains (m−2)-robust. Initially true. Consider insertion after a different designated ear i and any allowed deletion stock of size≤m−2 other labels around an unprocessed ear e.

If i survives, property 3 adds only z_i–i and z_i–successor(i in surviving stock). It cannot give e any new incident edge: e≠i, and e cannot be that successor. In the current cyclic order the forward distance from i to any other unprocessed original ear is at least m (original spacing m, prior insertions only enlarge it). Making e successor would require deleting at least m−1 intervening labels, more than m−2. Thus the old degree-two condition at e is unchanged. If i was deleted, property 4 simply replaces i in the old stock with one fewer actual deletion; e again has degree two. This proves the claimed persistence. In particular when each original ear is finally processed, it still has the required robustness.

### 4c. Actual full pair table of the enlarged base

- **Old–old.** Take a witness D from §4a avoiding all three designated ears. Every insertion has its own original ear retained in that deletion stock; property 3 preserves the old edge through the full three insertions.

- **New–old.** Consider z_i and an old label x≠i, where i is one of a,b,c. For the original pair i,x, take D from §4a avoiding all designated ears, of size≤m−1. Before inserting z_i, earlier insertions preserve this i–x lower edge in the current stock with D deleted, since their ears survive. Now in the stock immediately after inserting z_i, delete D∪{i}, of size≤m; property 4 says its triangulation is exactly the previous stock with D deleted and i replaced by z_i. This supplies edge z_i–x. All later inserted original ears survive under D∪{i}, since they are different and D avoided all three, so their property 3 preserves the z_i–x edge to the final stock. Pair z_i–i is a genuine projection boundary edge immediately and remains so, since no later insertion occurs between that old ear and its own newcomer.

- **New–new.** In the final cyclic order z_a,z_b,z_c are equally spaced by m+1. Between each two consecutive newcomers in this order there are exactly m ORIGINAL labels (the originals after the first ear up to and including the next ear). Deleting those m labels makes their pair a projection boundary edge, hence shallow at r_new=m. There are exactly three newcomers, so this accounts for every unordered pair among them.

Thus the entire final physical stock of 3(m+1) labels has all pairs shallow at threshold m+2.

### 4d. The three new ears have upgraded robustness

At its own insertion, z_i is (m−1)-robust: with i retained it is a fresh ear; with i deleted the old i substitutes under at most m−2 other deletions, which was proved in §4b.

This upgraded property persists through every subsequent insertion. Let z_i already exist and consider a subsequent insertion after a different original ear j, in any deletion stock of at most m−1 other labels. If j survives, the only new incident edges are to j and its surviving successor. The new z_i is not j. It cannot be j's successor: in the current cyclic order the forward distance from original j to the original i is at least m, and z_i lies immediately AFTER original i (later insertions are only after different old ears), so the forward distance from j to z_i is at least m+1. Therefore at least m intervening labels would have to be deleted, more than m−1. Thus its degree does not rise. If j is deleted, property 4 relabels j in the preceding stock with one fewer deletion, where z_i's upgraded robustness already holds. This proves every new ear remains (m−1)-robust. Their final spacing is m+1 as seen above.

The output stock is consequently exactly the inductive base for m+1. The argument uses actual facet preservation and compatible relabelings across all relevant deleted sets; it does not assign deletion triangulations independently or rely on empirical full-pair observations.

## 5. Explicit initial base and all sizes

Start m=2 (k=3, size 6) with the actual integer stock already used in the sharp three-cap packet:

    0: (1,1,−29874)
    1: (4,16,20245)
    2: (7,49,11344)
    3: (10,100,36399)
    4: (13,169,6082)
    5: (16,256,43993).

Projection cyclic order is 0,1,...,5. Its actual first-three cap list includes

    012,014,015,023,024,045,123,234,245,345,

whose pair union is all 15. Its lower facets are 012,024,045,234, so designated ears 1,3,5 have degree two and cyclic distance two. Genericity, these exact cap traces and facets are independently checked; the robustness needed for m=2 is t=0. This supplies the base and does not require the separately discovered nine-point height list.

Cross-order induction constructs a full base on 3m sites at threshold m+1 for every m≥2, all with designated (m−2)-robust ears. Taking m=k−1 gives the required base size 3(k−1) and robustness k−3=r−1. Applying same-order growth §3 proves the matching linear lower at every n≥3(k−1). For n≤3(k−1), delete arbitrary labels from that full base: cap traces cannot gain points, so all remaining pairs are still shallow at threshold k, projection convexity and genericity inherited. Thus all pairs are attainable at smaller sizes.

For k=2 the graph is just the actual lower triangulation, since all labels are lower-visible and §1 has r=0; it contains exactly 2n−3 edges for every n≥3 (and the trivial single pair for n=2). This agrees with the formula's boundary n=3 and completes all k,n.

All inserted coordinates may be chosen rational; common scaling provides actual integer realizations. We have not optimized the resulting bit length. The theorem proves the exact extremal count in the horizontal-convex projection subclass, including all higher-cap orders. The problem for arbitrary projection sets with interior labels, and the arbitrary weighted pair-depth minmax, remain separate.

## 6. Independent replay

The companion replay reconstructs the six-point base, performs successive three-ear promotions using exact dyadic insertions, verifies all required old-facet and replacement signs for the deletion stocks, verifies every original pair witness avoiding all three designated ears, checks actual final pair edges for the three classes old–old, newcomer–old, newcomer–newcomer, and checks the upgraded robustness/spacing of all three new ears. It also verifies actual same-order growth after a promoted base. For moderate stocks the exact first-k cap traces are independently recomputed by two-variable strict affine feasibility (Fourier–Motzkin), rather than merely relying on the deletion characterization.

This includes integer physical k=4 and k=5 full bases and robust growth, not only abstract target incidence tables. Higher-order finite promotions are actual controls, while the cross-order proof supplies the unrestricted k and n quantifiers.

### Replay results

Run `node A4-convex-projection-all-k-sharp-triad-replay.js` and compare the compact JSON. The default replay starts with the small six-point integer base and performs three complete cross-order promotions, yielding actual physical complete pair bases at (k,n,pairs)=(3,6,15),(4,9,36),(5,12,66),(6,15,105). Every one is independently checked by direct strict affine-cap feasibility. New designated ears are [6,7,8], [9,10,11], [12,13,14] respectively, with the exact cyclic spacing and robustness. It further checks two same-order growth insertions from each of the k=4 and k=5 bases, giving respectively n=10,11 with counts 42,48, and n=13,14 with counts 74,82, matching the upper; these are independently direct cap checked as well. The code accepts an optional `--long` to attempt one further promoted stage; the stored data describe the default run only.

Across the default run: 7,241 actual deletion stocks, 935,425 enumerated candidate lower facets, 26,022 old strict lower-facet preservation checks, 1,234 actual replacement triangulation checks, 117 explicitly recovered old–old pair witnesses avoiding the three designated ears, 81 explicit newcomer–old relabeled deletion witnesses, all nine newcomer–newcomer boundary families, nine cyclic spacing checks, 218 old-pair preservations in same-order growth, 9,772 independent strict first-k subset feasibility instances (556,229 exact one-variable eliminations), and 41,963 exact assertions. Largest coordinate bit length in the default base stages is 195. The data store every insertion's K and dyadic exponent; coordinates are deterministic reconstructions, not a floating-point search. All global k and n quantifiers rest on the cross-order and same-order proofs, not these finite runs.
