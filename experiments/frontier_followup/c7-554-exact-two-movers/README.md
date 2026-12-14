# C7: two-site exchange realizes 554 strict triples

From the 550 layout (sites.json, integer coordinates over D), add
(8,12,2)/100 to site 30 and (1438,651,71)/10000 to site 33, changing no other point. Keep 548 prior
labels, omitting (3,30,57) and (6,33,60), and add (30,57,84), (30,57,112),
(30,57,113), (33,60,87), (33,60,115), (33,60,116). These 554 balls are simultaneous. This is a lower
bound, not a claim that either omitted triple is impossible or an
upper bound over all layouts.

Use integer coordinates P in units of 1/(10000D). Each POS.jsonl
record [T,[x,y,z,n]] represents center (x,y,z)/n in these units.
The squared radius is the midpoint between the largest inner and
smallest outer squared distances. All 74,790 signs are strict;
verify.py directly tests squared distances, independently of the
center construction. Given the old FAST.jsonl as argument:

    python3 -B verify.py ../geo-c7-550-full-both-0735/FAST.jsonl
    node check.cjs sites.json ../geo-c7-550-full-both-0735/FAST.jsonl | diff - POS.jsonl

The second command regenerates the centers by rational clipping.
The old file supplies only the requested labels, not their new
feasibility. The search used reduced traces to identify two common
movers in six absent labels, sampled motions toward admissible
balls, reoptimized neighboring witnesses and simplified the move.
