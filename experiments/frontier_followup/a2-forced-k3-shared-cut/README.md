# A2: three exceptions already allow a forced two-live-prefix collision

There are exactly three exceptional middle sites for the existing tests on the 24-site rational grid with rows {−1,0,500} and columns
    −400, −399.5, 0, 2, 4, 40, 140, 180.
The exceptional columns are 0,2,4; both columns 40,140 are certified ordinary. The reduction's exact physical problem can force a collision on that free cut, with both prefix owners live, in **every optimum**. This establishes necessity of the collision distinction, not hardness or an algorithmic lower bound. It also shows that the unconditional k≤2 no-collision result cannot be increased to three.

Fix four physical edges and name two required ordered demands per edge. For the first demand below the source is the first endpoint; for the second demand it is the second endpoint:
    P1 (0,0) -- (−400,500):   targets (2,500),   (−400,0)
    S1 (0,0) -- (140,0):      targets (140,500), (40,0)
    P2 (2,0) -- (−399.5,500): targets (4,500),   (−399.5,0)
    S2 (2,0) -- (140,−1):     targets (140,500), (40,−1)

For each of the eight demands, assign price 1 to every other physical edge that pays it. Assign price 0 to all edges that never violate any of these prescriptions; prices are assigned simultaneously, not conditional on the solution. All four designated edges themselves cost zero and strictly pay both prescribed requirements. The union of the 216 zero-price edges pays every one of the 552 original ordered distinct pairs by literal exact strict squared distance, checked exhaustively in check.py. The checker itself is a complete finite arithmetic certificate, not an optimization-solver claim.

Thus the optimum is zero and the four edges are uniquely responsible for all eight demands in each optimum. The two local upper-right pairs at source 0 and 2 are genuine proper splits: their first retained target is (2,500) or (4,500), respectively, and their later retained target (140,500) survives the arithmetic horizon. Only the corresponding P pays the first selected target and only S pays the later selected target among zero-priced edges; there is no full payer and no discarded-quadrant sign witness. Each P must also own its ordinary upper site's downward nearest-axis demand, and each S owns the backward nearest demand at its distinct right-side ordinary row endpoint, both on the same cut (40,140). In the exact ownership construction, these are forced even though in general an incidental remote payment may be ignored.

Run python -B check.py | diff - RESULTS.txt. This is one finite exact fixed-price witness, not an arbitrary-plane certificate.
