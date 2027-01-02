# Many-source mandatory saturation: maximal width and adjacent-hole-run obstruction

This strengthens the earlier multi-source saturation theorem. Work in an upset U and suppose all its missing boundary types are h≥2 nonouter full-width source holes, and a small D0 has excess exactly h (h+1 labels). All holes must occur on every simultaneous-interlaced source path of D0 by local debt. Thus they are the mandatory own source slots M_i=S_i(D0), i in H, with |H|=h, lying in its initial plateau. Arbitrary small holes are allowed. All opposite sink and outer boundary slots in U are occupied. Retain original GP d1, Xcup≤a, rotated cup≤b, convex size≤a+b, original Xcap≤b+1.

**Theorem.**
1. If h≥3, saturated D0 must have maximal small width a−1.
2. If its width is a−1, any other repeated type must also have width a−1, and none of the h source holes is mandatory for it.
3. Such an additional repeat requires that H contain two adjacent indices.
Consequently an arbitrary-many saturated source class with no adjacent mandatory hole indices consumes all duplicate capacity: no other repeat is possible. The h=2 nonadjacent case at smaller width is the earlier separated-hole saturation theorem; one-hole case is already closed.

These conclusions also apply to a single erosion-near component consisting of the h supporting source holes, independent of all outside components, by the localization near the end.

## 1. Raising one bottom cell forbids h≥3 at nonmaximal width

Write w=width(D0), and let c be the length of its initial width-w plateau. Mandatory hole indices satisfy i≤c. Since h≥2, c≥2; if D0 empty use plateau length b−1. All missing M_i have row2≤w+1. Suppose w≤a−2. Form inner E by raising only D0's bottom row from w to w+1. It is a valid small ideal (not interlaced with D0, and no sink assertion is needed).

Its outer Z has row2=w+2, all other rows as W_D0. Construct a cap of b−1 edges Z→p0 (first D0 label) by removing rows b,...,3 individually to D0, then merging rows2 and1 into one final edge. The initial intervals are unchanged canonical ones, nondecreasing, last maximum≤w+1. The merged bottom/row2 difference has every cup coordinate≥w+1, since D0 rows1,2 both width w. So all cap turns hold (last negative edge also permitted). Every preterminal state is full width with row2=w+2>w+1, so avoids all holes. Appending h actual C-track edges gives length b−1+h. For h≥3 this exceeds b+1. Thus D0 width must be a−1.

## 2. Maximal-width saturation eliminates all lower-width repeats

Now w=a−1. All M_i, i≥2, have row2=a; M_1 (if missing) has row2=w. If another small D' has width v≤a−3, every source slot of index≥2 has row2≤v+1≤a−2, and its index1 tail row2≤v. Hence it supports none of the missing holes, cannot repeat.

If v=a−2, only M_1 could be on any interlaced source path, so a repeat forces M_1 missing and mandatory for D'. This can only be the single exceptional candidate of M_1: if c is D0's initial plateau end, then D' must have first c rows width w−1=a−2 and the same remaining tail as D0. No ordinary candidate has smaller width because M_1 row2=w.

Call this exception D_* and its two selected equal-type labels p_*<q_*. Let p0 be the first of D0's h+1 labels. We use the earlier exceptional connector for M_1, with plateau value t=w and end c, but now h source holes may be present. Put B0=S_(c−1)(D_*); its rows2..c−1 equal w and rowc=w−1. Let E'=D0 with the last cell of row c deleted. Its outer W_E' as in the previous connector gives a b−1 strict row-removal Bcap path to B0 in absence of further missing slots.

In fact this path can hit at most one of the h missing types, namely M_c. Before the row c+1 removal it retains row c+1=w, strictly larger than every M_i's common row c+1=d_(c+1)<w. Just after that removal it equals M_c (rows1..c full width a). After removing row c to w−1, it cannot equal any M_i, all of which have row c≥w. Thus the path is present after skipping at most that one slot, with b−1 or b−2 cap edges and the same interval monotonicity.

If B0 preceded p0, its edge is C or high B exact u=a=w+1 (bottom-strip difference). Append this and D0's h≥2 C-track edges. The cap length is at least b−2+1+h≥b+1. If >b+1 it directly contradicts the extra cap bound; if equal, the last D0 label is a true sink and the full sink cup from W_E' (simultaneous-interlaced with D0, no sink holes) gives convex K+1. Thus p0 precedes B0 and actual B rank (w,c) (singleton D0\B0). The canonical lower suffix B0→p_* has c−1 cap edges (none of M_i, since rowc=w−1), then C p_*→q_* gives connector c+1 edges from p0 to q_*.

Now A0=S_(c+1)(D_*) and W_* its own outer. The prefix W_*→A0 has b−c−1 cap edges and all slots present: row c+1 stays w>d_(c+1), avoiding every M_i. The row detour W_D0→A0 has b−1 cap edges as in the one-hole exceptional proof, also avoiding all M_i because row c+1 remains at least w. If A0→p0 is high u=a or C, the latter detour plus edge and h C-track gives at least b+2, impossible. Thus A0→p0 low u≤w joins the connector beginning with p0→B0 rank w. Prepend W_*→A0 and append that connector, obtaining b+1 cap W_*→q_*. It forces q_* a true sink; full own sink cup from W_* contradicts K. Hence width a−2 repeat also impossible.

For M_i with i≥2, the fixed-hole mandatory family has initial plateau value a (max full width), no ordinary candidate, and its sole exceptional candidate is D0. For M_1, bottom ordinary width≥w=a−1 leaves only D0, and its other exceptional candidate has been excluded above. Therefore any remaining D' has width w and no mandatory supporting source hole.

## 3. Nonmandatory repeats require adjacent saturated hole indices

For any such D', local debt requires at least one of the h missing source holes on every corner assignment. The occurrence cylinders are prefix cylinders. Even if they overlap, one can reduce a complete finite prefix cover to disjoint prefix leaves by removing each longer word whose prefix is already in the cover. Since none is mandatory there are at least two leaves, hence two sibling leaves (take a maximum-depth leaf and its sibling, as before).

Let their holes M_i⊂M_j be distinct saturated canonical slots of D0, i<j. These holes differ exactly by col a in rows i+1,...,j. Their occurrence cylinders for D' fix equal-length corner prefixes, differing only in the last fixed deletion bit at some removable corner row r. Their common changed row prefix therefore differs at exactly row r+1 by one cell. Necessarily r=i: if the changed hole rows i+1,...,j began before r+1, there would be a second difference inside the common prefix. At that row the differing col is a, so D'_r=a−1 (the inner no-deletion width), and removability gives D'_(r+1)≤a−2.

If j≥i+2, the difference at row r+2 must lie beyond the shorter occurrence index (the common prefix already used its sole different bit), and within the longer occurrence's changed prefix. The longer occurrence must correspond to the larger M_j, because beyond the shorter changed prefix it has outer rows strictly larger than the shorter's unchanged D' tail. It would then require outer row r+2=a. But this row equals the chosen inner width at row r+1 plus one, at most D'_(r+1)+1≤a−1. Contradiction. Thus j=i+1.

Hence any additional repeated class needs adjacent indices in H. If H is nonadjacent, none exists; the saturated class alone contributes h excess against its h holes.

## 4. Component localization

All these arguments hold when the h source holes form one erosion-near component supporting D0, even if other components contain arbitrary holes. In Section 1 every full-width detour state N contains D0 and lies below the outer of E, where E⊆M_i for every mandatory source hole (only bottom width raised, all M_i full bottom). Thus E(M_i)⊆D0⊆N and E(N)⊆E⊆M_i, so near. In Section 2 all standard paths are near the responsible M_1 by the earlier detour-nearness theorem; the only new additional skipped slot M_c belongs to the same component. The expanded connector and detour states remain within the same shape containment relations, and the actual opposite sink cups are interlaced with their endpoints and near their supporting hole. Other components cannot supply any interference. Thus the saturation no-adjacency conclusion gives a further exact harmless local component class.

The native checker verifies the raised-bottom detour for every small max-plateau shape in finite dimensions, the exceptional connector's at-most-one interference, its safe skipped intervals, and sibling-cylinder adjacency restriction. The theorem is analytic and does not close saturated runs containing adjacent holes, or arbitrary non-saturated multi-hole instances.
