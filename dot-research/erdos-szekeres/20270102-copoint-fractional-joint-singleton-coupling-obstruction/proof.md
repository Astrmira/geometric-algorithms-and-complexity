# Conditional diagonal Loomis–Whitney argument and a genuine fractional obstruction to universal compatible singleton coupling

## 1. Conditional stationary argument

For a fixed actual stock and positive role weights W, write V=Vol D_Π(W), Q=Σ_x w0(x)w1(x)w2(x)>0. Suppose W is a positive interior local minimizer of the ratio λ=V/Q under changing its three role weight blocks. Independent homogeneous rescalings of the three blocks preserve the ratio, so the same statement applies to an interior minimizer after simplex normalization. This is a conditional hypothesis, not an assertion that a smooth positive minimizer is available in every stock.

For each role r separately, with the other two weight vectors fixed, the exact canonical pair-rectangle volume formula expresses V as a support function:

    V(w_r) = Σ_{compatible pairs e_p,e_q} μ(e_p,e_q)
             max_{eligible role-r chains C} Σ_{x∈C} w_r(x),

where μ is the product of the two fixed critical arc masses and the rectangles are actual canonical ones. Let d_r(x)= product of the two other role weights. The convex function in this block V(w_r)−λ Σ_x d_r(x)w_r(x) has a local minimum at the positive vector and hence its subdifferential contains zero. Equivalently, λd_r belongs to the convex hull of weighted sums of incidence vectors of maximizing-chain choices, one in each pair rectangle. This follows directly by finite separation: if λd_r were outside this convex hull, a direction would strictly decrease every active affine linear form relative to λd_r, and sufficiently small step would keep all finitely many inactive forms below, contradicting the minimum. No chain tie differentiability is needed. Thus for each role one may choose fractional distributions of maximizing chains whose per-root through-masses are exactly λd_r(x).

Let Ω be the actual compatible triple-slot space: each positive critical arc of role r receives a distinct interval of its real mass on axis r, and Ω is the union of their triple products over actual plane-compatible labels. Its volume is V by the exact critical rainbow theorem. Each fixed pair of other-axis slots has a fiber of length exactly the corresponding L_r canonical chain weight.

A maximizing-chain selection on such a fiber can partition it measurably into labels of the chain roots, assigning any selected root exactly its full role weight w_r(x) of that fiber. To realize fractional chain choices one may partition each pair-of-slots rectangle into appropriate-measure pieces, making a single maximizing chain choice and a fiber partition per piece. This realizes the separate support-function marginals. The following ADVANCED COUPLING is NOT guaranteed: suppose these three fields can be realized ON THE SAME Ω with the known separate marginals and the requirement that almost every slot's three actual singleton labels form a plane-compatible triple.

Write those singleton labels x0,x1,x2 at a slot. Compatibility implies

    a(x2)≤a(x0),   c(x0)≤c(x1),   d(x1)≤d(x2).

The three fields' root marginals by mass are all equal to λw0(x)w1(x)w2(x), since the chain through-mass λd_r is multiplied by that role's fiber length w_r. Therefore both sides of each nonnegative score difference have the same integral. Each difference vanishes almost everywhere. Strict stage scores of distinct roots force x0=x1=x2 almost everywhere.

For a root x let Ω_x be the set of slots with this common label. It has mass λw0w1w2>0. Along each coordinate r, almost every fiber of Ω_x is empty or has length exactly w_r(x), because each selected chain labels its root by a whole weight interval of that fiber, and the three fields coincide almost everywhere. Define the essential two-coordinate projection as those base points with positive fiber mass; these projection sets are measurable by Fubini. Their measures are exactly Vol(Ω_x)/w_r(x). The usual Loomis–Whitney inequality applies to these essential projections as well: by Fubini outside a null set Ω_x lies in the three pulled-back essential projections, and its standard indicator-function Cauchy–Schwarz proof gives

    Vol(Ω_x)^2 ≤ ∏_{r=0}² (Vol(Ω_x)/w_r(x)).

Canceling positive factors yields Vol(Ω_x)≥w0(x)w1(x)w2(x). Hence λ≥1.

This would prove the weighted count at such a positive stationary configuration IF the ADVANCED simultaneous compatible singleton coupling were available. The known separate role marginals do not by themselves establish it. This packet next shows that universal availability of that coupling fails even fractionally before stationarity is imposed. A possible proof using the stationary equal-marginal structure would need further arguments. The ray theorem in a separate packet handles attained minima and tie strata without this assumption.

## 2. Actual four-root negative to universal singleton compatibility coupling

Take actual coordinates (a,b)

    (38239,67797),(72828,8047),(35459,40948),(69991,49708)

with strict stages a,b-a,-b and all role weights unit. There are exactly 6 actual compatible critical triples (actual plane volume 6>4). For each of the three roles and each pair of fixed remaining critical arc labels, enumerate every maximizing unit role chain in the canonical rectangle and every permutation of its root labels across the compatible third arc labels. These define 12 pair-choice groups. Also for each of the 6 actual triple labels, enumerate every triple of actual singleton roots that is plane-compatible by its exact interval and inclusive sum-zero test (these may include repeated roots). These give 6 more groups.

The construction has 143 options in total. A universal simultaneous compatible coupling would imply nonnegative probabilities for each group's options satisfying:

- each of the 18 groups has total probability one;
- for every actual triple label, every role, and every root, the probability of that root specified by its role's pair-choice group equals the probability of the same root in that role of its triple-choice group.

This finite marginal consistency system is NECESSARY even for arbitrary measurable fractional fiber allocation, not just deterministic whole-arc permutations. To prove necessity, fix pair-axis arc labels and continuous coordinates in those arc intervals. A selected unit maximizing chain contains exactly h roots, the number of compatible third arc labels. Its measurable fiber partition assigns length one to each root across h disjoint unit arc intervals. The root-by-arc overlap matrix is doubly stochastic, and by the Birkhoff–von Neumann theorem decomposes into permutation incidence matrices. Averaging over the pair coordinates and chain selection therefore yields a mixture of exactly the listed maximizing-chain permutation options. If an actual joint measurable compatible singleton field existed, its restriction to each unit triple cube would likewise give a probability distribution over listed compatible singleton triples. Fubini forces the stated common one-coordinate root marginals. We do not claim these finite constraints are sufficient for full measurable consistency; their failure already proves impossibility.

### Exact nonzero-support elimination certificate

Even this necessary fractional marginal system has no nonzero consistent solution. Iteratively delete an option if some one of its required root marginal labels on a connecting role/triple edge has no remaining matching option in the neighboring group. This is safe for nonnegative probabilities: a positive marginal on one side cannot equal zero on the other, so such an option must have probability zero in any feasible system. Repeat until stable. In this actual bank the successive rounds delete

    100, 10, 16, 12, 4, 1

options, respectively, exhausting all 143 options. This is a finite combinatorial certificate, not numerical infeasibility. The independent checker lists all actual chain/tuple options, verifies compatibility and root-chain sizes, and performs these support-elimination rounds.

An equivalent linear system includes nonnegative option variables, each group's total ≤1, two inequalities for each required equal marginal, and maximizes the sum of all group masses. Its optimum is exactly zero, rather than the required total 18. A nonnegative integer dual solution obtained in a preliminary simplex search is independently verified by multiplying the complete integer coefficient columns, giving A^T y≥1, b^T y=0. The combinatorial deletion certificate already suffices without any LP solver.

Thus universal compatibility coupling across separately optimal role-chain fibers is false even allowing fractional splitting. This example has no claim of being a subunit local stationary point; the conditional equal-marginal under ratio minimization may impose further restrictions. It is not a counterexample to direct count or to any established critical flux, Hall, or endpoint transport theorem.