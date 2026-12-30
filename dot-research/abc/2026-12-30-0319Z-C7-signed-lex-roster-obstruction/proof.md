# C7: the full seven-label affine roster is impossible in the entire signed convex-projection Delaunay lex-lifting architecture

**Theorem.** Take any 21 distinct points in a plane in strict convex position, in an arbitrary insertion order. Embed them as physical P_i=(a_i,h_i) in R³ with arbitrary initial first-three heights. At each subsequent insertion use the signed extreme-height Delaunay lifting rule: the new site lies strictly above every plane through any three earlier sites, or strictly below every such plane (either sign, independently), and outside every old four-contact circumsphere. No full 49-of-49 cyclic seven-label three-column ordinary-ball roster can be realized on any labeling of such a stock.

This restricts a natural extensive architecture of inscribed simplicial 2-neighborly four-polytopes, including the earlier C6 actual 17-vertex weak-3 witness and arbitrary signed convex-polygon lex lifts. It is NOT a global C7 upper bound of 48. The new actual free 48 stock itself is not neighborly, so no conflict with its established construction.

## 1. Exact physical placement dynamics
The 3D convex hull of each prefix has a top and bottom surface, each projecting to an ordinary triangulation of the convex polygon formed by its planar projected prefix. No supporting triangle is vertical because all projected triples are noncollinear. The two surfaces meet along the polygon boundary, since every interior projected point has distinct highest and lowest heights and each projected boundary edge is a physical edge.

The next projected point lies outside the previous polygon, between two old cyclically adjacent neighbors a,b. Its projection is outside across exactly their old edge ab, and lies on the interior side of every other old boundary edge. By the height extremity hypothesis, if the new point c is high, the entire upper surface and none of the lower surface is visible; if low the mirror is true. The hull update cones from c to all old horizon boundary edges. For the chosen visible side its new projected triangulation is the fan from c to every old boundary edge EXCEPT the insertion gap ab. For the other side its old triangulation is unchanged and the new exterior triangle abc is added. This follows from the projected triangulations of the new convex polygon: the fan covers the polygon as one side, and the old opposite triangulation plus the single new exterior triangle covers it as the other side. The first-three projected triangle is taken as the initial edge graph of both sides; the first four sites form a tetrahedron, with these same update rules.

Strict emptiness of all old circumballs ensures every old Delaunay tetrahedron stays in the triangulation. All new tetrahedra must therefore exactly fill the region outside the old 3D hull by cones from c onto the visible old boundary triangles (there is only one new vertex). Indeed any cone from c over an interior old triangle would intersect the old hull interior and conflict with some retained old tetrahedron. The visible boundary triangle cones exactly fill the added convex-hull region with interior-disjoint tetrahedra. All determinants are nonzero by extreme height and empty old circumsphere conditions, so ordinary Delaunay gives this placing update without degeneracy.

Consequently the inverse-stereographic 4-polytope with pole is simplicial and 2-neighborly: each new physical vertex is joined to every earlier vertex by its cone to a visible triangulation that uses all old projected polygon vertices; no old pair is lost, and all physical sites are hull vertices by convex-position projection and hence joined to the pole. Thus the previous general C6/C7 bridge applies: an exact ordinary ball selecting three physical labels is possible iff they form a triangular face. All physical triangular faces occur in Delaunay tetrahedra (any physical hull triangle incident to a pole facet also bounds at least one Delaunay tetrahedron). At the time when the last label c of a triple is inserted, the triple is a Delaunay triangle precisely if its two earlier vertices form an edge of the chosen old visible triangulation. No later insertion can create a previously absent triangle on entirely old vertices: new cones only add triangles containing the new vertex or old boundary triangles already in the old Delaunay complex.

We can therefore test all requested triples by pure finite triangle-edge bookkeeping, without numeric heights or coordinates.

## 2. Necessary irreversible-edge conditions
At any prefix let B be its polygon boundary edge set, and U,L the projected upper and lower triangulation edge sets. The next vertex c inserted in boundary gap a,b replaces one visible side by
\[
      (B\setminus\{ab\})\cup\{cx:x\text{ any old vertex}\},
\]
and adds ca,cb to the other unchanged side. A previously interior old-old edge absent from both sides cannot ever return: neither future update creates an old-old edge except already existing boundary edges. Moreover an interior edge of a convex polygon stays interior in every larger convex prefix. So an interior old-old edge present on exactly one side can never transfer to the other side; it persists only up to the next overwrite of its own side, when it finally disappears.

A pending request is a prescribed triple with exactly two inserted labels a,b and a future third c. Its older pair must be present on at least one current side or its future triangle can never be formed. If the older pair is interior and present on exactly one side, that side cannot be overwritten before inserting the unique completion c, and must be the chosen visible side at that insertion. In particular all such unique interior pending pairs on the same side MUST have the same future completion. If there are two distinct future completions, whichever of those two uses the side first destroys the other pair forever. This is a necessary condition at every prefix, independent of unprocessed heights.

For the proposed next vertex c, let m_c be the number of prescribed requests containing c with exactly one older and one later label. The older partner labels in these m_c requests are all distinct, and their future completions are also all distinct: every cross-column label pair occurs exactly once in the cyclic Latin table. Immediately after c is inserted, each pending edge cx between c and an older partner x is an edge of the chosen fan side. Only the two insertion-gap neighbors a,b can also occur on the opposite side; all other such edges are interior forever and unique on the chosen side. By the preceding argument at most one can be unique (the future completions are distinct). Therefore
\[
         m_c\le3,\qquad
 \#\{\text{older pending partners of }c\}\cap\{a,b\}
                       \text{ has size at least }m_c-1 .
\]
These bounds do not assert that gap neighbors suffice for final completion; they are valid necessary pruning conditions.

## 3. A simple global order budget for every prefix
In a complete insertion order, each prescribed triple contributes once to m_c, at its middle vertex in insertion order, so Σ_c m_c=49. At a prefix S of inserted labels, exactly
\[
             g(S)=\#\{T:\ T\text{ prescribed},\ |T\cap S|\ge2\}
\]
of these middle events have already happened, independent of the previous order. Let r=21−|S| remain. Besides m≤3, the last inserted label has no future partner so m=0, the penultimate at most one, and the antepenultimate at most two, since future partners are distinct. Thus the remaining middle-event budget is at most 3r−6 for r≥3, one for r=2, and zero for r≤1. Every extendible prefix must satisfy 49−g(S)≤this budget.

This simple inequality is sufficient, together with sections 1–2, for the finite contradiction below. No large search over complete insertion orders or numerical optimization is needed.

## 4. Independent complete two-step enumeration
The standard-library Python check.py enumerates EVERY unordered choice of three initial physical labels: all 1330 possible triples. Their initial cyclic order is unique up to reversal and cyclic rotation, so one order per triple suffices; both surface edge graphs are initially the three edges of that triangle. The code assumes no label automorphism or symmetry of the eventual realization.

Filter prefixes using the global middle-event budget and the necessary pending-edge conditions of section 2. For EVERY proposed fourth label, BOTH possible visible sides, and EVERY cyclic insertion gap, test all already completed requested triples (their two older labels must have an edge on the selected side), the m≤3 and gap-partner condition, the middle budget at the new prefix, and the forced unique-side completion condition before updating. Construct the exact new two triangulation edge sets by the fan/other-side rules of section 2, and recheck the pending-edge conditions. Repeat this complete transition enumeration for the fifth label. A true full-49 lex construction necessarily survives every such check through each prefix, regardless of its later sites.

The exact native counts are:
- 1330 initial triples, of which 1225 satisfy the initial necessary filters;
- 84672 attempted fourth-site transitions under the necessary checks, all 84672 pass the new-prefix pending condition;
- 564480 attempted fifth-site transitions under the same checks, and **zero** pass the new-prefix pending condition.

Thus no full-49 lex construction can have even its first five sites consistently extendible to all 49 requests. The replay is entirely finite elementary set arithmetic (edge sets and label sets), not floating solving, order heuristic, or extrapolation. It outputs these exact counts. This proves the scoped theorem.
