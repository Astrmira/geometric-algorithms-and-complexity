# Partial outer-upset rank rigidity and upward vacancy transport

Ordinary d=1 sector geometry, with the extra whole cap bound b+1 only in Section 4. No global cardinality closure. This uses the outgoing outer-core reduction in C5's es-c5-d1-outer-core-recursion-shared-slot and the earlier ordinary incoming/outgoing duality es-c5-d1-incoming-outgoing-rank-duality; the new statement concerns partial outer occupancies and an actual rank-demand filter.

Let p=a−1,q=b−1, and let W be the set of actual outer isolated labels, i.e. C-isolated labels whose full global outgoing B ideal O touches both width a and height b. Removing its full first column and row, and shifting down by one in both coordinates, gives the small ideal D in [p]×[q]. These D are distinct. All W pairs are B, and the local W-only stock has ordinary cup and cap bounds p,q because every global edge rank between two W labels has both coordinates at least two (the full first row and first column are present in both ideals). The last edge of any local cup/cap can therefore be extended by at least one in the full stock. These are C5's prior outer-core facts.

## 1. Incoming local ideal versus GLOBAL outgoing ideal

Let I_D denote the actual local W-only incoming edge-rank ideal of the outer label with inner type D. This is an ideal in [p]×[q]; such local incoming ideals are injective on W by the ordinary incoming edge separation.

Write R(J) for the 180-degree cell reflection of J in [p]×[q], and barR(J) for the complement of R(J) within that rectangle. This is again a downclosed ideal and is an order-reversing involution. We claim, for EVERY outer label regardless of whether the outer census is complete,

    I_D ⊆ barR(D).                         (1)

Indeed suppose a local incoming B edge to the label witnesses both an incoming cup of u edges and incoming cap of c edges, where (u,c)∈I_D. If the reflected small cell (p+1−u,q+1−c) belongs to D, then the corresponding *global* outgoing cell (a+1−u,b+1−c) belongs to its O (shift both coordinates by one). A real outgoing B edge witnesses cup/cap lengths at least those values. The incoming and outgoing edges meet at the same label. If their slopes increase, concatenate the two actual cups, producing a+1 edges; if decrease, concatenate the two B-caps, producing b+1 edges contrary to the second-direction bound (a B-cap of any source has at most b edges). Strict GP excludes equality. The independent witnesses for a rank pair may use different tails; at the comparison only the applicable cup or cap paths need be concatenated. Their x intervals meet only at the junction. Contradiction proves (1).

Unlike comparing local incoming I to local outgoing J, this uses the full global outgoing O; it does not require local outgoing equality or a complete local census.

## 2. Upward transport, path and Hall consequences

Let L be the lattice of all small ideals, S the set of occupied outer types. Define

    φ(D) = barR(I_D).

Then φ:S→L is injective and φ(D)⊇D by (1). View its directed edges as a partial upward map. If φ(D)>D is strict and its image E is occupied, then φ(E) cannot be E: injectivity would give E two distinct preimages. Follow successive strict enlargements as long as images remain occupied; finiteness forces termination at a missing outer type in the upset of D. Because the map is injective, its graph consists of disjoint strict directed chains (possibly zero length) ending at missing types, together with occupied fixed points. No two strict chains merge; multiple deficient D on the same chain can charge the same missing endpoint and should not be counted as separate vacancies.

In particular if the entire upset of D is occupied, φ(D)=D and the local incoming ideal is exactly barR(D). This is the dual counterpart of C5's outgoing local equality when all subideals of D are present; here completeness of an upset suffices even if the overall outer census is deficient.

There is a sharper cell accounting. For any specified cell c let U_c be the principal upper filter of ideals containing c. Since φ is upward and injective,

  #{D∈S : c not in D but c in φ(D)} ≤ |U_c\S|.       (2)

Occupied members of U_c already map within U_c and use distinct image slots there. The same statement holds for any upward-closed U in place of a cell, counting crossed types into U. More generally let T=L\φ(S) be the unused target types, |T|=|L\S|; for any increasing potential f on ideals, the total transport obeys the exact identity

    Σ_(D∈S) [f(φ(D))−f(D)] =
          Σ_(D∈L\S) f(D) − Σ_(D∈T) f(D).

This follows by injectivity and subtraction from the complete lattice sum. For area f this bounds total local incoming area deficiency by total area of missing outer types; for filter indicators it refines (2).

If S=L, (1) and injectivity force pointwise equality, consistent with the prior ordinary full-census result. For any type with exact incoming complement and row widths d_1≥...≥d_q, column heights e_1≥...≥e_p, the maximum local incoming cup is p−d_q and maximum local incoming cap q−e_p. Indeed cells (u,1) and (1,c) test the reflected top row and last column, respectively.

## 3. Abstract assignment with additional forced cells

If geometric constraints force additional cells into φ(D), let R(D) be the ideal generated by D and all its required cells. The necessary existence of an upward injection into L with target containing R(D) has an exact combinatorial Hall formulation:

    #{D∈S : R(D)∈U} ≤ |U|   for every upward-closed U⊆L.      (3)

Necessity follows since all targets of these D are in U. Conversely for any subset X of S, the union of the principal upsets of R(D), D∈X, is upward closed; inequality (3) there yields at least |X| target slots, Hall's condition for the bipartite assignment. Thus (3) is exact for this abstract required-cell matching problem. It is not sufficient for actual realizability of the incoming ranks, nor for the original sector bound. It can be added to rank-based necessary filters without mistaking it for geometric proof.

## 4. Extra-cap D2 actual track filter

In the extra-cap sector impose the entire ordinary cap bound b+1. Take any actual strict C-cap track of r≥3 labels beginning at s (for instance the same outgoing ideal source/middle/sink track); take an actual outer W preceding s. Because W is isolated, the edge W→s is B. Write u,c for its exact global outgoing B-cup/B-cap rank pair. As r−1 negative cap edges follow s, the case r=b+2 is impossible with any preceding B edge into s: it would itself produce a cap of b+2. Thus suppose 3≤r≤b+1, and set τ=b+2−r (1≤τ≤q).

If a local incoming B edge into W witnesses a cap of at least τ and a cup of at least k, then at the junction with W→s a cap turn would produce a strict cap of length ≥τ+1+(r−1)=b+2 by appending the actual negative track. The turn must therefore be a cup. Appending the exact maximal outgoing B-cup beginning with W→s to the incoming cup witness yields k+u≤a. Hence the local incoming ideal cannot contain (a−u+1,τ) when this cell lies in the small grid. Reflecting gives the exact required transport cell

    (u−1,r−2) ∈ φ(D_W), whenever u≥2 and 3≤r≤b+1.     (4)

The coordinate values follow p+1=a,q+1=b. If this cell is absent in D_W, it is a real upward vacancy demand in the sense of (2)–(3). These constraints hold for each such actual track and edge, independently; take their downward closure as R(D_W).

In particular, if the upset of D_W is complete, then I_W=barR(D_W). Equation (4) becomes a direct outgoing-edge rank bound

    u ≤ 1+d^W_(r−2)

using the row width of the inner outer type. The r=3 case gives u≤1+width(D_W). This is strictly about outgoing B rank of the actual connecting edge, not an assertion about a selected prefix code.

For completeness a superficially dual downward cell rule is true but redundant: if a label s with C outgoing precedes outer W via B edge of outgoing cup rank u, local outgoing O'_W cannot contain (u,q). Comparing the witness outgoing edge would either extend the cup rank u or give a B-cap of q+1 from s, violating its C-outgoing directional budget. However this cell is already absent in D_W by global outgoing edge separation: if column u of D_W has height q, then column u of full O_W has height b (indeed its following column also has height b), so no actual rank pair (u,c≤b) can belong to O_s\O_W. Thus this argument supplies no new downward transport demand; do not count it as added information.

## 5. Actual nontrivial upward cell witness

Use integer points

    (1651,254), (1912,1373), (2196,12788), (5437,42499),
    (6746,37970), (6931,27791), (7224,84658), (9023,88126).

This is a genuine zero-surplus a=b=3, d=1 sector, χ=6, entire cap4. Its only outer label is 0. The full outgoing B ideals (column heights) are

    (3,1,1), (3,1,0), (2,1,0), (2,0,0),
    (2,0,0), (2,0,0), (1,0,0), (0,0,0).

Thus W=0 has inner D=(0,0) empty; its local outer incoming ideal is empty and φ(D) is the full 2×2 ideal, an actual upward transport to a missing outer type. Labels 3,4,5 are a true C-cap track of three equal outgoing types. Edge 0→3 has exact B rank (u,c)=(2,1), so (4) forces cell (1,1) into φ(D); that cell is genuinely absent in D. This is not merely a vacuous rank condition on a full outer template. It is a physical example satisfying the conjectured count bound.

The independent verifier checks partial incoming containment, injective upward chains, cell-cut deficits and actual track-induced constraints in random genuine stocks and this targeted example. It does not infer general sector closure from controls or claim that abstract matching accounts for all geometry.
