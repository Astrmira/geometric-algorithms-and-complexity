# Complete minimal outside guard cores and exact multiple-deletion repair by geometric piercing matchings

## Scope and definitions

Let P be a finite distinct physical stock in Euclidean d-space, in affine general position (every at most d+1 labels are affinely independent) and full paraboloid general position (every d+2 homogeneous rows (p,1,||p||²) are independent). Assume 2<=k<=d+1. Let T be a k-label target such that every proper subset of T is a strict ordinary ball trace on P. Here strict means selected and excluded power signs are all strict, and the quadratic coefficient is normalized to -1. A nonempty strict positive side automatically yields a positive radius. In particular the hypothesis holds for every inclusion-minimal absent target. All its proper subsets remain true on any restriction retaining T.

Call F a guard when F is an outside subset of P\T and T is absent on T union F alone; it is a minimal guard if no proper subset of F is a guard. For this theorem we give the COMPLETE guard antichain, not only a bound on single deletions or an existence statement about one original Delaunay face.

**Theorem.** The minimal guards are precisely all subsets F of d-k+2 outside labels for which relint conv(T) intersects relint conv(F) and, writing their unique positive barycentric representations of the intersection z as lambda on T and mu on F,

Delta = sum_{t in T} lambda_t ||t||² - sum_{q in F} mu_q ||q||² > 0.

No original Delaunay-edge/face condition on F is needed. For any deletion D contained in P\T, the target T is a true ordinary ball trace on P\D if and only if D meets every such F. In particular the minimum number of outside deletions required to realize T is exactly the transversal number of this explicitly geometric uniform guard family.

## 1. A true target with all proper subsets true is an exposed strict lower face

Every singleton admits a normalized polynomial sphere score h(x)=-||x-t||² vanishing only at that singleton and negative at all other labels. Inductively let V be a nonempty true target all of whose proper subsets are true. Its ordinary strict score s is positive on V and negative elsewhere. By induction for each t in V choose a sphere score h_t with negative quadratic coefficient vanishing exactly on V\{t} and strictly negative elsewhere (the singleton case is the base). The positive combination

s + sum_{t in V} [s(t)/(-h_t(t))] h_t

vanishes at every t in V, is strictly negative outside V, and still has strictly negative quadratic coefficient. Divide by the absolute value of this coefficient. It gives a lower exposing sphere, with radius squared nonnegative. Conversely a normalized sphere score vanishing on a nonempty V and strictly negative elsewhere becomes a strict ordinary trace for V by a sufficiently small increase of its constant term (radius squared becomes positive). Thus for our target T, on any restriction keeping T, the existence of an ordinary strict trace is equivalent to the existence of an affine function L interpolating ||t||² on T and strictly below ||q||² at every remaining outside q.

This equivalence uses the proper-subset hypothesis, not a claim for arbitrary targets.

## 2. Complete outside certificate from the through-T center space

On any restriction R containing T, consider affine functions L with L(t)=||t||² for t in T. Such functions exist because affine GP gives affine independence, and their space has dimension m=d-k+1. Fix one interpolant L0 and use m free slope/offset coordinates y. For each outside q in R\T write

g_q(y)=L(q)-||q||² = a_q dot y + b_q.

Our lower-exposure system is g_q(y)<0 for all these q. If it is infeasible, the strict affine alternative (separating an affine subspace from the open negative orthant) gives coefficients mu_q>=0, not all zero, with sum mu_q a_q=0 and sum mu_q b_q>=0. Normalize sum mu=1. In the resulting compact polytope of nonnegative weights with zero weighted slope and sum one, maximize the weighted constant. A vertex maximizer has at most m+1=d-k+2 positive weights: otherwise its positive columns (a_q,1) are linearly dependent, permitting opposite sufficiently small coefficient perturbations within those nonnegative constraints, contradicting vertex extremality. Keep its positive support F.

The zero weighted free slope says that z=sum_F mu_q q belongs to aff(T). Indeed any affine function vanishing on T is a permissible difference of two interpolants, so its value at z is zero. Equivalently choose a base t0; its annihilator consists of all slopes orthogonal to span{t-t0}; those slopes annihilate z-t0. Write the unique affine barycentric coordinates lambda_t of z in T, summing to one. The weighted constant inequality now says exactly Delta>=0.

All lambda_t are strictly positive. Otherwise S={t:lambda_t>0} is a proper nonempty subset of T (nonempty because sum lambda=1). A strict ordinary score f selecting S on the original P would give

sum_T lambda_t f(t) - sum_F mu_q f(q) = -Delta <= 0.

The left side is strictly positive: each positive lambda multiplies a positive score, each negative lambda multiplies a strictly negative score, each zero contributes zero, and all mu_q>0 multiply strictly negative excluded scores with the preceding minus sign. This is a contradiction. Hence z is in both relative interiors. The disjoint positive affine dependence has total support k+|F|>=d+2 by affine GP. The vertex support bound gives equality, so |F|=d-k+2. Full paraboloid GP then excludes Delta=0, because that would lift the same nonzero dependence to the d+2 homogeneous paraboloid rows.

Conversely any such F, with both positive weighted convex means equal and Delta>0, is already a strict ordinary obstruction on T union F: a normalized score f selecting T and excluding F would have the positive left side of the preceding identity while its right side is negative. Removing any member of F leaves at most d+1 affinely independent labels in T union the remaining F. Any specified sign pattern with nonempty selection is ordinary there: prescribe positive/negative values for L(p)-||p||², solve the independent affine interpolation equations, and its positive score implies positive radius. Thus each listed guard is inclusion-minimal.

Applying the necessary certificate argument to every restriction retaining T proves that no other minimal guard exists. It also establishes the exact equivalence for arbitrary outside deletion masks, including deleting the entire outside or none. This is a direct affine geometric result, independent of which initial Delaunay faces survive deletion.

## 3. Codimension-one targets: geometric bipartite matching, exact deletion distance

For k=d, aff(T) is a hyperplane and each guard F has two outside labels. The segment between them must cross the target hyperplane in the relative interior of the target simplex. By affine GP no outside label lies on that hyperplane. Hence the guard graph is bipartite, with sides the two open halfspaces bounded by aff(T). Each edge is a lower-height geometric piercing pair, and all pairs meeting those two explicit conditions are included, not just original Delaunay edges. The theorem states that all deleting sets realizing T are precisely all vertex covers of this graph. By the ordinary bipartite matching/vertex-cover equality, the least number of necessary outside deletions equals the maximum number of disjoint lower-height piercing segments, where disjoint means no shared outside label. Segments may cross geometrically and need not form a Delaunay subcomplex.

There is an exact (d+1)-coordinate strict dominance representation of this special guard graph. Extend the d barycentric coordinate functions of the target simplex off its hyperplane by orthogonal projection; call them l_i(x). Define the affine interpolated height L_T(x)=sum_i l_i(x)||t_i||², extended by the same projection. Let h(x) be signed height in any nonzero fixed normal scaling. For a positive-side p and negative-side q let a=h(p)>0 and b=-h(q)>0. Their segment meets the plane at z=(b p+a q)/(a+b). By affine linearity, l_i(z)>0 iff l_i(p)/a+l_i(q)/b>0; the lower height condition is likewise

 (L_T(p)-||p||²)/a + (L_T(q)-||q||²)/b > 0.

Therefore place each outside label at the vector

U(x)=(l_1(x),...,l_d(x),L_T(x)-||x||²)/|h(x)|.

A cross pair is a guard exactly when U(p) coordinatewise strictly dominates -U(q). This is not a relaxation: all comparisons are necessary and sufficient, including the geometric height inequality. In R3, for missing triples with all three pairs true, these are four rational comparisons. In particular two disjoint lower piercers forbid every possible single deletion repair, and the matching number gives the entire quantitative deletion distance, not merely a bound on individual repairs. If k=d+1, the complementary guard has one point in the interior of the target simplex; strict convexity of squared norm makes its height condition automatic. The least deletion set is then exactly all inside labels, under the stated proper-subset hypothesis.

## 4. Sharp unbounded deletion distance in genuine GP geometry already in R3

Take the three radius-two target sites (2,0,0), (-6/5,8/5,0), (-6/5,-8/5,0). Their positive relation is proportional to (6,5,5), and the origin is strictly interior to their triangle. Place m distinct outsiders in a sufficiently tiny open ball about (0,0,1) and n outsiders in a tiny open ball about (0,0,-1), for arbitrary positive m,n. Every cross segment meets the target plane close to its relative-interior origin and its interpolated squared norm is near one, strictly below the constant target height four. Same-side segments cannot meet the target plane. Thus the guard graph is exactly K_{m,n}.

Every proper nonempty subset S of the three anchors is a strict ordinary trace: prescribe linear xy dot values 5 on S and a common negative dot value on the other anchors that balances their positive relation. This linear functional exists because that relation spans their only linear dependence. Use constant -1/2 and coefficient -1 on squared norm. Scores on selected anchors equal 1/2, elsewhere anchors are strictly negative, and both numerical outsider centers have score -3/2. A common sufficiently small neighborhood preserves all finitely many strict proper-subset signs as well as all strict cross-piercing inequalities. The empty trace is immediate. Arbitrarily many rational sites satisfying affine and full lifted GP can be chosen inside these open balls: sequentially exclude the proper affine hyperplanes through any d old points and the proper spheres determined by any affinely independent d+1 old points. Neither finite list fills an open ball; rational points in the remaining open dense set exist. These choices retain the fixed target and every required strict comparison.

Hence the minimum outside deletion number is exactly min(m,n), equal to floor((|P|-3)/2) in balanced instances; the optimal deletion must remove a whole side (all deleting sets are vertex covers). This is the largest possible matching number on |P|-3 outside labels and is sharp. It also shows that the number of individually successful single deletions need not describe actual deletion distance: for m,n>=2 there is no successful single deletion, while the minimum joint deletion distance can grow arbitrarily large.

## 5. Independent physical controls

Run python verify.py and python sharp.py from the containing directory; only the standard library is used. Input banks.json consists of four literal integer stocks already fixed in the preceding repair/piercing audit. They are actual ordinary-ball stocks, not abstract order types. The checker independently obtains every true full-stock ball trace across ALL target sizes: from each rank-four score ray of the homogeneous paraboloid+pole arrangement, OR its nonzero covered constraints into each compatible sign mask, allowing either sign for a zero. The feasible closed cone of a strict assignment is pointed by the full-rank rows; its extreme rays have at least four independent active rows. The assignment has a strict feasible vector iff each required row has some compatible weak ray with its sign strict. The OR criterion is sufficient by summing such signed rays. The extra pole row enforces the normalized negative squared-norm coefficient. Every valid mask is a genuine ordinary trace, with empty trace possible as a sufficiently small displaced ball. A trace on any restriction extends to a full-stock trace after perturbing its score slightly away from any deleted-site equality while retaining finite strict signs. So the exact Boolean monotone closure of full true supertraces gives an independent truth table of every outside deletion, without using geometric guard formula.

Separately the checker computes each physical affine determinant-based Radon circuit on five labels, verifies its full-support affine relation and signed nonzero squared-height gap. The high side is the only candidate forbidden target with that complementary low-side guard. For every target with all proper subsets present, compare the guard formula with the true full stock; for every minimal absent target compare EVERY outside deletion mask with its independent restricted truth. It explicitly verifies each guard's minimality on its restricted T+F, then independently computes all opposite-side pair dominance comparisons, as well as a maximum augmenting-path bipartite matching, and checks the matching cardinality against the exhaustively enumerated minimum vertex-cover size. It separately enumerates actual lower tetrahedra/edges to identify geometric piercing guards that were not original Delaunay edges.

Totals: 150,500 physical score comparisons; 16,107 physical affine Radon circuits; 1,537 targets of sizes 2,3,4 with every proper subset true; 382 minimal absent targets; 3,717,120 precise joint outside deletion masks, of which 2,159,440 repaired; 2,815 minimal guard cores; 1,864 geometric piercing pairs, 730 of which are not original Delaunay edges; 8,444 independent exact dominance comparisons; 435 disjoint edges in checked maximum matchings. 120 missing triple targets require at least two outside deletions. The maximum observed minimal triple deletion count is six on the literal main7 and walk209 16-stocks. All values are exact.

Six further literal rational GP sharp controls (m,n)=(1,1),(1,4),(2,5),(4,4),(6,6),(3,8) verify K_{m,n} with 1,4,10,16,36,24 edges; minimum joint outside deletion numbers 1,1,2,4,6,3; all independent restricted score catalogues agree with deleting one full side, over 6,564 actual deletion masks. Also directly verify all six nonempty proper-target strict ball-score witnesses per control, across every real label. All generated replay files are pinned in manifest.json.

The theorem refines deletion robustness of genuinely absent triples and applies to any deletion on such a certified target. It neither provides a free H(16,3)=11 proof nor asserts that every missing triple in an arbitrary stock is inclusion-minimal; a missing pair's presence as a subtarget must be handled separately. The independent arithmetic evidence is a check of the real geometric theorem, not randomized evidence for a global safe-five conclusion.
