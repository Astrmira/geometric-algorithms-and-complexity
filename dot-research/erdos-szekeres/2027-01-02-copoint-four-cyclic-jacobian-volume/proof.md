# The fourth true four-root prime: cyclic implicit Jacobian and complementary all-low volume

**Status: proved full arbitrary-child positive-count superadditivity and continuous volume superadditivity for the genuine four-root class 001201211220.** This proof uses a nonlinear cyclic implicit map, a positive Jacobian equal to one plus a product term, and a disjoint all-low image to repay precisely that extra product. It is a different mathematical mechanism from the previous direct shears. We prove only unweighted volume/count here; in particular the second compensating image need not dominate its original input coordinatewise. The general dominating Hall property and the last unresolved four-root two-way prime remain separate.

## 1. Actual class and enlarged fiber functions

Label children U,B,V,A as indices 0,1,2,3. Their class matrix is
    —  1  2  2
    0  —  2  0
    0  1  —  1
    0  1  2  — .
These are exactly the true integer tropical roots
  U=(9,4,0), B=(5,5,0), V=(4,0,0), A=(6,3,0),
of class 001201211220 in the independent complete four-root classification. The first three form the all-two macro with own roles i. The extra A observes base i in class i; base i observes A in class i−1 modulo 3. In what follows all cyclic indices on base roles are modulo 3.

First consider arbitrary compact nonnegative coordinatewise downward measurable bodies D_i for the three base children and K for A, with the origin in each; this includes, but is not restricted to, compact anti-blocking convex bodies. Their actual face-union parent is the finite union, over selected child subsets, of Minkowski sums of their appropriate zero-coordinate faces. It is compact and downward. Denote the original parent by U.

Put W_i=max{x_i:x∈D_i}. Define a nonnegative nonincreasing fiber function f_i(t), for t∈[0,W_i], as the maximum of x_{i+1} over points of D_i with x_i=t. The maximum exists. Extend f_i constantly to t<0, and as zero to t>W_i. Its value at t=W_i may be positive; jumps, including at an endpoint, are allowed.

For ε>0 take a smooth compactly supported nonnegative mollifier ρ of integral one supported in (0,ε), and define
   g_i(t)=∫ρ(s) f_i(t−s) ds.
These are smooth nonnegative nonincreasing functions on R. For t≥0,
   f_i(t)≤g_i(t)≤f_i(t−ε), and g_i(t)=0 for t≥W_i+ε.
Let D_i^ε=D_i+[0,ε]^3. These are still compact downward bodies, containing D_i. For every 0≤t≤W_i+ε the point with coordinate i=t, successor i+1=g_i(t), and predecessor i−1 zero is in D_i^ε. Indeed t' = max(0,t−ε) lies in [0,W_i]; the bound g_i(t)≤f_i(t') holds by the constant left extension, and the original face vector with coordinates (t',g_i(t),0) exists by the downset property. Increase its own coordinate by at most ε. We may also use its reductions, in particular the pure own-axis value t. The center K will not be enlarged. Let U^ε be the parent face union for these enlarged three base bodies and K.

This smoothing is from one side and corresponds to a genuine positive geometric enlargement, not an unsupported smoothing of the exact constraint table. Denote W_i^ε=W_i+ε.

## 2. Three base maps and two complementary regions

For each original positive base point x∈D_i^+ use the all-two forward-cycle shift
   preserve coordinates i,i+1; increase coordinate i+2 by g_{i+1}(x_{i+1}).
If x_{i+1}>W_{i+1}^ε this shift is zero and the original point is kept. Otherwise the pair i,i+1 gives the exact witness: i contributes its original vector with role i+1 reset to zero, while i+1 contributes own coordinate x_{i+1}, successor coordinate g_{i+1}(x_{i+1}), predecessor zero in its enlarged body. Thus every output belongs to U^ε, dominates input, and the map is a measure-preserving injective fiber translation on each fixed pair of unchanged coordinates.

In the positive octant define an edge i to be high at q if
   q_{i+1}>g_i(q_i),
and low otherwise. Every base-i image has its edge i low, since its original preserved successor coordinate was at most f_i(q_i)≤g_i(q_i); it has edge i+1 high because the increased coordinate i+2 is the strictly positive original coordinate plus g_{i+1}(q_{i+1}). Consequently the three base images are pairwise disjoint (for adjacent labels the edge shared by the two tests would need to be both high and low), and avoid both the region where all three edges are high and that where all three are low. They pay exactly the original three base volumes in U^ε.

## 3. The cyclic implicit map and high region feasibility

Define on the positive octant
   H_i(q)=q_i−g_{i−1}(q_{i−1}).
Let T={q>0:H_i(q)>0 for all i} be precisely the all-high region. The smooth map H:T→(0,∞)^3 is a global diffeomorphism. Here are the full existence, uniqueness and nonsingularity details.

For any positive a, the equations H(q)=a are equivalent to
   q_1=a_1+g_0(q_0),
   q_2=a_2+g_1(q_1),
   q_0=a_0+g_2(q_2).
Substitute the first two into the third. Its right side is a continuous nonincreasing function of q_0 (the composition of three nonincreasing functions) and takes values in the compact interval [a_0,a_0+max g_2]. On that interval, right side minus q_0 is continuous and strictly decreasing, with nonnegative value at the left endpoint and nonpositive at the right. The intermediate value theorem gives exactly one solution. The resulting q_1,q_2 are unique and all q_i≥a_i>0. This proves the global bijection. Set ℓ_i(q_i)=−g'_i(q_i)≥0. The derivative matrix has diagonal one and the three cyclic off-diagonal entries ℓ_i, all others zero. Its determinant is
   det DH(q)=1+ℓ_0(q_0)ℓ_1(q_1)ℓ_2(q_2)>0.
The local inverse function theorem at every point and the bijection establish the smooth global inverse.

Write Q=H^{-1}(K^+) for the preimage of the positive part of the extra child. For every q∈Q we have the original a=H(q)∈K^+. We claim q belongs to the **actual** U^ε with the following explicit selected base subset and face sum. Choose
   J={i:q_i≤W_i^ε},
and select these base children together with A. Base i∈J is forbidden each other selected base j's index (since the base macro is all-two), and is forbidden i−1 by A. Its own coordinate i remains allowed. If i+1∉J, choose the allowed point with own q_i and successor g_i(q_i); if i+1∈J, choose only own q_i. Both vectors were established in §1 and meet every forbidden coordinate. A views selected bases in their own coordinate roles, so it contributes a_i at exactly the missing coordinates i∉J, all others zero, feasible in K by downward closure.

For any selected coordinate r∈J the sum is exactly q_r from its own base child, since no predecessor contributes its successor to a selected role, and A has zero there. For r∉J the sum is a_r plus g_{r−1}(q_{r−1}) if the predecessor is selected; if it too is missing then q_{r−1}>W_{r−1}^ε and g_{r−1}=0, giving the same formula. Thus every coordinate equals a_r+g_{r−1}(q_{r−1})=q_r. If no base is selected this simply returns a=q; if all are selected A contributes zero. This proves exact membership q∈U^ε. In particular Q is a feasible all-high region disjoint from the three base images.

## 4. Jacobian excess is repaid by a feasible all-low image

By the change-of-variables theorem for the diffeomorphism H, on the measurable bounded set Q,
   Vol(K)=∫_Q det DH(q)dq
          = Vol(Q)+∫_Q ℓ_0(q_0)ℓ_1(q_1)ℓ_2(q_2)dq.        (1)
The omission of coordinate-plane boundary points in K does not change volume. The nontrivial product term cannot simply be ignored: the high region alone is in general too small to pay the extra child.

Define a second map y_i=g_{i−1}(q_{i−1}). Let Q_reg⊂Q be the set where all three ℓ_i are strictly positive, so exactly the product integrand in (1) is supported there. Its Jacobian in absolute value is the product ℓ_0ℓ_1ℓ_2. This restricted map is injective: if a smooth monotone function has strictly negative derivative at t, its value has no other preimage (otherwise it is constant on a nontrivial interval reaching t, contrary to the derivative). Apply this coordinatewise to the cyclic permutation. Thus change of variables, or the area formula, gives
   Vol(y(Q_reg)) = ∫_Q ℓ_0ℓ_1ℓ_2.
For clarity one may avoid invoking a global inverse on the flat pieces: on the open positive-product derivative domain the map is a local diffeomorphism. Take a countable cover by such neighborhoods and disjointly partition Q_reg into their measurable pieces. The local change-of-variables theorem applies piecewise, and global injectivity makes the images disjoint. This establishes the identity; no zero-derivative mass is counted.

Every coordinate y_i on Q_reg is strictly positive, because a smooth nonnegative nonincreasing function cannot have negative derivative at any zero in the interior of its domain. And since a=H(q)>0, we have y_i<q_i for all i. Monotonicity therefore gives
   y_{i+1}=g_i(q_i)≤g_i(y_i),
so y lies in the all-low region. As y_{i+1}>0, this inequality implies g_i(y_i)>0 and hence y_i<W_i^ε. The entire box of own-axis extents is feasible in U^ε by selecting the three pure own-axis base vectors; each base is all-two. Thus y(Q_reg) is an actual feasible region, disjoint from Q (all-high) and from every base image, which had both a high and a low edge. All maps and relevant sets are measurable and bounded; zero-volume base or center bodies cause no difficulty in the same argument.

It follows from disjointness, (1), and the exact product-volume identity that
   Vol(U^ε) ≥ Σ_i Vol(D_i)+Vol(Q)+Vol(y(Q_reg))
             = Σ_i Vol(D_i)+Vol(K).
This is the sought joint volume payment, not a pointwise domination assertion for the compensating all-low map.

## 5. Exact limit, including finite integer downsets

As ε decreases to zero, D_i^ε decreases to the compact D_i. The corresponding U^ε decreases to U. To verify the latter, take any x in every U^ε along ε→0. There is a recurring selected subset among finitely many choices; choose representations as sums of its bounded child face vectors and take a convergent subsequence of that finite tuple. Compactness and the nested limit D_i^ε→D_i put each limit vector in the original child body; its prescribed zero coordinates persist. Hence x∈U. The converse inclusion is immediate. The nested compact sets also converge in Hausdorff distance (if they did not, an escaping subsequence would limit to a point in the intersection at positive distance from it). By continuity of finite measure from above, Vol(U^ε)→Vol(U), proving the exact continuous inequality. No claim of differentiability of the original fibers or of an exact physical smoothing of the stock geometry has been used.

For arbitrary finite integer downward children D, take their geometric box hull
   B(D)=⋃_{p∈D}[0,p_0]×[0,p_1]×[0,p_2].
It is a compact downward body, not necessarily convex. This operation commutes exactly with finite union, Minkowski sum, and resetting coordinates to zero by intersection with a coordinate face. For sums, the sum of two origin-based boxes is the origin-based box at their summed integer corner. For faces, project any original integer corner to the indicated face; the projected corner belongs to D by downward closure. Consequently the continuous parent of the four box hulls is exactly the box hull of their integer face-union parent. Its ordinary volume equals the number of strictly positive integer vectors in that parent: up to null boundaries the disjoint unit cubes with positive integer upper corners in the downset tile its box hull (coordinatewise ceiling of any positive point in a box belongs to the downset). The continuous theorem thus proves the integer positive-count inequality **exactly**, not just asymptotically or for convex integer hulls.

## 6. Exact controls and scope

Run node check.js and compare control.json. The checker verifies the actual integer tropical class matrix and independently evaluates the full parent face union for 20,000 arbitrary finite integer downset families, including 4,094 degenerate families; every complete superadditivity comparison passes, with seven exact equalities. It separately evaluates the new Jacobian identity in a nontrivial continuous linear chamber by rational arithmetic: for f_i(t)=h_i(1−t/W_i)_+ use rational widths and heights, solve the cyclic linear system on the chamber 0<q_i<W_i for every corner of a rational positive input box using fraction-exact Cramer's rule, admit only boxes whose entire affine inverse lies in that chamber, and verify the strict positive second-volume compensation and all-low inequalities. Of 5,000 candidate parameter triples, 3,469 full boxes are admitted; all 83,256 exact rational corner comparisons and 3,469 volume identities pass. In these controls the determinant is exactly one plus the positive product of the three linear fiber slopes, and the two affine image volumes sum exactly to the source box volume, with neither term negligible by a zero derivative assumption. The general smooth/limit proof above covers every admissible compact downward or integer child set independent of these controls.

This closes the fourth of the five genuine four-root all-three-role two-way primes in the actual arbitrary-child count/volume sense. No claim of monotone transport for this fourth class is made here. The remaining type 000100121222 and arbitrary larger all-three-color macros are not resolved by this theorem.
