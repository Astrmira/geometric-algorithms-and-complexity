# Complete integer J-cover when the F-order has height at most two

Use the actual stage-injective zero-sum score stock P with the notation of F_series_ordinary_chain_full_J_cover_final. The F_0 order is strict a increasing and c decreasing (complementary to ordinary role 0). The assertion here concerns F-height≤2, equivalently ordinary role-0 width≤2, **not** the previously proved ordinary role-0 height≤2 case.

For nonempty P, let x be its unique minimum-a root and y its unique maximum-c root. Since a_x≤a_y and c_x≤c_y, d_y≤d_x. The role-1 arc g0=(c_y,d_y) and role-2 arc h0=(d_x,a_x) are true critical loops: at the largest role-1 input c=c_y the rectangular rank is one upon first inclusion of y at output d_y, and at the smallest role-2 output a=a_x the analogous first inclusion is x. Thus these are positive mixed differences of the actual unit height tables.

Their pair is compatible because d_y≤d_x. Its J rectangle includes the entire P: the lower witness y satisfies a_y≥a_x, c_y=max c_P, d_y≥d_y; the upper witness x satisfies a_x=min a_P, c_x≤c_y, d_x≤d_x. More explicitly the candidate maximum c for g0/h0 equals c_y, and candidate minimum a equals a_x. Denote this universal eligible pair by b0.

The F-minimal roots form an F-antichain, hence an ordinary role-0 chain (any distinct pair is comparable in one of the two orders). Assign all of them to b0. If the F-height is at most two, the nonminimal roots also form an F-antichain: any comparison between two of them could be preceded by a predecessor of the smaller one, making height at least three. Every nonminimal root z has a strict F predecessor. Apply the local northwest-corner supply theorem to U={z}, k=1: z has at least two eligible actual J pairs. Give it any pair other than b0. Multiple nonminimal roots assigned the same such pair form a subchain of the whole nonminimal ordinary chain, so no assignment conflict occurs. The minimum-antichain roots are all in b0 and no nonminimal root uses it. This is a full actual integer eligible chain cover. Summing bucket heights gives J≥|P| and V≥|P|. The empty stock satisfies both vacuously.

The theorem applies to any rotation. It needs no additional graph matching or fractional rounding.

## Finite height-three inquiry (not a theorem)

The attached native.js performs deterministic random exact integer controls for the possible extension to F-height three, explicitly keeping **all F minima** in the universal bucket b0. It computes all unit critical tables and true J rectangles, then backtracks colors for the rank-two middle roots; each rank-three root must have a nonbase color unused among its F-predecessors. The middle and top rank layers themselves are ordinary chains, so this is an exact decision procedure for the specified fixed-minima coloring on each stock. No finite sample can establish general height-three closure.

Of 200,000 generated actual stage-injective stocks, 54,054 have F-height three. Exact backtracking found a coloring in all these cases, 195,328 nodes. A second statistic checks the subcase of a top root whose list has exactly three pairs including universal b0: 7,841 such roots; none had two middle predecessors each forced to opposite distinct unique nonbase colors (the simplest abstract diamond obstruction). Native output records this precisely. These are observations only.

The F-height≤2 theorem above is fully proved independently of the height-three experiment.
