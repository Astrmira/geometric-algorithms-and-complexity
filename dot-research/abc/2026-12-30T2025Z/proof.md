# Strengthened orthogonal skew-line Delaunay cavity obstruction: arbitrary insertion positions and fractions

_Supplement to the preceding strict unweighted midpoint conflict-cavity proof. The upper bound now concerns ANY proposed points within original grid tetrahedra, not just midpoint centers. It still concerns pairwise disjoint ORIGINAL-grid conflict cavities in the orthogonal skew-line stock, not all possible refinements or arbitrary physical point configurations._

## 1. Any point inside a grid cell has an exact conflict power factorization
The fixed old sites are A_i=(a_i,0,0), B_j=(0,b_j,H), H>0, old a and b strictly increasing. As proved in the previous note, each consecutive-pair tetrahedron T_{ij}=conv(A_i,A_{i+1},B_j,B_{j+1}) has a true empty circumsphere; its monic power f_{ij} restricts on the two lines to (a-a_i)(a-a_{i+1}) and (b-b_j)(b-b_{j+1}). The grids triangulate the join of both segments.

Any new point q with mixing fraction 0<t<1 in this join can be uniquely written
\[
 q=(1-t)A(a0)+tB(b0)=((1-t)a0,t b0,tH).
\]
It belongs to T_{rs} exactly when a0 is in the r-th closed consecutive old A-interval and b0 in the s-th closed B-interval. If on an interface one can choose either incident cell. The self-grid sphere contains q strictly: q is a nontrivial convex combination of distinct sphere-contact vertices, and the open sphere interior contains such combinations by strict convexity of the Euclidean norm. Thus its self tetrahedron is always conflicting. We assume 0<t<1 (points on the old lines are not the interior cavity centers in question).

The elementary identity for any monic squared-Euclidean ball power f and any points X,Y is
\[
 f((1-t)X+tY)=(1-t)f(X)+t f(Y)-t(1-t)\|X-Y\|^2.
\]
Substitute X=A(a0), Y=B(b0) and the two line product formulas to get the exact general conflict power
\[
 \boxed{f_{ij}(q)
 =(1-t)(a_i-a0)(a_{i+1}-a0)
 +t(b_j-b0)(b_{j+1}-b0)
 -t(1-t)L^2,}
 \qquad L^2=a0^2+b0^2+H^2 .
\]
No restriction on t, on midpoint location inside its own cell, or on spacing has been made. For t=1/2 and a0,b0 midpoints this reduces to the previous exact disk formula.

## 2. A linear upper bound on arbitrary independent interior grid cavities
Associate each proposed new point with one of its self-grid cells (r,s). Let l_A be the number of possible associated A-intervals (rows) among the proposed candidates, and l_B the number of associated B-intervals (columns). Suppose all their ORIGINAL-grid sets of conflicting tetrahedra are pairwise disjoint. We count a finite independent collection; at most one of its candidates can use any particular same self-grid tetrahedron, since that tetrahedron is strictly conflicting for both.

Define a row-type candidate by
\[
       (1-t)L^2>b0^2.
\]
If this fails, it must be column-type with
\[
               t L^2>a0^2,
\]
because the sum of these two left sides is L²=a0²+b0²+H²>a0²+b0². If both hold select row-type by convention. Thus every candidate has at least one type, independently of its actual mixing fraction or region within the cell.

Consider two row-type candidates on the SAME associated A-interval r whose associated B-intervals are distinct and entirely on the nonnegative side (both endpoints >=0). Let q be the candidate in the outer (larger) B-interval, whose coordinate b0 satisfies b0>= the upper endpoint of the inner interval [b_j,b_{j+1}]. For the inner candidate's self tetrahedron T_{rj}, the first product in the exact power formula for q is nonpositive because a0 belongs to the same closed A-interval r. The second product has both factors nonpositive, of magnitude at most b0, and is therefore <=b0². Consequently
\[
  f_{rj}(q)\le t b0^2-t(1-t)L^2<0
\]
by the row-type inequality. Thus q's actual conflict cavity contains the other candidate's self tetrahedron, which is already in the latter's own cavity, a contradiction. Two candidates in the SAME B-interval and same associated row conflict trivially via their common self tet. Exactly the analogous argument holds for nonpositive B-intervals, with q chosen in the more negative outer interval; then both factors are nonnegative of magnitude <=|b0|. Hence among row-type candidates in one row there is at most one associated completely nonnegative interval and at most one completely nonpositive interval. The strictly crossing-zero B-interval (if it exists) is unique because old b values are strictly ordered, and at most one candidate in this row can occupy it. Thus there are at most three row-type independent candidates per row, or two if no B-interval strictly straddles zero (an interval ending or starting at zero counts with its corresponding side and presents no exceptional issue).

By exchanging a and b and t with 1−t, the same reasoning limits column-type independent candidates to three per column (or two if no A-interval strictly straddles zero). We obtain the general physical construction bound
\[
 \boxed{\#\{\text{pairwise disjoint original-grid cavities of arbitrary interior points}\}
          \le 3(l_A+l_B),}
\]
and more precisely
\[
 \le (2+\mathbf1_{\text{a B interval straddles 0}})l_A
        +(2+\mathbf1_{\text{an A interval straddles 0}})l_B.
\]
This is independent of the t values (which may vary from point to point), of arbitrary positions a0,b0 within their grid cells, and of arbitrary nonuniform grid spacing. The preceding midpoint estimate of 2(l_A+l_B) remains a sharper bound for that more specific case, and its exponentially separated midpoint family shows the linear order is already realizable in a square grid. In particular allowing arbitrary location and mixing fraction of one proposed cavity center per cell cannot recreate l² independent holes in a physical orthogonal unweighted two-path join grid. The proof uses an explicit strictly negative power at another candidate's true self-grid tet, not a comparison of continuous influence regions that might overlap without any discrete grid cell.

For any fixed finite such configuration and proposed candidate set, the old grid tet spheres are strict old-empty and every overlapping witness in this argument is strictly negative. Small coordinate perturbations preserving those finitely many strict comparisons therefore preserve the obstruction (additional new grid-exterior tetrahedra cannot remove these original-tetrahedron common conflicts). The exact argument concerns the original grid; it neither proves that arbitrary simultaneous overlapping-cavity insertion schemes fail, nor treats two nonorthogonal lines by a Euclidean-invariant change of coordinates.

## 3. Independent physical controls
We sample four genuinely nonmidpoint candidates per cell in each of three old coordinate grids (uniform signed, irregular signed, exponential signed). Express a0 and b0 as rational barycentric positions with denominator 4 within their respective old intervals, and t as a rational with denominator 10, independently varying them. Scale actual coordinates by 40 so both the old grid and all proposed points have literal integer coordinates. The replay independently computes the true monic Cramer sphere for every original grid tetrahedron, checks every strict old noncontact power, and for each of 680 proposed points verifies the full actual integer power numerator equals the exact general factorized formula after scaling (not only its sign). Every point's self-grid sphere is strictly conflicting. The row-or-column type and sign category of its other-axis interval are computed and every pair in the same class is checked by actual cavity membership to share a self-tetrahedron witness. Crossing-zero categories are checked separately. The three grid controls have respectively 288,224,168 candidate points and 1,125,1,007,524 same-class conflicts, with all exact power equalities and type/cap checks passing. Aggregate control counters: {"tet":170,"contactZero":680,"strictOutside":2270,"powerEqual":40336,"self":680,"rowTypes":312,"columnTypes":368,"sameClassConflict":2656,"crossingExceptional":87,"pairDisjoint":46894}.

Run node replay.js input.json > results.json. This exact strengthening is useful for evaluating the possibility of transferring regular weighted dense-bipyramid constructions to ordinary physical balls; it is not a bound on arbitrary true strong-pair graphs or on the unrestricted b3 asymptotics.
