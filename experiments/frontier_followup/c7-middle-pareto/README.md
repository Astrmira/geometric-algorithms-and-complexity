# C7: four and five simultaneous strictly realizable middle triples

Two arrangements of 135 distinct points preserve all original **324 endpoint
witness balls at their identical centers and radii**, and realize
four or five honest 123 triples, respectively. The complete totals are
**536/621 with four** and **533/621 with five**. These are two alternate
layouts, not interchangeable traces on one arrangement. The previous
540 total with two middle triples is still the larger total.

| Middle-site label | Four-target layout | Five-target layout |
|---:|---|---|
| 54 | (508079741,128910217,88521894) | (648725594,93717310,54930830) |
| 56 | (7347867893,−834950616,14997062) | (7366819157,−838673631,14407209) |
| 62 | (−132875160,2519197180,276810531) | (−168614873,2582749941,278901152) |
| 72 | (−1529212158,9062604355,244334656) | (−1487004367,9117927392,245271981) |
| 78 | unchanged original signed 536 location | (3625017184,−743498944,−35691367) |

Coordinates shown are numerators at denominator 2^28 in the 536
carrier units. All sites not listed stay in their original positions.
The four direct triples are (27,54,81), (29,56,83), (35,62,89), and
(45,72,99); the five-target layout additionally has (51,78,105).

For each index j in those lists, at the fixed own-slot center
(L_j,R_j,(1+L_j²−R_j²)/2), the maximum squared distance of the three
selected sites is strictly below the minimum squared distance of any
other site, all checked by exact integers. The radius squared between
those extrema witnesses the literal triple. This check is separate
from complete classification and excludes all endpoint sites.
The endpoint witness suite checks each original ball against all 135
points in both layouts. The new points were found by varying five
positions in their old-ball membership/avoidance regions; numerical
search and rounding tolerances are not used in any verification.

Exact replay in this directory (use the neighboring previously
published exact classifier; not the numerical discovery code):

```sh
node site4.cjs
node site5.cjs
node verify.cjs 4 ../c7-516-exact-layout/all-fast.cjs | diff - FAST4.jsonl
node verify.cjs 5 ../c7-516-exact-layout/all-fast.cjs | diff - FAST5.jsonl
python -B summary.py | diff - CHECK.txt
```

The exact classifier checks every positive center's strict squared
distance signs at all sites, 72,360 and 71,955 site checks across the
respective arrangements. Its negative labels are conclusions only
for the given arrangements. No maximum number of achievable 123
traces or global bound for C7 is claimed.
