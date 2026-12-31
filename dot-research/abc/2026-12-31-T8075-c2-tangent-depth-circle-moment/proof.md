# C2: true tangent-ball depth moment, with square-root sharpening near actual circles

This independently strengthens the local parameter parabolic depth gate in the companion packet. It neither closes free C2 nor assumes any abstract table/circle representation.

## Hypothesis (actual spheres)
Let B have center c, radius r>0, and s_B real stock points I inside B, with either strict or closed boundary convention fixed. Fix 0<t≤1/4. Suppose every true internally tangent ball C_n=B(c+tr n,(1−t)r), n∈S², contains fewer than α s_B points. This is exactly the tangent gate obtained for uncovered rows in the preceding local parameter proxy result for radius-log spread R^{o(1)}; the present implication needs only this hypothesis. For p∈I put u=||p−c||, d=r−u (physical depth), and, if u>0, v=(p−c)/u.

Then
(1) sum_{p∈I} min(1,d/(tr)) < 8α s_B.
For any actual circle Γ on the unit sphere about c (i.e., normalized locus of a plane's intersection with ∂B), with radius β∈(0,1], let e_p=dist(v,Γ). Then
(2) sum_{p∈I,u>0} min(1, (sqrt(d/(2tr))−e_p)_+/β) < πα s_B.
In particular on the subset E where e_p≤½sqrt(d/(2tr)),
(3) sum_{p∈E} min(1,sqrt(d/(tr))/β) < 2√2 πα s_B.
A zero-radius Γ is a single actual tangent direction and gives the direct count: fewer than α s_B noncentral p satisfy e_p<sqrt(d/(2tr)). No claims on boundary-depth-zero points.

## Proof of real probability bounds
Exact ball power, for F_B=r²−||p−c||²=d(r+u), is
F_{C_n}=F_B−2tr(r−n·(p−c)).
For noncentral p, F_{C_n}>0 iff n·v>τ=(r−F_B/(2tr))/u. Uniform n∈S² has n·v uniform on [-1,1]; its inclusion probability is clamp((1−τ)/2,0,1). Because
(1−τ)/2=d(r+u−2tr)/(4tr u) ≥ d/(8tr)
when u>0, t≤1/4, it is at least min(1,d/(8tr)), ≥(1/8)min(1,d/(tr)). The center itself is inside every C_n. Integrate over the actual tangent family to obtain (1), using only linearity of expectation.

For the circle version take a nearest n0∈Γ to v and a=sqrt(d/(2tr)). If ||n−v||<a, then
r−n·(p−c)=d+u||n−v||²/2,
so F_{C_n}=d(r+u−2tr)−tr u||n−v||²>0 (for d>0, 0<t≤1/4). Triangle inequality suffices for ||n−n0||<L=(a−e_p)_+. For uniform arc length n∈Γ, the fraction is (2/π)arcsin(min(1,L/(2β))) ≥ (1/π)min(1,L/β), with the zero L case interpreted as zero. This is an actual one-dimensional circle of directions, not a virtual disk or assumed boundary trace. Integrate over Γ, obtaining (2). Under e_p≤a/2, L≥√(d/(tr))/(2√2); use min(1,L/β)≥(1/(2√2))min(1,√(d/(tr))/β), giving (3). Strict boundary events do not harm either estimate since we only ever count strict physical inclusions. The original closed case thus follows as well.

## Interaction with earlier own-sphere circle inverse
When a true hit is within δr of a point on an actual own-sphere circle, d≤δr and e_p≤2δ by radial normalization, unless p=c. If δ=O(√ρ), then e_p²=O(ρ); every such hit with d≥C tρr for sufficiently large absolute C meets e_p≤a/2. So the earlier actual circle localization inverse now gives an averaged square-root depth bound for its not-too-shallow marks, not merely separate cap counts. Shallow marks remain possible and explicitly excluded from the positive conclusion. The improvement is especially meaningful near small actual circles β<1, but does not by itself settle free-ball strong nets. No claims about arbitrary prescribed dyadic tables or unrestricted radius spread.

## Exact independent physical replay
check.js directly uses rational unit-sphere directions, actual interior points, latitude circle radius 4/5, and real tangent balls. It checks the cap-fraction algebra and two sufficient triangle-inequality certificates using squared distances, no floating premise or projected sign substitution. The replay is a consistency test, not a substitute for the general integration proof.
