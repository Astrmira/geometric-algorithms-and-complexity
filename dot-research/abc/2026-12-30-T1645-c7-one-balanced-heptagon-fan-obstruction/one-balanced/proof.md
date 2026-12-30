# One balanced winner fan suffices to forbid the complete 49-row Latin roster

## Stronger theorem

Let A_i,B_j,C_k (indices in Z/7Z) be the vertices of three strictly convex planar heptagons in affine 2-planes of R^4. If **even one** of their two-dimensional winner fans is balanced, then the full roster of 49 triples T_(i,j)={A_i,B_j,C_(4(i+j) mod 7)} cannot all be strictly separated from the remaining 18 points by affine hyperplanes in R^4. Here "balanced" means that every generic line through the origin in the winner fan cuts two sectors and the other five full sectors split 2/3 between the sides; require no distinct boundary rays to be collinear in the balanced column (an open condition). Each label order and all plane origins and orientations are arbitrary. The other two heptagons need not be balanced and may have arbitrarily unequal external angles.

This strictly strengthens the previous theorem requiring all three balanced fans. The proof is elementary and continuous; a finite exact graph audit below is an independent control rather than a necessary premise.

For physical ordinary balls in R^3, suppose each of the three groups has seven distinct sites on some Euclidean circle, and at least one group has equal angular spacing (the other two need not). Lift p to (p,||p||^2). Every actual circle lifts to an affine planar ellipse, because p(theta)=c+u cos theta+v sin theta, with u perpendicular to v and equal length r, gives
\[
(p(\theta),\|p(\theta)\|^2)=(c,\|c\|^2+r^2)+(u,2c\cdot u)\cos\theta+(v,2c\cdot v)\sin\theta.
\]
Any seven distinct circular sites yield a strictly convex planar heptagon, and equal spacing yields an affinely regular heptagon. A regular heptagon's fan is balanced, as is an affine image of it since linear maps preserve line/sector incidence. Ordinary ball inequalities become strict affine inequalities on the lift. Therefore all49 is impossible for these three circular groups, even with two highly irregular angular samplings. The restriction to three planar lifted groups and one balanced fan is essential to the proof; no general free-roster 49 impossibility is claimed.

A convenient broader geometric criterion: a generic heptagon fan is balanced iff no four consecutive winner sectors fit wholly in an open halfplane, equivalently every four consecutive external turning angles have sum >pi when antipodal rays are excluded. In particular every polygon with all exterior angles >=pi/4 and no antipodal fan rays is balanced; the criterion remains valid by affine fan transport. Any full planar-group realization, were one to exist, must thus have an unbalanced fan in EACH column.

## 1. Reduction to three two-dimensional winner fans

Write the three groups in local coordinates as A_i=a_0+U p_i, B_j=b_0+V q_j, C_k=c_0+W r_k, where U,V,W are real 4-by-2 matrices of rank two and the coordinate heptagons have the stated balanced fans. Suppose all 49 strict hyperplane separations exist. Fix one witnessing affine functional for every row, positive on selected labels and negative on all other labels. Their finite strict margins mean all 49 witnesses persist under sufficiently small coordinate perturbations.

We are therefore free to make three generic reductions without disturbing the balanced planar model:
1. Perturb U,V,W infinitesimally so that the combined 4-by-4 matrix [U V] is nonsingular. This is a dense open polynomial condition.
2. The map n -> (U^T n,V^T n) is then invertible, and there are 2-by-2 matrices M,N with
\[
W^T n=M U^T n+N V^T n
\]
for all n. Perturb W further so that both M,N are nonsingular; these are dense open determinant conditions in freely varying W (e.g. choose its directions to have full projections to both blocks).
3. Independently rotate the coordinate polygons in their own two-dimensional spaces through arbitrarily small angles. This preserves the balance of the balanced column and, by strict margin stability, all assumed separation witnesses. We may make the three fan-wall event families in the argument below pairwise distinct as unoriented lines: for each rotation, each boundary ray is freely rotated before application of a fixed invertible linear map. Coincidence with the finitely many already chosen lines excludes only finitely many angles. Within a family arrange no two boundary rays collinear: in the balanced generic column this holds by hypothesis; in the other two, first make an arbitrarily small strictly convex perturbation of their planar coordinates so no two edges are parallel. Strict convexity and all assumed row witnesses persist. Invertibility then preserves noncollinearity.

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

For every strictly convex heptagon, the seven normal/winner cones are convex pointed sectors of positive angle strictly smaller than pi (external turning angles). Thus every generic line cuts exactly two distinct sectors, one on its ray in each direction. The full-side sets at w and -w are disjoint and their sizes sum to five. Only the designated balanced column is required to have its two full-side sizes in {2,3} in every direction; the two others may have any counts from 0 to 5. Invertible maps M,N preserve both the five-total and the balance property. Since the zero-sum condition is symmetric in its three relabeled columns, call the designated balanced group X and the other two Y,Z. As w rotates on the circle, away from finitely many wall events these sets are locally constant. At a wall event for precisely one fan, the line crosses one boundary ray of that fan and its antipodal direction does not cross another (by the no-collinearity assumption). Exactly one of its full-side label sets loses a label and the opposite-side set gains a previously partial label, or vice versa. The other two fans' sets are unchanged.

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

This proves that **a legal all-2/3 total-eight state cannot have a legal successor across a single fan-boundary event if all six full-side counts remain 2 or 3**. Indeed if its size-two set grew, the new state would have all sizes three. Otherwise either X or Y must shrink from three to two; its antipodal set P or Q must grow from two to three by one of the previously unused labels, and the table says this immediately violates the opposite zero-sum condition. 


## 3. One balanced group: antipodal count difference must pass through an isolated equality state

The previous section's table applies to any hypothetical state whose current and opposite counts are all two or three, regardless of whether all its fans remain balanced at other angles. We now permanently fix only the X fan balanced, while Y and Z may be arbitrary.

Consider any generic direction w for which |Y(w)|=|Z(w)|=t. The opposite counts of these two groups are both 5-t. If t=0 or1, their opposite sets each have at least four elements. Two 4-or-larger sets in Z7 have full sumset simply because for each target v the sets A and v-B must intersect by cardinality. The opposite X set is nonempty (size 2 or 3), so a zero sum is forced. If t=4 or5 the same argument applies directly. Hence t is 2 or3. If t=2, X's size cannot be2 because the opposite state would be all-three. Thus the counts are (3,2,2). If t=3 the counts are (2,3,3). Both are all-balanced-in-this-chamber states.

We show that neither type can have a legal adjacent generic chamber across any single wall event. Work first at total eight, counts (2,3,3), where X is the permanently balanced small group.
- If X grows 2→3, the new state is all-three, immediately impossible. If X shrinks 2→1, its balance hypothesis is violated.
- If Y or Z shrinks 3→2, current and opposite new counts are still each 2 or3; the explicit additive table of Section 2 proves no such one-fan step is possible from the legal total-eight state.
- If Y or Z grows 3→4, the three sizes are (2,4,3). A 4-set plus a 3-set has sumset size at least six. An elementary deduction from the already proved 3+3 lemma suffices: if the sumset had size at most five, choose three elements of the 4-set; these and the 3-set would have sumset exactly five and after separate shifts/common scaling both would be {0,1,2}, whose sumset is {0,1,2,3,4}. But adding any fourth element 3,4,5,6 to the first set gives a translate of {0,1,2} meeting 5 or6, a contradiction. Thus the 4+3 sumset meets the negative of the remaining 2-set, forcing a zero sum.

The other equality-state type (3,2,2) is the antipode of this one. Since every one-fan transition reverses under simultaneous exchange of all opposite full-side sets (and the permanently balanced group remains balanced), it likewise has no legal adjacent chamber.

Consequently no hypothetical all49 fan arrangement can have |Y(w)|=|Z(w)| in a generic chamber: such a chamber would have no possible successor, but it must meet a next wall event. On the other hand define the integer
\[
D(w)=|Y(w)|-|Z(w)|.
\]
It changes by at most one at each single wall event and is constant in each generic chamber. Since |Y(-w)|=5-|Y(w)| and likewise for Z, D(-w)=-D(w). If D is ever zero we already contradicted the existence of a successor. If nonzero, rotating w through pi changes its sign; a finite stepwise integer sequence with steps at most one must pass through zero. Contradiction in all cases. This establishes the strengthened theorem.

The generic variants for the two unbalanced columns cause no issue. A strict realization has open witness margins and one balanced generic fan has an open 2/3 balance condition; we may perturb the other strictly convex polygons to eliminate parallel edges, then choose generic U,V,W and independent polygon phases. The pairwise distinct wall hypothesis is therefore without loss for any purported strict realization in this class.

## 4. Independent complete finite graph controls

Encode each column's full-side sets at w and -w as disjoint bitmasks (p,m) with |p union m|=5. There are choose(7,2)·2^5=672 possible states per column, 420 of which are balanced in that chamber (|p|=2 or3). A triple of these column states is legal if neither its three p-sets nor its three m-sets has a zero sum. A single fan-wall event changes only one column, moving one full label of either sign to the two partial labels and moving one formerly partial label into the opposite sign. In this abstract relaxation there are exactly ten possible single-column neighbors from each base state. The antipode exchanges p,m simultaneously in all columns.

The literal graph of legal states with at least specified first column balanced consists of:
- 490,392 legal states; 1,292,424 undirected edges.
- 28,814 connected components: 28,224 singletons, 588 size-six components, and two components of size 229,320.
- Not one state shares a component with its antipode.

With first two columns balanced there are 10,584 legal states and 2,352 edges, with 9,114 components (8,820 singletons, 294 of size six), again zero antipodal connections. With all three restricted there are 7,056 states, all isolated, zero edges. These are independent computational confirmations of the purely mathematical proof.

The BFS enumerator check-bfs.js constructs all column bitmasks, direct modular pair sums and antipodal masks, and explores all legal triples, with an explicit component bitset to check antipodes. Run node check-bfs.js 1, likewise 2 and 3. The independent check-union.js avoids the full triple loops: for each first/second state pair it derives allowed third plus/minus masks from the complement of the modular pair sum, enumerates all compatible third states via supersets, then uses union-find with neighbors generated by independent mask-difference conditions. It verifies identical exact component histograms, edge totals and zero antipodal connections. Both use only small integer masks, exact combinatorial arithmetic, and Node standard runtime.

Scope control: without any column balanced, the relaxed symbolic state graph has antipodal connections. unrestricted-path.json supplies an actual length-21 allowed symbolic path with seven single-wall changes per column and antipodal endpoints, checked in check-path.js. This is NOT a geometric realization: the abstract event sequence ignores the simultaneous real-linear-projection and concrete shared-threshold conditions. It shows why the one-balanced obstruction cannot simply be asserted for the unrestricted planar heptagon problem using only the same state graph argument.
