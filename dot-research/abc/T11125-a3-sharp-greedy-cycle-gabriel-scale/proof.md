# Sharp diameter scale of a non-Gabriel edge in a strict greedy cycle

Let C be a finite set of distinct actual planar sites, with an undirected Hamiltonian cycle itself strict station navigating (all ordered pairs have a strictly closer adjacent neighbor). Suppose a cycle edge su of length L has a third actual vertex a in its closed diametral disk. Then
diam(C)/L < M,
where
M = max_{0≤θ≤π/4} [sqrt(1+(sqrt(3)/2)sin(2θ))+cos θ]
  = 2.19606131416076...
is a strict sharp supremum, already approached by five-site rational GP stocks with strict pair-distance comparisons. No generic distance assumptions are needed for the upper bound. This sharpens the earlier simpler diameter≤3L lemma used in the cycle-rank-one planarity tax, and yields as corollary coefficient 4M≈8.7842453 instead of 12 from the same fixed CDT-wedge replacement construction, retaining all bridge cuts (not a claim that 4M is the actual optimal planarity price). The exact geometric constant M is the principal result.

## 1. All true cycle points lie in two smaller local regions
Normalize s=(0,0), u=(1,0) by similarity, so L=1. Set r=|sa|, q=|ua|, relabel s,u if needed to have r≤q. Nontrivial a in closed diam disk gives r,q>0, r²+q²≤1 and individually r,q<1. Thus r≤1/√2.

Remove edge su and traverse its complementary cycle path s→...→a→...→u. For target s, distances along that path cannot have any weak local minimum at an internal vertex (both neighbors would fail strict progress). Every vertex on prefix s→a has distance to s at most r: if some prior value>r, the portion from there to final u (distance1>r) contains an interior minimum of value≤r, contradiction. Similarly every suffix a→u vertex has distance to u at most q. These arguments allow all distance ties.

Moreover for target a, the source s cannot improve through edge su (q≥r); any strictly decreasing path from s to a must take the complementary prefix (cycle degree2 and no backtracking in a strict path). Thus every prefix vertex also lies in closed radius-r disk centered a; all interior prefix vertex distances to a strictly <r (except s itself). We have contained all cycle stations in
K = closed B(s,r) ∩ closed B(a,r) (prefix)
and closed B(u,q) (suffix).

The within-prefix diameter ≤2r≤√2 and within-suffix diameter ≤2q≤2. A cross distance at most q + max_{p∈K}|u−p|. It remains a simple exact lens maximization.

## 2. Farthest point from u in the equal-radius lens
Write a=(a_x,a_y), and reflect in x-axis if convenient. Circle identity gives a_x=(1+r²−q²)/2≥r² (because r²+q²≤1). Define A(r)=sqrt(1+√3 r sqrt(1−r²)). We claim every p∈K has |u−p|≤A(r).

A maximizer of convex distance on the compact lens lies on its boundary (an interior maximizer of distance to another point cannot occur). Boundary consists of arcs of the two radius-r circles and their two intersections. These circles' centers are distance r apart.

- At a circle intersection p, the triangle s,a,p equilateral. If a direction angle is θ_a from positive x-axis, |θ_a|≤arccos r since a_x/r≥r. Its two possible p directions are θ_a ± π/3. Thus p_x ≥ r cos(arccos r+π/3) = r²/2−(√3/2)r sqrt(1−r²). Using |p|=r, |u−p|²=1+r²−2p_x≤A(r)².
- An interior-arc local maximum on the circle centered s would be p=(−r,0), farthest point from u on that entire circle. It is not in the other disk: |p−a|²=2r²+2r a_x>r². Interior circle stationary nearest point is a minimum, not maximum; arc endpoints are handled above.
- An interior-arc local maximum on circle centered a would be p=a+r(a−u)/q, the farthest circle point from u; here |u−p|=q+r. If p∈B(s,r), expanding |p|²≤r² gives a_x−r²≥rq/2, or 1−r²−q²≥rq. Then (r+q)²≤1+rq≤1+√3 r sqrt(1−r²)=A(r)². Thus this possible arc maximizer is also bounded. When r,q>0 the second bound is strict compared to A(r) at the sharp critical r.

These cases exhaust the boundary and prove the lens claim.

Therefore D=diam(C)≤max(2, q+A(r))≤M, after putting r=sinθ. Since f(θ)=A(sinθ)+cosθ has f(0)=2, its maximum≥2. Equality cannot actually occur for a strict cycle: the unique critical maximizing r lies strictly in (0,1/√2), q must attain sqrt(1−r²), and lens corner maximizer p must meet both radius-r circles. At that parameter arc stationary case is strictly inferior, s/a endpoints are inferior (dist to u at most max(1,q)<A), and any other true prefix vertex has |p−a|<r by strict s→a path. Hence exact lens-maximizing corner cannot be a true vertex. This yields strict D<M (not important for subsequent length corollary, but clarifies supremum).

## 3. Exact constant and unique maximizer
For 0≤θ≤π/4, f'(θ)=√3 cos(2θ)/(2 sqrt(1+(√3/2)sin(2θ)))−sinθ. First term strictly decreasing (positive numerator decreases and positive denominator increases), second term also decreasing when subtracted. Derivative positive at0, negative atπ/4; exactly one zero, unique maximizer. Let z=sin²θ. Critical equation
√3(1−2z)=2 sqrt(z) sqrt(1+√3 sqrt(z(1−z)))
is equivalent after squaring once to 3−16z+12z²=4√3 z sqrt(z(1−z)), and squaring again gives
192 z^4−432 z^3+328 z²−96 z+9=0,
with original positive sign 3−16z+12z²>0 and z∈(0,1/2). Uniqueness follows from derivative argument, avoiding any extraneous polynomial root. Exact bracket 1819324801/10^10 < z < 1819324803/10^10 certified by integer polynomial signs and positive unsquared branch. Numerically r≈0.42653543838, q≈0.90447085072, A≈1.29159046344, M≈2.19606131416.

## 4. Sharpness at five sites: a real strict cycle approaching M
Use optimizing r,q above (q=sqrt(1−r²), r<q). Set s=(0,0), u=(1,0); a=(r²,rq) lies on diam circle of su, |sa|=r,|ua|=q. Let p be rotation of a around s by +60 degrees:
p=(r²/2−√3 rq/2, rq/2+√3 r²/2).
Then |sp|=|ap|=r, p_x<0 at maximizing r (indeed r<√3 q), |up|=A. Let y=u+q(u−p)/A. Then |uy|=q and |py|=A+q=M. This limiting stock need not itself be strict nor GP.

Make arbitrarily small perturbations: move p slightly toward midpoint of s,a, giving both |sp|,|ap|<r by strict convexity; move y slightly toward u then slightly off its collinear line with p,u, preserving |uy|<q. The cyclic order is s,p,a,y,u,s. Explicit row proof for nearby strict perturbation:
- s reaches p,u directly, improves toward a via p (the strict just created), and toward y via u because y_x>1 near limit and |uy|<q<1<|sy|.
- p reaches s,a directly, improves toward u via s or a since |pu|≈A>1>q, and toward y via a since |ay|≤|au|+|uy|<2q<M≈|py|.
- a reaches p,y directly, improves toward s via p (|ps|<r), and toward u via y (|yu|<q).
- y reaches a,u directly, improves toward s via a (r<|ys|), and toward p via a (|ap|≈r<|yp|).
- u reaches y,s directly, improves toward a via s (r<q), and toward p via s (|sp|≈r<A).
All comparisons other than the three explicitly made strict already had strict margins at limit. Finally move a slightly inside su diam disk if desired, preserving all strict row comparisons, and choose generic rational approximations of p,a,y arbitrarily close (s,u remain rational exact). This removes every collinear triple and, if desired, all pair-distance ties while retaining diam witness, strict navigation, and |py|→M. Thus upper M is sharp as supremum on GP rational five-site stocks. No extrapolation from numerical controls.

## 5. Corollary improving unicyclic residual bound
The previous a3-unicyclic-tax proof replaces only non-Gabriel edges of the unique cycle block C, each by at most four actual CDT wedges, and retains all original bridges and all strong Gabriel edges. For each replaced edge e, its cost scale now D_C≤M|e|, so total charged ≤4M|e|. Hence
C_opt−W_0 ≤ W(R_b)+W(R_C\Q)+4M W(Q) ≤ W(R_b)+4M W(R_C)
for any strict unicyclic graph, allowing nearest ties and no3collinear. This is an improved certified coefficient, not proved sharp for the price itself. The exact scale M theorem is stronger than a mere bound on length ratio.

## Exact replay
check.js includes explicit GP integer cycle s=(0,0),u=(1000,0),a=(200,390),p=(-220,350),y=(1840,-250), with diameter/L≈2.14560015>2, all20 rows strict and witness squared sum984200<edge squared1000000. It then proposes rational approximants at K=100...10^6 using rational unit-circle parametrization r,q and rounded proposed p,y, checks every actual geometry row with BigInt squared distances/orientations, witness disk, and exact diameter, yielding ratio≈2.19606004537. The root interval polynomial sign check is exact integer arithmetic; displayed ratios approximate. Actual approximation convergence in theorem uses the exact optimizer and open perturbation argument, not finite rounding data.
