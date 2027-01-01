# Finite ratio hierarchies and exact radius sets accumulating at zero

## The strengthened finite statement

For every integers c≥1,k≥2 there exist constants θ_2,...,θ_c∈(0,1), independent of any ellipse palette, with the following property. If positive numbers s_1,...,s_c obey s_{i-1}<θ_i s_i for each 2≤i≤c, then axis-parallel ellipse ranges with the finite ratio palette {s_1²,...,s_c²} have a finite exact-k strict trace hypergraph not properly c-colourable. The stock has fixed mutually distinct abscissae and a fixed common horizontal perturbation tolerance, independent of all s_i. There is also a constant C_c independent of the s_i such that every sample ordinate and every whole ellipse vertical projection lies in (-C_c s_c,C_c s_c).

This is a quantitative strengthening of the arbitrary sparse aspect-ratio theorem: the frozen horizontal geometry and every horizontal constant can be chosen UNIVERSALLY for each c,k, independently of the set of ratios. More importantly the footprint is linear in the largest admitted square-root ratio. The hierarchy condition uses fixed relative multiplicative separations, not an accumulation assumption.

## 1. Proof of the finite hierarchy

Use the same ordered forest H_c and frozen disk path geometry of the previous sparse-aspect proof. At c=1 choose k distinct fixed abscissae in [0,1], ordinates zero, one ellipse with horizontal semiaxis 2 and vertical semiaxis 2s_1. Its ratio is s_1², and fixed horizontal tolerance, projection bound and C_1=3 work.

Inductively assume the fixed template abscissae X in [0,1], e, M, C_{c-1}, and all previous thresholds are already chosen without reference to any s_i. Freeze the lexicographic roots, stage forest, strict path disks and all abscissae exactly as in the sparse-aspect proof §1. The root scales λ_L and horizontal gaps, rectangle perturbation tolerance τ>0 in the original disk chart, stage-height gap d>0, uniform new horizontal tolerance e_new>0, and vertical bound B for original stage points and disk witness projections are all fixed from that geometry alone. Let
    α=min(d/4,τ/2,1),      θ_c=min(1/2,α/(2C_{c-1})).
These constants are positive and independent of s_1,...,s_c.

Now globally vertically scale the frozen path geometry by s_c. All path ellipses have ratio s_c² and vertical projection bound s_c B, and their strict rectangle perturbation tolerance is (τ,s_cτ). By the inductive hypothesis choose the template realisation using exactly the given previous ratios s_1²,...,s_{c-1}². Its entire vertical footprint is C_{c-1}s_{c-1}<α s_c/2. In every stage block use precisely this template, by the uniform similarity of scale λ_L≤1 and translation to stage height s_c y_S. Keep the frozen exact abscissae of the block points and assign the template image ordinates. The prior fixed horizontal gaps imply the template witnesses exclude other blocks, and the fixed e_new allows arbitrary horizontal perturbations preserving their strict signs, exactly as in the sparse proof. The whole block footprint relative to its stage height is <α s_c/2; distinct stage strips therefore stay disjoint since 2(α s_c/2)≤s_c d/4. All vertical insertion displacements are less than s_cτ/2, so the scaled full-path disks retain their strict traces even after the additional fixed horizontal perturbations. The absolute vertical footprint is bounded by s_c(B+α+1). No ratio needs to be multiplied: all block copies are similarities.

Set C_c=B+α+1 and M_new to the fixed horizontal projection bound from the sparse proof. For the next induction the fixed abscissae may be normalised into [0,1] by one common similarity and translation independent of the ratio values. This only multiplies C_c, M_new and e_new by one fixed factor (with suitable fixed horizontal recentering); it never changes aspect ratios. Thus the same constants and all quantifiers hold. This proves the theorem.

## 2. Application to exact radii approaching zero

Let ℛ⊂(0,∞) have infimum zero. Fix c,k and the thresholds θ_i above. Choose radii R_1,...,R_c∈ℛ in decreasing order with
    R_i/R_{i-1}<θ_i²/4     for every 2≤i≤c.
This finite choice is always possible because inf ℛ=0, regardless of sparseness. Take a fixed a>0 and choose a common scale factor L>0 so large that 4a L R_i>1 for all i. Define temporarily enlarged target radii T_i=L R_i and their inverse-saddle nominal aspect square roots
    s_i=(1+4a T_i)^(-1/2).
For every i≥2,
    (s_{i-1}/s_i)²=(1+4a L R_i)/(1+4a L R_{i-1})
        < 2 R_i/R_{i-1} <θ_i²/2.
This is the exact required hierarchy. The finite hierarchy theorem gives the ellipse obstruction with these c ratios. Apply the exact source sphere/inversion construction of the unbounded-radius addendum to the finite target radii T_i; that construction is valid for ANY fixed finite set of positive target radii with the specified aspect correspondence, not just unbounded sets. It yields real ordinary balls of radii exactly T_i, preserving all strict exact-k traces. Finally one global Euclidean similarity of factor 1/L maps all points and balls to ordinary balls of exactly the original permitted radii R_i. All memberships remain identical. Thus χ_big is infinite for any permitted positive-radius set with zero infimum, however sparse.

The same argument also covers all unbounded positive-radius sets by choosing a finite increasing-radius chain backwards from small to large. It does not rely on closing the original set under scaling: the scale L is an intermediate geometric construction, and the final ball radii are actual selected members of the original set.

## 3. Combined exact-radius scope

Combining this proof, the preceding unbounded-radius theorem, and the below-accumulation theorem, we now know χ_big is infinite for every positive-radius set with any of these conditions:
1. infimum zero;
2. unbounded supremum;
3. a finite positive accumulation point approached from below.

The remaining case among infinite positive-radius sets is particularly narrow: sets lying in some compact positive interval [a,b] whose accumulation points have no approach from below by distinct elements of the set. In particular an arbitrarily sparse sequence decreasing to a positive limit may evade all three sufficient conditions. We do not claim that this last case, or the unit-radius problem, is solved. The stronger conjecture that every infinite positive-radius set has infinite heavy chromatic number remains open here.

The finite aspect-chain theorem and zero-infimum consequence are analytic, not extrapolated from finite controls. They improve the exact-radius subproblem of the already negative 2025 ordinary-ball heavy colouring question, not a separate external question count.
