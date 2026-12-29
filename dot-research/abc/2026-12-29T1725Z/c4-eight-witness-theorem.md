# Strict rational K8 exact-pair witness for two ratios

**Scope.** C4, two axis-aligned ellipse ratios freely translated and scaled, threshold two. This is a genuine eight-site full exact-pair union, independently checked by constructing strict rational-center witness ellipses directly. It shows the obstruction through 237/100 in `c4-eight-deletion-theorem.md` does not extend to all ratios. It does not determine the optimal K8 threshold.

In the squared-axis-ratio metric Q_ρ(x,y)=x²+ρ y² use
```
ρ_L=1/2000, ρ_H=214,
g=sqrt(ρ_H/ρ_L)=sqrt(428000)<655.
```
The eight distinct integer sites are, in order 0 through 7,
```
(-660298, 1000000)
(-646311, 179515)
(-630327, -705714)
(752273, -492709)
(1000000, -506148)
(-685693, -830480)
(-1000000, -1000000)
(-789605, -480783)
```

All 56 oriented triangle determinants are nonzero (minimum absolute determinant 732934217). There are exactly 25 proper crossing pairs of disjoint-endpoint segments. For every one of those crossings the sign of the x² lift interpolant comparison and the sign of the y² lift comparison are opposite, and all edges incident to crossings have consistent ownership between the two metrics. This gives the crossing graph two-color criterion of the source. In detail let (a,b),(c,d) be crossing segments, and compute signed determinant
```
D_m = sign orient(a,b,c) * det([x,y,1,m²] at a,b,c,d)
```
for m=x,y. Then D_m>0 means f=(c,d) lies above e=(a,b) at their crossing in that lifted coordinate metric, so e is lower. This follows because the lift residual at d against the plane through a,b,c has sign D_m and is multiplied by a strictly positive interpolation factor along c,d. All D_x D_y<0. The crossing's unique positive switch of ρ is −D_x/D_y; the minimum and maximum among the 25 switches are exactly
```
ρ_min=22569075062357893329/42943953443801770239746,
ρ_max=149357780054579659313/698726273867860271.
```
The chosen rational metrics satisfy ρ_L<ρ_min≤ρ_max<ρ_H; every crossing strictly reverses and its selected sides agree with the two-color ownership. The minimum absolute crossing coordinate determinant is 733365974179667996980. The source segment-crossing criterion already implies that the union of the two exact-pair graphs is K8.

## Independent direct ellipse replay

For an independent proof not relying on the crossing criterion, the supplied `c4-eight-witness-replay.py` directly computes the equal-metric-distance bisector and strict outsider inequalities for every unordered pair in each metric. Let p,q be endpoint sites, dx=q_x−p_x, dy=q_y−p_y (all dx≠0 here). The lifting plane through their heights has slope coefficients
```
α=α0−dy s, β=dx s, α0=(Q_ρ(q)−Q_ρ(p))/dx.
```
The residual for each other point r imposes one strict bound on s, positive triangle orientation giving an upper bound and negative giving a lower bound. The exact rational lower/upper endpoints determine feasibility. When feasible choose a midpoint (or a rational distance beyond the only finite bound). The physical center is (α/2,β/(2ρ)). Both endpoints have equal positive squared metric distance and all other six points have strictly greater distance. Increase the common squared radius by half the minimum strictly positive residual; the resulting **open** ellipse contains exactly the two endpoints. All operations use Python Fraction.
 
The direct computation gives 18 strict exact-pair edges under each metric, intersection of edge sets of size 8, union exactly 28 = choose(8,2), every radius slack strictly positive. Thus H_g(8,2)=7 at g=sqrt(428000). For the same coordinates every greater separation of both endpoint metrics also works; hence every larger ratio works after common anisotropic coordinate rescaling. In particular the open upward interval of all K8-realizable ratios is nonempty, and its infimum g*_8 satisfies
```
237/100 ≤ g*_8 < 655.
```
The lower bound comes from the independent deletion obstruction through 237/100; the upper bound from this exact strict witness. As with the seven-point critical ratio, finite strict semialgebraic feasibility and monotonicity under further metric separation imply the endpoint is algebraic and the feasible set is an open ray. This follows from the same source proof of the seven-point case, now using all 28 segment pairs. This witness does not claim optimality.

Run `python3 c4-eight-witness-replay.py`. Output is in `c4-eight-witness-replay.txt`. No numerical search appears in the replay; the integer sites above are the entire input.
