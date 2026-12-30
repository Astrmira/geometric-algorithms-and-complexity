# A3 loss of imposing individual chord admissibility is at most sqrt(2)

## 1. Separate the two geometric sources of the plane length premium

In the strict convex Euclidean all-ordered navigation length problem, call chord ab admissible if for every ordered pair v,t on opposite open arcs cut by ab,
                   min(|at|,|bt|)<|vt|.
This is exactly the individual extensibility test in main chapter 19-length.tex, which shows a plane set of such chords can be completed to a plane navigable graph. In particular individually admissible chords never cross a forced nearest-neighbor edge. They may cross one another.

Write A for the least total cost of a navigable graph when every bought edge must be individually admissible, but crossings between bought edges are still allowed. With U,C,W0 as in R19CL, we prove the uniform separation
       U-W0 <= A-W0 <= sqrt(2) (U-W0),          A <= C.                  (1)
This isolates the price of removing chords that by themselves cannot participate in a plane completion. It does not impose simultaneous planarity and does not identify A and C. In fact the separate nine-site package demonstrates C-W0>1.4213(A-W0) with A=U; the two obstructions are genuinely distinct.

## 2. Strong single-edge replacement

Suppose ab fails admissibility, witnessed by v,t on opposite open arcs, with |vt|<=|at|,|bt|. Let p=vt intersect ab properly. By strict convexity no three sites are collinear, so the strict triangle inequalities give |vp|<|ap| and |vp|<|bp|. The open disk at p of radius min(|ap|,|bp|) lies in the open diameter-ab disk (its center's distance to the midpoint plus that radius equals |ab|/2). Hence v is strictly inside the diameter-ab disk, giving
                 |av|^2+|bv|^2 < |ab|^2.                             (2)

Also each of a and b can use v instead of the other endpoint on every row the other endpoint formerly served. Here is the argument from the main chapter's shortening operation, restated to specify the simultaneous row quantifier. For any target q in the open boundary arc from t to v through a, the segments bq and vt cross properly, or q=a in which case the crossing ab suffices. The strict crossing inequality gives |bq|+|vt|>|vq|+|bt|, so |vq|<|bq|. For targets in the other arc, interchange a and b to get |vq|<|aq|. Thus if b improved a's row to q, then v also improves it (in the first arc by transitivity, in the second directly). Likewise if a improved b's row, v improves it. For target v the replacement is direct; for target t the witness's weak inequality combined with the former strict improvement gives the required strict improvement. Endpoint target a or b is also dealt with by (2), and the row with its own source as target is not part of the model.

If either new chord av or bv is still inadmissible, apply this same replacement at its original marked endpoint only. Its helper length strictly decreases, and all rows currently served at that endpoint remain served. Because there are finitely many possible helpers, after at most n-1 distinct helpers an admissible one is found. We do this independently at the original a and b. If their final helpers are a',b' then
        |aa'|^2+|bb'|^2 <= |av|^2+|bv|^2 < |ab|^2.
In particular the total length of their two final edges is strictly less than sqrt(2)|ab|. If only one endpoint needed service from ab, use just its single directed replacement, of length strictly below |ab|. No simultaneous noncrossing assumption is made in this construction.

## 3. Apply to every residual purchase

Every forced edge is admissible: if ab crossed a forced uv, with u nearest to v, then |av|,|bv|>=|uv| and the ordered pair u,v would witness failure at ab. Also any forced edge itself cannot fail, since it must be present in a plane solution (e.g. a full Delaunay triangulation), and the main admissibility theorem excludes an individually failed edge from every plane completion.

Starting from an unrestricted optimum, remove the forced rows already paid by F. Assign every remaining ordered row to one particular improving incident residual purchase. Each original residual edge has at most two nonempty directed groups. If the original edge is admissible, retain it once. Otherwise replace each nonempty group by its corresponding final admissible spoke from Section 2. All assigned rows remain paid, and the total residual charge from this single old purchase is <=sqrt(2) times its length, including both marked endpoints. A replacement that is already forced costs nothing additional in the residual, and duplicate replacement edges only reduce the total cost. Put back F. This proves the upper bound in (1); the lower bounds are containments of admissible domains.

There is a finer per-edge statement, available without knowing whether the global unrestricted optimum is admissible: each failed purchase with two paid endpoints can be replaced by at most two admissible purchases whose **sum of squared lengths** is strictly smaller than the square of the old length, while covering every originally paid row at each endpoint. This is stronger than simply bounding each replacement length separately.

The proof uses the shortening geometry of the main chapter, not a new assertion of its correctness. The new contribution is the global sqrt(2) bound for A and the explicit joint squared contraction that gives it. No matching lower sharpness for the factor sqrt(2) is claimed.

## 4. Independent exact physical controls

The independent integer replay checks the main six-site stock, the nine-site crossing stock and 400 deterministic convex hulls of random integer planar stocks. It uses exact squared distances and determinants. For every failed chord and every valid ordered witness, it checks the physical proper crossing, strict squared contraction (2), and all actual source rows served by the original other endpoint. It also independently runs the directed shortening chains to admissible final spokes and checks their joint squared contraction and all original rows. Every admissible chord is checked against every nearest-forced edge for crossing compatibility.

All 402 stocks pass: 27,979 strict convex triple determinants, 12,419 chord tests, 169,116 ordered witness tests, 1,987 failed chords with 5,003 genuine geometric witnesses, 46,675 actual directed endpoint row-transfer checks, 613 additional strict shortening steps, 1,987 double-endpoint replacement controls and 60,338 forced-separation checks. The longest replayed post-first-witness directed chain has four helpers. These are independent physical checks of the proof ingredients, not a claim that the resulting simultaneous admissible graph is plane.
