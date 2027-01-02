# Exact count when the three disjoint extreme lines exhaust J

## Theorem

For a nonempty stage-generic pair-consistent three-order stock, let E_r be the unit critical arc bank for role r (input stage r, output stage r+1), g_r=|E_r|, and J the counted two-sided critical triples (all cyclic overlaps and both actual root witnesses). Put sigma=J−Σg_r+2. Define I_r to be the loop at the global largest input coordinate of role r, and O_r the loop at its global smallest output coordinate. They coincide exactly when that role has a universal loop.

If **no role has a universal loop and sigma=2**, then J≥n. More strongly the stock partitions into three actual ordinary chains, one per role, by its extreme-line active memberships. This is a pure order theorem; no additive score representation or Euclidean geometry is required. Combined with the earlier sigma≤1 count this closes the no-universal branch of sigma=2, not the remaining branches or the full count.

## 1. Three lines and root memberships

Both I_r and O_r exist: their roots are F_r-maximal, so their arcs are loops. For each r, every e∈E_r lies in a counted box with I_{r+1},O_{r−1} in the other two roles. For example r=0, p is the root with global maximal c (I1), q global minimal a (O2). Then d_p≤d_q by pair consistency, since the reverse strict inequality would make p larger in all stages. For any role0 arc (u,v), c_p≥v and a_q≤u. Root p is a lower-bound source witness and q an upper-bound target witness. (If p=q the same argument uses nonstrict inequalities.) Rotate to obtain the extreme lines
   L_r = E_r × {I_{r+1}} × {O_{r−1}},
where factors are placed in the role coordinates. When no I equals its same-role O, these three lines are pairwise disjoint: lines r and r+1 have the opposite anchored values O_{r−1}, I_{r−1} in their shared fixed coordinate. Their union has exactly Σg_r boxes. Under sigma=2 this is J itself.

An arc (u,v) is raw active at root x if x's input≤u and x's output≥v. Every role has a nonempty active set at any root because that root belongs to the rank rectangle at its own coordinates, giving rank≥1. Any choice of three active arcs yields a counted triple, with x a common source and target. Let
   X_r={x : I_{r+1} and O_{r−1} are both active at x}.
Since every raw triple lies in the union of the extreme lines, the three X_r cover all roots.

## 2. Extreme memberships are disjoint: use loop bank separation

Recall the proved loop separation: for p F_r-maximal and q F_{r+1}-maximal, p_{r+1}≤q_{r+1}. If not, F_r-maximality forces p_r>q_r, F_{r+1}-maximality forces p_{r+2}>q_{r+2}, contradicting pair consistency. In particular
   out(I_r) ≤ in(O_{r+1}).
Indeed I_r is the last element of the ordinary loop chain in bank r and O_{r+1} the first in the next bank.

Suppose root z belonged to X_r and X_{r+1}. Put t=r−1. Then O_r, I_{r+1}, O_t and I_t are active at z, with I_t≠O_t.

If role r had an active arc e other than O_r, the raw triple (e,I_{r+1},I_t), placed in roles (r,r+1,t), would lie on none of the three extreme lines. Line r requires O_t, line r+1 requires O_r, and line t requires O_{r+1}, which differs from I_{r+1}. Hence the only active role-r arc at z is O_r, so I_r is not active. The input of I_r is the global maximum, therefore its failure at z is exactly z_{r+1}<out(I_r).

Similarly if role r+1 had an active arc e other than I_{r+1}, the raw triple (O_r,e,O_t) lies on none: line r requires I_{r+1}, line r+1 requires I_t, line t requires I_r. Thus O_{r+1} is not active at z. Its output being the global minimum, this means z_{r+1}>in(O_{r+1}). The two strict inequalities contradict the loop separation above. Therefore the X_r are pairwise disjoint, including all boundary equalities in the anchors.

## 3. Each X_r is an actual ordinary-r chain

For any two roots x<y that form an ordinary increasing chain in role t, their active arc sets in either other role s are nested. This is because their two coordinates in role s are oppositely ordered (pair consistency), so one root dominates the other in the F_s order and the larger input/smaller output root has the contained active set. Pick any common active arc in each other role. At the crossing rectangle of role t, lower input x_t and upper output y_{t+1}, the genuine critical rank is at least two (the pair x<y itself) and equals the number of critical arcs with u≥x_t,v≤y_{t+1}. **Every** such arc, together with the two fixed common arcs, yields a counted box: y witnesses its lower corner, x its upper corner, and overlap follows from common activity at both roots. This applies equally to longer ordinary chains with common outer arcs.

Take any x,y∈X_r with ordinary comparison in a wrong role. First suppose t=r+1 and orient x<y in role t. Their fixed common arc in role r−1 can be O_{r−1}; select any common role-r arc (it exists by nesting). The crossing rectangle yields at least two distinct counted t-arcs with these partners. No such triple can lie on line t, because that line would require I_{r−1} instead of O_{r−1}. The other two lines give only the possibilities I_t (on line r) and O_t (on line r−1); the latter also requires the common role-r arc to equal I_r. Both must therefore occur. In this comparison orientation x's active role-r set is contained in y's (x has larger stage r and smaller stage r+1), so I_r is active at x. The presence of O_t in the crossing rank rectangle gives x_t≤in(O_t); its global minimal output means it is raw active already at x. Thus x∈X_{r−1}, contradicting disjointness.

The opposite wrong role t=r−1 is symmetric but we spell it out. Orient x<y in role t. Keep the common arc I_{r+1} in role r+1 and any common role-r arc. Line t is now excluded because it requires O_{r+1}. The two remaining lines can supply only O_t and I_t as the varying arc. The occurrence of I_t (on line r+1) requires common role-r arc O_r. Here y's active role-r set is contained in x's; hence O_r is active at y. The occurrence of I_t in the crossing rectangle gives out(I_t)≤y_{t+1}; its global maximal input means it is raw active at y. Thus y∈X_{r+1}, again contradicting disjointness.

Every distinct pair in X_r is therefore ordinarily comparable in role r. A finite pairwise comparable subset of this ordinary coordinate order is a chain, with |X_r|≤g_r. Summing the disjoint covering partition gives
   n=Σ|X_r|≤Σg_r=J.
This establishes the claim without minimal-counter assumptions, checking only no universal loop and exhaustion of the extreme lines (equivalently sigma=2).

## 4. Exact replay

Run node check.js. It enumerates all pair-consistent order stocks with normalized first order for n=2 through 6 by all second-order permutations and every topological ordering of the forced reverse comparisons in the third order. It also checks 4,000 bounded actual and abstract stocks. It reconstructs actual rank-table critical arcs and counts J by the two witness conditions, filters only the stated no-universal/exact-extreme-line assumptions, checks all root memberships are disjoint and cover, and verifies every within-class pair and maximal chain-size bound. This is an independent finite control; the proof applies at every n.
