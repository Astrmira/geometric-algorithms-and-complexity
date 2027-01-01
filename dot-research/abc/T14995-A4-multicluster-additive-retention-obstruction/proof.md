# A4: a qualitative failure of retaining a coarse carving under a smooth multi-clone replacement

## Theorem and limitation

The prior A4-positive-corner-splitting theorem establishes a simultaneous arbitrary-subset strict angular **binary** split closure that keeps all old finite strict representative weights and adds one new unit per split. One might hope for an analogous common-scale arbitrary cluster theorem retaining the old measure and adding one unit per extra descendant. This is false already for four smooth convex descendants.

Fix the counterclockwise strictly convex pentagon
       v₀=(0,0), v₁=(2,1), v₂=(3,2), v₃=(−3,2), v₄=(−2,1).
Given an integer r≥4 and ε>0, replace v₀ by the r points
       a_t=(εt, ε²t²),  t=0,1,…,r−1
in their indicated order, followed by v₁,v₂,v₃,v₄. For sufficiently small ε the resulting stock P_{r,ε} of n=r+4 vertices is strictly convex. Let W be ANY fixed nonnegative finite representative A4 carving of the coarse pentagon, off all its chord lines. (Its total is 1.) Then for all sufficiently small ε, depending on r and the fixed W, there is **no** nonnegative additional measure ν of mass r−1 such that W+ν is a line-null A4 carving of P_{r,ε}. The obstruction is not limited to finitely many new unit points: arbitrary fractional nonnegative ν is ruled out.

This is a strict limitation of the additive old-witness-retention mechanism, **not a counterexample to unrestricted A4**. In fact the explicit eight-gon at r=4, ε=1/10000 has a genuine integer A4 carving of four different points, even though its coarse representative q=(0,6/5) cannot be retained with any additional nonnegative measure. See Section 5 for the literal exact certificate.

## 1. Actual geometry and exact residual cap demands

The coarse stock is strictly convex (all ten ordered triples have positive determinant). The fine local points form a strict convex parabolic chain. Every ordered triple with three different coarse parents inherits old strict orientation for small ε. For any two local points a_u,a_v with u<v and a far v_j, their orientation is
       det(a_v−a_u,v_j−a_u)
          = ε(v−u)(v_j)_y + O(ε²)>0
since all four far y coordinates are positive. Thus all fine ordered triples are strictly positive for sufficiently small ε.

A directed forward cap of ℓ edges in an m-stock must have mass B_m(ℓ)=max(0,min(ℓ−2,m−4)); this is the A4 cap equivalent. Since W is finite, strict, and fixed, every old representative keeps the old side of all fine chords between distinct coarse parents for sufficiently small ε. Each old representative also lies well outside the tiny cap whose chord is [a₀,a_{r−1}] (the whole local chain cap shrinks to v₀), and inside the fine hull. There is no loss of old mass through changes of an old continuous density: we state this theorem for its retained fixed finite representatives, exactly the model used by the positive binary splitting theorem.

For t=0,…,r−1 and j=1,2,3,4 let C_{tj} be the open forward/right fine cap of the chord a_t→v_j, restricted to the fine hull. Its fine forward arc length is r−1−t+j. Its old representative mass is the old coarse cap of length j, equal to B₅(j), since the chord endpoints tend to v₀,v_j and W has strict signatures. Consequently the required residual loads are exactly
    ν(C_{t1}) = max(0,r−t−2),
    ν(C_{t2}) = r−t−1,
    ν(C_{t3}) = r−t−1,
    ν(C_{t4}) = min(r−t,r−1).                              (1)
The proposed ν has total r−1; it must itself be line-null because any total W+ν with nonnegative terms is so. Its support is in the fine hull (and strict ear core up to null lines).

For each fixed t, C_{t1}⊆C_{t2}⊆C_{t3}⊆C_{t4} inside the convex hull: these are expanding fan caps with the same anchor and consecutive advancing endpoints. The inclusion is elementary from convexity, or from the fan triangulation rooted at a_t. Since the middle two loads in (1) coincide, ν-almost every p has the same indicator for C_{t2} and C_{t3}, simultaneously for all finitely many t. For j=2 and 3, ν(C_{0j})=r−1=ν(total), whereas ν(C_{r−1,j})=0. Their caps shrink monotonically as t advances along the local chain with j fixed. Therefore at almost every p there is a common integer h=h(p)∈{0,…,r−2} such that
   p∈C_{tj} exactly for t≤h, simultaneously for j=2,3.       (2)
This is a true finite geometric no-switch condition, not a limit assumption about boundary atoms.

Define the nonnegative integer crossing count of a point
             F(p)=Σ_{t=0}^{r−1}(1_{C_{t4}}(p)−1_{C_{t1}}(p)).
Every term is 0 or 1 by nesting. Equation (1) requires
             ∫F dν = 2(r−1).                              (3)
Indeed the C_{t2}−C_{t1} differences are one for t=0,…,r−2 and zero for t=r−1; the C_{t4}−C_{t3} differences are one for t=1,…,r−1 and zero for t=0. We show every such residual measure has insufficient crossing budget.

## 2. Uniform exact projection comparison for small positive ε

Write p=(X,Y), and the four fixed slopes s_j=(v_j)_x/(v_j)_y as
                     s₁=2, s₂=3/2, s₃=−3/2, s₄=−2.
For every t and j the actual chord cap sign, by the oriented determinant and positive far y minus local y for small ε, is precisely
   p∈C_{tj}  iff
      X > εt + σ_{tj}(Y−ε²t²),
      σ_{tj}=((v_j)_x−εt)/((v_j)_y−ε²t²).                 (4)
Within this fixed finite stock of r descendants, σ_{tj}=s_j+O(ε), uniformly in t,j. We emphasize that (4) uses exact finite ε strict inequalities; all O estimates below are uniform on the specified set, with constants depending only on fixed r and coarse geometry.

Every fine hull point is in a fixed bounded disk. At p satisfying (2), for j=2,3 the t=0 inequality (inside) and t=r−1 inequality (outside) of (4) imply
                  |X−s_j Y|=O(ε),
initially using only the boundedness of Y. Subtract the two relations and s₂−s₃=3 to obtain |Y|=O(ε) and hence also |X|=O(ε), at ν-almost every p. Thus set
                  Z_j=(X−s_j Y)/ε.
Equation (4), after division by ε and the improved bound Y=O(ε), becomes:
       p∈C_{tj}  iff  Z_j> t+e_{tj}(p,ε),    |e_{tj}|≤K_r ε       (5)
for some fixed finite constant K_r on the entire relevant set. This follows directly because the residual is (σ_{tj}−s_j)Y/ε−σ_{tj} εt². No uniformity in r is needed.

From (2) and (5), Z₂ and Z₃ both lie in [h−K_r ε,h+1+K_r ε]. Therefore
   |Z₃−Z₂| ≤1+2K_r ε,
   |Z₄−Z₁| = (4/3)|Z₃−Z₂| ≤4/3+ (8/3)K_r ε.              (6)
Whenever a threshold t contributes one to F(p), p is outside C_{t1} and inside C_{t4}. By (5), t lies in the interval between Z₁−K_r ε and Z₄+K_r ε, or its enlarged min/max interval if needed. Equation (6) bounds this interval's length by 4/3+O(ε)<2 for all sufficiently small ε. A real closed interval of length strictly less than 2 contains at most two distinct integers. Consequently
                          F(p)≤2                          (7)
at ν-almost every p. This includes points whose limiting projections might be exactly on clone thresholds; the finite enlarged interval proof does not discard them or silently interchange strict and weak limits.

## 3. The local thin cap can pay at most ONE switch per unit

The full local forward cap A of [a₀,a_{r−1}] spans r−1 fine edges. Its desired mass is r−3. The retained old representatives are outside it, so
                       ν(A)=r−3.                         (8)
Inside the fine hull this open cap is contained in the convex hull of the r local descendants (the other hull arc lies on the opposite side). In particular there 0≤Y≤(r−1)²ε². Hence all four normalized projections obey
                         Z_j=X/ε+O(ε)
uniformly on that cap. By (5), any threshold t contributing to F(p) must lie in [X/ε−O(ε),X/ε+O(ε)], whose length is <1 for sufficiently small ε. Thus on the full local cap,
                          F(p)≤1                          (9)
at almost every p. This bound is geometric thinness, not a generic assumption about where inside points lie relative to their clone's tangent coordinate. It allows points arbitrarily close to actual chord intersections and arbitrary fractional measures.

The remaining residual mass outside A is (r−1)−(r−3)=2, including any cap boundary mass (which is zero by line-nullity). Applying (7) and (9) gives
            ∫F dν ≤ (r−3)·1 + 2·2 = r+1.                 (10)
But (3) requires 2(r−1), strictly larger than r+1 exactly when r>3. This is the contradiction for every fixed r≥4. All sufficiently-small conditions used in Sections 1–3 are finite and uniform over relevant actual p. No passage to a weak limit or integer mass restriction is required.

The essential mechanism is that the two well-separated nonadjacent fan directions force all residual masses to stay in the SAME local rank bin there; the two adjacent extremes demand one lost/gained unit at almost every clone threshold. Thin internal mass can switch at only one threshold; the two exterior units can switch at at most two each. The old measure must be redistributed, rather than merely supplemented, even though binary simultaneous splits are always supplementable.

## 4. Relation to the positive binary theorem and open scope

For r=2 the positive theorem gives a retained-measure lift. For r=3 our counting inequality has equality rather than a contradiction, so this argument alone does not decide general triple replacement. The negative theorem concerns a single same-scale smooth-clone cluster and the fixed-representative additive mechanism. It does not contradict sequential insertions with successively smaller scales, the strict binary result, general weak reverse compactness, or any unrestricted global positive carving.

The proof also shows why a naive extension using one local gap point per extra clone fails even if one allows arbitrary fractional splitting of all those additions. It is a genuinely geometric obstruction at two separated fan directions, not merely the failure of a selected construction. For other coarse stocks with a strict supporting tangent at the replaced point, the same argument works when the ratio of the extreme slope range to the two inner nonadjacent slopes is strictly less than 2, with the corresponding exact residual cap demands. We have proved the stated particular stock in full, not a classification of all such slope configurations or all clusters.

## 5. A literal globally positive fine stock with no old-retention lift

At r=4 and ε=1/10000, consider the coarse representative q=(0,6/5). It is in the strict pentagram core of the coarse pentagon and alone realizes its A4 carving. It stays strictly in the fine core with all prescribed old signs. The exact physical fine eight-gon is
    (0,0), (1/10000,1/10^8), (2/10000,4/10^8), (3/10000,9/10^8),
    (2,1), (3,2), (−3,2), (−2,1).
Its actual strict line-null integer A4 carving consists of the following four points, both coordinates divided by 10^9:
    (99974,25), (750337366,500149938), (−1557628165,1038466865), (223252,13456).
The verifier checks all 28 directed-short representative chord cap equations, all 224 vertex-triangle memberships, all hull/ear/chord signs and convexity exactly. Thus global feasibility is not in doubt for this literal stock.

Independently, the verifier constructs its entire actual strict core chord arrangement, with 51 nonzero-area cells. Only 13 cells satisfy the necessary middle fan same-gap and total endpoint filters (2). Their exact (inside A, F) histogram is
        (0,0):1, (0,1):4, (0,2):3,
        (1,0):1, (1,1):4.
Every possible nonnegative residual measure retained with q must be supported in these 13 cells up to zero-mass chord lines. The histogram gives F≤1 inside A and F≤2 outside, so no such measure can have the necessary crossing total 6 with inside mass1 and outside mass2: the maximum is 5. This is a finite exact infeasibility certificate, not dependent on unspecified asymptotic ε margins.

The two far support points of the actual global witness lie very near the old coarse diagonals v₀→v₂ and v₀→v₃, respectively. They deliberately redistribute the coarse mass near moving fan chords, avoiding the fixed-old no-switch requirement. This provides a concrete geometric explanation for why nonlocal reassignment can evade the obstruction. It does not claim these particular far points generalize to all r.

## 6. Native exact control

The stand-alone verify.py enumerates actual strict core cells by exact rational halfplane clipping, deduplicates full chord signatures, and checks all strict cell signs and the necessary residual support filters. It separately verifies the above literal full physical positive witness without LP search. Additional small rational banks check the crossing budgets for more cluster sizes/scales. At r=3 and ε=1/10000 the verifier actually finds an exact integral additive lift retaining q (cells 8 and 20 in its deterministic enumeration), so the counting obstruction starts at r=4 in this literal family. No arbitrary triple-cluster theorem is claimed. All calculations use exact integers/Fraction, no floating LP or arbitrary support patterns.
