# Quantitative defect locality for arbitrary mixed boundary vacancies

This supplements the erosion-local vacancy graph theorem. No separation assumptions are imposed on the missing boundary types. We retain the ordinary GP d1 extra-cap sector and work inside an arbitrary upset U, with its own missing boundary graph. Erosion-near means E(M)⊆N and E(N)⊆M as before.

Declare an erosion-near edge bad if it joins different boundary categories, or if both endpoints are source types (respectively both sink types) and they are comparable or at least one directional difference has size one. Outer-to-outer edges are never bad. A boundary hole is bad if incident to some bad edge, and good otherwise. These are purely finite rank-shape labels, not statements about a particular coordinate arrangement.

Let δ_0 be the number of missing small types in U and let n_U be the number of actual labels with outgoing ideal in U. For a missing boundary type M define the support capacity σ(M) to be the number of small types D in the full lattice for which M can occur on at least one simultaneous-interlaced own-or-alternate source/sink/outer choice. For a stronger local bound one may count only occupied small D in U. This is a combinatorial capacity, not a multiplicity of actual labels.

**Theorem.** All duplicate excess labels in U admit an upward assignment with capacity one at every good hole and capacity σ(M) at each bad hole. Therefore

    n_U−|U| ≤ Σ_(bad M in U) (σ(M)−1) − δ_0.              (1)

Additionally, any connected component C of the erosion-near graph with no bad edge admits a genuine unit-capacity assignment by itself, regardless of all other components. Combining this with the earlier canonical incidence bound in other components gives

    n_U−|U| ≤ Σ_(bad-containing components C) [(a−1)|S_C|+(b−1)|V_C|] − δ_0.   (2)

Here S_C,V_C are its source and sink holes. The stronger chain-height incidence coefficients can be substituted within each bad-containing component. One may take the smaller of (1) and (2).

## 1. A good mandatory hole is uniquely chargeable

Every repeated small D has its complete possible missing boundary support contained in a clique of erosion-near vertices, by E(M)⊆D⊆M for each support member.

Suppose a good source hole M is mandatory for D (appears for every interlaced choice). Any other supporting hole of a different category would create a bad edge to M. Any other supporting source hole would occur together with M on some actual nested source spine, hence be comparable/near and again create a bad edge. Thus M is the only supporting hole and e_D=1. The same applies to a good sink hole that is mandatory.

The actual ordinary/exceptional pair-detour proof for a fixed mandatory hole M shows at most one repeated D can use it, even if other holes are arbitrarily badly arranged elsewhere: every potential interfering hole N on those paths is erosion-near to M, and would either be a different category, be a comparable same-category hole, or (in the single-cell-deficit connector) differ from M in at most one cell in one direction. All are bad edges incident to M, excluded by its goodness. This uses the original whole-cap bound in both source and sink versions as in the local vacancy theorem.

Good mandatory holes are consequently genuine unit-capacity destinations, regardless of all bad vertices elsewhere.

## 2. Avoid all other good holes by selecting a corner assignment

For an arbitrary repeated D, if its support contains only outer holes, use its own outer hole, which must be absent by local debt. Demand is one. This assignment is unique per own outer. If its own outer is good, no mixed-category support can ever compete for that same good outer because this would produce a cross-category erosion-near bad edge. If bad, it will be charged against σ.

For other D, a good mandatory source/sink destination, if it exists, is treated by Section 1. Suppose none exists. If D supports no good hole at all, choose any simultaneous-interlaced spine pair and apply local debt to its missing slots. All are bad, and one can assign its e_D extra copies to e_D distinct bad supporting holes.

If D supports at least one good hole, all its support must have the same category (else the good hole would have a bad cross edge). The outer-only case is already handled, so it is source-only or sink-only. The good-hole occurrence cylinders are pairwise disjoint: if two occurred on the same choice, their nested slots would be comparable and near, a bad edge. For source they are prefix cylinders; for sink use the reverse corner order. They do not cover the entire Boolean corner cube. Indeed a complete cover without a mandatory cylinder would contain sibling leaves, whose holes are near by common D and differ in at most one cell in at least one direction, a bad edge between good holes. A mandatory good cylinder is excluded by our present case. Thus there is a corner choice avoiding EVERY good hole in the support. Apply local debt on precisely that choice; all its missing slots are bad, and its e_D extra labels can be assigned to distinct bad slots.

This proves that every excess can be assigned either to its unit-capacity good destination (mandatory source/sink or own-outer) or to distinct bad supporting holes within its class. A bad hole M can receive at most one extra from each D, so at most σ(M) extras altogether. A good hole receives at most one, by Section 1 and the outer assignment argument; no other class is assigned to good holes. The assignment is upward because every supporting slot contains D strictly. One representative of each occupied ideal uses the ideal itself. Subtracting all missing boundary and small types from total extra multiplicity proves (1), using capacity zero if the local occupied-support version of σ happens to vanish.

## 3. Independent components and the earlier linear incidence bound

All supporting holes for any D lie in one clique and thus one connected component. Every potentially interfering boundary hole in a mandatory-pair detour is near the mandatory destination, so belongs to that same component. Consequently if a component has no bad edge, the local separation theorem proves unit-capacity assignment for every duplicate associated with it, even if other components contain bad edges. This is not an assumption that one can physically fill other holes: the actual geometric paths avoid them by erosion containment.

For a component C with a bad edge, use local debt for the own-inner canonical spine pair of each associated duplicate. Every missing slot on such a pair belongs to C. Summing as in the global canonical vacancy-tax theorem, any source hole belongs to exactly a canonical small endpoint spines across the full lattice, any sink hole b, and any outer hole one. Hence

    Σ_(D associated with C) e_D ≤ a|S_C|+b|V_C|+|O_C|.

For a good component the corresponding bound is |C|. Summing over components and subtracting all missing slots proves (2). The refinement by maximum chain height of duplicated types associated with C follows from the canonical incidence-chain theorem. This separates local defect regions even when the global vacancy shape is complicated.

## 4. Explicit finite bounds on bad-hole capacity

For a source hole M=(m_1=a,m_2,...,m_b=0), a supporting D must have a unique source index j, 1≤j≤b−1, because its strict changed rows are exactly a prefix. At rows r<j, its simultaneous-interlaced inner satisfies w_r=m_(r+1)−1, and D_r is either w_r or w_r+1 (a removed corner). If any required m_(r+1)=0 the index is impossible. At rows r>j, D_r=m_r. At row j there are at most m_j−m_(j+1) choices, since m_(j+1)≤D_j<m_j.

Among the earlier rows r<j with common value m_(r+1)=z, at most one can have D_r=w_r+1, since added cells in D\w occupy distinct columns. If one has it, it must be the first row of that common-value plateau: otherwise D's nonincreasing row widths fail. Thus each distinct prefix value gives at most one binary choice, rather than every row. With r_j(M) the number of distinct values among m_2,...,m_j, we obtain

    σ(M) ≤ Σ_(j=1)^(b−1) (m_j−m_(j+1))·2^{r_j(M)}
          ≤ a·2^{min(a,b−2)}.

This may overcount due additional monotonicity and interlacing constraints; it is an upper bound, not claimed exact except where directly enumerated. The sink bound is its transpose, b·2^{min(b,a−2)}.

For an outer hole W with inner w=E(W), the supporting D are exactly w plus arbitrary subsets of w's addable corners in the small rectangle. Indeed if D\w is a rook strip, every added cell must be individually addable to w: any missing immediate row or column predecessor would also be added in the same row/column, forbidden. Conversely distinct addable corners are incomparable with distinct rows/columns, so any subset adds independently and satisfies simultaneous interlacing. Hence

    σ(W)=2^{number of addable corners of w},

an exact formula even on the boundary (no addable corners gives one). For the local occupied-support capacity this value may only decrease.

These bounds give an explicit tax involving only bad-edge vertices, potentially much tighter than global source/sink vacancy counts when most holes are spatially separated in the rank lattice. Component localization and vertex-capacity localization complement each other. Neither asserts unrestricted vacancy matching when genuine bad interactions exist.

The exact verifier enumerates all supporting small types for each boundary slot and checks the stated source/sink capacity inequality and exact outer formula. It independently checks the graph-support clique and all-good-cylinder avoidance implication for exhaustive small boundary-hole configurations. The proof above establishes arbitrary dimensions and any number of holes.
