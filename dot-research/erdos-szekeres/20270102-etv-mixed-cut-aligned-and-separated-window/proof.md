# Mixed-cut multi-hole repair via original edge-slot intervals

This extends the isolated same-cut injection to genuine mixed-cut incidence, without a central-double or tree hypothesis. It also gives a more general long-window version with a simple sufficient coordinate-isolation condition. It is not the unrestricted multiple-hole ETV theorem.

## Model and two statements

Use ordinary strict-GP x-ordered points, outgoing cup and cap ranks U,C in edge counts, and their distinct outgoing Ferrers ideals in [p]×[q]. Assume no convex p+q vertices and the complete fullheight-only column boundary bank. Let H be the absent fullwidth-only row types, h=|H|. Every actual double E has its canonical row path A_j(E) from W_E to E, with the original allowed U interval I_j(E)=[E_j+1,W_{E,j}] at edge slot j. Its missing cut set J(E) is nonempty because the column cup is full. As previously proved, a nondecreasing sequence of these U intervals gives real cap turns.

**A. Isolated aligned incidence.** Suppose for every actual double its missing cuts are pairwise nonadjacent. For every two doubles supporting the same hole, at distinct cuts, require their original upper neighbor labels B_E,B_F and lower neighbor labels C_E,C_F to have aligned actual order: the order of the upper pair is the same as the order of the lower pair. Same-cut pairs require no alignment condition. Then d≤h, and hence d−m≤h, the ETV count. In particular arbitrary many different centers and different supporting cuts per hole are allowed.

The alignment hypothesis may additionally admit any crossed order for which one of the explicit favorable cross-edge ranks in §2 gives a local two-slot repair; it is actual ranks, not merely a type ordering, that matter for these exceptions.

**B. Internal separated windows.** For each hole A supporting any actual doubles, let a_A,b_A be the minimum and maximum cuts at which it is supported by those actual doubles. Define its edge-slot window [a_A,b_A+1]. Suppose all such cuts are internal (2≤a_A≤b_A≤q−2), and for every actual double the windows of its supported holes are pairwise disjoint as sets of integer edge slots. Assume also the new row-boundary labels in the explicit LOW/HIGH repair families of §3 are actually occupied. A simple stock-independent sufficient condition for this last requirement is: every other hole differs from A in at least one coordinate OUTSIDE [a_A,b_A+1]. Then d≤h, and hence the ETV count, without requiring aligned actual order.

This second condition is a finite coordinate restriction on the actual hole inventory; it does not assume antichain holes, and a double may meet many separated internal holes. Hole types not supporting any actual double are allowed and are included in the coordinate-isolation test. For a support hole A, only comparisons to other holes are made.

We prove the common injection by restoring original rank slots, so the proof controls simultaneous repairs, not just individually completed paths.

## 1. Shared-hole notation and original intervals

For two different actual doubles E,F sharing A=A_j(E)=A_k(F), if j=k the prior same-cut repair lemma applies. Both possible two-edge repairs strictly preserve their original U intervals: this was the key strengthened observation in the multiple-isolated-same-cut theorem. We recall the distinct-cut formulas.

Assume j<k. Write e=E_j, f=F_k. Then E_i=A_{i+1}−1 for i<j, E_j=e∈[A_{j+1},A_j−1], E_i=A_i for i>j, and similarly F at k with free value f∈[A_{k+1},A_k−1]. The support order is E>F. Define B_E=A_{j+1}(E), C_E=A_{j−1}(E), B_F=A_{k+1}(F), C_F=A_{k−1}(F). All four are occupied by the nonadjacent-cut condition (and by disjoint windows in Statement B); at endpoints they are the actual inner/outer labels. Every B properly contains every C.

The four original intervals are
I_{j+1}(E)=[A_{j+1}+1,e+1], I_j(E)=[e+1,A_j],
I_{k+1}(F)=[A_{k+1}+1,f+1], I_k(F)=[f+1,A_k].
We abbreviate these as E_up,E_down,F_up,F_down. The rank difference strips between adjacent B,C labels give exactly the intervals below, including when j+1=k.

## 2. Two-slot repairs, preserving all original slots

If B_E precedes B_F and C_E precedes C_F, edge B_E→B_F has U in E_up and C_E→C_F has U in F_down. The cross edge B_F→C_E has U either in F_up (row k+1, LOW) or E_down (row j, HIGH). LOW gives the local path B_F,C_E,C_F with intervals F_up,F_down, a repair of F at its missing cut k. HIGH gives B_E,B_F,C_E with intervals E_up,E_down, a repair of E at j.

If B_F precedes B_E and C_F precedes C_E, edge B_F→B_E has U in F_up and C_F→C_E in E_down. Edge B_E→C_F has U either in F_down (lower strip) or E_up (upper strip); when k=j+1 these two strips are adjacent parts of the same differing row rather than distinct rows. In the lower branch repair F by B_F,B_E,C_F; in the upper branch repair E by B_E,C_F,C_E. Both repairs use exactly the original corresponding U slots.

Thus both aligned actual orders always supply at least one repair, without needing any additional actual row types.

For completeness, in crossed order B_E<B_F and C_F<C_E, the HIGH B_F→C_E branch repairs E via B_E,B_F,C_E, and an E_up rank on B_E→C_F likewise repairs E via B_E,C_F,C_E. In the other crossed order B_F<B_E and C_E<C_F, LOW B_F→C_E repairs F via B_F,C_E,C_F, and an F_down rank on B_E→C_F repairs F via B_F,B_E,C_F. Do not assert short repair in the remaining crossed branches.

## 3. Long repairs at different cuts, also preserving all original slots

These are exactly the earlier shared-hole interior LOW/HIGH detours, with the stronger slot-by-slot interval assertion now made explicit. Assume j,k internal (2≤j<k≤q−2), and use the actual rank of B_F→C_E.

If it is LOW (F_up), repair F by starting at B_F (layer k+1), taking that cross edge, then deleting complete row differences from C_E to A_{j−1}(F) in order k,k−1,...,j. This uses k−j+2 edges from layer k+1 to j−1 and lies in exactly the consecutive original F slots:
* cross edge F_up in slot k+1;
* row k U∈[f+1,A_k]=I_k(F);
* row i, j<i<k, U∈[A_{i+1},A_i]=I_i(F);
* row j U∈[A_{j+1},e]⊆I_j(F).
The final inclusion is strict or equal at its upper bound as e≤A_j−1. All new complete-row labels are valid ideals, occupied under the stated availability condition, and differ from A only in rows j..k. They are strictly below A.

If the cross edge is HIGH (E_down), repair E from A_{k+1}(E) to B_F by deleting complete row differences from row k+1 down through row j+1, then take the cross edge to C_E. This likewise uses exactly slots k+1 through j, with
* row k+1 U∈[f+2,A_k+1]⊆I_{k+1}(E)=[A_{k+1}+1,A_k+1];
* row i, j+1<i≤k, U∈[A_i+1,A_{i−1}+1]=I_i(E);
* row j+1 U∈[A_{j+1}+1,e+1]=I_{j+1}(E);
* cross edge E_down in slot j.
All the complete-row labels are valid ideals and strictly above A, differing only in rows j+1..k+1. Again they are actual under availability.

Because both cuts are internal, every new label in these two families is a fullwidth-only row type (never an unproved inner or outer preimage). In particular the coordinate-isolation condition of Statement B forces it present: if such a new distinct type were another hole B, that B would agree with A outside [j,k+1]⊆[a_A,b_A+1], contrary to isolation.

The long detours do not need actual alignment; one of the two branches always applies. Both preserve **every original slot rank** within their possibly longer window, with unchanged original endpoints as displayed.

## 4. Simultaneous repair injection

In Statement A define an incidence (E,A) to be repairable if a paired double supporting A supplies one of the two-edge repairs above to E. In Statement B allow also a long detour into E within the common hole window. Under either hypothesis, any two doubles sharing a hole supply at least one repair, so at most one incidence at each hole is unrepairable.

Suppose E had every incidence repairable. Choose one actual repair per hole. In A, their slot pairs [j,j+1] are disjoint because missing cuts are nonadjacent. In B, their individual windows are contained in the disjoint windows [a_A,b_A+1]. No repair can affect another missing cut or remove its neighboring canonical endpoints. Window endpoints are present (any missing endpoint would be a different hole with an overlapping window). Each detour uses real increasing-x edges and fixed actual endpoints; distinct detours' open x intervals are disjoint, even if windows are adjacent and share a single unchanged endpoint. Concatenation preserves exactly q edge slots, all with U∈I_j(E). Thus it gives a genuine q-cap from W_E to E, whose full p-cup is forbidden.

So each actual double has at least one unrepairable incidence; choose it. At most one double can choose each hole by pairwise repair. This is an injection d≤h, yielding the ordinary three-term ETV count.

## Scope

Neither structural theorem follows just from overall count. They are useful distinct mixed-incidence cases, extending the previous same-cut isolated result. They do not cover arbitrary crossed supports whose required intermediate row types are themselves missing, nor overlapping windows, nor general adjacent missing cuts. They also assert count only, not the raw per-label deletion Hall conjecture. Boundary cuts in Statement A are allowed because its two-step repairs use only actual canonical neighbors; in Statement B internal cuts are specifically imposed to avoid unproved preimages in long arcs.

## Exact replay

Standalone controls cover 36 rectangles p,q=2..7, 30879 mixed-cut support pairs and 394320 short rank cells, including every ordered branch. For 10560 interior pairs they verify 75240 complete-row steps, 118580 applicable-branch rank cells, and 302148 agreement checks outside the stated coordinate windows. The first LOW-cross edge and last HIGH-cross edge are checked in their applicable branches, not falsely asserted to have a unique rank before actual comparison.

On 48 literal BigInt full Pascal stocks (low, high and mixed recursive separated-slope geometry), the verifier obtains 984 actual mixed pairs: 245 of the second aligned order, 739 crossed, and none of the first aligned order in these controls (its interval proof is still general). It checks 405+579 actual short repairs and independently 55+57 actual internal long repairs, with 4012 strict cap turns. The crossed short branches in these particular stocks happen to be favorable; this is not assumed for general geometry. As before the complete stocks allow convex polygons and merely verify actual geometry of repairs, not preservation of rank under artificial deletion.
