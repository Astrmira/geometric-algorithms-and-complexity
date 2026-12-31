# A3: exact single-residual constant for two-sided witness chords

In the A3 strictly convex all-ordered-demand length setting, let a feasible unrestricted optimum have one residual edge ab. Call a crossing chord vt a *two-sided witness* if |vt|≤min(|av|,|bv|,|at|,|bt|). In particular any crossing forced edge whose two endpoints are mutual nearest neighbors qualifies, including allowed nearest ties. This condition is local to the four sites and does not require globally mutual nearest neighbors.

**Theorem.** Among such single-residual optima, the supremum of (C−W₀)/(U−W₀) is exactly 2/√3. The same value holds if every distance of the stock is required to be distinct and the condition is the local four-site version. For the subclass in which the witness endpoints are globally mutual nearest neighbors, the same sharp constant follows with nearest ties allowed; the tie-free globally mutual case is not asserted. The unrestricted single-residual supremum without a two-sided witness has not been identified.

## Upper bound

Normalize a,b to (−1,0),(1,0), and set L(w)=(|aw|+|bw|)/2. A useful geometry statement already holds for a **one-sided** admissibility witness v=(p,h), t=(q,−k), h,k>0, |vt|≤min(|at|,|bt|): one of v,t always satisfies L≤2/√3. The difference is that, with only a one-sided witness, the cheaper point need not serve every row originally paid by ab, so the statement alone does not imply the 2/√3 bound in general.

For the geometry statement put P=|p|, B=4/3. Suppose L(v)>√B. The witness inequality gives 2hk+2(1−P)|q|≤E=1−P²−h², and the diameter-disk lemma ensures P<1. The ellipse equation implies h²>H=(B−1)(1−P²/B) and E< E₀=2−B−P²/B. Then E₀≤1−P because

    (1−P)−E₀ = (P−B/2)²/B + 3B/4−1 ≥0.

Thus t lies in the triangle with horizontal intercepts ±E/[2(1−P)] of absolute value ≤1/2 and downward vertical intercept E/(2h). Writing z=P²/B and σ=2−B gives E₀=σ−z≤σ(1−z), hence E/(2h)≤(2−B)/(2√(B−1))=√(B−1). At the horizontal endpoints L=1 and at the vertical endpoint L≤√B. Convexity of the sum of the two distances proves L(t)≤√B. If v and t are two-sided witnesses, both points really are valid replacements at each end by the chapter 19-length witness exchange. Use the cheaper point, then shorten the two single-source spokes to admissibility as in the preceding A3 proof. This gives the plane upper bound.

## Sharpness without and with a no-ties requirement

The earlier symmetric six-site family had |pu|=|uv|=|vq| and u,v both selected each other as a nearest neighbor at a tie; ab crossed uv and the ratio tended to 2/√3. Thus the mutual-nearest subclass permitting ties is sharp.

For a distinct-distance stock in the broader local two-sided subclass, list these six sites, multiplying all x coordinates by √3:

    (N−5,2N−11), (1,N), (−N,0),
    (−N+32,−2N+80), (−5,−N+16), (N,0),     N≥10000.

Their squared distances strictly increase in the following order:

    34, 23, 14, 24, 01, 05, 15, 45, 12, 13, 04, 25, 35, 02, 03.

Hence 14 is strictly shorter than each of 12,15,24,45, so 14 and 25 form the required two-sided witness configuration. The nearest-neighbor indices are 1,4,3,4,3,0; F={01,05,14,23,34}. The only unpaid rows are 2→0,1,5 and 5→2,3,4. Buying 25 serves every row but crosses 14, whereas 24 and 15 are the respective least separate spokes for the two sources and serve all rows in a plane solution. The squared cost of 25 is 12N²; each separate spoke has squared cost with leading term 4N² and strictly exceeds |25|²/4. Thus 25 is the unique unrestricted optimum residual and the ratio approaches 2/√3. Here 1 selects 4 as nearest, while 4 selects 3: this is a *local* two-sided witness, not a generic globally mutual pair. Rational approximations and clearing denominators preserve all strict signs and yield integer sequences with the same limiting ratio.

The verifier checks the 14 adjacent squared-distance polynomial differences, four additional strict local witness inequalities and all 20 orientation determinants over the entire real tail via exact coefficients after N→10000+x. It separately derives all rows and candidates from the actual stock at N=10000; strict persistent distance order transfers those row decisions to every larger real N. An integer reference bank from the earlier packet is retained as a no-ties regression only, not as a two-sided-witness substitute.
