# A4: a hierarchical half-endpoint micro-clone transfer

## 1. Scope and theorem

This is a NEW sufficient mechanism for constructing the original unrestricted weighted downward pair-depth constant δ_down from genuine rational 3D microclouds. It supplements the earlier arbitrary-centre-line capacity-two orientation theorem. This mechanism is not a global optimality assertion, and the concrete local four-center example below does NOT improve the best known unrestricted bound 16/75.

Let P_i∈R² be distinct planar macro centers with positive weights w_i summing to one, and lift macro heights Z_i=||P_i||². A circle through centers i,j corresponds to the downward graph plane with gradient g=2c through both macro lifts. Choose a strict macro witness for each pair: all other centers have strictly signed inside/outside tests. Write D for its other-inside paid set; the paid weight is \(\sum_{k∈D}w_k\). Assign every macro a nonzero horizontal clone tangent τ_i and vertical slope κ_i, i.e. a center line L_i={c:2c·τ_i=κ_i}. Assume b≥max_i w_i.

The familiar pair types are retained:
1. Ordinary witness: paid+w_i+w_j≤b.
2. Single tangent at i: choose strict witness with center on L_i, and det(τ_i,P_j−P_i)≠0, paid+w_j≤b.

**New special type, directed source i→target j (these roles are macro-clone roles, not the original navigation source/target):** Let d=P_i−P_j. Choose target clone tangent τ_j=d and κ_j=Z_i−Z_j, hence L_j IS the pair perpendicular bisector (old nondegenerate tangent system is singular at this geometry). Choose a strict macro circle witness c∈L_i that passes through i,j, with τ_i and d linearly independent. Its paid mass plus w_i/2 must be ≤b. The source's clones are two equally weighted symmetric sets of nonzero small parameters, while the target's clones lie on the side of its macro tangent AWAY from source, at a smaller scale. A special pair will contain at most half the source cluster and ONE selected target clone, for every requested pair of clone labels.

For simplicity require that no macro is simultaneously a special source and a special target and each special target has just one special incoming partner. This ensures consistent one-sided and symmetric parameter requirements; multiple special outgoing edges from one source are allowed with the appropriate common source-line transversals. Ordinary/single-tangent witnesses at any sites are allowed if their exact stated strict conditions hold. The proof also works for several special incoming source macros on the SAME oriented line from the target, with compatible affine macro height slope, but distinct planar-paraboloid macros with different distances do not meet that common-line slope condition; no such extension is needed here.

Then for every even integer m≥2 there exists a genuine stock of Nm distinct actual points in 3D, each clone from group i weighted w_i/m, such that every pair (including same-cluster repeated label cases) lies in a downward closed cap of mass ≤b+max w_i/m. Consequently δ_down≤b. Rational macro/line/circle certificates give a rational physical stock. New special type has limiting fee paid+w_i/2 (equal weights: half one endpoint), rather than paid+w_j or paid+w_i required by the previous ordinary/single-isolation recipe. Its price is geometric compatibility plus scale hierarchy.

## 2. Exact special-pair construction

Take each macro lift at (P_i,Z_i). The actual microcurve is
    Q_i(s)=(P_i+s τ_i, Z_i+s κ_i+s²).
For each fixed even m and a sufficiently small positive rational η, choose parameters:
- special source: s=η(2k−m+1), k=0,...,m−1 (m/2 strictly negative and m/2 strictly positive, no zero);
- special target: t=−η²(k+1), k=0,...,m−1 (all away from its source because τ_j=d points toward the source);
- otherwise any m distinct parameters O(η) (e.g. kη).
These curves are strictly convex in their own parameter, and each horizontal tangent vector is nonzero; distinct groups lie in disjoint small macro neighborhoods.

Fix one special edge i→j with d=P_i−P_j and target τ_j=d, κ_j=Z_i−Z_j. Take the selected source Q_i(s), selected target Q_j(t) with s≠0 and t<0. Let C=t²−2t>0. Use the physical downward graph plane through Q_j(t) whose gradient g solves the two real linear equations
    g·d=κ_j+2t,
    g·τ_i=κ_i+s+C/s.
The matrix is nonsingular, because τ_i,d are independent. For this fixed m, s=O(η), t=O(η²), and C/s=O(η), uniformly over all these finitely many selected parameters (the smallest |s| is η). As η→0 the unique solution tends to the chosen strict macro witness gradient g0=2c: its equations at η=0 are g0·d=Z_i−Z_j and g0·τ_i=κ_i. The actual intercept tends to its macro counterpart through both macro endpoints. Every other macro outsider has strict positive excess under the chosen macro plane, and all its clones remain outside for a common sufficiently small η. The paid other clusters contribute at most their entire paid weight.

To verify the same-cluster effects, call the physical plane H. At any target clone parameter t',
    Z_j+κ_j t'+(t')²−H(P_j+t'd) = (t'−t)².
Thus exactly the selected target clone lies in the downward cap from that group. In particular this is exact tangent exclusion, not an approximation or first-order estimate.

At the SOURCE macro itself evaluate the same physical plane, using P_i=P_j+d and Z_i=Z_j+κ_j:
    H(P_i)=Z_j+κ_j t+t²+(1−t)(κ_j+2t)=Z_i+2t−t²,
so the source macro excess is exactly C>0. At any source-clone parameter s' the excess is
    C+s'(κ_i−g·τ_i)+(s')²
      = C−(s+C/s)s'+(s')²
      = (s'−s)(s'−C/s).
Thus the selected source lies on the plane. Both roots s and C/s are nonzero and have the SAME sign. The product is nonpositive only on the interval between the two roots (possibly a singleton). Therefore all included source labels have the sign of the selected s, and there are at most m/2 such labels. No assumption about which root is larger or how the chosen target varies is needed. This is the core hierarchical mechanism: the previously singular target interpolation equation is replaced by a shifted source-center constraint; the sign of the positive residual guarantees half-exclusion exactly for arbitrary selected clone endpoints.

The actual cap's total mass is consequently at most
    paid + w_i/2 + w_j/m ≤ b + w_j/m.
Strict exclusion of all outsider clusters and all target siblings is preserved. The paid source half bound counts even tied roots correctly (same sign). If desired strict traces, shift intercept upward after each finite cap by an amount smaller than every positive outsider gap, including excluded same-cluster labels; the trace is unchanged.

## 3. Other pairs and compatibility

For ordinary pairs use the selected strict macro plane, shift its intercept slightly to contain the two clone endpoints; outsiders remain excluded by finite margin, so full paid+endpoint weights bound the cap.

For single-tangent pair at i, take the unique plane through the two selected actual clones with gradient satisfying g·τ_i=κ_i+2s_i for the selected tangent parameter. Nonsingularity at macro scale is det(τ_i,P_j−P_i)≠0. The solution tends to the chosen strict macro circle gradient and excludes every other clone of i by excess (s'_i−s_i)^2. This is the older theorem unchanged, and it works with symmetric, negative hierarchical, or ordinary parameters because all vanish as η→0. Cap fee paid+w_j+w_i/m.

For two labels in one group (or a repeated label), use the ordinary strict paraboloid support plane with gradient 2P_i through its macro point. All other macro excesses are ||P_k−P_i||²>0. Translate its intercept slightly to contain the requested endpoints; weight is at most w_i≤b. Thus all actual pairs are handled. There are finitely many on each finite stock and each has strict macro clearance, so one sufficiently small η works simultaneously. This does not require one η uniform in m; taking m→∞ is enough for δ_down.

The roles are material. If one target were instead on the side toward its special source (t>0 small), then C<0 and the roots can have opposite signs, eliminating the half-source guarantee. If source parameters all on one side, the same-sign root argument also no longer ensures half mass. And if target/source scales comparable, C/s need not tend to zero, so macro feasibility can fail. The strict source-line intersection and independent τ_i,d are likewise essential. Special target line coinciding with the pair bisector generally precludes arbitrary simultaneous strict ordinary tangent assignments to that target in unrelated generic macro pairs. These limitations are not waived for a claimed upper bound.

## 4. Concrete strict gain in the cloning recipe (four rational macros)

Let A=(-4,0), B=(4,0), C=(0,-1), D=(0,8), with equal weights 1/4 and paraboloid heights 16,16,1,64. The pair AB is the omitted diagonal of the actual planar Delaunay triangulation. A center through A and B has x=0; its lifted circle residual at C is −15+2c_y, and at D is 48−16c_y. They cannot both be strictly positive, since that would require c_y>15/2 and c_y<3. Thus minimal other-label paid weight for AB is 1/4, achieved at center (0,0) where C is strictly paid and D strictly outside.

The earlier ordinary/single-tangent clone recipe on these same equally weighted macros necessarily charges at least paid+one full endpoint = 1/2 for AB (ordinary charges 3/4); it cannot certify anything b<1/2 under its specified pair-type conditions. The new special type A→B pays 1/4+1/8=3/8, isolating B and half of A.

We can realize b=3/8 for the ENTIRE four-macro stock, not just AB:
- Use τ_A=(1,-4), κ_A=0. Its center line meets AB at (0,0) and the strict depth-zero circle for AC at midpoint (-2,-1/2). Assign AC tangent at A.
- Use τ_B=(-8,0)=A−B, κ_B=0=Z_A−Z_B, making B the special target. B has no other tangent assignments.
- Use τ_C=(2,1), κ_C=7. The depth-zero circles for BC and CD have centers (2,-1/2) and (0,7/2) on its center line. Assign both tangent at C.
- Use τ_D=(0,1), κ_D=8. The depth-zero circles for BD and AD have centers (2,4) and (-2,4) on its line. Assign both tangent at D.
Every stated depth-zero circle excludes both outsiders strictly: it is the diameter circle of the stated pair and direct rational distance comparisons verify this. The three independent transversality pairs are all nonzero determinant as applicable; the replay checks all five ordinary tangents and the special source condition. For every even m, actual cap bound ≤3/8+1/(4m). No global δ_down improvement is claimed by this four-center comparison; it separates the two cloning mechanisms on the very same paid macro inventory.

## 5. Independent exact controls

The native BigInt rational replay uses these actual planar macros and the explicitly prescribed source/target roles and gradients. It computes all physical clone coordinates at η=10^-6 for even m=2,4,8,16,24; it checks six strict macro circles, five tangent transversality constraints and the special source-line intersection. For every actual pair it solves the exact physical plane equations, checks every third-label excess sign, and verifies the special factorization at every actual same-source clone and exact target square residual. The allowed paid outsiders never enter any cap. Same-group caps are checked directly.

Five true stocks, 7,220 actual pair witnesses, 584,800 exact third-label comparisons, 916 special-pair plane solutions, 18,504 source-root identity checks, all 916 source-half counts, 4,580 ordinary tangents, 1,724 same-group pairs, 264,141 exact assertions. At m=2,4,8,16,24 the largest selected cap contains respectively 4,7,13,25,37 labels, exactly 3m/2+1; the same maximum occurs in the special AB class. This verifies the limiting 3/8 fee physically, not just a slope-cell model. All directions/intercepts/representative exact cap vectors and histograms are retained.

The theorem supplies a new feasible ingredient for future small-constant macro searches. It is separate from a universal lower bound, from feasibility of assigning many special edges globally, and from any claim that ordinary spherical/circle-depth constructions can necessarily use this ingredient.
