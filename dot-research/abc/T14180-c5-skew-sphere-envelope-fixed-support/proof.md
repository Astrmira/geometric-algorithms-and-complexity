# Envelope rigidity of doubly tangent spheres to two skew lines: fixed analytic and semialgebraic supports

## Statements, independent of the line-degree quantitative packet

Use arbitrary skew lines A(t)=(t,0,0), B(s)=(s c,s d,1), c²+d²=1, d>0, after Euclidean similarity. Here d denotes sine of the skew angle, ambient dimension3. Their two-parameter family of spheres tangent to both lines has center C(t,s)=(t,(s-ct)/d,(1+t²-s²)/2), squared radius ||C||²-t², and ordinary power

 F(t,s,p)=(1-z)t²+z s²-2(x-y c/d)t-2(y/d)s+||p||²-z, p=(x,y,z).

**Envelope theorem.** The set of physical points p for which F=F_t=F_s=0 for some t,s is exactly the two lines A and B. Thus no other smooth envelope of this real sphere congruence exists in that sense. Off A/B the parameter conic F(t,s,p)=0 is everywhere regular; in fact its projective homogenization is nondegenerate/irreducible over C.

**Fixed-support density theorem.** In the original consecutive-pair×pair ordinary Delaunay grid of two skew lines, midpoint parameters range in fixed compact intervals, adjacent A/B gaps→0, and midpoint empirical laws tend weakly to nonatomic μ,ν. Augment by dense finite samples (Hausdorff distance→0) of a fixed compact support K in R3. K may be:
(a) a finite union of nonconstant real-analytic parametrized compact arcs whose maps extend analytically to neighborhoods of each compact parameter interval, none lying in A or B;
or (b) any fixed compact semialgebraic set (including curves, surfaces, solids, corners, mixtures) intersecting A union B only in finitely many points.

Then the proportion of original grid spheres which remain empty inside after augmentation and acquire one or more additional boundary labels tends to zero. Arbitrarily many original spheres may have been excluded by the extra labels; no assumption that most survive. This is an ordinary physical sphere result, not abstract traces. No uniform claim over varying/degenerating supports, supports truly containing original line subsegments, newly generated non-grid cells or freely chosen H(16,3) stocks.

For compact C¹ curves off the old lines (or finite intersections), and compact C² smooth surfaces off the old lines (or finite intersections), including finite smooth boundary strata, the same limit holds when μ×ν is absolutely continuous w.r.t. planar Lebesgue measure. We do NOT claim arbitrary product nonatomic laws for nondefinable C¹/C² supports.

**Fixed semialgebraic mesh corollary (some power saving).** If in (b) the A/B grids have N-scale quasiuniform mesh, namely O(N) intervals each, lower and upper adjacent gaps comparable to 1/N, and extra Hausdorff mesh O(1/N), then retained enriched count O_K(N^{2-ε}) for some ε>0 depending on fixed geometry/support. This is an existential fixed polynomial degree exponent, not the explicit third-line O(N^{3/2})/horizontal O(N) bound from the separate line packet, and not uniform over changing semialgebraic complexity.

## 1. Complete conic degeneracy and envelope classification

For z unequal to 0,1, put alpha=(x-y c/d)/(1-z), beta=(y/d)/z. Direct completion of squares gives

 F=(1-z)(t-alpha)²+z(s-beta)²
   -z(1-z)[alpha²+beta²-2c alpha beta+1].

The last bracket is strictly positive for |c|<1 (the two lines skew, not parallel). The projective conic matrix after affine translation of t,s is diagonal with all three entries nonzero, hence nonsingular and irreducible over C: a reducible quadratic in the projective plane is a union of lines and necessarily singular at their intersection. Simultaneous gradient-zero point in parameter plane would be t=alpha,s=beta, where F is nonzero. This argument includes z outside [0,1] (hyperbola) and strict interior (ellipse).

If z=0, F=t²-2(x-y c/d)t-2(y/d)s+||p||². When y !=0 this is a nonsingular parabola (its s derivative fixed nonzero; homogeneous conic determinant -(y/d)² !=0), irreducible over C. When y=0, p=(x,0,0)=A(x), and F=(t-x)². If z=1, F=s²-2(x-y c/d)t-2(y/d)s+||p||²-1. For x-y c/d !=0 this is again nonsingular parabola, irreducible. Otherwise p is exactly B(y/d), and F=(s-y/d)². Thus the only envelope points are the original two lines, whose double-line conics have every compatible t or s as singular parameter. No further degeneracy for skew angle c in (-1,1).

This explicit classification is also a local condition independent of support differentiability.

## 2. Independent analytic-arc proof by finite fibers

Let p(τ) be a nonconstant real analytic map on a neighborhood of compact interval J, not wholly contained in either original line. Its stationary parameter set is finite: some coordinate derivative is not identically zero and has only finitely many zeros on J by analyticity in a neighborhood. Its parameter values on A or B are finite as well: each line is specified by two affine equations, and at least one pullback is nonidentically zero. Isolated endpoints included as special parameters.

At every other τ, F(t,s,p(τ)) is an irreducible degree2 polynomial in t,s. Its derivative in τ, F_τ, is degree at most2. If they had a common complex polynomial factor of positive degree, irreducibility forces F_τ=lambda F, with scalar lambda. The total of t² and s² coefficients is 1 for F and 0 for F_τ. Hence lambda=0. But F_τ identically zero forces z'=0 by squared coefficients; then y'=0 by s coefficient, and x'=0 by t coefficient, contradicting p'!=0. Thus the two polynomial curves have no common component. By elementary plane-curve Bezout they intersect in at most four isolated complex points (if derivative has lower degree the bound decreases; if a nonzero constant there are none). In particular fibers in (t,s) of the simultaneous equations F=F_τ=0 are finite at each nonspecial τ. At each special τ, F is still a nonzero polynomial (t²+s² coefficient sum1); its zero set dimension at most1. Include all these special fibers and endpoints in a candidate set.

Restrict parameters to compact t,s box and τ interval. The graph is globally subanalytic / definable in R_an because the real analytic components and derivatives are analytic on a neighborhood of compact domains. Finite-fiber dimension theorem (or definable cell decomposition) gives dimension at most1 over the nonspecial part (base τ interval has dimension1 and fibers dimension0). Finitely many special fibers have dimension <=1 as well. Projection to (t,s) has dimension <=1. Definable closure retains this dimension. In particular via cell decomposition in coordinate order t then s, for all but finitely many t the fiber in s is finite; possible vertical intervals occur over finitely many t. Consequently every product of non-atomic μ,ν assigns this closed projection measure zero, by Fubini. This does not assume they are absolutely continuous. For rational arcs analytic on a compact neighborhood the same argument is semialgebraic.

## 3. More natural projection-Sard argument for compact supports

Let S be a smooth stratum of a compact semialgebraic support K, after removing its finitely many points on A union B; the removed points handled below. We use finite smooth semialgebraic stratification (standard in real algebraic geometry), including all boundary strata, of arbitrary dimension m<=3. Let

 M_S={(t,s,p) : p in S, F(t,s,p)=0} subset R² × S.

At every such point the parameter-plane derivative (F_t,F_s) is nonzero by the envelope theorem, since p off lines. Thus M_S is a smooth semialgebraic submanifold of dimension m+1. Consider projection pi: M_S -> R². Its derivative sends tangent vector (dt,ds,v) to (dt,ds), with constraint

 F_t dt+F_s ds + d_pF[v]=0,  v in T_p S.

If d_pF is not zero on T_pS, every (dt,ds) can be obtained by choosing v appropriately, so pi is a submersion there. If d_pF vanishes on all tangent vectors, the projection derivative image is precisely the one-dimensional kernel of the nonzero parameter gradient. Hence tangency/stationarity relative to the stratum is exactly criticality for pi.

By classical smooth Sard, and semialgebraic nature of the map, its set of critical values is semialgebraic of dimension <=1 (if m=0 all values are a curve, immediate). This is the standard semialgebraic Sard theorem; see M. Coste, *An Introduction to Semialgebraic Geometry*, Theorem 4.8, https://perso.univ-rennes1.fr/michel.coste/polyens/SAG.pdf (p. 67 PDF), referring to BCR Ch.9 §5. Equivalently smooth Sard gives planar Lebesgue measure zero, and a semialgebraic subset of R² with dimension2 contains open cell, so dimension <=1. Finite stratification permits union. If p is one of finitely many removed points on A/B, F=0 forces respectively vertical line t=t0 or horizontal s=s0; each has product-nonatomic mass zero. Thus closure of whole candidate critical set is finite union of definable dimension <=1 and such lines, hence product-nonatomic null by the same cell argument as section2. This covers full-dimensional semialgebraic supports too: a contact global minimum in an interior stratum would require gradient in p vanish, but even if impossible generally the stationarity classification is necessary and valid.

For an arbitrary compact smooth curve with C¹ regular charts, M has dimension2 and projection is C¹ between equal dimensional manifolds, sufficient for Sard (smoothness order r>max(dim domain-dim target,0) is 1). For surface C² regular charts, M dim3, projection C² sufficient. Include finitely many lower-dimensional smooth strata (boundaries/arcs/points); Sard again. If support intersections with A/B finite, isolate lines as above. These critical value sets need not be definable, so only assert ordinary Lebesgue null via Sard and thus null under absolutely continuous planar laws. We explicitly avoid arbitrary product singular nonatomic claim in this nondefinable case. A support containing actual portions of A/B could have positive parameter sets by envelope classification; no exclusion asserted there.

## 4. Physical retained-enrichment density via global minima, not just local tangent analogy

Use exact grid-sphere formula from separate quantitative line packet: for midpoint parameters t,s of adjacent gaps a,b, actual old tetra circumsphere power is
 Q_grid(p)=F(t,s,p)-[(1-z)a²+z b²]/4.
Thus as max old gaps→0, these powers converge uniformly on fixed compact added support K to F for converging t,s. The old tetra spheres are true ordinary positive-radius empty spheres on the original two lines because power restricted to each line has its two consecutive samples as roots.

If an enriched retained cell has contact extra p_n in dense sample K_n subset K, no sampled point has negative power and p_n has zero. From any subsequence of such midpoint pairs, take a convergent further subsequence (t_n,s_n,p_n)->(t*,s*,p*) by compactness. For every q in K, choose q_n in K_n tending to q by Hausdorff convergence. Uniform power convergence then implies
 F(t*,s*,q)>=0 for all q in K, and F(t*,s*,p*)=0.
Thus p* is an actual **global minimum** of F restricted K, with value zero, not merely approximate local tangency. On its smooth stratum derivative must vanish along every stratum tangent, and for analytic arcs at interior regular parameter F_τ=0; at endpoints included separately. Hence limiting parameter belongs to critical projection or endpoint special set described above.

Alternatively define the compact closed target set Z_K={ (t,s) in parameter box : min_{p in K} F(t,s,p)=0 }; minimum is continuous by uniform continuity of F over compact K. All limiting enriched retained parameters lie in Z_K. It is contained in above product-null set for semialgebraic/analytic hypotheses, Lebesgue-null for smooth hypotheses. If there were targeted midpoint pairs outside any fixed neighborhood of Z_K at arbitrarily late stages, compact subsequence would contradict. Therefore eventually all targeted pairs lie in any specified closed ε-neighborhood, whose limiting product-law mass tends to zero as ε→0 by continuity from above. The empirical midpoint product laws converge weakly to μ×ν; Portmanteau bounds limsup target fraction by that neighborhood mass. This proves exact o(grid) density, allowing arbitrary discarded cells. No genericity needed of original line samples or added points; only actual strict/weak ordinary signs and stated density/support hypotheses.

## 5. Quantitative fixed semialgebraic support via polynomial elimination

Let K compact semialgebraic with finite intersections with A/B, and fix compact parameter rectangle D. Function phi(t,s)=min_K F(t,s,p) is continuous semialgebraic (existence of minimizer on compact K, and quantifier elimination applied to existence and universal minimum inequalities). Its graph has dimension2 in R³; every lower-dimensional semialgebraic set is contained in a nonzero algebraic hypersurface (standard elementary real algebraic geometry). Thus some fixed nonzero polynomial R(t,s,u) vanishes on this graph. Strip the maximal factor u^e to write R=u^e S with S(t,s,0) a nonzero polynomial. Whenever phi!=0, S(t,s,phi)=0, so |S(t,s,0)|<=C|phi| by bounded polynomial derivative on compact graph parameter range. Zero set Z_K has semialgebraic dimension<=1 from section3, so if nonempty lies in some nonzero polynomial Q0(t,s)=0; when empty choose Q0=1. Put P0=Q0*S(t,s,0), nonzero. Then for any small |phi|,
 |P0(t,s)|<=C' |phi(t,s)|
 (if phi=0 the left vanishes; otherwise Q0 bounded on D).

At any retained enriched midpoint, contact gives phi<=O(h²) by uniform power correction where h=max A/B gap. Every K point at distance η from an added sample has Q_grid>=-Cη by uniform Lipschitz of power on compact set, hence phi>=-C(η+h²). With h=O(1/N), η=O(1/N) the midpoint satisfies |P0|<=C/N. Apply exact separated-grid polynomial sublevel count in prior line packet with fixed positive degree D0 of P0 (if constant, sufficiently small sublevel empty); O(N² * N^{-1/D0}+N)=O(N^{2-ε}), ε=min(1,1/D0)>0. Constants and degree are support-specific; no explicit uniform D0 claimed. This is not the sharper explicit fixed-line degree2/4 result.

## 6. Independent exact controls

verify.py checks 546 rational point/angle conic-matrix determinants against closed formula, irreducibility determinant classification and completed-square value, 2,184 coefficient derivative checks for nonzero directions. Additionally 12 actual finite grid stocks augmented by dense rational samples along a fixed nonlinear rational curve and a fixed rational surface patch off both lines, for two skew angles and three mesh sizes. The curve/surface obtained by rational xy rotation of a radial-plus-tangent parameterization around central sphere center, preserving squared norm 1/4+u² (+v² on surface); all z coordinates strictly between old line heights. The central original grid sphere contacts a sampled extra as constructed, with others exterior, while other original cells may be excluded. Exact full grid sphere power values independently checked against correction formula, at limit central contact verify nonzero parameter gradient (the envelope claim). Native PASS 1,324 actual grid cells, 928 excluded, 396 retained, 12 enriched exact contact cells, 131,876 physical power checks, 772 actual rational added sites. The analytic/dimension/Sard asymptotic result is proved above, not inferred from these finite controls. Run python verify.py and compare first JSON output line to replay.json.

The third-line explicit degree2/4 quantitative and general skew-line robust grid-enrichment packets are separate. All these fixed-support architecture theorems inform the conjectural asymptotic cyclic extremality; no claim arbitrary free physical configurations reduced to them.
