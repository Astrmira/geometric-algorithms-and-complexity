# A1 — fixed-k planar separator capacity extended down to λ=5/4

This add-only supplement strengthens the preceding historical A1-planar-fixed-gate-capacity-high-lambda result. Its exact finite-k circular budget formula (1), previously proved for √3≤λ<2, is valid **throughout 5/4≤λ<2**. The sphere-reduction argument is sharpened from λ≥√2 to λ≥5/4, and this latter threshold is sharp for the literal radial-push map (not necessarily for the capacity theorem itself). A separate aggregate gap-excess argument removes the overly strong individual external-gap inequality below √3. All scope remains actual finite strict site navigation with a known existing separator; no external greedy ANN latency or recall claim.

For clarity, in the planar phase 5/4≤λ<2, define

    θ0=2 asin((λ−1)/2),
    g*=2π/3−2 acos(λ/2).

For k≥1 prescribed actual gates and integer m≥2 near components, m must be ≤2k. Let p=max(0,m−k) and s=m−2p. Exact feasibility is

    m θ0 <2π                           if p=0;
    m g* <2π                           if p>0,s=0;
    (2p+1)g*+(s−1)θ0 <2π               if p>0,s>0.           (A)

One component is always possible. For λ≥2 the previous all-dimensional exact min(k,M_d(λ)) remains unchanged. We do not assert (A) for λ<5/4.

## 1. Improved exact sphere reduction

Retain the preceding setup q=0, R=1, λ=L/R. Choose one actual near representative x_i=r_i u_i per distinct component, and its actual nearest gate t_i v_i with t_i≥λ. For m≥2 positive radii r_i≤1 follow from the earlier strict cross-component lemma

    |x_i−x_j|>max(min_gate|g−x_i|,min_gate|g−x_j|)
               ≥ λ−min(r_i,r_j).                            (2)

Move all gates radially down to λ. Distances from them to the original representative points cannot increase because t_i≥λ>1≥r_i. Fix a pair of original representative radii a=r_i,b=r_j with direction chord c=|u_i−u_j| and actual separation d=|a u_i−b u_j|, so d²=(a−b)²+ab c².

We claim that for λ≥5/4, after moving both representatives to their unit directions the moved gate λv_i is still strictly closer to u_i than every other representative u_j. Suppose instead that D_i=|λv_i−u_i|≥c, while |λv_i−a u_i|<d by the original strict cross condition. Write x=v_i·u_i. Then

    2λx ≤ λ²+1−c²,
    d² > λ²+a²−2λ a x ≥ (1−a)(λ²−a)+a c².

After substituting d², this yields the necessary positive quantity

    Q(a,b)=(a−b)²−(1−a)(λ²−a)−a(1−b)c² >0.                 (3)

If a≤b, view Q as a convex quadratic in b on [a,1]. Its two endpoint values Q(a,a)=−(1−a)(λ²−a)−a(1−a)c² and Q(a,1)=(1−a)(1−λ²) are nonpositive. This contradicts (3) for every λ>1.

If a≥b, Q is affine in a because the a² terms cancel:

    Q(a,b)=a[λ²+1−2b−(1−b)c²]+b²−λ².

Since Q(b,b)≤0, condition (3) implies Q(1,b)>0, i.e. (1−b)(1−b−c²)>0. Thus b<1 and c²<1−b. The actual distance-squared (a−b)²+ab c² is nondecreasing in a≥b; hence

    d² ≤ (1−b)²+b c² < (1−b)²+b(1−b)=1−b.

But (2) gives d>λ−b, and b+√(1−b)≤5/4 (put t=√(1−b), use 1−t²+t≤5/4). Therefore (λ−b)²≥1−b for λ≥5/4, contradiction. This also covers the strict λ=5/4 boundary.

So the pushed unit-sphere representative satisfies the required strict gate-distance inequality for the moved original gate, for every other representative. One may now reassign every representative to its nearest equal-radius moved gate; coincident gates can be deduplicated. Conversely any finite strict sphere/gate angular configuration can be realized in the open ball by a common sufficiently small inward radial perturbation of representatives and the genuine graph with clique gates and all gate-leaf joins, no leaf-leaf edges. This is exactly the sphere reduction claimed in the preceding packet, at its stronger threshold.

### Literal radial-push threshold is sharp

For any 1<λ<5/4 let b=3/4, a=1 initially. Choose a direction chord c with c²<1/4 sufficiently close to 1/4. Then d²=(1-b)²+b c²>c² and d>λ-b. For x in direction u, choose a gate of radius λ at an angle making its distance to u strictly between c and d; this is possible since the range of such distances is [λ−1,λ+1], λ−1<1/4<c and d≈1/2. Give y in direction v its dedicated radial gate λv: distance to original y is λ−b<d. Thus the original pair satisfies the strict service inequalities by those gates. But after pushing y to its unit direction, the x representative's distance to its first gate exceeds c, and to the second gate its squared distance is (λ−1)²+λ c²>c² as well. No moved gate serves x in the required sense. Moving a slightly below one preserves all these strict relations, giving actual interior representatives and real navigation graph.

An explicit exact rational witness at λ=6/5 uses the stereographic unit map U(t)=((1−t²)/(1+t²),2t/(1+t²)). Let x=(9999/10000)U(0), y=(3/4)U(1/4), and gates (6/5)U(207/1000), (6/5)U(1/4). The original pair distance squared is 406135017/1700000000, strictly larger than at least one gate's distance squared at each original endpoint. After the push the direction chord squared is 4/17, strictly smaller than **both** gate distances squared at U(0). These are four actual distinct sites, with the gate-clique/leaf-join graph strictly navigating before the push. This refutes arbitrary direct radial push below 5/4, but does NOT refute the capacity formula (A) there, since another optimal configuration might exist.

## 2. Circular packing budget below √3 by aggregate deficit charging

For λ≥5/4, equal-radius gates on the circle have contiguous nearest angular Voronoi groups, exactly as in the earlier packet. Since λ≥5/4>2/√3, a gate's representative-ray cap at that gate has angular width strictly below 120 degrees; pairwise >60 separation therefore permits at most two representatives per gate. Thus groups are singles or consecutive pairs, m≤2k. Every circular gap exceeds θ0. For m≥3 the nearest-neighbor chord at each representative is determined by the smaller of its two adjacent gaps (which is ≤π). A paired group's internal gap g lies in (0,π] (at least two gate groups if m≥3, each nearest-gate Voronoi arc length≤π). Handle m=2 separately as in the earlier construction.

Use exactly the increasing strictly concave angular halfwidth

    w(h)=acos((λ²−1+2cos h)/(2λ)),     θ0≤h≤π.

The derivative calculation of the high-lambda packet proves concavity for the entire 1<λ<2 interval: putting A=λ²−1 and C=cos h, the sign numerator of w'' after positive scaling is A[(4−A)C−2C²−2]<0. For C≥0 write it as −A[2(C−1)²+A C]; for C<0 use 4−A>0. Hence no derivative-threshold restriction is needed for the following aggregate proof. We have g*>θ0: at θ0, writing t=λ−1>0, cos(θ0/2)+√3sin(θ0/2)=sqrt(1−t²/4)+√3t/2 <1+t=λ. This function increases up to 120 degrees, so its lower equality root g* exceeds θ0. Also w(g*)=g*/2.

For any paired group, the common-gate condition forces g<2 w(g), hence g>g*. Let h_L,h_R be the two external gaps adjacent to this pair. The exact nearest-neighbor/gate condition gives

    g < w(min(g,h_L))+w(min(g,h_R)).                         (4)

Since g>g*, both external gaps cannot be ≤g* (their two halfwidths would sum at most 2w(g*)=g*). Thus at most one external gap of this pair is below g*. Call such a gap h if it exists. If its deficit g*−h were at least the internal surplus g−g*, then g+h≤2g*. Its own halfwidth plus that of the other endpoint is at most w(h)+w(g); concavity and monotonicity give

    w(h)+w(g)≤2w((h+g)/2)≤2w(g*)=g*<g,

contradicting (4). Therefore

    every low external gap has deficit g*−h strictly less than the internal surplus g−g* of each adjacent pair.                       (5)

All arguments use min with g≤π; if another external gap exceeds π it is not deficient.

Sum over all paired internal gaps and all external gaps touching at least one pair. Charge each low external touching gap to an arbitrarily chosen adjacent pair. This charge is injective among pairs: each pair has at most one such low neighbor. By (5), every charged deficit is strictly paid by its pair's surplus, while each uncharged pair has positive surplus. Therefore this entire sum is STRICTLY larger than (number of paired internal gaps + number of external touching gaps)·g*. All other gaps strictly exceed θ0. This recovers the identical total gap lower used in the earlier proof, without requiring each touching gap individually to exceed g*.

The purely combinatorial count is unchanged: with p'>0 pairs and s'>0 singles, at least p'+1 external gaps touch a pair; with no singles all p' external gaps touch pairs. Thus necessary budgets are (A) with actual p',s'. Since g*>θ0, the least possible number p=max(0,m−k) is the weakest bound. The m=2 boundary is already handled directly by two opposite/dedicated gates or a 120-degree pair with midpoint gate.

Sufficiency of (A) is exactly the constructive earlier proof, which never used w'(g*)≤1: place paired groups consecutively, all paired internal and touching external gaps slightly above g*, other gaps slightly above θ0, distribute extra angle to external gaps, place each paired gate at the internal midpoint and each singleton gate radially at its own direction, uniformly shrink the representatives slightly, and use actual gate/leaf joins. This construction works unchanged for the enlarged λ range. The finite-k phase (A) is therefore exact down to 5/4.

## 3. Remaining lower regime and control scope

For 2/√3≤λ<5/4 each single gate still has capacity at most two, but the direct radial-push reduction can fail, so the same finite-k budget cannot simply be asserted there. For 1<λ<2/√3 a gate may carry three representative components. These are real remaining mathematical regimes. The global arbitrary-gate exact code M_d(λ) remains valid for all λ>1 by the preceding independent argument.

The companion exact verifier tests the enlarged sharp finite-k configurations including the exact rational λ=5/4 boundary and the intermediate values previously excluded. It repeats radial-push implications on independently varied actual interior stocks with λ≥5/4 using exact squared arithmetic, both unequal-radius branches of the new polynomial proof, plus the explicit λ=6/5 direct-push counterexample. It does not treat that counterexample as a counterexample to capacity (A). No wall-clock ANN claim or unrelated global graph optimization assertion follows.
