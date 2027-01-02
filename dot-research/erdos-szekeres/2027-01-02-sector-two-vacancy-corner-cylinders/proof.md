# Two-vacancy reduction by Boolean corner cylinders and exact adjacent-rank incidence

This is an exact structural reduction for the ordinary d1 extra-cap sector. It uses the previously proved local vacancy debt for every simultaneously interlaced outer start, and the localized one-boundary-vacancy theorem. It is not the full two-vacancy geometric closure.

Use row widths d_1≥...≥d_b=0 for a small D, d_1≤a−1. An outer W of inner w has widths (a,w_1+1,...,w_(b−1)+1). The simultaneous interlacing conditions are equivalent to

    d_(r+1)≤w_r≤d_r,   e_(u+1)≤w^transpose_u≤e_u,

where e_u is D's column height. The first condition says D\w has at most one cell in each column, and the second says it has at most one cell in each row. (Each follows by testing whether the column/row has two consecutive removed cells.) Thus every removed row loses its rightmost cell. If this cell were not removable in D, the next row would have that same rightmost column and would also need to lose its cell for w to be an ideal, contradicting the column condition. Conversely arbitrary subsets of D's removable corners can be deleted independently, yielding an ideal and satisfying both conditions. Removable corners have distinct rows and distinct columns.

## 1. Exact cylinder structure

Order D's c removable corners by increasing row, equivalently decreasing column. An interlaced inner choice w is specified by c binary deletion bits. The source path S_j(W,D) keeps W's first j rows and uses D's remaining rows, 1≤j≤b−1. All j changed rows differ strictly, by interlacing, so a specified nonouter full-width vacancy M can occur only at the single index j determined by the row differences between M and D. If possible, its exact occurrence fixes each corner deletion bit in rows r<j as required by M_(r+1)=w_r+1; all other bits are free. Thus the occurrence event is either empty or a cylinder fixing an initial segment of the corner bits to specified values. In particular it is mandatory (the whole cube) precisely when it is feasible and no corner row is <j. This recovers the previous plateau condition, now as a statement about all corner choices rather than a single-cell perturbation.

Transposition proves the sink event fixes a terminal segment of the corner bits, because increasing column order is decreasing row order among corners. An outer vacancy occurs at W itself and specifies every bit, so is a singleton cube point if possible. Small holes never occur as nonendpoint slots.

Let U be an upset containing D. All the actual outer and intermediate slots discussed contain D; hence only missing boundary types in U matter to the geometric local debt. For exactly two missing boundary types in U with occurrence events A_1,A_2, that debt gives, for every corner choice,

    e_D=m_D−1 ≤ 1[A_1]+1[A_2].

Consequently:
* e_D≥2 requires e_D=2 and both events mandatory.
* If e_D≥1 and neither event is mandatory, the two events cover the entire cube. Each nonempty proper cylinder fixes at least one bit and has uniform probability at most 1/2. Thus both have probability exactly 1/2, are disjoint, and fix the SAME single bit to opposite values. Different single-bit coordinates would have simultaneous assignments and hence nonempty intersection.
* For two source holes, the shared bit is the first corner; for two sink holes, the last corner. For a source and sink hole, first and last must coincide, i.e. D has exactly one removable corner and is a nonempty rectangle. For source/outer, sink/outer, or two outer holes, a nonmandatory complementary pair also forces exactly one corner, because an outer event fixes all c bits.
* If one event is an outer hole and e_D=2, its mandatory condition forces c=0, hence D empty. Two distinct outer holes cannot both be mandatory. This is consistent with the earlier zero outer-tax theorem.

These are exact necessary (and for the local-debt-only relaxation sufficient) restrictions, not a geometric realization assertion.

## 2. Boolean middle-layer incidence for the canonical own-inner spines

Encode an ideal by its boundary word from lower right to upper left, with H a leftward horizontal step and V an upward vertical step. A row c has width equal to the number of H steps after its c-th V. A small D has full word H w V, where w has a−1 H and b−1 V. Its own outer W_D has word V w H.

If w=A V B with the displayed V the j-th V, replace just this V by H. The full source intermediate word is V A H B V: its first j rows are those of W_D, and the rest those of D, as is checked directly by counting H steps after each V. Likewise replacing one displayed H in w=A H B by V gives the full sink intermediate H A V B H (the transposed formula).

Identify internal words with their H-position subsets of an N=a+b−2 element ground set. Small types have grade a−1; source intermediate internal words have grade a, sink intermediate words grade a−2. The canonical source neighbors of a small type are exactly its one-element supersets, and sink neighbors exactly its one-element subsets. In particular a source vacancy has exactly a distinct canonical small neighbors, a sink vacancy b, and the following pair intersections are exact:
* Two distinct source vacancies share at most one canonical small neighbor, present if their H sets differ by one exchange. Two sink vacancies likewise.
* Source s and sink v have exactly two common canonical small neighbors if v⊂s (their size difference is two), and none otherwise. The two neighbors lie strictly between v and s in the Boolean lattice. In the geometric ideal order they are comparable because the source incidence chain is totally ordered (as proved earlier). Their area difference need not be one; it can be an entire boundary strip.

This is the canonical flip-word viewpoint already used in the C5 shared-slot/rank-ideal work, here made into the exact cross-vacancy intersection rule. It gives a small middle-layer bipartite incidence core for two-hole demand: with same-side holes there can be at most one class demanding both holes; with mixed source/sink, at most two. It does not eliminate many distinct one-demand classes by itself.

## 3. Consequences and remaining geometry

Any Hall-deficient upset must contain at least two missing boundary types and three duplicate excess labels by the localized one-boundary-vacancy theorem. With exactly two missing boundary types all e_D≤2. The possibilities are at least three distinct positive-demand classes, or a two-demand class and at least one other positive-demand class. The two-demand class has both vacancies on every interlaced spine pair by Section 1, a much stronger condition than incidence on the canonical path alone. The remaining geometric task is to use actual rank-turn detours across such classes, not to mistake the relaxed cylinder test for sufficiency.

The independent exact enumerator checks the corner-subset equivalence against *all* small pairs, reconstructs the source/sink words and the initial/terminal-subcube events, and verifies both mixed and same-side incidence intersection laws. It includes both empty and one-corner rectangle cases; no random samples are offered as a proof of the two-hole target.
