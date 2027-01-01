# Negative architecture: augmenting the quadratic skew-line Delaunay grid by extra contacts

## Exact result and scope

Let A_i=(t_i,0,0), i=0,...,m-1, with strictly increasing real t_i, and B_j=(0,s_j,1), j=0,...,l-1, strictly increasing s_j, m,l>=2. For every pair of consecutive intervals i,j, the four affinely independent sites A_i,A_{i+1},B_j,B_{j+1} have a unique ordinary circumsphere that strictly excludes all other A/B sites. Call these (m-1)(l-1) true original grid spheres.

Add L arbitrary distinct labels C outside the original stock, no requirement of genericity. A grid cell is excluded if its original sphere contains at least one added site strictly inside. Let E be number of excluded cells. On the other grid cells the original sphere remains empty inside, though it may gain boundary contacts. Call a retained cell enriched if at least one added C lies on its sphere. Call it **true five affine-GP enriched** if exactly one added boundary label lies on it and the five contact sites have every four affinely independent (so their convex hull is a triangular bipyramid).

Then, uniformly in all original line parameters and added points,
 enriched <=4L+4E,
 true-five affine-GP enriched <=2L+4E.

Both per-extra constants 4 and 2 are attained for E=0 by explicit actual rational geometry. In particular augmenting a quadratic original skew-line tetra grid with O(n) new sites while discarding only o(n²) of its cells cannot yield Theta(n²) actual strict 5-label triangular-bipyramid contact cells *from those original grid spheres*. This is a robust negative result for that specific architecture, not a universal subquadratic bound on actual five-point degeneracies, and not a theorem about all Delaunay cells after perturbing/moving the original line sites. It informs but does not resolve the cyclic fixed-level extremality conjecture.

## 1. Actual spheres and additive power

With t=t_i,t'=t_{i+1}, s=s_j,s'=s_{j+1}, the sphere power written as squared norm minus affine is

 Q_ij(X,Y,Z)=X²+Y²+Z²-(t+t')X-(s+s')Y-(1+tt'-ss')Z+tt'.

It vanishes on the four designated sites and is positive on every other old line site, because restricting to A yields (X-t)(X-t') and to B yields (Y-s)(Y-s'). Radius positive by the distinct contacts. The four contacts affinely independent since the difference vectors include independent x,y,z components (two skew lines). Thus this is an actual strict ordinary empty sphere with those exact four old labels.

For an added C=(x,y,z),

 Q_ij(C)=F_i(C)+G_j(C)+x²+y²+z²-z,

 F_i=(1-z)t_i t_{i+1}-x(t_i+t_{i+1}),
 G_j=z s_j s_{j+1}-y(s_j+s_{j+1}).

Original cell excluded iff some added label makes Q negative; retained enriched iff all added label powers nonnegative and at least one zero.

## 2. At most four local-minimum exceptions per label

For the row feature chain (u_i,v_i)=(t_i+t_{i+1}, t_i t_{i+1}), u_{i+1}>u_i and consecutive secant slopes are exactly t_{i+1}:

 (v_{i+1}-v_i)/(u_{i+1}-u_i)=t_{i+1}.

They increase strictly. Thus every affine functional of the chain, unless constant, is strictly slope-monotone (increasing if coefficient on v positive, decreasing if negative, constant nonzero if coefficient on v zero). A local minimum means neither existing adjacent index has strictly smaller value. A strictly convex sequence in this sense has at most two local minima (single one or two adjacent tied minima), a strictly concave one has at most two (endpoints, with the two-index/tie case included), and a nonconstant linear chain functional at most one. Identical analysis for columns. If there is just one grid interval in one direction, the single row/column automatically contributes at most one local minimum.

The only potentially constant factor with nonzero chain length and zero coefficients is F when z=1 and x=0, or G when z=0 and y=0. In the former C lies on old B line, and Q on any grid sphere becomes (y-s_j)(y-s_{j+1}), so zero forces C equal an old B label, excluded by distinctness; analogously for G. With two chain indices both values may tie even if coefficients nonzero, but at most two minima already. With three or more strict-convex-chain points, constant affine functional means both coefficients zero.

Fix an enriched retained grid cell and choose one added boundary label C of it. If both its row and column indices are local minima of F and G, charge to that label. There are at most 2*2=4 such cells per label with any zero. Otherwise at least one adjacent row or column has strictly smaller power for that C, and hence is excluded (since current cell has zero). Charge the enriched cell to one such excluded neighbor. A fixed excluded grid cell has at most four distinct grid neighbors, so it receives at most four charges no matter which added labels witness them. Summing yields enriched<=4L+4E. If E=0 every enrichment is a local-minimum event.

## 3. Refined affine-GP count

At least one of z and 1-z is strictly positive. Thus at least one of the row/column functionals is strictly convex when there are at least three intervals; even for only two intervals equality of adjacent values is governed by the same secant formula. Suppose F has positive coefficient 1-z and two local minima, adjacent at intervals sharing old A vertex A_h=(t_h,0,0). Equality of F values implies x=(1-z)t_h. Since z!=1, if z=0 and x=t_h then C=(t_h,y,0); if y=0 this is the prohibited old A label. If z=0 with y!=0, G is nonconstant linear, so at most one column minimum, giving at most two exception cells already. For z!=0, write beta=y/z; then C=(1-z)A_h+z*(0,beta,1), lying in the affine plane spanned by A_h and the entire B line. Every sphere at one of the two equal row minima also has A_h and both B contact labels on it, so C together with these three old labels is a coplanar four-label subset. Such a cell is NOT true-five affine-GP. The same argument with G convex, two adjacent minimum columns gives y=z s_h, and when z!=1 put alpha=x/(1-z), obtaining C=(1-z)*(alpha,0,0)+z B_h in the plane spanned by B_h and the entire A line. If z=1 and x nonzero, F is nonconstant linear and again at most two exception cells even without degeneracy. Constant-factor zero cases already excluded.

It follows that per added label there are at most two true-five affine-GP retained cells where both coordinate indices are local minima: either the strictly convex factor has unique local minimum (other factor at most two), or if it has two adjacent minima these are affine-degenerate except the limiting linear-other-factor cases which still number at most two. The same grid neighbor charging for all other true-five affine-GP cells gives <=2L+4E.

## 4. Sharp E=0 examples and independent exact replay

Four-contact enrichment upper attained (not affine-GP): choose A t=(-1,0,1), B s=(-3,-2,2,3), one C=(0,0,-5). F=0 on both A intervals, G=-5*s_j*s_{j+1}; constant x²+y²+z²-z=30. B endpoint intervals have product6, so zero at all four edge-column cells; the center column product -4 yields positive power50. All six old grid spheres retained, exactly four enriched, none of these five-label sets fully affine-GP (structural coplanarity).

Affine-GP refinement attained: A t=(-2,-1,1,2), B s=(-3,-1/2,1/2,3), one C=(0,0,-2). F=3*t_i*t_{i+1} has unique minimum -3 at central A interval; G=-2*s_j*s_{j+1} has endpoint minima -3; constant6. Hence exactly the two central-row/endpoint-column grid spheres touch C, all other powers positive. Each five-contact configuration has every four labels affinely independent: A contact pair x=±1, B pair on x=0,z=1 with neither y=0, and C on z-axis z=-2, so every four determinant nonzero (also checked exactly). A sphere contains all five among its contacts, so by strict convexity these five are extreme, giving true triangular bipyramid. No claim that the whole original line stock is affine GP; only the five contacts relevant to strict five-cell geometry are affine GP.

verify.py constructs exact rational centers/radii of every grid tetrahedron, independently compares all real sphere powers to the additive formula, checks original strict outside signs and every new excluded/retained/enriched cell, exact five-label affine determinants, and both local-minimum charge capacities and per-negative-cell degree4. Other actual rational controls add sites exactly on selected old spheres by rational reflections plus unrelated points. Native exact PASS 42 stocks, 5,675 original grid cells, 5,315 excluded, 16 retained enriched, 9 true-five affine-GP, 7/3 local-minimum exception counts, 9/6 neighbor charges, 248,043 exact physical power checks. Full records include original t,s and every actual rational added site. Run python verify.py, compare first JSON output to replay.json and check PASS.

Scope again: this does not rule out freely designed four-dimensional polytopes with many bipyramid facets, or augmented grids whose original geometric coordinates/circumspheres all change, or quadratic discard. It is an exact obstruction specific to preserving the actual original quadratic stock of spheres, even up to subquadratic losses.
