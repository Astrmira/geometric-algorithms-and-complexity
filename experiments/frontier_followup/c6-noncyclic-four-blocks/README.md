# Extend the same separation to four disjoint concurrence blocks

Preserve exactly the prior 15 centers and their 30 rational source lines.
Add five integer centers at x=16,...,20 and all ten lines within this new
block. The checker verifies distinct slopes, exactly 660 double crossing
sites, 20 genuine fourfold sites, and 40 private singleton sites (720 sites).
The original 390-site panel is the restriction to its original 30 labels
after discarding the new private sites and crossings.

The first 43 steps (48 host vertices) of SEW.txt are unchanged. The added
15 steps preserve its 15 selected tetrahedra and find a fourth, disjoint
five-facet nerve on ten new label vertices. Independent replay checks
all 63 host vertices, 1,890 facets, all 780 exposed edges of the selected
40 vertices, the four pairwise-singleton facet nerves, and every actual
source incidence. The rational extension rule and polarity of the
[30-line proof](../c6-noncyclic-exact-dimension4/README.md) give a genuine
four-dimensional support realization for this larger panel; the 660
observed edges exceed the planar graph bound 114, ruling out d≤3.

The [Euler transition classifier](../c6-euler-quadruples/README.md) gives
cyclic minimum six as before: the high-load graph now has four all-even
components, so the two ends of any cyclic-five order cannot cover them.
Its cyclic-six construction applies. Thus the gap persists on a strict
extension of the original source panel. No unbounded replication theorem
or arbitrary-input upper bound is claimed.

Replay: python -B check.py | diff - CHECK.txt. SEW.txt is the frozen
existence witness; the checker does not repeat the randomized search.
