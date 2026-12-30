# Sharpness of every fixed-r per-pair near-depth binomial bound

The earlier regularized LP counting theorem proved Φ_r^+(p,q)≤binom(r+2,2) for 0≤r≤m−3, where m=n−2 is the number of physical outsiders to a pair. This bound is attained for EVERY integer r≥1 on a literal Euclidean affine/sphere-GP stock, with m=3(r+1), n=3r+5, and pair center arrangement as below. For r=0 any strict present pair attains 1. This settles the natural local extremal per-pair bound (in that range of m with existence at these sizes; no assertion for every smaller m). It does not claim simultaneous sharp contributions for a quadratic number of pairs or a sharp full-stock b_k coefficient.

## 1. Three independent threshold families of the right size

Fix r≥1 and set a=(r−1/2)/3. For the affine candidate-center plane let X=x,Y=y,Z=−x−y, so X+Y+Z=0. For each of the three variables impose r+1 strict lower-threshold halfplanes, one per label, with thresholds

  a, a−1, ..., a−r.

Deleting a label means removing that outsider comparison only. Suppose at most r labels are deleted in total. For each color/family g∈{A,B,C}, let j_g be the length of the deleted initial prefix, i.e. its first undeleted index, so the maximum retained threshold in the family is a−j_g. Such an index exists in every family because r+1 labels per family. Necessarily j_A+j_B+j_C≤ number of deletions. The three retained maximum constraints require variable sums strictly greater than

  3a−(j_A+j_B+j_C) = r−1/2−(j_A+j_B+j_C).

If the prefix sum is ≤r−1 this is at least 1/2, contradicting the identically zero sum X+Y+Z. Hence no deletion set of size≤r−1 is feasible. At size exactly r, feasibility is possible only when the three deletion sets are EXACT prefixes, with j_A+j_B+j_C=r; otherwise the prefix sum is ≤r−1.

Conversely, given any composition (j_A,j_B,j_C) of r into three nonnegative integers, delete exactly those three prefixes and choose

  X=a−j_A+1/6,  Y=a−j_B+1/6,  Z=a−j_C+1/6.

Their sum is zero. Each is strictly above its maximum retained threshold by 1/6, and strictly below every deleted threshold (if any) by at least 5/6. Thus the center satisfies all retained inequalities and strictly violates precisely the requested prefixes. Exactly binom(r+2,2) distinct minimal deletion sets of size r are achieved, and none at smaller depth.

At depth r the minimal-blocker reliability union formula from the preceding package has one contribution (r+1−r)=1 for each of these sets and zero from every multi-set union (distinct size-r sets union to size≥r+1). Thus

  Φ_r^+ = binom(r+2,2),

exactly the universal upper.

## 2. Robustness to generic halfplane perturbation

The initial families are parallel within each color, so we must verify physical GP realizability rather than merely an arrangement of coincident directions. Rewrite the three lower threshold types as strict oriented rows

  A: −x < −a+j, B: −y < −a+j, C: x+y < −a+j.

For every triple of retained maximum indices with sum≤r−1, their normals have positive dependence weights (1,1,1) and their weighted right-hand side≤−1/2. This is a strict Farkas certificate of infeasibility even with closed inequalities. There are only binom(r+2,3) such index triples. All these certificates survive sufficiently small independent perturbations of normal coefficients and right-hand sides: the three positive cofactor weights remain positive and their weighted sum remains negative. Simultaneously all the finitely many intended composition witnesses retain every strict comparison, including strictly violated comparisons at deleted labels, since their margins were at least 1/6 before perturbation. Every non-prefix or too-small deletion set still contains one of the certified contradictory retained-prefix triples, so robustness covers ALL such deletion sets without exponentially many separate checks.

For example, uniform absolute perturbation ≤1/[1000(r+1)^2] suffices: each witness has coordinates of magnitude≤r+1, so a row changes its strict residual by at most (2r+3)δ<1/6. Each of the three normal determinant cofactors in a contradictory triple differs from its original value 1 by at most 4δ+2δ²<5δ. Each right-hand side magnitude is at most r+1 before the change, hence the weighted-sum error is at most 3δ+15δ(r+1+δ)<1/2. Choose generic rational perturbations in this open neighborhood, ensuring all normal directions nonparallel and no three lines concurrent. Thus the precise minimal deletion-pattern inventory is stable.

## 3. Actual rational GP Euclidean realization

Fix owners p=(0,0,−1), q=(0,0,1), so their possible tied centers are (x,y,0). Given an independently perturbed rational strict halfplane A x+B y<C, choose rational s<C/2 and set

  λ=(C−2s)/(s²+(A²+B²)/4)>0,
  v=(λ A/2, λ B/2, 1+sλ).

The comparison of this outsider v with the tied owner sphere has power λ(C−A x−B y), since ||v||²−1=λ C. Thus it reproduces exactly the desired oriented comparison. Owners are distinct from every outsider; duplicate outsiders would induce coincident comparison lines, excluded by the generic choices. All comparisons are physical, with actual radius squared R²=1+x²+y² for the composition witnesses.

If this first exact rational realization has some incidental global affine/sphere degeneracy, it may be perturbed even more slightly in its physical outsider coordinates (owners fixed). The comparison rows depend continuously on each outsider, and the strictly infeasible triple certificates and strict composition powers are open conditions, so the same inventory persists. Full affine/sphere general position is dense in these outsider-coordinate perturbations with two fixed distinct owners: each forbidden determinant is a nonzero polynomial (one can choose the remaining free points to complete independent rows), so generic rational perturbations avoid their finite union. Hence there is always a genuine rational GP stock with the claimed inventory. In the explicit controls below the direct parameterization already attains GP without needing that last perturbation.

## 4. Independent exact physical controls

Seven literal rational GP stocks at r=1,2,3,4,5,6,8 use groups of strict threshold rows with independent tiny rational normal/threshold perturbations bounded as above. Their point rows are constructed by the exact comparison-world mapping. Every affine rank-four and sphere rank-five determinant is checked by integer arithmetic. The replay verifies all binom(r+2,3) retained-maximum triple Farkas certificates on ACTUAL 3D power inequalities (positive determinant weights, canceled normal coordinates, strictly negative right-hand side). Thus every non-prefix/smaller deletion infeasibility is verified without exhaustive exponential enumeration. All binom(r+2,2) prefix compositions are then explicitly rendered as ordinary tied sphere centers and R², and every actual included/excluded power at all n labels is checked with exact rational arithmetic, including the zero owner powers. At r≤3 a separate complete strict Fourier-Motzkin feasibility enumeration of every possible deletion set of size≤r agrees exactly with the prefix inventory (not used as the general proof).

The literal point stocks, actual sphere witnesses and replay accompany this proof. These examples establish genuine sharpness of the general per-pair binomial bound, extending the earlier isolated r=2 example. There is no claim that many such local configurations can coexist with shared labels at positive quadratic density in a large stock; that is the geometric obstacle remaining in sharp full-stock b_k estimates.

Aggregate exact counts: {"stocks":7,"n":122,"m":108,"certChecks":246,"witnessCount":128,"powerChecks":2854,"fullQueries":352,"affine":41232,"sphere":176616}
