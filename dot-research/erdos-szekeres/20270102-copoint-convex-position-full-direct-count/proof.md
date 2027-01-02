# Full direct degree-volume lower bound for convex-position score stocks

In the additive unit three-role planar score model, if every root is a vertex of the convex hull of the score points in their plane a+c+d=0, then

    V(S) >= |S|.

This proves the complete original direct count for the geometric convex-position subclass, with no restriction on cardinality or coincidence of stage-extremal labels. It is NOT an unrestricted planar Erdős–Szekeres proof. The exceptional six-arc regime below uses the already established actual all-stocks minimum ordinary height<=2 theorem; the other regime is independent.

Role0 increases (a,c), role1 (c,d), role2 (d,a). All stage values are distinct for different roots; any pair of roots is ordinary comparable in exactly one of these roles. The positive degree body consists of simultaneous ordinary chain ranks at actual sum-zero cuts.

## 1. Six genuine convex boundary arcs, including empty edge runs

For n>=3 the roots form a strictly convex polygon in (a,c) coordinates; three convex-hull vertices cannot be collinear. Traverse its boundary CLOCKWISE. Every closed-polygon edge direction turns once around the direction circle, and no edge has zero a,c,d increment due to stage distinctness. The three direction lines da=0, dc=0, dd=0 partition directions into the following six open cones in clockwise cyclic order:

    (++-), (+--), (+-+), (--+), (-++), (-+-).

The corresponding traversed edge runs are, in this order, ordinary0 forward, ordinary1 backward, ordinary2 forward, ordinary0 backward, ordinary1 forward, ordinary2 backward. Each is a single contiguous cyclic edge run, possibly empty: strict convexity gives a monotonically turning boundary direction. The transitions from a negative to a positive increment for a stage occur at that stage's unique minimum vertex, and positive to negative transitions at its unique maximum vertex. Positive/negative edge runs both exist for any nonconstant stage on a closed polygon. If the turn skips a cone, its two adjacent transitions are at the same polygon vertex, and the corresponding arc has ZERO edges (one vertex). This handles multiple distinct stages attaining extrema at one root; no six-distinct-extrema assumption is made.

Define P_r to be the forward-sector ordinary chain from the globally smallest input-stage root of role r to its globally largest output-stage root. Define Q_r to be the opposite-sector ordinary chain, traversing its polygon arc in REVERSE, from the globally smallest output-stage root to its globally largest input-stage root. Written explicitly:

    P0: min a -> max c; Q0: min c -> max a;
    P1: min c -> max d; Q1: min d -> max c;
    P2: min d -> max a; Q2: min a -> max d.

The clockwise edge runs are P0, reversed Q1, P2, reversed Q0, P1, reversed Q2. Let e_r,f_r be the respective numbers of edges of P_r,Q_r. Their lengths in roots are e_r+1,f_r+1. Each nonempty chain is ordinary strictly increasing in its own pair, because every one of its edges has the required strict pair increment. A zero-edge run is a valid singleton chain. All n polygon edges appear in exactly one of these six runs, so

    n = sum_r (e_r+f_r).

## 2. Actual adjacent Q pair compatibility, including third-role positivity

For roles0 and1 the shared stage is c. Q0's last output is c(max a); Q1's first input is c(min d). Along actual P2 from min d to max a, d and a increase and therefore c decreases (or the endpoints coincide for an empty arc). Hence c(max a)<=c(min d). The two Q chains have compatible shared-stage order. Cyclic reflection proves Q1/Q2 and Q2/Q0 similarly: P0 decreases d and P1 decreases a.

For completeness, shared-stage order gives true positive pair-degree cells with the third degree at least one. Let a requested role0 chain have smallest input A and greatest output C, and a role1 chain have smallest input C' and greatest output D, with C<=C'. Choose any c in [C,C'] and set

    a=min(A,-c-D),   d=-a-c.

Both chains are eligible: a<=A,c>=C,c<=C',d>=D. If a=A, the first root of role0 has a=A,c_x<=c, hence d_x=-a-c_x>=d and it witnesses role2 positivity. If a=-c-D, then d=D, and the last root of role1 has d=D,c_y>=c, hence a_y=-d-c_y<=a and it witnesses role2 positivity. This includes the boundary equality case and requires no strict slack between the shared stages. Rotating roles proves the other adjacent pair cases. Thus the full Q chain pairs and every shorter pair degree give actual 2D rectangles, with the other coordinate fixed to degree one.

Similarly each ordinary single chain of length g has an axis degree cell with other coordinates one: choose the cut using its smallest input and greatest output; the first root witnesses preceding-role positivity and the last root following-role positivity, by the actual sum-zero inequalities. This is also valid for a singleton.

## 3. At least two nonzero Q edge runs

Put q_r=f_r+1. The union of the three true positive Q pair rectangles at complementary degree one has exactly

    sum_{r<s} q_r q_s - sum_r q_r + 1

integer cells by inclusion-exclusion (the pairwise intersections are axes and the common intersection is the positive base cell). The full axis in role r has length g_r >= max(e_r,f_r)+1 by the genuine P_r,Q_r chains. Each of its g_r-q_r beyond-rectangle axis cells is new and these additional portions of axes are disjoint. Therefore

    V(S) >= 1 + sum_r max(e_r,f_r) + sum_{r<s} f_r f_s.

If at least two f_r are positive, for example f0,f1>=1, then

    1 + f0*f1 - f0 - f1 = (f0-1)(f1-1) >=0,
    f2*(f0+f1-1)>=0.

Adding gives 1+sum pair products of f >= sum f >= sum min(e_r,f_r). The displayed volume lower bound is at least sum max(e,f)+sum min(e,f)=n. This proves the asserted theorem in this regime, with all extrema coincidences already covered by zero edge runs.

## 4. At most one nonzero Q run: two-chain core and additional axes

If exactly one Q edge run is nonempty, cyclically rename it Q0; if all are empty choose Q0 arbitrarily. Thus f1=f2=0, implying the actual extrema min d = max c (Q1 has no edge), and min a = max d (Q2 has no edge). Let X be the union of the roots on P0 and Q0, both ordinary0 chains, allowing either one to be a singleton. Every endpoint of the remaining P1 and P2 arcs is in X:
- P1 has start min c (on Q0) and end max d=min a (on P0);
- P2 has start min d=max c (on P0) and end max a (on Q0).
Any further coincidences cause only empty arcs or shared vertices; none creates an uncovered endpoint. Since the six polygon edge runs partition the hull, and different nonempty edge runs share only boundary endpoints, S minus X consists exactly of the internal roots of the remaining P1 and P2 arcs, disjointly. Hence

    |S minus X| = max(e1-1,0) + max(e2-1,0).

An ordinary1 or ordinary2 chain in X contains at most one root from either ordinary0 chain, since a distinct pair of roots cannot be ordinary comparable in two roles. Thus g1(X),g2(X)<=2, even if P0 and Q0 share a root. The previously established full actual minimum-height<=2 theorem gives V(X)>=|X| (not merely a same-pattern estimate; this is exactly its general-stock hypothesis).

The full stock contains P1 and P2 chains of lengths e1+1 and e2+1 respectively, so its axis degree cells in roles1,2 have at least these lengths, both other degrees one, by the endpoint argument of Section 2. Starting strictly beyond the corresponding old global axes of X, these add at least max(e1-1,0)+max(e2-1,0) distinct new cells; they are mutually disjoint because positive cells on different axes intersect only at (1,1,1), which belongs to X. Consequently

    V(S) >= V(X) + |S minus X| >= |S|.

This also treats the case in which all Q runs are empty. There is no assumption of distinct extrema labels beyond distinct scores in each individual stage. For n=1 the base cell suffices; for n=2 the two roots are ordinary comparable in exactly one role, giving the length-two axis with other roles one. These small cases need no polygon decomposition.

Combining all regimes proves the stated convex-position result.

## Replay and dependency

The existing actual full minimum-height<=2 theorem (independently proved and replayed before this packet) is used only for the two-ordinary-chain core of Section 4. check.js independently computes convex hulls of integer score stocks, traverses clockwise, verifies the actual six sector runs and their endpoint coincidences, verifies every monotone chain and every positive Q-pair degree cell in the real cut body, counts the actual additional axes and full volumes. Controls include random integer hulls of many shapes as well as both orientations of parabola stocks, not only circle samples. The count below for X is also checked directly in all tested cases. The proof holds for all actual convex-position stocks of arbitrary size and is separate from the general nonconvex problem.
