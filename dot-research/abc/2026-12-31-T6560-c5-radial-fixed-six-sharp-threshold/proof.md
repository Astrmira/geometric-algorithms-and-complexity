# Sharp radial omission threshold in fixed six-dimensional Euclidean space via a trigonometric moment curve

This strengthens the preceding sharp common-origin-radial theorem. A safe five is a five-subset of the finite stock containing no strict ordinary Euclidean ball trace of exactly three labels of the entire stock. Let r>=5 be the number of allowed common-origin rays; the apex may be included or absent as a physical label.

**Theorem.** For either apex convention the least N forcing a safe five on at most r rays is exactly 2r+3 whenever d>=min(r-1,6), where d is the Euclidean ambient dimension. In particular a fixed dimension d=6 works for arbitrarily many occupied rays. The guard upper bound 2r+3 holds in every dimension by the preceding packets. The earlier explicit simplex stock proves sharpness when d>=r-1; this packet compresses arbitrarily many rays to fixed dimension six via rational trigonometric directions.

An important limitation is explicit: the radial equal-distance two-group template constructed below **cannot** have zero safe fives in R^3 for any r>=5 and in dimensions d<=5 for r>=d+3. Consequently for r>=8 this specific template has minimal possible ambient dimension exactly six. This limitation does not cover arbitrary radial distances or arbitrary stocks, and in no way resolves free H(16,3).

## 1. Two groups of labels suffice

Put k=r-1. As in the previous sharp stock, take k short rays and one long ray, all directions normalized to the same positive squared norm. In the absent-apex case place radial coefficients (2,3) on each short ray and (1,2,3,4) on the long ray. Divide the labels into two groups: the near group is all first short labels (radius coefficient 2), plus long labels 1 and 2; the far group is all second short labels (coefficient 3), plus long labels 3 and 4. In the apex-present case put (1,2) on each short ray, (1,2,3) on the long ray, and add O. The near group is all first short labels, long label 1, and O; the far group is all second short labels and long labels 2 and 3. In both cases each group has k+2=r+1 labels and there are 2r+2 distinct sites.

It is enough to realize **every three-subset within each group** as an actual strict ball trace on the full stock. Any five-set has at least three labels in one of its two groups. We require exactly the 2 binom(r+1,3) designated group triples to be realized; other physical triples may or may not occur, and there is no claim that the full triple catalogue in dimension six is the same as the higher-dimensional simplex catalogue.

## 2. Fixed dimension-six rational directions and interpolation

Let u(theta)=(cos theta,sin theta,cos 2theta,sin 2theta,cos 3theta,sin 3theta) in R^6. Each of its norms squared is K=3. Choose any r distinct angles mod 2pi, e.g. distinct positive rational tan(theta/2), which gives rational coordinates in every listed harmonic. The origin is zero and the jth physical ray is the positive multiples of u(theta_j). These rays are distinct.

For any active ray set J, 1<=|J|<=3, define the trigonometric polynomial

    p(theta)=product_(j in J) [1-cos(theta-theta_j)].

It is nonnegative everywhere, has exactly the specified zeros mod 2pi, and has degree at most three. Its real Fourier constant C is the average of p on the circle and is strictly positive since the polynomial is not identically zero. Thus C-p(theta) is a real trigonometric polynomial of degree at most three and has **zero constant coefficient**. It consequently equals z·u(theta) for some six-coordinate vector z. At selected directions j in J it equals C>0; at every other sampled direction it is strictly below C. For rational angle coordinates, the finite Fourier expansion has rational coefficients. The provided checker explicitly multiplies the Laurent coefficient pairs (real and imaginary fractions) and verifies this support identity at every sampled direction.

The active vectors u(theta_j) are linearly independent. Indeed a real dependence would imply sum_j lambda_j exp(i l theta_j)=0 for l=1,...,q, where q=|J|<=3. The complex q-by-q matrix with these entries has nonzero determinant, since it is a standard Vandermonde matrix on distinct nonzero exp(i theta_j), multiplied columnwise by those nonzero values. The real dependence is impossible. Consequently an arbitrary prescribed small change of the dot products on the active rays can be achieved by a vector perturbation. For actual rational calculations the code solves the positive-definite q-by-q Gram matrix of active directions and combines their vectors, obtaining exact rational changes.

## 3. Scalar score intervals and the common slope table

For physical points t u(theta_j) and ordinary sphere center c, normalize the ball score by K=3 and put s_j=2 c·u(theta_j)/3 and R=(||c||^2-r_ball^2)/3. The normalized score is

    s_j t-t^2-R.

For any fixed R, an active or empty ray must choose its slope in an open interval (L_j,U_j), where

    L_j=max over selected radii of (t+R/t), or -infinity if empty,
    U_j=min over excluded radii of (t+R/t), or +infinity if all selected.

This is just the literal score comparison; no relaxation remains once all slopes are assigned by one physical center. The apex is selected exactly when R<0. For each of the designated group triples we give a rational parameter R and a positive common boundary slope b. All the required active open intervals are nonempty and have b in their closure. Every empty ray has U_j>=b, including the long ray when it is empty.

The following tables exhaust all possibilities. A long subset is written by radial coefficient; the number of other selected short labels is determined by a triple. No apex:

| selected group | selected long labels | R | b |
|---|---|---:|---:|
|near| none or {2} |3|7/2|
|near|{1}|1|5/2|
|near|{1,2}|2|3|
|far|none or {3}|9|6|
|far|{4}|13|22/3|
|far|{3,4}|12|7|

Apex present:

| group/condition | selected long labels | R | b |
|---|---|---:|---:|
|near, apex not selected|none or {1}|1|2|
|near, apex selected|none or {1}|-1/2|1/2|
|far|none or {2}|4|4|
|far|{3}|7|11/2|
|far|{2,3}|6|5|

For clarity the nontrivial rows with opposite signs of slope perturbation have exact comparisons as follows. In an absent-apex near triple selecting long label 1 alone at R=1, short near requires slope larger than g_R(2)=5/2 and long label 1 requires slope between g_R(1)=2 and g_R(2)=5/2. In an absent-apex far triple selecting long 4 alone at R=13, short far requires slope larger than g_R(3)=22/3 and long 4 requires slope between g_R(4)=29/4 and g_R(3)=22/3. In an apex-present far triple selecting long 3 alone at R=7, short far requires slope larger than g_R(2)=11/2 and long 3 between g_R(3)=16/3 and g_R(2)=11/2. Thus a shared exact slope would be insufficient, but each strict desired interval is incident to the same finite boundary b. The Gram interpolation is essential. In all other rows the selected group radii giving the threshold have equal g_R values b, with strictly higher excluded values on every active ray. When the apex is selected R=-1/2, all positive radii have positive g_R, and selected short/long-prefix radius 1 gives g_R(1)=1/2 with all excluded radii >=2 giving strictly higher g_R. The checker evaluates every lower and upper bound directly (no numerical tolerance). In particular all empty-ray upper bounds are at least b.

## 4. Exact strict Euclidean realization

Let J be the set of active positive-radius rays in the triple; since the apex may be selected its cardinality is 2 or 3 for three labels on distinct rays, and can also be 2 when two selected labels are on the long ray. In every case 1<=|J|<=3. (The apex is not counted as a ray.) For the support vector z and positive constant C in Section 2, the initial slope functional is w=(b/C) z. Its active values are exactly b and its empty-ray values are strictly below b, hence strictly below each empty upper bound.

For each active ray j prescribe d_j=+1 if L_j=b, d_j=-1 if U_j=b, and d_j=0 if b is strictly interior. Since the open interval is nonempty, these cases are disjoint. By the active-vector independence choose a vector h with h·u(theta_j)=d_j for every active ray. Choose eta>0 small enough that w+eta h has all slopes strictly within the required intervals. Explicitly start with eta<=1 and impose, for every upper endpoint U_j that is finite and every h·u_j>0, eta <= (U_j-w·u_j)/(2 h·u_j); for every finite lower endpoint L_j and h·u_j<0, eta <= (w·u_j-L_j)/(-2 h·u_j). Every numerator in these caps is strictly positive: the designated perturbation points inward at an incident boundary, and all empty-ray upper bounds have strict slack. The unperturbed slopes on active intervals with d_j=0 already have strict slack. Taking the minimum gives a positive rational eta in the rational construction. All boundary cases are therefore strict after perturbation.

With w'=w+eta h, let c=(3/2) w'. Then the normalized ball slopes 2 c·u_j/3 are exactly the assigned slopes. Define the actual squared radius r_ball^2=||c||^2-3R. At least one site has strictly positive score, so this quantity is positive. Every chosen label has strictly positive score, every other site strictly negative. This is a literal ordinary ball in R^6. No use of an arbitrary sign abstraction or weighted ball class is needed. Together with the group pigeonhole argument this proves the fixed-dimension sharpness. Isometrically embedding the construction into a larger ambient Euclidean space preserves the result.

## 5. A geometric lower-dimension obstruction for these exact equal-radius layer templates

The group triples above are not just a sufficient subset of the relaxed catalogue: for a stock with these same actual radial distances along any distinct directions, every designated group triple is **forced** if the stock has no safe five. Here use normalized equal-norm directions as throughout. The adjacent products on every short ray equal W=6 in the absent-apex case and W=2 with apex. In any true trace containing singleton labels on two distinct short rays, their orientations must match, because near requires R<W and far requires R>W. A singleton long group label belongs to the indicated side of W (with apex selected the apex requires R<0). The two long labels on one group jointly require R<3<W for absent-apex near (1,2), R>8>W for absent-apex far (3,4), or R>3>W for present-apex far (2,3). A near apex+long-1 pair requires R<0 and a near prefix. These are all necessary scalar facts from the full cross-product interval formula.

For any specified triple in one group, add two opposite-group labels to form a five-subset as follows:

* If the triple has three short singletons, select an opposite short singleton on a fourth distinct short ray, and one opposite long/special singleton. Choose a physical long label (not the apex) on the opposite side. The two added labels are from distinct rays different from all three short rays. No mixed triple is possible because short singletons and the opposite long singleton are constrained to different sides of W. There are only two opposite labels. Thus the specified triple is the only possible exact triple therein.
* If the specified triple has two short singletons and one special (long label or apex), add two opposite short singletons on two distinct other short rays. There are at least four short rays. A mixed triple on three short rays violates the common W; mixed triples involving the special label also violate its scalar side (or apex prefix condition). The original triple is again the only candidate.
* If the specified triple has one short singleton and both specials in that group, add two opposite short singletons on two distinct other short rays. The two specials jointly require the group's scalar side as just checked. Neither individual special can combine with opposite short labels except the forbidden apex case, and three mixed short labels are impossible. Again only the specified triple can cover this five.

Here "only candidate" uses necessary scalar score comparisons and therefore remains true even if none of the candidates is physically realizable. A no-safe-five stock would have to realize each designated within-group triple.

In particular all three-subsets of one common-radius layer of r points are forced: the short near labels (common radius coefficient 2 or 1 respectively) and the corresponding long label with that same coefficient (long 2 or long 1). This layer consists of distinct points on one sphere centered at O. For any true ball trace on a fixed spherical layer, subtracting its common squared norm turns membership into a strict affine halfspace comparison. Thus every three-subset of the r layer sites would have to be strictly halfspace separable from its complement.

In R^3 choose any five of them. Radon's theorem yields an intersecting pair of convex hulls supported by disjoint groups of at most five labels. Because distinct points on a Euclidean sphere are strictly convexly positioned, neither group may be a singleton (a point cannot lie in the convex hull of other distinct sphere points). Hence the support split is either 2:3 or 2:2. In the latter case add the unused fifth label to one side. In either case a triple has convex hull meeting the complement, contradicting the required strict separation. This proves impossible for the fixed equal-radii template on r>=5 rays in R^3. R^1 and R^2 follow by embedding into R^3 (or direct Radon).

More generally in R^d with d<=5 and r>=d+3, apply Radon to any d+2 common-layer points. Both sides have size at least two, and since d+2<=7 one side has size at most three. If it has size two, append an unused layer label (there is at least one because r>=d+3); if size three retain it. Its convex hull still meets that of its complement, contradicting the forced triple separation. For r>=8 all dimensions below six are therefore impossible for this template. The six-dimensional construction proves its exact minimal dimension in this range. No dimensional necessity for unrelated radial schemes is inferred.

## 6. Independent physical controls

verify.py constructs rational trigonometric directions using t=tan(theta/2)=(j+1)/(r+1), expands the Fourier support polynomial exactly, verifies equality/strictness at all r rays, solves the Gram matrix, chooses exact positive perturbation eta, constructs the rational six-dimensional ordinary ball, and checks all squared physical distances. Independently it enumerates every five-subset and checks that one of the actually verified group triples is contained in it. This is a literal certificate of lower sharpness in dimension six, not a count purported from unrestricted lifting.

For r=5,7,8,12,16, with both apex conventions, respectively N=12,16,18,26,34, the actual explicitly constructed triple witness counts are 40,112,168,572,1360; strict distance comparisons per stock 480,1792,3024,14872,46240; verified five-subsets 792,4368,8568,65780,278256. These are just the designated within-group triples; the program does not claim that the entire physical three-trace count equals these numbers. The large deterministic replay.json includes actual coordinates, exact center and squared radius for every designated triple and its strictly positive minimum distance margin. Reproduce with python verify.py, no external dependencies.

The separate simplex construction in the previous packet proves all actual triple catalogue counts in dimension r-1; this new theorem proves only the within-group catalogue sufficient for sharp omission lower bounds in fixed dimension six and the specifically proved lower-dimension obstruction. Free H(16,3) remains open.
