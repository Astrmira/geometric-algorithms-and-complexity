# Actual complementary-rank saturation without a complete type census

The speculative saturation conjecture in the preceding rank-window transport packet is false for actual strict GP planar points, not only for a formal coloring.

Take the nine integer points, in increasing x order,
`(0,0),(1,1),(2,15),(3,14),(4,-28),(5,1),(6,26),(7,11),(8,0)`.
All 84 triple determinants are nonzero. The exact outgoing cup/cap edge bounds are p=2,q=3. The actual outgoing row-width types D and actual incoming types I are:

| point x | D | I |
|---:|:---:|:---:|
|0|222|000|
|1|221|100|
|2|220|200|
|3|210|210|
|4|111|111|
|5|110|211|
|6|200|220|
|7|100|221|
|8|000|222|

Every row is pointwise complementary, D=Q minus rot(I) in Q=[2]×[3]. But the complete ideal lattice has binom(5,2)=10 types; the absent type is 211. This is a real one-hole complementary stock. Its x-consecutive coordinates are an exact re-realization of a larger-integer counterexample discovered by rank-deficit mutation. The verifier uses independent integer recurrence, not mutation, SAT, or numerical LP.

The result refutes the general claim that pointwise complementary exact incoming/outgoing ideals force complete occupancy. It does NOT refute the original raw rank-word deletion Hall conjecture or any ES/ETV cardinality claim. It also does not produce the more specific configuration of two doubles with only one shared boundary vacancy and no forbidden polygon.

## Infinite physical family by exact rank-preserving separated joins

The one-hole phenomenon persists under arbitrary prefix and suffix extension of its missing boundary word. We give explicit geometric operations.

A high join of two strict GP stocks L,R with L entirely to the left of R sets every cross slope strictly ABOVE all internal slopes of either child. A low join sets every cross slope strictly BELOW all internal slopes. Both can be realized by translating R to the right enough for x separation, then vertically far above (high) or far below (low). Use only strict finite inequalities, so all mixed triples are noncollinear and internal types are unchanged.

In a high join assume the child exact rank bounds are L:(p−1,q) and R:(p,q−1). We assume both bounds are attained in their respective children, as in the construction below. Then the global bounds are p,q, and:
* For L, global D_L=(D_L^loc row widths +1), in all q rows; I_L is unchanged.
* For R, global D_R is D_R^loc padded with a last zero row; global I_R is its local incoming type with a first full row p prepended.

To prove the D formula, an internal cup starting in L can take exactly one final high cross edge and no subsequent internal cup edge in R; its rank is therefore the local rank plus one. An internal cap cannot append a high cross edge, so its rank stays local. A cross edge starting in L has outgoing cup length one and outgoing cap length one plus the maximal cap from its target within R. This supplies the whole first column through q rows because the right cap bound q−1 is attained. These are exactly all outgoing possibilities. Incoming is the dual argument: an internal cap ending in R can prepend exactly one high cross edge, whereas incoming cup cannot; cross edges supply the entire first incoming row because L's incoming cup maximum p−1 is attained. No old rank can exceed the stated bounds, and the shifted types attain both bounds.

The low join is the transposed result. For child bounds L:(p,q−1), R:(p−1,q): D_L is its local outgoing type with a first full row p prepended, I_L is its local incoming type padded with a last zero row; D_R is unchanged (in the wider box), I_R gains one cell in every row. One can verify by interchanging cup and cap through reflection.

Both operations preserve pointwise complementary exact ranks if both children have that property. Indeed the relevant row/column transformations on outgoing and rotated incoming-complement types coincide, as the displayed formulas show. They also partition the entire parent type rectangle into two disjoint child images: high join partitions by full height vs smaller height, and low join by full width vs smaller width. Thus if one child has exactly one absent type and the other child is a complete ordinary cup-cap stock, the parent still has exactly one absent type. Complete children of arbitrary positive integer budgets are obtained by the same classical binary joins from singleton terminal cases; their complete rank census also implies complementary ranks by injectivity and the rank-window transport lemma (or directly by induction).

With the boundary-word convention of the original Hall conjecture, the missing type transformation is exactly one of four operations: high-left prepends H; high-right prepends V; low-left appends V; low-right appends H. At each step use the deficient stock in the indicated child and a full child of the complementary budgets. Starting from the 9-point stock above, any finite binary prefix and suffix can be added to its absent word HVVHV, while retaining both exact rank maps and exactly one hole in the enlarged rectangle. The width and height at each step are truly attained, because the missing type does not remove all possible types of full width or height, and the companion child is full.

This is a strong barrier to treating a simultaneous-identity row-boundary pool as automatically impossible or limiting the missing word to having only one internal rank turn. It remains compatible with the separate actual shared-vacancy constraints: the added outer and interior double labels with their full opposite spines must be analyzed, rather than inferred from this standalone saturated pool.
