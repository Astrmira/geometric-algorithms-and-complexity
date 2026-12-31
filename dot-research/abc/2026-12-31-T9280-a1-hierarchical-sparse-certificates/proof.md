# A1: hierarchical external-query certificates by sparse separator witnesses

## Setting

Use the exact external λ-sink geometry of the preceding A1 packets in R^d, without any plane restriction. Fix original source s, available outgoing neighbors U, λ>1, and squared strict progress margin η≥0. In source-relative coordinates, the non-improvement region is

    C_U = intersection_{v∈U} H_v,
    H_v = {x : u_v·x ≤ 1},    u_v=2(v−s)/(||v−s||²+η).

It contains the origin. For each other true target site's relative position p, its bad-query region is the open Apollonius ball

    B_p = open ball(A p, B||p||),
    A = λ²/(λ²−1),     B = λ/(λ²−1).

The source row has the external guarantee iff no target bad ball intersects C_U. This packet addresses reusable exact *verification certificates* over groups of targets, not a new guaranteed wall-clock index construction.

## 1. Exact enclosing ball for a whole target group

Suppose a set of target positions p lies inside a known closed enclosing ball ||p−c||≤r in source-relative coordinates (if a stored absolute group ball has center c_abs then c=c_abs−s, radius r unchanged). Set

    a_G = A c,    R_G = B||c|| + (A+B) r.

Every x∈B_p for every group member satisfies

    ||x−a_G|| ≤ ||x−A p|| + A||p−c||
              < B||p|| + A r
              ≤ B||c|| + (A+B)r = R_G.

Thus the **entire union of actual bad open balls** is strictly inside this single open enclosing ball. This bound holds for every hypothetical point p in the enclosing group ball, not only the current stored target data.

The radius R_G is sharp for an enclosing ball centered at A c when the only group information is the ball (c,r). If c≠0, take p=c+r c/||c|| and bad-query points along that same outward ray approaching the outer endpoint of B_p. Their distance from A c tends to A r+B(||c||+r)=R_G. If c=0, choose any unit ray and p=r times that ray. The r=0 case is just one actual ball if c≠0; c=0,r=0 gives an empty bad set. This is sharp for the fixed natural center A c, not a claim of optimal radius if the enclosing center or actual group shape is allowed to vary.

Consequently if

    dist(a_G,C_U) ≥ R_G,                         (1)

the row has no bad sink relative to any target in the group (including any future inserted site inside the same certified enclosing ball), with equality safe due to open balls. This tests the enclosing group ball, so it is a sufficient shortcut for actual member balls, not a necessary condition for all actual members to be safe.

The test is exact rational/algebraic. For rational λ,c,r, A and B are rational and the only radical in R_G is ||c||. If D² is the exact squared projection distance, put t=(A+B)r and X=D²−B²||c||²−t². Then (1) is equivalent to

    X≥0 and X²≥4 B² t² ||c||².

This is sign-safe, including equality, and uses only rational operations. A rational outward upper bound for ||c|| could instead be used for a slightly weaker but safe shortcut.

## 2. Sparse dual separation certificate, not just a numerical projection

When R_G>0, condition (1) has an exact sparse proof with at most d actual neighbor identities and nonnegative rational multipliers. Let S⊆U be such a subset and α_v≥0 for v∈S. Define

    n = sum_{v∈S} α_v u_v,     b = sum_{v∈S} α_v.

Require n≠0 and

    n·a_G − b ≥ ||n|| R_G.                       (2)

Every point in C_S satisfies n·x≤b by nonnegative summation. Every point x in the open enclosing ball has n·x>n·a_G−||n||R_G≥b, so cannot be in C_S or in the smaller C_U. This is a directly checkable **dual separation witness**: verifier receives the actual source/neighbor labels, their nonnegative coefficients, the specified λ/η and group ball, and checks their rational normalized vectors and the separation inequality. It does not need to reconstruct the whole row cell or run a search.

Conversely if (1) holds with R_G>0, take its projection y of a_G onto C_U and n=a_G−y. The KKT normal-cone argument and conic Carathéodory from A1-dwise-projection-critical-lambda-spectrum express n as a nonnegative combination of ≤d active neighbor constraint normals. With these α, b=n·y and n·a_G−b=||n||²≥||n||R_G. The projection onto C_S is the same y; this is the exact sparse witness. All quantities can be rational for rational input: projection at a rational center onto a rational polyhedron is obtained via an independent active-normal linear system (Gram solve), yielding rational projection point and multipliers. If R_G=0 the enclosing open ball is empty and no witness is required.

For direct purely rational verification of (2), let h=n·a_G−b and n2=||n||². Require h≥0 and n2>0, and with t=(A+B)r define

    X=h²−n2(B²||c||²+t²),
    Y=2 n2 B t.

Then (2) is equivalent to X≥0 and X²≥Y²||c||². Thus the explicit certificate can be verified by fixed-size sparse arithmetic proportional to the number of stored witnesses and dimension, rather than testing all group members or all row neighbors. The condition is necessary and sufficient **for the enclosing group-ball disjointness test** (not for actual finite group coverage, which can be stronger).

## 3. Hierarchical verification and safe reuse

Build a hierarchy partitioning the target sites into bounding balls (absolute position centers/radii). For each source row, traverse the hierarchy top-down:

- Translate a group's current ball center by the source; compute the enclosing bad-ball bound and attempt (1) or any sparse dual witness.
- If certified, record the group and its sparse proof and stop descending it.
- If not certified and it is internal, descend to its children. An enclosing-ball hit is not a true row failure.
- At a singleton group use its actual target position and radius zero; the test is then the exact single Apollonius-ball test. If it fails, the projection point is an actual bad query in C_U (strict distance inequality), a reproducible counterexample. Ignore the source site itself if present as a leaf, whose bad ball is empty.
- If every branch certifies, the recorded groups form a disjoint cover of all targets and prove the entire external λ-sink row.

This is exact and permits a variable number of proof groups depending on actual geometry. A binary traversal visits at most 2L−1 nodes where L is the number of terminal proof groups / actual tested leaves (for a full binary visited tree); it never checks a descendant of a certified group. Per-group search for a proof can use the exact row-cell projection, or a subset/bundle table in fixed d. Worst case can visit every site; no unproved bound on hierarchy pruning frequency or graph search latency follows. If the verifier claims a particular exact bound based on reviewed group membership, the bounding balls themselves must contain their member sites; these may be established once in the static dataset or maintained as sites change.

A recorded sparse certificate has several exact reuse properties:
- Adding outgoing neighbors can only shrink C_U.
- Removing any outgoing neighbors **outside S** leaves the same S halfspaces, so the certificate remains valid. It is unnecessary to preserve all bought neighbors or the same active set of the full row.
- Enlarging λ makes every actual bad-query set shrink; decreasing η weakens the required strict margin and shrinks C_S, so the previously proved coverage persists for either monotone relaxation. (The same numeric enclosing-ball proposal for a changed λ need not be nested; reuse is justified by actual bad-set monotonicity, not by comparing approximate group envelopes.)
- Inserting new target sites inside the unchanged certified group ball is covered by the proof for the whole ball, not just its old finite members. Deleting target sites is harmless if the source and witness arcs remain.
- A changed source location, modified witness vector/arc, larger required η, smaller λ, or enlarged group extent is not automatically covered. Reverify the stored sparse separator with the new parameters, or search a replacement. A valid certificate can remain after changes, but must not be assumed.

Thus a static or incrementally maintained planar/high-dimensional index can separately record **geometric query guarantee certificates** and ordinary search/quantization budgets. Logical validation work counts sparse inequalities and groups, not physical I/O or wall-clock. No measured HNSW recall, latency, or high-dimensional performance theorem is inferred.

## 4. Coarse group test can reject even when all members are safe

This shortcut is not an equivalence for finite member coverage. In R² take source s=0, neighbors v=(2,0),v'=(-2,0), η=0, so C_U is |x_1|≤1. For two targets p=(3,0),p'=(-3,0), λ=2, their actual bad disks have centers (±4,0) and radius2; both disks avoid C_U. But the natural group bound c=0,r=3 gives a_G=0,R_G=6 and its enclosing ball intersects C_U. Thus the coarse group cannot certify and must split into the actual singleton targets, both safe. This is an actual ANN row certificate example, not a bound using abstract balls unrelated to sites. On the other hand, take C={x_1≤1}, c=(10,0), r=1, λ=2; a_G=(40/3,0), R_G=26/3, and dist(a_G,C)=37/3>R_G, so an entire ball of targets far to the right is certified by the one outgoing neighbor at (2,0). It could contain arbitrarily many actual targets, so group pruning can remove arbitrarily many pair checks in a favorable geometry. Neither example gives a universal speedup.

## 5. Exact independent controls

verify.mjs uses BigInt rational linear algebra and active-normal KKT projections for group tests in dimensions 2–5, actual integer target groups, exact enclosing balls (r is a valid rational L1 upper bound on all member deviations), and a deterministic binary partition tree. Each successful group shortcut is checked against independent direct projection tests of every individual original Apollonius ball. Sparse dual multipliers are replayed, and witness-only rows with relaxed λ and reduced η are checked directly. Every full tree decision is compared with direct full-target verification; leaf decisions are exact. Explicit tests include the coarse false alarm example and a favorable far cluster.

56 banks (14 per dimension), 1,343 group visits, 534 certified groups covering 956 member incidences, 166 exact failed leaf tests, 1,122 direct per-member controls, 534 sparse witness replays and 534 easier-parameter/removal reuse checks; maximum certified group size20. 381 coarse-rejected internal groups had all actual members safe after exact refinement, so the non-equivalence is genuinely exercised. 36 entire-row controls safe. 5,178 exact projections, 5,025 KKT active-set certificates, 535 dual separation checks; 17,963 assertions overall. These are small proof controls, not a target-cluster pruning or latency benchmark for an actual system.
