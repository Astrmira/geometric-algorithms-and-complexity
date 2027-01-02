
# A closed two-turn obstruction to unrestricted periodic angular lift

**Negative result.** Ordinary common-(1,1,d) half-window assumptions do not imply even a periodic angular lift with *all cut bounds removed*. Actual general-position eight- and ten-point stocks with K=5 and K=6 respectively require minimum real periods 11/2 and 13/2. This falsifies the conjecture that dropping the incompatible directional cut bounds might restore a period-K angular potential. It does not violate the original word-count/cardinality inequality. One supplied directional rank bound on each stock is slack by one, which is allowed in the original rank-at-most table; no assertion about the subclass of all-tight tables is made.

## 1. General unrestricted period criterion

Use an increasing-angle scalar potential X_p(theta) for each physical point p, nondecreasing between actual directed edge-angle events, with increment T per complete turn. At each actual event p->q it must increase by at least one from p to q. This is just the edge/monotonicity part of the periodic lift; impose no directional upper/lower cut bounds. Real T and real potentials are allowed in the negative test.

Choose a cut not at an edge angle. Form the complete-turn matrix W_{pq}, the maximum length of a directed increasing-angle walk from p to q during one full turn. A walk may wait; W_{pp}>=0. An unreachable entry has value minus infinity. General position ensures no two incident edges have the same direction, so a sequential sweep of nonincident tied events is exact. W is obtained by one max-plus edge scan per initial p.

For any cyclic list p_0,p_1,...,p_s=p_0 with finite W-entries, concatenating the realizing walks in successive periods requires
`sT >= sum_{i=0}^{s-1} W[p_i,p_{i+1}]`.
In particular any actual closed increasing-angle walk over s turns containing L edges forces T>=L/s, regardless of directional cut bounds.

Conversely if all these inequalities hold, the weighted directed graph with edge weights W_{pq}-T has no strictly positive directed cycle. Adding a zero-weight super-source and taking the maximum-weight paths gives finite starting potentials y_p satisfying y_q >= y_p+W_{pq}-T. In each angular turn, scan all events from y, propagating the maximum feasible lower values; the final values are at most y+T componentwise. Raise them at the cut (which has no event) to y+T, thus joining consecutive turns monotonically. Repeat with the period translation. This constructs an unrestricted potential of any real T satisfying the cycle condition. Therefore the minimum period is exactly the maximum mean W-weight of a circuit. Only simple directed circuits of length at most n need be considered, because a repeated vertex splits the circuit and its mean is a weighted average of its pieces. This criterion does not imply the directional cut constraints of the full lift.

## 2. Two explicit physical counterexamples

Both use finite slope boundaries l=-4 and h=7/2. The original six sectors are L+,M+,H+,L-,M-,H-, with lower/upper ordinary slopes outside l,h and M between. The three adjacent bounded-sector windows L+ M+ H+, H+ L- M-, M- H- L+ have respective lengths bounded by A,a,b; L+,H+,M- alone have lengths bounded by 1,1,d. The original convex-size bound is K=A+a+b-d-2. We use strict slopes and no pair slope equals l or h; all coordinates below are actual integers.

### Eight points (A=2,a=b=4,d=3,K=5)

In zero-based x-order:

    (2557,2150) (3270,9720) (4277,7830) (4658,9189)
    (5539,2989) (7517,8759) (8142,6624) (9339,3381)

The six actual scan ranks are (2,3,4;1,1,3); thus all six required inequalities hold. Among all 255 nonempty subsets, the convex-position counts at sizes one through eight are (8,28,56,44,10,0,0,0); in particular chi=5=K. They are verified by exact integer hulls rather than by inferred lift values.

The following two directed walks concatenate over two full turns with cut at the downward vertical ray:

    0 -> 4 -> 6 -> 5 -> 3 -> 2
    2 -> 4 -> 7 -> 6 -> 3 -> 1 -> 0

Within each turn, the first two edges are forward (increasing x), the remaining edges reverse. In each half-turn the numerical slopes are strictly increasing. The first turn's forward slopes are 839/2982, 3635/2603 and its reverse slopes are -2135/625, -430/2859, 1359/381. The second turn's forward slopes are -4841/1262, 392/3800; its reverse slopes are -3243/1197, -2565/3484, -531/1388, 7570/713. These are directed edge events in chronological angular order since the reverse half-turn follows the forward one at the upward vertical ray.

The closed actual walk has 5+6=11 edges over two turns, so any unrestricted periodic potential requires T>=11/2>5. In fact equality T=11/2 is feasible without cuts. The replay computes the exact matrix W, verifies maximum mean 11/2 by the simple-circuit length bound, and separately exhibits a scaled period upper certificate D=(1,0,0,0,0,0,0,0): for every entry, D_q >= D_p+2W_{pq}-11.

### Ten points (A=3,a=b=4,d=3,K=6)

    (1629,2863) (2557,2150) (3270,9720) (4277,7830)
    (4473,6160) (4658,9189) (5615,3583) (7517,8759)
    (8142,6624) (9339,3381)

The exact rank tuple is (3,3,4;1,1,3). The convex-position counts over sizes one through ten are (10,45,120,136,63,10,0,0,0,0), again chi=K=6. The two-turn closed actual walk is

    0 -> 1 -> 6 -> 8 -> 7 -> 5 -> 3
    3 -> 4 -> 6 -> 9 -> 8 -> 5 -> 2 -> 0

First turn forward slopes: -713/928, 1433/3058, 3041/2527; reverse: -2135/625, -430/2859, 1359/381. Second turn forward: -1670/196, -2577/1142, -202/3724; reverse: -3243/1197, -2565/3484, -531/1388, 6857/1641. These increase strictly within each directed half-turn. Thus 6+7=13 edges over two turns require T>=13/2>6. Again equality is the exact unrestricted minimum, with scaled upper potential D=(1,1,0,0,0,0,0,0,0,0), satisfying D_q >= D_p+2W_{pq}-13 in the native exact matrix.

## 3. Consequences and limits

The basic problem is actual multi-turn holonomy, not merely incompatible initial alignment of the three observation cuts. One cannot prove the original common-(1,1,d) bound by first assuming its half-window hypotheses guarantee some period-K potential and then adjusting cut positions. The closed-walk obstruction already survives after removing every cut bound, even allowing real-valued potentials, and after all relevant polygon sizes are verified exactly. For integer lifts the two stocks need periods at least 6 and 7 respectively.

Both original tables have a=4 while the actual second rank is 3; this is a **legal slack rank bound**, not an all-tight witness. The unrestricted period conjecture restricted to all-tight tuples is not disproved here. The eight points are below the original canonical word count (A=2,d=3 gives capacity 11), and the ten-point stock is below its canonical word count (A=3,d=3 gives capacity 24). The packet is strictly a negative result about the previously proposed method. It makes no claim that the original Erdős–Szekeres or common half-window cardinality assertions are false.

## 4. Exact replay

The standalone replay (node replay.js) checks general position, no boundary-parallel connecting edge, six actual angular scans, every nonempty subset by the strict integer monotone chain hull, all directions of each closed walk, the exact whole-turn matrix and maximum mean, and separately the scaled potential proving the reported real period is attainable without cuts. All 1,278 nonempty subsets of the two stocks are checked, and all arithmetic in geometric decisions is integer exact.
