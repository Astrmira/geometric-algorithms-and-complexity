# C7: one-site exchange realizes 552 strict triples

From the 550 layout (sites.json, integer coordinates over D), add
(8,12,2)/100 to site 30, changing no other point. Keep 549 prior
labels, omitting (3,30,57), and add (30,57,84), (30,57,112),
(30,57,113). These 552 balls are simultaneous. This is a lower
bound, not a claim that the omitted triple is impossible or an
upper bound over all layouts.

Use integer coordinates P in units of 1/(100D). Each POS.jsonl
record [T,[x,y,z,n]] represents center (x,y,z)/n in these units.
The squared radius is the midpoint between the largest inner and
smallest outer squared distances. All 74,520 signs are strict;
verify.py directly tests squared distances, independently of the
center construction. Given the old FAST.jsonl as argument:

    python3 -B verify.py ../geo-c7-550-full-both-0735/FAST.jsonl
    node check.cjs sites.json ../geo-c7-550-full-both-0735/FAST.jsonl | diff - POS.jsonl

The second command regenerates the centers by rational clipping.
The old file supplies only the requested labels, not their new
feasibility. The search used reduced traces to identify the common
mover in three absent labels, sampled motions toward admissible
balls, reoptimized neighboring witnesses and simplified the move.
