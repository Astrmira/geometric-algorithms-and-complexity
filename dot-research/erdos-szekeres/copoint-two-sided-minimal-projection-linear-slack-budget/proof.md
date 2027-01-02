# Global maximum-chain preservation and linear projection slack in a minimal counterexample

## Scope and notation

Let S be a finite pair-consistent three-order stock, n roots, genuine critical arc sizes g0,g1,g2, and J the number of double-sided counted boxes. Projection slack is sigma=J−(g0+g1+g2−2). Suppose S is a smallest stock in a hereditary class failing J≥n. Then J=n−1 and J(S−x)=J(S) for every root x, by cumulative monotonicity and minimality. This note derives a necessary quantitative lower bound on sigma, not a proof of the general conjecture.

## 1. Whole-height preservation through a maximum-chain bucket

The following argument was independently observed in the project's C4 strand. Fix role r and any full longest ordinary chain of length g_r, with first root p and last root x. Choose a preceding role arc h active at p and a following role arc k active at x. In role-r stage names a,c,d, their endpoints can be written h=(E,A), k=(C,D). We have A≤a_p≤a_x and C≥c_x≥c_p. Along the ordinary chain the remaining stage decreases (pair consistency), so D≤d_x≤d_p≤E. In particular the fixed pair overlaps in d.

In the exact two-sided bucket formula with full-stock witnesses, root x qualifies as source candidate (a_x≥A,d_x≥D), giving c_X≥c_x. Root p qualifies as target candidate (c_p≤C,d_p≤E), giving a_Y≤a_p. Thus the fixed pair's role-r rectangle thresholds s=max(A,a_Y), t=min(C,c_X) admit the entire chosen maximum chain. Its contribution is exactly g_r, since no restriction can exceed the full maximum height.

If removing any root v lowers the full role-r height, replace only role-r's critical bank by that of S−v, leaving both fixed partner banks and all original source/target witness sets unchanged. The selected bucket has unchanged thresholds and loses at least one unit because its new rank cannot exceed the smaller full height. All other buckets cannot increase. Then replace the two remaining banks, and the witness sets, by the substock data; cumulative and witness monotonicity preserve this loss. Consequently any deletion that lowers any g_r necessarily lowers J. This holds for arbitrary pair-consistent stocks, not just minimal counterexamples.

In a smallest counterexample, every single deletion therefore preserves all three heights.

## 2. Two vertex-disjoint maximum chains

In each role construct the usual maximum-chain layered DAG: define end rank E(x) and start rank F(x) as maximum ordinary chain lengths ending and starting at x. Keep roots with E(x)+F(x)=g_r+1, put them at layer E(x), and direct an edge from x to y if they are ordinarily increasing and E(y)=E(x)+1. Add source adjacent to layer 1 and sink from layer g_r. Every length-g_r ordinary chain appears as a directed source-to-sink path here, and every such directed path is a length-g_r chain. To justify the first statement, the j-th root of a maximum chain has E=j,F=g_r−j+1; any larger end or start rank could be concatenated with the existing other tail to contradict maximality.

If single-root deletion always preserves the height, no one root can meet every such path; otherwise its deletion would destroy all maximum chains. By the directed vertex-disjoint Menger theorem (or unit vertex-capacity max-flow/min-cut in the split DAG), there are two vertex-disjoint source-to-sink paths after excluding the common artificial terminals. Thus each role admits two disjoint genuine maximum chains of g_r roots.

## 3. Cross-role intersection budget

A chain of one role and a chain of a distinct role share at most one root because two distinct common roots would be ordinarily comparable in both roles, violating pair-consistency. Select any two disjoint maximum chains per role, six chains in total. Their total membership count is 2Σg_r; the only possible pairwise intersections are the 12 unordered pairs of chains from different roles, each of size at most one. The first two terms of inclusion-exclusion give
    n ≥ |union of six chains| ≥ 2(g0+g1+g2)−12.
For a smallest counterexample, J=n−1=Σg_r−2+sigma implies Σg_r=n+1−sigma. Substitution gives
    n ≤ 10+2 sigma,   equivalently sigma ≥ (n−10)/2.
This is a linear lower bound on projection slack in any smallest counterexample. Together with projection-tight closure, every such counter has sigma≥1; in particular sigma one needs n≤12.

A stronger membership bookkeeping description in the sigma-one case follows. Here Σg=n, hence the selected six chains have total membership 2n. Let t_j count roots belonging to exactly j of these chains for j=0,1,2,3 (same-role disjointness prevents greater membership). Then t_3=t_1+2t_0. The total cross-role pair intersections P=t_2+3t_3 is at most 12 and equals n+t_1+3t_0. Thus t_1+3t_0≤12−n. At n=12 all roots belong to exactly two chains and all 12 possible cross-role chain pairs intersect once; at n=11 no omitted root and at most one singleton membership (matched by one triple membership). These are necessary combinatorial structures only.

## Replay

Run node check.js. It independently enumerates actual global maximum chains and genuine arc banks, checks a full-height two-sided fixed bucket for every tested role, verifies the mixed-bank and genuine J drop whenever single deletion lowers a height, and checks existence of two disjoint maximum chains and their cross-role intersection budget for every height-preserved role / stock. Both actual and abstract pair-consistent stocks are included. The six-root fully J-redundant fixture from the earlier support packet has g=(2,2,2), J=7 and disjoint longest-chain pairs in all roles; it has surplus and is not a smallest counterexample.

This proof neither assumes a universal single-deletion J drop (false) nor uses unproved scalar-count statements. The numerical bound is conditional on smallest-counterexample minimality; it does not require arbitrary stocks to have large projection slack.
