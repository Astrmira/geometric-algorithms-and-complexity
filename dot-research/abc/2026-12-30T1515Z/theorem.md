# Sharp robust nets for a convex body's linear-deformation ball, including the singular limit

Fix d≥2 and δ∈(0,1). Let C be any fixed compact convex body with nonempty interior, with John ellipsoid centered at o and axis ratio κ≥1 (largest divided by shortest semiaxis). Allow arbitrary translations, arbitrary positive homotheties, and all invertible linear deformations T in the operator-norm ball ||T−I||op≤β. The relative (1−δ)-inner margin is about the transformed John center, and selection need only hit ordinary bodies. For any R≥2 and 0≤β<1, the exact worst-case robust primal and dual strong-net costs are
             Θδ,d(R log(2+min{ κβ/(1−β), R })).              (1)
For β≥1, when maps may approach singularity but all actual maps must remain invertible, both are Θδ,d(R log(2+R)). The theorem applies to the entire deformation ball, not an arbitrary prescribed subset. Unlike pure rotations, allowing maps arbitrarily close to singularity forces the full logarithm even for an initially round or bounded-aspect body.

The positive-margin rotation-ball theorem for arbitrary convex bodies (previous note c4-robust-convex-body-rotation-ball-john-phase-theorem.md) and its explicit plane line-grid lower transfer are the necessary inputs. Its upper mechanisms are adapted below. All constants are independent of the original boundary complexity.

## 1. Upper for β<1

Translate o to zero and write C=A K in John principal coordinates, where A is positive diagonal, ||A||·||A^{-1}||=κ, and U_d⊂K⊂dU_d. Every allowed T has smallest singular value at least 1−β>0, so ||T^{-1}||≤1/(1−β), det T>0, and det T≤(1+β)^d≤2^d.

For the primal side, cover the actual compact deformation ball by a finite Frobenius net at radius ε=δ(1−β)/(16κ), with representative T' inside the ball. Ambient d²-dimensional packing gives at most
           J=O_d((1+κβ/[δ(1−β)])^{d²})
representatives (one representative for β=0). In the affine chart A^{-1}T'^{-1}, the normalized query matrix relative to that representative is L=A^{-1}T'^{-1}T A. Both ||L−I|| and ||L^{-1}−I|| are≤δ/16, since T and T' both have inverse norms bounded by 1/(1−β) and their difference has operator norm≤ε. Hence both operator norms are≤1+δ/16. An actual query of scale s in this chart is a translate of s L K. The robust inner region lies in a Euclidean ball radius d(1+δ/16)s, and every robust true point may move by δs/(2(1+δ/16)) without leaving the ordinary query by the unit-ball inclusion and convexity. The primal dyadic argument from the rotation theorem therefore applies unchanged: choose cube level h≈δs/√d, Oδ,d(1) cells cover the inner region and are contained in the original; a heavy query contains a heavy cell; at most Oδ,d(R) inclusion-minimal heavy traces per representative. Random site sampling plus repair across Oδ,d(RJ) canonical traces gives Oδ,d(R log(2+κβ/(1−β))).

For the dual side use the single reference chart A^{-1}. The deformation matrix L=A^{-1}T A satisfies
   ||L^{-1}||≤1+κβ/(1−β)=W,
by T^{-1}−I=T^{-1}(I−T). Its determinant is det T≤2^d. Each scale-s body in this chart has volume≤2^d d^d ω_d s^d and centered inradius≥s/W. Assign dyadic cells of side h≈δs/(√d W) whose closures lie strictly inside this body; they cover its entire robust inner homothet and the count per label is Q=Oδ,d(W^d) by volume. The finite joint ordinary/robust witness list and dyadic depth-first ordering make each data label a union of ≤Q intervals. The interval-cover lemma (changes≤2QN, greedy blocks with canonical common labels of size≥N/(2R)) gives Oδ,d(R log(2+Q)) selections. This is Oδ,d(R log(2+κβ/(1−β))).

For both orientations use also the uniform bounded-facet inscribed-polytope VC cap Oδ,d(R log(2+R)) from the arbitrary-convex rotation theorem; its construction is invariant under every invertible affine map and preserves true inner incidences and ordinary hits exactly. This proves the upper for (1) and gives the universal upper for β≥1.

## 2. Lower away from the singular limit

For β≤7/8, rotations in the operator-norm ball of radius β are among the allowed T. The prescribed convex-body rotation theorem yields Ωδ,d(R log(2+min(κβ,R))). Since 1/(1−β)≤8, this has exactly the order of (1). β=0 uses the disjoint linear baseline.

## 3. Lower near singularity from a compressed body's rotations

For 7/8<β<1, set t=1−β∈(0,1/8), q=2t. In the principal plane with one largest and one shortest John axis, let S compress the shortest by q and leave the longest and all orthogonal axes unchanged. The actual transformed convex body S C has John ellipsoid S A U_d by affine invariance of the John ellipsoid, hence exact axis ratio κ'=κ/q. Consider the linear maps Tθ=Rθ S obtained by rotating only this chosen two-plane through θ∈[0,√t], acting identically on orthogonal coordinates. Their explicit Frobenius deviation on that plane is
   ||Tθ−I||_F² = (1−q)²+2(1+q)(1−cosθ)
               ≤(1−q)²+(1+q)θ²
               ≤(1−2t)²+(1+2t)t
               ≤(1−t)²=β².
The last inequality is precisely 5t≤1. Thus each Tθ is invertible and satisfies the required operator norm bound, since operator norm≤Frobenius norm. This includes the entire planar directional arc [0,√t] for the compressed body, even though the original ball is centered at identity rather than S. The transformed John center is the natural shrink center throughout.

The **lower proof** of the previous arbitrary convex-body rotation theorem uses exactly rotations in the chosen extreme-axis plane, so it applies to this allowed subfamily (no need for a full high-dimensional rotation ball about S). It gives both lower bounds
       Ωδ,d(R log(2+min{ κ'√t, R }))
     = Ωδ,d(R log(2+min{κ/(2√t), R})).
For κ≥1, t<1/8, put X=κβ/t and Y=κ/(2√t). Then Y²=κ²/(4t)≥X/4. Consequently log(2+min(Y,R))≥c log(2+min(X,R)) with universal c>0. For example if Y≥R the left cap is maximal; if Y<R, use X≤4Y² and log(2+X)≤O(1)+2log(2+Y). Hence this lower matches (1). The singular blowup in aspect loses at most a square root in the angular budget, and logarithmically no order is lost.

## 4. β≥1

For every arbitrarily small t>0 used above, the maps verified in Section 3 have norm distance≤1−t≤β and remain invertible. Their hard effective aspect-angle parameter κ/(2√t) is unbounded as t↓0. For any given R choose t small enough that the earlier rotation lower reaches Ωδ,d(R log(2+R)). Together with the universal cap this proves the sharp full logarithm. There is no singular query/body in the construction itself, only invertible maps approaching singularity as parameters vary.

## 5. Replay

The accompanying rational control checks the plane matrix perturbation bounds for near-singular q=2t over multiple dyadic t, with rational-angle rotations, and explicitly transfers small line grids to the actual strongly compressed rectangular-box bodies in d=2,3,4. The latter compute real local box coordinates after compression and rotation, verify strict robust/ordinary signs, and check every applied linear map satisfies the operator-norm ball via an exact squared Frobenius upper bound. No asymptotic line hardness is inferred from the small controls: the cited Hoshen–Samotij theorem is used exactly as in the earlier strict finite transfer proof.
