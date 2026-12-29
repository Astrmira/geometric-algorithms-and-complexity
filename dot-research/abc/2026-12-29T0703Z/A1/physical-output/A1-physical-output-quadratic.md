# A1 | A quadratic physical-query output is genuinely necessary

This is a lower-bound companion for A1-physical-plane-exact-radius.md. Its near-quadratic algorithm labels every attainable first-divergence / later reunion / terminal tuple simultaneously. On a sparse planar-coordinate search graph there can actually be Θ(n²) such labels, all with **different** exact positive attained radii. Thus explicitly listing the whole table cannot in general be made subquadratic. This is an output-size statement, not a runtime lower bound for one fixed event. The graph is an arbitrary directed nearest-neighbor-policy graph on planar coordinates; its straight-line edges need not be noncrossing and global all-pairs navigation is not asserted. This distinction follows the A1 physical-query model.

**Construction.** For any integer h≥2 choose x_i=(h−i)/(h+1) and y_i=(h−i)/(h+1)^3 for i=0,...,h−1. All coordinates below are rational and have O(log h) bits. Define n=4h+2 planar stations, and m=5h directed arcs.

Horizontal decision chain:
    
    s_0=(0,110h),
    s_{i+1}=(x_i−1, 100h+10(h−i−1)),
    d_i    =(x_i+1, 100h+10(h−i−1)),
    s_i → s_{i+1}, d_i,                         0≤i<h.
    
No outgoing arcs from s_h. Every d_i points to the same r_0, described next.

Vertical decision chain:
    
    r_0=(10h+10,0),
    r_{j+1}=(10(h−j), y_j−1),
    t_j    =(10(h−j), y_j+1),
    r_j → r_{j+1}, t_j,                         0≤j<h.
    
No outgoing arcs from r_h or any t_j. Give every d_i,t_j a higher tie priority than each s_i,r_j, and resolve priorities within those two groups distinctly in any fixed order. The stations are pairwise distinct: horizontal chain steps have distinct y levels and two x choices; vertical steps have distinct x levels and two y choices. The families are disjoint by their y coordinates. Use start s_0 and nominal query q0=(0,0).

### Exact decision thresholds on the physical unit square

For every actual query (X,Y) in [0,1]^2, both candidate successors s_{i+1},d_i strictly improve on s_i in squared Euclidean distance: their y coordinate is smaller by ten, while the variation of their x-distance squares is bounded by a fixed constant. The y coordinates are all ≥100h. The two successors have identical y coordinate and x coordinates x_i−1, x_i+1, so d_i wins exactly when X≥x_i (the equality goes to detour by priority). At every d_i, r_0 strictly improves because r_0's x coordinate is only 10h+10 and its y coordinate zero. At r_j both successors strictly improve: x decreases by ten (remaining at least ten), while y-distance squares vary by at most a fixed constant. The terminal t_j wins precisely when Y≥y_j. This is valid under either stopping policy, because every selected advancing action is strictly improving in this square. All statements use actual 2D query distances with one shared (X,Y).

At q0 we follow the entire nominal s-chain to s_h. With x_−1=y_−1=1, each open rectangle

    (x_i,x_{i−1}) × (y_j,y_{j−1})

has a distinct label: first differing action at s_i, no subsequent reunion with the nominal path, and terminal t_j. Indeed prior thresholds in each descending list are higher, so the actual path is exactly
    
    s_0,...,s_i,d_i,r_0,...,r_j,t_j.
    
The same label holds at its lower-left corner (x_i,y_j). Priority resolves both boundary comparisons in favor of detour/terminal; no earlier threshold equals them. This proves that there are at least h² labels even with m=O(n) and just rational two-coordinate queries.

### Different minima, not just different names

For the label (s_i,no reunion,t_j) to occur for **any** q in the full plane, not only in the unit square, it is necessary that X≥x_i and Y≥y_j. The respective directed actions to d_i and to t_j must beat their paired choices; the affine differences of squared scores are horizontal and vertical comparisons with exactly these thresholds. Thus no outside-square query lowers the squared distance below x_i²+y_j². The corner attains it, as just proved. All h² radii are distinct. Within an i the y_j² differ. Between successive positive x_i² the spacing is at least 3/(h+1)², whereas the entire range of y_j² has width less than 1/(h+1)^4. These intervals are disjoint for every h≥2.

With h proportional to n, an explicitly reported table of every tuple and its exact radius therefore has Ω(n²) rows (even Ω(n²) different numeric radii). The previous O((n+m)² log(n+m)) overlay algorithm is within a logarithmic factor of this output bound on the sparse class, if it is asked to produce the explicit table. It **does not** rule out a faster single-event oracle or a compressed representation (this example itself has a very simple compressed grid).

**Independent exact replay.** Scale all coordinates by 2(h+1)^3 to integers. The script simulates the actual greedy policies at every one of the h² lower-left corners and an interior rational query in its rectangle. It verifies the complete actual path against the closed-form prediction, checks exact squared radii and distinct sites, and checks the nominal walk. For h=2,3,4,8,16,32,64 (largest n=258), 5,469 label/radius rows are distinct, 10,938 corner walks and 10,938 interior walks pass across the two tie policies. These are formula controls, not an empirical lower-bound extrapolation.