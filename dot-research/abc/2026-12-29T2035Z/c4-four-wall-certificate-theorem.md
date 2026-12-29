# Four switching walls suffice: exact chamber-distance witnesses and coordinate-only elimination

**Scope.** C4, fixed rational point stock with a consistent two-layer crossing coloring as in `c4-fixed-stock-hyperbolic-theorem.md`. This result gives an exact small geometric witness for the metric quotient, necessary conditions solely in point coordinates, and a complete small-wall metric elimination test. It does not prove a new variable-stock K8 ratio lower bound on its own.

Write each crossing's oriented comparison n_i in Lorentz coordinates, as in that theorem. The corresponding open hyperbolic halfplane chambers are
```
P_+={p:<p,n_i>>0 for all i}, P_-={q:<q,n_i><0 for all i}.
```
Every n_i is spacelike. For an index subset I let P_+(I),P_-(I) be the open chambers obtained by retaining just those comparisons. Distances denote infima; closures at ideal points are understood in the compactified hyperbolic disk. Assume first that the **full two strict chambers are nonempty**. This automatically ensures every retained subchamber is strictly nonempty.

**Theorem.** The full hyperbolic chamber distance equals
```
dist(P_+,P_-)= max_{I, |I|≤4} dist(P_+(I),P_-(I)).
```
If the full chambers share a finite or ideal closure point, both sides are zero. Otherwise the positive full distance is witnessed by at most two active walls at each of its minimizing feet, thus at most four crossing pairs total. This is an exact distance witness, not merely an upper bound on the number of active equations in a local optimizer.

## 1. Proof of the four-wall witness

All subchamber distances are at most the full distance, because deleting inequalities only enlarges both chambers. If the full closure shares a finite or ideal point, the full distance is zero (as proved in the fixed-stock theorem), and this proves equality immediately.

Otherwise the fixed-stock theorem proves that the positive minimum d is attained at finite closure points p,q. Write v for the unit tangent vector at p pointing along the geodesic toward q. In the Minkowski hyperboloid model, <p,p>=1, <v,p>=0 and <v,v>=−1. The Riemannian tangent product is the negative Lorentz product. For every active positive-chamber wall at p, its oriented Lorentz normal n_i is tangent at p and is an outward Euclidean normal in that positive-definite tangent plane: a feasible tangent direction w satisfies <w,n_i>≥0, equivalently the Riemannian product (w,n_i)≤0. All w satisfying the active inequalities are feasible for a sufficiently short geodesic from p. Indeed `γ(t)=cosh(||w||t)p+sinh(||w||t)w/||w||` gives the sign <w,n_i> for the active inequalities; inactive strict inequalities persist by continuity.

Because p minimizes distance to q, the first variation in every such feasible tangent direction is nonnegative, which is equivalent to (w,v)≤0. The elementary polar-cone theorem in the two-dimensional tangent plane then places v in the nonnegative cone of the active outward normals n_i. Conical Carathéodory in dimension two allows at most two of those normals to express v. Choose their index set I_p. Similarly at q, with the negative chamber's outward normals −n_j and its tangent vector pointing toward p, choose at most two active walls I_q. Put I=I_p∪I_q, |I|≤4.

For any point p' in the closed subchamber P_+(I), the same nonnegative combination gives <p',v>≥0. Thus it lies on the side of the support geodesic <x,v>=0 through p **away from q** (q=cosh d p+sinh d v, so <q,v><0). Similarly P_-(I) lies in the halfplane beyond the perpendicular supporting geodesic at q away from p. These two support geodesics are ultraparallel, with their common perpendicular precisely pq and separation d. Any segment connecting the two retained closed subchambers must cross both support geodesics, so its length is at least d. Conversely original p,q remain feasible for the retained closed constraints. Each retained open chamber is nonempty by hypothesis, so its closure equals the intersection of its non-strict inequalities, and p,q can be approximated from those retained open chambers. Thus dist(P_+(I),P_-(I))=d. This establishes the theorem including boundary feet; it does not assume strictness of the minimizing feet.

**Complete fixed-coloring metric elimination.** The preceding maximum requires both original strict chambers nonempty. For a finite collection, strict feasibility itself has a small witness: in the Klein disk, these are ordinary convex open halfplane inequalities plus the open disk in R². By planar Helly, if either strict chamber is empty, some collection of at most three constraints is already empty (counting the disk if it occurs), so some ≤3-wall subset has the corresponding empty strict chamber. Consequently for a given coloring and G>1, the existence of two strict realizable metric forms with axis-ratio quotient at most G can be decided entirely on ≤4-wall subsets: each must have both strict chambers nonempty and, when there are crossing walls, each must have distance infimum strictly below ln G. The strict inequality is needed because a positive infimum of two disjoint open chambers is not attained at interior points (moving toward the other chamber decreases distance). The no-crossing stock is a trivial separate case with quotient one. To prove the converse, all ≤4 subchecks imply full strict feasibility by Helly and full infimum <ln G by the four-wall maximum and finiteness of the number of subsets. Then approach the minimizing closure points from the open chambers to realize a strictly smaller quotient. This equivalence holds for an individual fixed coloring; one must still test the finite coloring possibilities.

Each ≤4-subproblem is a constant-size exact rational feature calculation from the previous fixed-stock hyperbolic theorem. In particular this gives a small local geometry certificate of metric incompatibility without carrying the actual metric tensors as variables in a coordinate search.

## 2. Simple two-wall necessary polynomial bounds and their limitation

For two normals n_i,n_j, put
```
κ_ij=<n_i,n_j>/sqrt(<n_i,n_i><n_j,n_j>).
```
The denominator is positive (both norms are negative). If both opposite strict chambers are nonempty, necessarily κ_ij<1 for every pair. To see exact pair behavior, normalize spacelike normals to squared norm −1 and apply a Lorentz isometry making n=(0,1,0). Write m=(a,b,c), so κ=−b and a²−c²=b²−1. When κ≥1, b≤−1, hence a²≥c². If a>0, for any future timelike point p, a p_T−c p_Y>0; thus in the n-negative halfplane p_X>0, m's positive term κ p_X makes the m-negative condition impossible. For a<0 the positive chamber is impossible instead. If a=c=0 then m=−n and both strict pair chambers are impossible. This proves the necessary κ<1 criterion. Conversely when |κ|<1 the two proper geodesics intersect and both like-signed local sectors are available. When κ≤−1 they are nested, like-oriented halfplanes (or equal with same orientation); the same Lorentz form shows both like-signed chambers nonempty. Thus κ<1 is exactly the two-wall strict-feasibility criterion, not a full Helly condition for the entire collection.

Also any actual pair of strict metric points p,q in opposite chambers has its connecting segment cross both wall geodesics. If these are ultraparallel, the distance between them has cosine |κ|, so it is bounded above by cosh d of the actual metric separation. When they intersect or are asymptotic, |κ|≤1 and the following is automatic. For actual quotient g≤G,
```
4 G² <n_i,n_j>² ≤ (G²+1)² <n_i,n_i><n_j,n_j>.
```
This is a pure coordinate polynomial inequality for every wall pair, taking n_i from the crossing lifted determinants. It is a useful necessary condition independent of any explicit metric variable, but even adding all κ<1 tests does not suffice to bound the full chamber distance (see exact failure controls below). The four-wall theorem captures the missing joint geometry.

## 3. Triangle-area determinant identity and bounded coordinate normalization

For one proper crossing e=(a,b), f=(c,d), let crossing parameters t∈(0,1) on e and u∈(0,1) on f, and Δ=cross(b−a,d−c)≠0. Its signed lifted comparison D(Q) is the sign-corrected height determinant through a,b,c,d, as in the exact pair witness proof. Since orient(a,b,c)=−uΔ, the comparison equals |Δ| times the difference of the two segment interpolation covariance matrices:
```
M=|Δ|[u(1−u)(d−c)(d−c)^T−t(1−t)(b−a)(b−a)^T].
```
This follows by comparing the quadratic interpolant heights at the crossing, or using the residual of d against the affine lift plane through a,b,c. The two crossing directions are independent, so det M=−Δ^4 t(1−t)u(1−u). The four absolute triangle determinants in its quadruple are exactly |Δ| u, |Δ|(1−u), |Δ|t, |Δ|(1−t). Thus the source wall normal n=(a0+c0,c0−a0,−b0) formed from the height determinant coefficients in the metric variables has the exact determinant identity
```
<n,n>=4a0 c0−b0²=−4 |orient(a,b,c) orient(a,b,d) orient(c,d,a) orient(c,d,b)|.
```
Signs of the oriented normal do not affect this norm. Normal pair inequalities can therefore be written explicitly in terms of coordinate polynomials and positive area products, without metric parameters.

For variable point-stock search, these hyperbolic wall distances and chamber feasibility are invariant under a common invertible affine change of the points with the dual congruence action on metrics; normalized SPD congruence is a hyperbolic isometry (or use invariance of the relative generalized eigenvalue ratio). Normalize a maximal-area triangle among the stock to (0,0),(1,0),(0,1). Every other site's barycentric coordinates then have absolute values ≤1, since replacing the corresponding triangle vertex would otherwise give larger area. In particular each normalized x,y lies in [−1,1], with 0≤x+y≤2. For eight distinct sites this leaves at most 10 bounded scalar coordinates and finitely many choices of the maximal triangle (≤56). This is a sound compact search reduction even if several triangles tie for maximal area. It does not remove the need to handle collinear/colliding boundary limits when proving exclusion of all distinct physical stocks.

## 4. Exact independent controls and counterexamples

`c4-four-wall-certificate-replay.py` independently checks the with-metric-independent determinant identity for all 80 crossing pairs of the three previous rational K8 witnesses. It affine-normalizes each using its own maximal area triangle and verifies the exact hyperbolic squared cosine optimum is unchanged. The active wall certificates contain respectively 3,4,4 walls, and computing those subchamber distances alone exactly reproduces the full rational distance. Six hundred seeded random ≤4-wall subsystems never exceed the full distance. For the best g40 stock it exhaustively checks all choose(30,4)=27,405 four-wall subsets and the maximum equals the full chamber's exact rational distance. All smaller subsets lie within a four-set. Numeric displays of maximum pair-only wall distance (back in quotient units) are respectively 414.08157,75.51509,39.71507, all strictly below the corresponding full chamber quotient.

A separate `c4-four-wall-counterexamples-replay.py` gives two exact rational stocks of the same relevant eight-point combinatorics, illustrating sharply why pairwise bounds are insufficient:
1. Every wall pair distance has quotient <24, but the full chambers are infeasible; two oriented walls already yield κ>1 and an explicit one-sided empty intersection.
2. Every oriented two-wall subsystem passes strict feasibility (all κ<1), and every wall-pair distance has quotient <26. Both **full** strict chambers are nonempty. Yet their exact positive chamber distance corresponds to quotient >1,000,000. Thus even adding all oriented pair constraints to the pair-distance upper bound does not replace joint chamber computation; the four-wall theorem is an exact completion, not merely a redundant strengthening.

All counterexample inequalities use exact Fraction comparisons with rational (G+1/G)²/4, and the computed hyperbolic feature distances are exact. These are fixed-stock failure controls, not a global lower bound for all K8 configurations. Run the two replay scripts with Python 3; recorded outputs in the accompanying text files.
