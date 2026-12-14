# H52, Q36, E32: at most three low sites per maximizing twelve-set

Use the [linked-core setting and proof](../c5-h52-q36-e32-degree4-at-most4/README.md). A 32-edge twelve-set S has at most four sites L of degree four. If equality is attained, the same degree key, maximizing the number of low sites before all later digits, selects such an S. Removing any low site gives a 28-edge eleven-set. Thus it suffices to repeat that proof's incidence growth with |L|=4 exactly. The 422,030 masks leave 23,833 local passes, 19,090 closure passes and 4,812 isomorphism classes. Extend all these classes with the same six profiles, enforcing the full key comparison.

The 11369 labels reduce to 5554 isomorphism classes. All pass forced closure; none pass the linking equations.

Hence |L|≤3. Combining with the independent reverse incidence exclusions for eleven-sets with six and five low sites, every 28-edge eleven-set has at most four degree-four sites. In particular any four-contact extension of an eleven-set with four low sites must meet at least two of them. Conversely, in a 32-edge twelve-set with l≥1 low sites, each such site x has at most 5−l neighbors of internal degree five: deleting x leaves l−1 low sites plus these newly low neighbors. This is not an exclusion of every Q36/E32 realization.

Run `sh replay.sh` with siblings present. COUNTS starts with the growth, extension and postprocessing rows in the linked-core format.
