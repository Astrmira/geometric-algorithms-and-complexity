# Axis-stable orientation schemes and robust positional F-tree conditions

This extends the proved marginal ray F-tree theorem beyond the six lexicographic priorities. It is still a necessary condition for a hypothetical least counterexample, not a proof that none exists.

## 1. Arbitrary axis-stable role choices

On the actual positive degree body D(S), assign each degree cell t a selected role r(t). Call the assignment axis-stable if

    r(u)=r(t) whenever u=t+k e_{r(t)} belongs to D(S), k>=0.

Equivalently each chosen cell forces all later cells along its chosen positive axis to have the same role. Positions j(t) in the selected ordinary chain of length t_{r(t)} may be chosen completely independently.

For any selected subfamily J, consider its complete rays from each t through the full role height in the old canonical rectangle for its other two degrees. These rays are actual degree cells. If two rays share a cell, axis stability forces their axes to have the same role, so in fact they lie on the same coordinate line. Thus the union R is a disjoint union of full suffixes on coordinate lines, each represented by the least selected cell along its ray. This is precisely the property the marginal height proof needs. It does not require the selected positions to agree along overlapping rays.

Form the graph of real F_r edges in each selected C(t,r(t),j(t)), on the union U of these groups, and let its connected components be U_i. At every disjoint lowest suffix, the true middle-height equality and cross-component sum of ordinary heights prove that deleting component U_i alone loses at least that component's middle height in distinct top-ray cells. Summing over disjoint rays and individual component deletions gives sum_i[V(S)-V(S minus U_i)]>=|R|>=|J| as before. In a least-cardinality counterexample every proper component loses at most |U_i|-1, yielding graphic union rank>=|J|. If the sole component equals S, rank=n-1>=|J| directly. The independent-edge transversal theorem therefore supplies a genuine F_r spanning tree for the full cell family, for EVERY axis-stable assignment and every independent choice of positions.

A useful large class of axis-stable assignments chooses the coordinate maximizing f_r(t_r), for arbitrary nondecreasing single-coordinate real functions f_r and a fixed deterministic tie priority. Increasing the selected coordinate can only raise its score, and all other scores are unchanged, hence it remains selected. This includes all prior lex rules, maximum-degree rules, weighted-degree rules and fixed rank-threshold priorities. Arbitrary cell-by-cell role choices are NOT covered. In particular even if the available-role sets are upward closed, two minimal incomparable cells may force different axes into a shared upper corner; one cannot generally partition such a skew domain by arbitrary allowed rays.

## 2. Robust crossing and projection conditions using true F edges

Fix an axis-stable assignment and any partition of the actual roots into b nonempty blocks. For each cell t choose a position minimizing whether its selected support has an actual F_{r(t)} edge crossing between blocks. This is a 0/1 objective, evaluated on genuine comparable pairs, not on the diameter of the whole support set. The resulting spanning tree in a least counterexample must contain at least b-1 edges crossing blocks. Thus the number of cells for which EVERY available position contains a crossing F edge is at least b-1. The same choice-of-positions argument with cost equal to the largest absolute projection difference over actual F edges of that support group yields

    sum_t min_j max_{xy genuine F edge in C(t,r(t),j)}
                     |ell(x)-ell(y)|
      >= max_S ell - min_S ell

for every real linear projection ell. All support groups have such an edge in a least counterexample by the prior per-cell non-chain theorem. These are exact necessary conditions, no universal violation is claimed.

For one stage-coordinate gap, the two blocks are the roots before and after that gap. Any ordinary chain in any role is strictly monotone in EVERY stage: the two increasing coordinates grow, and their negative sum decreases. Orient the chain order to make the selected stage increase. If the old canonical rectangle's ordinary chain height on the lower side is less than p=t_r, take the position just above that height; every true p-chain's root there lies on the upper side. If the upper side's height is less than p, reverse the argument. Consequently a cell that unavoidably crosses that gap in every position must have a true p-chain in BOTH sides of the old rectangle. This observation alone (the base slot always exists) is not a contradiction.

## Replay

check.js generates many actual integer stocks, assigns roles by independent randomly generated nondecreasing coordinate score sequences and fixed priorities, picks positions independently and tests arbitrary and full selected cell families. It verifies disjointness of actual rays, exact support middle heights, ordinary height additivity across actual F-edge components, EACH forced top cell's loss under that individual component deletion, and total marginal bound. The spanning-tree conclusion remains conditional on a hypothetical minimal counterexample and is not imposed on actual controls.
