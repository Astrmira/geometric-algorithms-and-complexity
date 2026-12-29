# C5 — new four-point omission constant and a same-stock three/four-threshold tradeoff

This is the analytic strong-net consequence of the independently verified exact convex R⁴ four-cap identity and dual two-deletion bound. The key count theorem is in abc-c5-four-cap-exact-identity-dual-deletions-proof.md; it applies to every convex-position affine GP stock of n≥9 vertices. This note advances the monograph's open fixed-threshold lower omission constants and simultaneous same-sample constraints, without claiming either is sharp.

## 1. Uniform physical and simultaneous cap count bounds

For n≥9 distinct physical sites in R³, let s_r denote the number of exact r-point traces of full ordinary Euclidean balls. For full planar axis-aligned ellipses use the analogous definition. Then
    s_4 ≤ M4(n)=3n²−20n+30,
    s_3+s_4 ≤ J(n)=3n²−14n+10,
    s_3 ≤ M3(n)=n(n−3)+floor(n(n−3)/6).
The new first two inequalities follow from the exact four-cap theorem and joint count in convex GP R⁴; the last was proved separately by saturated facet matching.

For completeness, lift actual 3D points p to (p,||p||²), or actual planar sites (x,y) to (x,y,x²,y²). All lifted sites are strictly exposed: use the unique supporting tangent-of-squared-norm functional (for ellipses, the form 2x_i x+2y_i y−x²−y²). Every ordinary ball and axis-parallel ellipse exact point trace is a signed affine cap in its corresponding lift. Closed range signs can be made strict by slight enlargement within the finite exclusion margin; open range signs can be made strict on the exterior by slight shrinking within the finite inclusion margin. As in the previous three-point omission proof, any degenerate physical stock can be handled by preserving all finitely many strict trace separators of **both cardinalities three and four simultaneously**, along with all vertex exposing forms, then perturbing the lifted coordinates arbitrarily slightly to full affine GP in R⁴. Strict finite inequalities persist; the generic determinant-zero loci have empty interior. The perturbed stock remains convex-position and contains at least all the original true triple and quadruple masks as signed caps, simultaneously. Applying the joint count to that one perturbed stock proves the joint physical count, not two unrelated perturbations. The perturbation need not itself preserve the physical lift surface, because the count theorem is valid for every convex-position affine GP stock in R⁴.

## 2. Exact r-traces, omission, and the random-priority argument

The monograph defines H(n,r) as the worst case minimum cardinality of a strong net hitting every range containing at least r sample sites. For an actual full-family stock P let τ_r(P) be its optimum and α_r(P)=n−τ_r(P) its maximum omission. Every heavy range contains an exact r-point true range trace of the full family: make its finite membership signs strict, perturb centers while preserving these signs so distances to the sample (or the fixed initial ellipse weighted distances) become distinct, then shrink the ball radius or uniformly scale the two ellipse axes to leave its r closest sample points. Thus hitting all exact r-traces is equivalent to hitting all heavy ranges. The maximum independent-set size of the exact r-trace hypergraph is exactly α_r(P). A net for the full family also works for any restricted subfamily (including fixed-radius/unit balls); such restrictions cannot weaken the resulting omission lower bound.

For a finite r-uniform hypergraph H, with degrees d_v, assign all labels independent uniform [0,1] priorities and retain a label if it is never the highest-priority label in one of its incident hyperedges. The retained set is independent, since every complete hyperedge loses its highest. Condition on label v's priority t. For each incident r-edge, at least one of the remaining r−1 marks must exceed t; the probability is 1−t^{r−1}. Those events are all increasing in the other independent marks, so they are positively associated (Harris/FKG product inequality; repeated conditioning on the independent coordinates). Therefore
    Prob(retain v) ≥ I_q(d_v),  q=r−1,
    I_q(a)=∫_0^1 (1−t^q)^a dt.
There exists an independent set with cardinality at least the expectation Σ_v I_q(d_v). I_q(a) is decreasing and convex for real a≥0 since its integrand has those properties in a. Jensen yields
    α_r(P) ≥ n I_{r−1}( r s_r/n ).
This is the same general Caro–Tuza random-priority idea as main notes/77_grid_corner_triples.md for r=3, with a general power for arbitrary uniformity. It is not a new probabilistic method; the new geometric counts make it much stronger in r=4.

As a→∞, the beta integral gives
    I_q(a)= Γ(1+1/q) Γ(a+1)/Γ(a+1+1/q)
           ∼ Γ(1+1/q) a^{-1/q}.
If a stays bounded then I_q(a) remains bounded away from zero. All finite formulas are exact, and no asymptotic use is made to decide actual finite extremal samples.

## 3. Four-point single-threshold lower coefficient

For r=4, the uniform cap count gives mean hypergraph degree ≤4M4(n)/n. Monotonicity of I_3 yields
    n−H(n,4) ≥ n ∫_0^1 (1−t³)^{4(3n²−20n+30)/n} dt.
Since the exponent is 12n+O(1),
    liminf_{n→∞} (n−H(n,4))/n^{2/3}
       ≥ Γ(4/3)/12^{1/3} ≈0.390.
The same holds for unit/fixed-radius balls and the axis-aligned ellipse families by the full-family domination above.

In main notes/78_mixed_radix_paths.md the general r strict trace count was at most 2(r+2)² n², so for r=4 the count was 72n². Its general alteration method yields coefficient (1−1/4)/(2·4·(4+2)²)^{1/3}=3/(4·288^{1/3}), about 0.114. Even replacing that alteration by the same random-priority integral with the old count would give Γ(4/3)/288^{1/3}, about 0.135. The new geometric count improves the latter same-method coefficient by exactly the factor 24^{1/3}. The monograph's mixed-radix constructive upper omission coefficient for r=4 is 3; it is unchanged. The new bound 0.390 is not an asserted exact first coefficient.

The earlier three-point saturation result gives the uniform lower coefficient Γ(3/2)/sqrt(7/2)=sqrt(π/14) for r=3. These are separate universal lower bounds.

## 4. Same-sample leading tradeoff, not merely two independent bounds

Take any sequence of the **same** physical n-site stocks P_n in one of these full families. Write α_r(P_n) for its optimal omission at threshold r. Suppose along a subsequence n→∞ there are finite limits
    h3=lim α_3(P_n)/√n,    h4=lim α_4(P_n)/n^{2/3}.
By passing to a further subsequence the bounded geometric density quantities a=s_3(P_n)/n² and b=s_4(P_n)/n² have limits A,B. The joint cap bound gives A+B≤3. Neither A nor B can be zero if the corresponding h limit is finite: when average degree grows but is o(n), the random-priority lower bound after the normalization diverges like (n/a_degree)^{1/(r−1)}, and for bounded average degree the normalized omission likewise diverges. Therefore A,B>0.

Using the exact integral lower bound and its asymptotic with the actual degrees (not worst-case bounds separately) gives
    h3 ≥ Γ(3/2)/(3A)^{1/2} = sqrt(π/(12A)),
    h4 ≥ Γ(4/3)/(4B)^{1/3}.
Upon inversion, A≥π/(12 h3²) and B≥Γ(4/3)^3/(4 h4³). Together
    π/(12 h3²) + Γ(4/3)^3/(4 h4³) ≤ 3.          (*)
This is a new necessary simultaneous leading-coefficient constraint for omissions of the same stock. It does not claim nesting of its two hitting sets, nor exact attainability of any pair of coefficients.

For example, *if* a sequence of stocks approached the new uniform three-point lower coefficient h3=sqrt(π/14) (not known to be sharp), then A is at least 7/6, hence B≤11/6, forcing
    liminf α_4/n^{2/3} ≥ Γ(4/3)/(22/3)^{1/3} ≈0.460,
which is stronger than the standalone 0.390 lower coefficient. Conversely if a sequence approached the standalone new four-point lower coefficient Γ(4/3)/12^{1/3}, then the same actual-density inference would force B→3 and A→0. Its α_3/√n must therefore diverge: it cannot simultaneously possess a bounded small normalized three-point omission. These are conditional implications of aiming at the lower coefficients, not claims such extremal sequences exist.

For restricted range subfamilies, the stronger full-family omission bound and joint lower constraint still apply because any chosen restricted-family optimal omission is no smaller than the corresponding full-family optimum on the same stock; enlarging h3 or h4 only decreases the left term in (*). The equality between exact-r independence and omission was needed only for the full families.

## 5. Exact integer integral controls

For integer m≥0, I_q(m)=Π_{j=1}^m (qj/(qj+1)) by beta-integral recurrence. To give conservative finite integer comparisons, replace 4M4(n)/n by its ceiling m and evaluate ceil(n I_3(m)) exactly with BigInt products. The attached replay compares this new inequality with using the same random-priority method under the old generic 72n² four-cap upper count (average degree exponent 288n).

|n|n-specific M4(n)|ceiling new degree exponent|old same-method conservative ceil|new conservative ceil|
|--:|--:|--:|--:|--:|
|16|478|120|1|3|
|64|11038|690|3|7|
|100|28030|1122|3|9|

These are only conservative integer consequences of the general analytic inequalities. No finite exact H extremum is inferred from them. The exact smaller-n C5 results may be stronger. In particular neither this four-point bound nor (*) resolves the distinct three-point H(16,3) question.

