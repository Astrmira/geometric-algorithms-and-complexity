# Saturated source-deficit classes: multi-hole connector and two separated hole closure

This extends the exact single-boundary-vacancy detours and the Boolean corner-cylinder reduction. It gives a genuinely geometric multi-vacancy theorem with a saturated repeated class. It does not settle general two-hole Hall or general D2. All hypotheses are the ordinary GP d1 extra-cap sector: Xcup≤a, rotated cup≤b, Xcap≤b+1, convex size≤a+b.

Fix any upset U. Suppose all h≥1 missing boundary types in U are source-nonouter, and an occupied small type D_0 in U has excess h (h+1 actual labels). By local debt for all simultaneous-interlaced outer starts, all h vacancies must appear on every pair of such spines. Thus each is a mandatory own source slot S_i(D_0). Let their index set be H⊆{1,...,b−1}, |H|=h. Write d_1=w; the mandatory plateau property implies d_i=w for i≤max H. Set t=w+1. Every missing source slot has row2≤t (index1 uses d_2, indices≥2 use t). There are no missing sink or outer boundary types in U, although arbitrary small types and arbitrary boundary types outside U may be absent.

We prove the following.

**Theorem.** Choose j∈H with j+1∉H (the outer index b is always available). For an ordinary small candidate D_s sharing S_j(D_0), strictly above D_0, namely

    j=1: D_s=(s,d_2,...,d_b), s≥w+1;
    j≥2: D_s=(s,t,...,t,d_(j+1),...,d_b), s≥t,
                      rows2,...,j equal t;

with s≤a−1, the type D_s cannot be duplicated.

This includes any upper end of a contiguous run of missing source slots, not merely the last missing slot. Lower skipped holes and other higher runs are both allowed.

## 1. Multi-hole source connector

Write p_0^1<...<p_0^(h+1)=q_0 for the h+1 equal-type labels of D_0. They form an actual C-chain and hence a strict cap. Suppose D_s repeated, and choose any first two labels p_s<q_s of that type (not assuming q_s is its last label). They too are C-related. Let k be the largest nonmissing index in {1,...,j−1}, or zero if all these indices are missing or the interval is empty. Thus all indices k+1,...,j are missing. Let h_high=|H∩{j+1,...,b−1}|.

We construct a strict cap from p_s to q_0 of exactly j+1+h_high edges. Its first edge is either negative or a positive B edge with cup-rank coordinate at least t.

**Case k≥1.** In particular j≥2. Let B=S_k(D_0) be the occupied full-width slot, with row2,...,k width t, remaining rows k+1,...,j width w, and fixed tail. Let E be the following small inner parameter: start with D_s, remove its last cell in each row k+1,...,j (column t), and optionally remove the bottom corner when s>t (we do so). The resulting shape is an ideal: its row widths remain nonincreasing, and the affected vertical block ends before the lower fixed tail d_(j+1)≤w. Every row loses at most one cell, so E is sink-interlaced with D_s (column heights e_(u+1)(D_s)≤e_u(E)≤e_u(D_s)). It need not be source-interlaced with D_s, and no actual label of type E is required.

Let W_E be its outer. There is an actual B-cap of b−1 edges W_E→B, obtained by removing changed rows b,b−1,...,2 individually, keeping bottom row a. Each changed row c is strict, since E_(c−1)≥B_c; consecutive cup-coordinate intervals are nondecreasing because E_(c−1)≤B_(c−1) for c≥3. These two inequalities are immediate from the displayed rows: rows2..k of E are t, rows k+1..j are w, and the fixed tail is unchanged; the bottom E_1 is at least t. In particular the last removal has cup-coordinate upper bound E_1+1≤s+1. Every preterminal intermediate state retains row2=E_1+1>t, so none is any missing source slot. All these states have full width and contain B, hence are genuine B-related labels with the forced interval turns and are in U. The endpoint B is occupied by choice. The outer W_E also admits the complete sink cup to any true C-sink of type D_s by its sink interlacing.

If B precedes p_s, its edge to p_s is either C or B whose pair lies in B\D_s, entirely the bottom strip u>s. In the B case its cup rank is exactly s+1, by the upper rank bound 1+width(D_s). Therefore the cap W_E→B extends to p_s and then C to q_s, giving b+1 edges. This forces q_s to be a true C-sink (another negative edge violates extra cap). The complete a-cup from W_E to q_s then gives convex a+b+1, impossible.

So p_s precedes B, and its edge is B because a C edge cannot enter a full-width label. Its rank lies in D_s\B, the single-column block u=t in rows k+1,...,j. The actual source cap suffix B→p_0^1 along the canonical spine, skipping all lower missing slots, has k−|H∩[1,k−1]| edges; its initial B rank has cup coordinate ≥t (all changed rows lie in D_0's initial plateau) or its first edge is negative. Thus p_s→B prepends by a cap turn. Append the full h-edge C track of D_0. The length is

    1+k−|H∩[1,k−1]|+h = j+1+h_high,

since k+1,...,j are all missing and k itself is present. This proves the claimed connector for k≥1.

**Case k=0.** Now all indices 1,...,j are missing; j=1 is allowed. Let E be D_s with the last cell (col t) removed in rows2,...,j only, keeping bottom width s. For j=1 do not remove anything. Then E is D_0 with only its bottom width raised from w to s. Again E is sink-interlaced with D_s because at most one cell per row is removed.

From W_E construct a cap of b−1 edges to *any* D_0 label: remove rows b,...,3 individually to D_0, and remove rows2 and1 together (skip the index1 slot). The ordinary intervals of rows≥3 are strict in nondecreasing cup coordinates, with last maximum≤t; the merged last difference has all cup coordinates≥t since D_0 bottom row width w and row2 width≤w. All preterminal labels have full width and row2=s+1>t, hence none is missing. The terminal edge may be negative, which also makes the cap turn. For b=2 the entire path is the single final edge and no previous turn is required.

If any D_0 label precedes p_s, their pair must be C by reverse ideal inclusion. Use the just-constructed cap of b−1 to that label and append C to p_s and C to q_s, giving b+1, forcing q_s a true sink, and contradicting the full a-cup from W_E to q_s. Hence p_s precedes the first D_0 label. Its edge into that label is either negative or B with cup rank at least t (every cell in D_s\D_0 has column≥t). Appending the h-edge D_0 track gives length 1+h=j+1+h_high. This establishes the connector also in the all-lower-slots-absent case.

## 2. Low/high edge exclusion at the upper end of a missing run

Let W_0,W_s be the respective own-inner outers of D_0,D_s. The occupied A=S_(j+1)(D_0) equals W_0 if j=b−1. It contains D_s strictly and has full width. There is an actual B-cap prefix from W_0 to A removing rows b,...,j+2, skipping the h_high missing slots, of length b−j−1−h_high. If nonempty, its last cup-rank maximum is at most t since all those changed rows have W_0 widths≤t. Its slots are boundary types above D_0 and thus in U.

The actual A label precedes p_s by full-width and inclusion. If their edge is B its rank difference consists of:
* bottom row u=s+1,...,a;
* row j+1 with columns d_(j+1)+1,...,t.
For j=1 the second is row2; the same expression holds. In the lower rank block u≤t, the edge turns cap after the prefix and into the connector from Section 1 (first positive rank≥t or first negative). The total cap W_0→q_0 then has

    (b−j−1−h_high)+1+(j+1+h_high)=b+1

edges. Thus q_0 is a true C-sink, and the full own-inner sink cup from W_0 to q_0 contradicts the convex bound. Hence A→p_s is C or B of exact cup rank s+1.

Now, as in the one-hole detour, remove rows b,...,2 individually from W_s down to A. There are b−1 strict row removals. For rows ≥j+2 the usual interlaced intervals have nondecreasing coordinates and are bounded above by t; rows j+1,...,3 each remove only col t+1 when j≥2; row2 removes an interval with maximum s+1. If j=1 all rows≥3 are the usual safe intervals and row2 ends at t. Thus the entire nested path is a B-cap with last rank ≤s+1. All preterminal states retain the row2 of W_s=s+1>t, so avoid EVERY missing source type; the terminal A itself is occupied. All states contain D_0, hence belong to U. (For b=2, j=1, it is the single row2 removal.)

Appending C or exact high B A→p_s gives a cap of b edges from W_s to p_s, then C p_s→q_s yields b+1. Again q_s is a true sink and the complete own sink cup from W_s to q_s produces convex a+b+1, contradiction. This proves the theorem.

## 3. Exact closure in the two-separated-source-hole saturated case

Suppose exactly two missing boundary types in U, both source, and there is a class D_0 of excess two. Their indices j_1<j_2 on its mandatory plateau spine obey the preceding hypotheses. Assume j_2≥j_1+2, so both are upper ends of their own missing runs.

Any other repeated type D' must satisfy the two-cylinder local-debt rule. If either vacancy is mandatory for D', the fixed-hole candidate-chain classification applies. For j_i≥2 the only exceptional plateau candidate for M_i=S_(j_i)(D_0) is exactly D_0, and every other mandatory candidate is ordinary D_s described above. For index j_i=1, the mandatory candidates are the varying-bottom-width ordinary family: since D_0's plateau extends at least to j_2≥3, its second row equals w, so all other candidates have bottom width s>w. Thus every other mandatory candidate is ruled out by the theorem.

It remains to exclude a D' for which neither hole is mandatory. Both must then be complementary cylinders fixing only the first corner bit, at row r. The two source slots differ only in rows j_1+1,...,j_2, where the first has width w, the second t=w+1. The first differing corner bit fixes row r+1 of the source slot, so r lies in [j_1,j_2−1], and D'_r=w. Because r is its first removable corner, D'_1,...,D'_r all equal w, and D'_(r+1)≤w−1.

Each event fixes corner row r, so its source index is >r. For the first hole, all changed rows must be strict; if r>j_1 then its row j_1+1 equals w=D'_(j_1+1), contradicting this strict prefix. Thus r=j_1. Since j_2≥j_1+2, the second hole has row r+2=t. If its source index includes row r+2, its required outer row there is at most D'_(r+1)+1≤w<t, impossible. If the index excludes that row, its tail row must equal D'_(r+2)≤w−1, also impossible. This eliminates the complementary-cylinder case. The empty-width w=0 case is already impossible for a first removable corner of column zero.

Therefore no additional repeated class exists. The label count inside U is at most |U|: its sole class excess is two, absorbed by the two source holes, and arbitrary small holes only lower the count.

**Scope.** This is exact for two separated source holes in the saturated 2+1 demand case. Adjacent hole indices and the three-distinct-demand case remain open; mixed source/sink and source/outer are separate. The multi-hole theorem itself covers any saturated source class and any duplicated ordinary type at an upper end of a hole run, not only the two-hole specialization. Every detour uses actual geometric comparisons under the original whole X-cap bound, not a symmetric bound in the rotated projection.

The exact native control enumerates mandatory hole patterns and the multi-hole connector choices, checks all changed row intervals, skipped lengths, sink interlacing, and containment in U; it also independently enumerates the two-source complementary-cylinder condition against all small types. It does not assume any hypothetical overage census is physically realizable.
