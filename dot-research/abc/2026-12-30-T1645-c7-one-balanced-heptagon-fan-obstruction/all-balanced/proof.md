# The full Latin roster is impossible for three balanced planar heptagons in R^4

## Theorem and consequence

Let A_i,B_j,C_k (indices in Z/7Z) be three groups of seven points each in R^4. Suppose each group is a strictly convex planar heptagon with a balanced, generic two-dimensional winner fan: for each generic line through the origin in its dual two-dimensional coordinate space, exactly two winner cones are cut by the line, and the remaining five wholly contained open-half-plane cones split as 2 and 3; no two distinct boundary rays of the fan are collinear. (Equivalently the full-sector counts on both sides are always 2 or 3, and no pair of fan rays are antipodal.) This includes any affine image of a regular heptagon, since a nonsingular linear map of direction coordinates preserves the fan-halfplane property.

Then it is impossible that all 49 sets
\[
T_{i,j}=\{A_i,B_j,C_{4(i+j)\bmod7}\}
\]
are strictly separated from the other 18 sites by affine hyperplanes of R^4. The cyclic order of the seven labels in each heptagon is arbitrary and independent of the other two polygons. The three affine planes, their locations, and their relative orientations are arbitrary.

In particular, **no three physical circles in R^3, with seven equally spaced angular sites on each circle and arbitrary label orders, radii, centers and orientations, can realize the full 49-row Latin roster by ordinary balls**. Indeed lifting a point p to (p,||p||^2) in R^4 converts ordinary sphere powers to affine functions. A circle p(theta)=c+u cos theta+v sin theta with u,v orthogonal and ||u||=||v||=r has lift
\[
(c,\|c\|^2+r^2)+(u,2c\cdot u)\cos\theta+(v,2c\cdot v)\sin\theta,
\]
an affine regular planar heptagon at seven equally spaced angles. The theorem is stronger than a ball-power obstruction in that it forbids even arbitrary affine halfspaces on these lifted groups. It does not cover all free 21-site layouts, arbitrary noncircular physical seven-point groups, or unbalanced planar heptagon fans.

## 1. Reduction to three two-dimensional winner fans

Write the three groups in local coordinates as A_i=a_0+U p_i, B_j=b_0+V q_j, C_k=c_0+W r_k, where U,V,W are real 4-by-2 matrices of rank two and the coordinate heptagons have the stated balanced fans. Suppose all 49 strict hyperplane separations exist. Fix one witnessing affine functional for every row, positive on selected labels and negative on all other labels. Their finite strict margins mean all 49 witnesses persist under sufficiently small coordinate perturbations.

We are therefore free to make three generic reductions without disturbing the balanced planar model:
1. Perturb U,V,W infinitesimally so that the combined 4-by-4 matrix [U V] is nonsingular. This is a dense open polynomial condition.
2. The map n -> (U^T n,V^T n) is then invertible, and there are 2-by-2 matrices M,N with
\[
W^T n=M U^T n+N V^T n
\]
for all n. Perturb W further so that both M,N are nonsingular; these are dense open determinant conditions in freely varying W (e.g. choose its directions to have full projections to both blocks).
3. Independently rotate the coordinate polygons in their own two-dimensional spaces through arbitrarily small angles. This preserves balance and, by strict margin stability, all assumed separation witnesses. We may make the three fan-wall event families in the argument below pairwise distinct as unoriented lines: for each rotation, each boundary ray is freely rotated before application of a fixed invertible linear map. Coincidence with the finitely many already chosen lines excludes only finitely many angles. Within a family no two boundary rays are collinear by hypothesis and invertibility.

The affine functional n·x+t witnessing a row has its chosen point strictly winning within each column. Thus a=U^T n lies in the interior of the closed winner cone of p_i, b=V^T n in that of q_j, and c=W^T n in that of r_k. All three projections are nonzero. It follows in particular that the corresponding interiors admit a,b,c with c=M a+N b.

For any generic nonzero w in the C dual-coordinate plane, let:
- I(w) consist of labels i whose entire closed A winner cone, except its apex, maps by M to the open negative halfplane w·x<0.
- J(w) analogously use N and the B fan.
- K(w) consist of labels k whose C winner cone, except its apex, is wholly in w·c>0.

If i∈I, j∈J, k∈K, there cannot be a witnessing a,b,c with c=M a+N b: the two terms have strictly negative w-products and their sum cannot have positive w-product. Hence no Latin request meets these three sets simultaneously. Relabel the third index as z=-2k mod 7, so k=4(i+j) is equivalent to i+j+z=0 (mod 7). Write K'(w)={-2k:k∈K(w)}. In this notation
\[
0\notin I(w)+J(w)+K'(w).
\]
The same must hold at -w. This is a necessary property of within-column winner cones; it did not even use the common affine threshold separating all selected points from outsiders.

The balance property implies each of the three sets has size 2 or 3. For every col its sets at w and -w are disjoint and their sizes sum to five, because two winner cones are cut by the line and the other five lie wholly on one side. Invertible maps M,N preserve this property. As w rotates on the circle, away from finitely many wall events these sets are locally constant. At a wall event for precisely one fan, the line crosses one boundary ray of that fan and its antipodal direction does not cross another (by the no-collinearity assumption). Exactly one of its full-side label sets loses a label and the opposite-side set gains a previously partial label, or vice versa. The other two fans' sets are unchanged.

## 2. A finite additive lemma for Z7

We give the small additive obstruction explicitly. For any two 3-sets A,B⊂Z7, |A+B|≥5. Moreover equality forces A and B to be three-term arithmetic progressions of the same nonzero difference up to sign.

Elementary proof: any 3-set can be affinely normalized to {0,1,2} or {0,1,3}. To see this, send two selected elements to 0,1; the third is 2,3,4,5,6; the cases 2,4,6 are arithmetic progressions, while 3,5 are equivalent by swapping 0,1. In the nonprogression case {0,1,3}, all six nonzero pairwise differences occur exactly once. If two translates x,y were missing from A+B, B must avoid (x-A) union (y-A), a union of size 5 because the two 3-sets intersect in exactly one element. Impossible for |B|=3, so the sumset has size at least 6. In the progression case A={0,1,2}, the points missing from A+B are the endpoints of three-consecutive-missing windows in the cyclic indicator of B. There are just four missing labels. At most two such windows are possible, and two occur only when all four missing labels are consecutive: if there are several missing runs, a run of length t supplies max(0,t-2) windows, totaling at most one; a single run of length four supplies two. Thus |A+B|≥5, with equality precisely when B is also consecutive of length three. Undo normalization.

A state consisting of three sets X,Y,Z of sizes 2 or 3 with 0 outside X+Y+Z cannot have all sizes three: the sum of two 3-sets has at least five elements and hence must hit the negative of the third 3-set. If that state's antipodal counterpart X',Y',Z' has each pair of corresponding sets disjoint and sizes summing to five, the first state cannot have all sizes two either (its antipode would be all-three). Thus every pair of generic opposite states necessarily has totals 7 and 8, in some order.

Choose a direction w with total 8. By symmetry of x+y+z=0 we may permute the three columns so that X,Y have three elements and Z two. Since 0 outside their sum, |X+Y|≤5. Equality holds, and by the lemma X,Y are progressions of common difference. Apply the same scaling by the inverse difference and independent translations of the three sets whose shifts sum to zero. This preserves the zero-sum condition for both directions, disjointness, and every one-label gain/loss. We obtain
\[
X=Y=\{0,1,2\},\quad Z=\{1,2\}.
\]
The Z set is uniquely forced as the complement of -({0,1,2,3,4}).

At the opposite direction, X'=P and Y'=Q are 2-subsets of {3,4,5,6}, and Z'=R is a 3-subset of {0,3,4,5,6}. We must also avoid 0 in P+Q+R. For clarity the complete finite enumeration is given here. Order the six possible 2-sets as 34,35,36,45,46,56. For each ordered pair P,Q, the number of legal R is the number of 3-subsets of {0,3,4,5,6}\(-(P+Q)). Direct addition modulo seven gives a diagonal 6-by-6 count matrix with diagonal 1,1,4,0,1,1 and all off-diagonal entries zero. The eight possibilities, and explicit witnesses to why neither possible new label g can be added to P, follow. The P=Q column denotes its two labels. The last two columns give triples (g,p,r) with p∈Q,r∈R and g+p+r=0 mod 7, covering both possible new labels g∈{3,4,5,6}\P.

| P=Q | R | first forbidden gain witness | second forbidden gain witness |
|---|---|---|---|
| 34 | 345 | (5,4,5) | (6,3,5) |
| 35 | 035 | (4,3,0) | (6,3,5) |
| 36 | 034 | (4,3,0) | (5,6,3) |
| 36 | 036 | (4,3,0) | (5,3,6) |
| 36 | 046 | (4,3,0) | (5,3,6) |
| 36 | 346 | (4,6,4) | (5,3,6) |
| 46 | 035 | (3,4,0) | (5,4,5) |
| 56 | 056 | (3,5,6) | (4,5,5) |

By symmetry the same holds for adding a new label to Q. In all eight opposite states, no previously unused label may be added to either of the two size-two sets without making a zero sum.

This proves that **a legal total-eight state cannot have a legal successor across a single fan-boundary event**. Indeed if its size-two set grew, the new state would have all sizes three. Otherwise either X or Y must shrink from three to two; its antipodal set P or Q must grow from two to three by one of the previously unused labels, and the table says this immediately violates the opposite zero-sum condition. 

## 3. End of proof

At least one generic direction with total eight exists by the antipodal count (if the selected direction has total seven, use its antipode). Rotate w continuously to the next wall event, which exists because each fan has boundary rays. Generic reductions ensure it belongs to only one family and exactly one ray of that family. The new generic interval is reached by exactly the one-fan gain/loss operation just analyzed, and must again obey both zero-sum avoidance conditions if all 49 row witnesses existed. The additive lemma shows that no such successor exists, contradiction.

The dense generic reductions were used only on a hypothesized strict realization. Thus by strict stability the contradiction covers all initial plane/circle degeneracies, including nontransverse [U V] or singular M,N, rather than claiming that degeneracy itself has an invalid linear decomposition. For the R^3 physical circular corollary the perturbation is allowed in the relaxed planar affine-host model; it need not preserve paraboloid membership because even the relaxed strictly separable configuration is impossible.

## 4. Independent finite arithmetic control

check.py separately enumerates all 1,225 ordered pairs of 3-subsets of Z7, finds 147 with minimal sumset size five, and checks their common progression difference. For each of those 147 pairs (without relying on normalized equivalence) it finds the unique complement size-two triple set and tests all 360 disjoint opposite assignments. All 52,920 tests give exactly 1,176 admissible opposite states (eight per pair). All 4,704 possible one-label additions to either opposite size-two set are rejected, by direct modular sums. The script also records the normalized eight cases in results.json. This exact control is independent of fan geometry or continuous perturbation, and the proof above is already elementary finite arithmetic and the winner-fan transition.
