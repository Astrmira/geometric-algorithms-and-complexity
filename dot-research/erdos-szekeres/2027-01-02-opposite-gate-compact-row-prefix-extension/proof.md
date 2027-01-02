# General quadratic rank-two row-prefix constraints for single-point order-type extensions, with exact 32-point saturation

## General necessary-formula theorem

Let χ be any fixed uniform rank-three acyclic sign table on n old labels. To search for an arbitrary single-label extension x, set a Boolean sign variable σ_ab=χ(a,b,x) for every old pair a<b, using alternation for reversed pairs. For every old pivot p, choose one old reference label u≠p, and consider the uniform rank-two contraction at p. For each j distinct from p,u let s_j=χ(p,u,j). Reorient its ray by s_j to place it in the positive open semicircle relative to ray u. Sort these n−2 reoriented rays in increasing cyclic order within this semicircle, equivalently by

    a precedes b iff s_a s_b χ(p,a,b)>0.

This is a strict total order. Its transitivity follows from the rank-two GP law (a comparison cycle among three positively oriented rays would make all three GP terms with the reference ray equal); it also follows from the elementary planar rank-two ray representation. The generator explicitly tests all comparisons in every old row.

Write L=χ(p,u,x) and l_j=χ(p,j,x) as signed Boolean literals. Reorient the new ray by its sign L so that it too lies in this positive semicircle. Its comparison signs with the ordered old reoriented rays are then

    s_j L l_j.

Every valid uniform extension must have these signs form a positive prefix followed by a negative suffix (either may be empty). This is exact per-pivot rank-two direction consistency; one can insert the reoriented ray at the corresponding gap. For every adjacent pair a,b in that old order, forbid a negative sign followed by a positive one. Separating the two values of L yields exactly the two three-literal clauses

    (-L OR s_a l_a OR -s_b l_b),
    ( L OR -s_a l_a OR s_b l_b).

Consequently all old pivots supply only 2n(n−3) necessary extension clauses and no auxiliary variables for directions. These constraints are defined even when the entire old rank-three table is itself nonstretchable, because each rank-two contraction has its signed circular-ray representation. They involve no continuous-coordinate choice, family assignment, clone rule, or assumption that the new ray goes in any selected old-pair sector.

This theorem is a **necessary** joint constraint system; this packet makes no claim that satisfaction of all its row clauses alone ensures a complete rank-three acyclic extension. In particular we do not rely on a localization-sufficiency theorem or on the GP identity at the new pivot. Dropping such additional true conditions is permitted for a relaxation whose unsatisfiability is to prove extension impossibility.

## Exact convexity constraints and size

For a six-hull opposite-gate stock, impose the six genuine hull supporting-edge signs for x and χ(H0,i,x)=−χ(H3,i,x) for each old inner i. As before, for each old triple abc define a Boolean auxiliary indicating that the four selected labels abc,x are nonconvex, using all eight exact possibilities of the three new sign variables and the fixed sign χ(a,b,c). For an abstract GP acyclic rank-three table, a subset is convex iff no four of its points contains one in the oriented triangle of the other three. This is the minimal positive-circuit criterion. Thus a prospective convex seven containing x requires six old labels already convex. For each old convex six impose that at least one of its old triples has its four-label nonconvex auxiliary true.

The resulting necessary formula has binom(n,2)+binom(n,3) variables. Besides the genuine linear number of hull/gate constraints, its clauses consist of 2n(n−3) row-prefix implications, 8 binom(n,3) exact nonconvexity definitions, and one clause for every old convex-six subset. This replaces the preceding direct O(n^4) family of old/new GP sign constraints by quadratic row consistency; the separate enumeration of actual old convex six remains and is not hidden in this count. If desired, additional genuine rank-three/acyclic conditions can subsequently be added, but they are not used here.

## Exact application to the explicit 32-label stock

Use the specific abstract nonrealizable 32-label six-hull no-seven stock in stock.json, previously certified by independent actual deletion coordinates, complete axioms and exact convexity enumeration (input manifest c6330f680e970155c9e7e34926e64575446235aa6d7f5c14ab5e35c50fadc244). The old stock has 14,784 convex sixes. The general row-prefix reduction yields 1,856 direction clauses, 5,456 variables and **56,378** total clauses. No acyclic circuit clauses or other GP clauses for the extension are present; no clone/family constraint or prescribed angular insertion position is present. The full formula is reproduced byte-for-byte by the standard-library generator, 2,306,751 bytes, SHA256 503051730ce548a6917e02eb29e18ccbaf0e5de61d8e4013f3d0806ca15e7747.

This necessary relaxation is itself unsatisfiable. The exact proof is independently checked against the complete regenerated formula: 15,790 proof records, 7,406 RUP additions, zero RAT-only additions, 8,384 deletion records. It derives the empty clause. Thus there is no arbitrary 33rd label preserving this particular explicit old table, the six-hull opposite-gate conditions and no convex seven, even without enforcing the rest of the extension axioms in the search formula. It is the same particular-stock saturation conclusion previously proved with a 922,522-clause full direct-axiom formula, now with a 16.36-fold clause reduction. This does not imply saturation of every 32-point table or a universal ES(7) theorem.

Run `python check.py` (standard-library Python and C++17 compiler, no solver), or `python check.py --skip-input` if the fixed input theorem was already independently verified. The actual input, replay source, complete formula manifest with all row orders, and exact gzip proof with the compressed and raw SHA256 values are included. The certificate proves unsatisfiability, not a subjective numerical search result. The previous direct arbitrary-extension certificate remains separate (manifest d1fb3ab4a23ec2c7cf02e717a9cb0feb2e5c2f0cd182cab92dd3b770e28ea2a9).
