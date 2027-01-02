# Rank truncation, identical corner multiplicities, and nested support upper bound

## 1. Uniform cyclic coordinates

Three arbitrary partial permutations S_r⊂{0,...,n−1}², r=0,1,2, give cumulative capacities

L_r(i,j)=#{(u,v)∈S_r: u≥i, v≤j},

with empty boundaries L_r(n,j)=L_r(i,−1)=0. The shared threshold x_r is the end (suffix lower bound) coordinate of S_r and the start (prefix upper bound) coordinate of S_(r−1), indices modulo three. At a common threshold vector x=(x0,x1,x2), the count vector is L(x)=(L_r(x_r,x_(r+1)))_r.

A compatible triangle consists of one unit (u_r,v_r) of each S_r with v_r≤u_(r+1). Its two corner threshold vectors are p_r=u_r and q_r=v_(r−1); both give positive count outputs. This is the same pair of corners as in the earlier physical A,B,C notation, just after reversing two axes consistently. Let T be the number of triangles and g=max_x Σ L_r(x_r,x_(r+1)). Root count is not assumed defined for abstract supports.

## 2. Rank truncation is another partial permutation

For any nonnegative integer a define H(i,j)=(L(i,j)−a)_+. Then H is again a cumulative partial permutation (possibly empty). Indeed each row difference L(i,j)−L(i+1,j) is 0 or 1, and is nondecreasing in j because row i has at most one support unit. After truncation:

H(i,j)−H(i+1,j) = 1 iff L(i,j)−L(i+1,j)=1 AND L(i,j)>a,

and otherwise it is zero. Along j both conditions are nondecreasing; therefore this difference is again a 0/1 nondecreasing step, with at most one positive mixed derivative in row i. Symmetrically the column difference H(i,j)−H(i,j−1) is 0/1 nonincreasing in i, giving at most one positive mixed derivative per column. All mixed derivatives are nonnegative, and the empty boundary values remain zero. Summing telescopically recovers H from those derivatives, so they form the desired partial permutation. This argument also covers a at least the full table maximum, yielding the empty support.

No common original permutation source or physical realizability of the truncated triple is asserted.

## 3. Exact rank-tail bijection and identical corner histograms

At integer thresholds x, x is the p corner of exactly one compatible triangle iff all three own-end differences

L_r(x_r,x_(r+1))−L_r(x_r+1,x_(r+1))=1.

In that case the unique support point in row x_r has its column ≤x_(r+1), exactly the compatibility condition. The p corner determines the three row coordinates and thus the triangle uniquely. Likewise x is the q corner of exactly one triangle iff all three start-prefix differences

L_r(x_r,x_(r+1))−L_r(x_r,x_(r+1)−1)=1;

the q corner determines the three support columns uniquely.

Truncate each family by its independent level a_r. The own-end difference of H_r is one precisely if the corresponding old difference was one and the old count L_r(x_r,x_(r+1))≥a_r+1. Therefore the triangles of the truncated three supports are in canonical bijection, through their p threshold vectors, with exactly those old triangles whose p count outputs lie in the positive upper tail L_r≥a_r+1 for all r. The start-prefix statement gives exactly the same result for q threshold vectors. In particular **the complete p and q output multisets coincide**, not merely their distinct output sets. For every triple of levels a≥0 their upper-tail multiplicities both equal the triangle census of the same truncated supports; three-dimensional finite inclusion-exclusion recovers every individual count multiplicity.

One further consequence: for fixed other role truncations, T(a_r) is a discrete convex nonincreasing function of a_r. Indeed holding the other two supports fixed, the trace equals sum over their compatible atom pairs of (old capacity at their forced outer corner − a_r)_+. This remains true if the other roles have already been truncated. No general bound on individual joint multiplicities follows.

## 4. Nested support theorem and general rank-sensitive upper bound

Assume unweighted partial permutations. Each support unit s=(u,v) in family r has the active rectangle {(x_r,x_(r+1)): x_r≤u, x_(r+1)≥v}. Let d_r(s) be the number of support units in the same family whose active rectangles contain this rectangle (including s). At s's prescribed outer corner (x_r=u,x_(r+1)=v), exactly those d_r(s) units are active. Every compatible triangle containing s corresponds to a compatible pair of the other two role units satisfying these fixed outer bounds. In the remaining shared threshold coordinate these two families are respectively upper rays and lower rays. At any threshold their total active count is at most g−d_r(s).

For arbitrary two families of unit upper/lower rays with maximum simultaneous depth m, their compatible pair count is at most binom(m,2). To see this, sort the upper-ray endpoints from largest to smallest. At its i-th endpoint at least i own rays are active, so compatible lower rays number at most m−i. The total number of upper rays is ≤m, and summing gives binom(m,2). Endpoint equality creates no issue because all rays are closed at compatible threshold values. Thus

T≤min_r Σ_{s∈S_r} binom(g−d_r(s),2)

with binomial zero if its nonnegative integer argument is <2.

If one family r has all active rectangles nested by containment, sort them from largest to smallest; d_r(s_i)≥i. Its size is ≤g. The rank-sensitive formula then yields T≤Σ_{i=1}^g binom(g−i,2)=binom(g,3). This is a genuine abstract upper theorem, independent of any common-stock or additive rank realization, and includes singleton families. It does not cover arbitrary three nonnested supports.

For nonnegative real masses on arbitrary finitely many support atoms, replace d_r(s) by total containing mass. The corresponding two-ray mass bound is ≤m²/2: process upper rays in decreasing endpoint order, with cumulative upper mass h; the contribution of each unit mass block w is ≤w(m−h_after)≤∫_{h_before}^{h_after}(m−t)dt. If one role's rectangles are nested, apply this bound for each atom and sum using the same cumulative mass integration: T≤(1/2)Σ w_i(g−h_i)²≤∫_0^g (g−t)²/2 dt=g³/6.

## 5. Limits (actual additive stocks)

The stronger individual-level conjectures fail. In the 13-root actual rank stock in control.json named twoFixed, g=10 and the p histogram contains 5 triangles with (r0,r1)=(3,3), although g−3−3=4. In the 14-root stock named oneFixed, g=9 and 16 triangles have p count r1=3, exceeding binom(6,2)=15. In the 13-root stock named threeTail, g=8 and two triangles have p counts ≥(4,2,2) (so exact counts (4,2,2)), exceeding binom(3,3)=1. All coordinates are strict additive order stocks in the established X/Y/X−Y notation; their support triples and exact counts are in the control. Hence even a full three-tail binomial bound fails on genuine geometric rank triples.

The overall T≤binom(g,3) for a common weak-order interval remains a conjecture, compatible with all these failures. A two-coordinate upper-tail variant (do not truncate the third role) also has experimental support but is not proved. The truncation correspondence cannot establish these automatically, since it can leave the valid common-order support class; the all-three-tail counterexample is explicit evidence.

## 6. Replay

Run node check.js and compare structural JSON with control.json. It recomputes actual small additive rank supports, the three exact negative stocks, and on independently generated abstract partial permutations checks every truncated support's mixed differences, all p/q multiplicities and the exact upper-tail equality with the truncated triangle census. It also checks the nested theorem on arbitrary partial support data by choosing one nested family and two unrestricted families. The proof, not the finite controls, establishes the two theorems.
