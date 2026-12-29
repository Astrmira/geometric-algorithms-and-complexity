# Addendum: sharp 45 nonparallel circle-pair traces, and common-line three-group obstruction 39

The earlier theorem bounds three well-spread circle groups by 43 Latin requests. We now close the unrestricted nonparallel **two-group** version in the well-spread class, and strengthen the three-group bound to 39 when the three direction planes share a common line. We also give an exact structural criterion for actual cross-circle two-point traces beyond the nearest-label condition.

## 1. Nonparallel pair nearest-label geometry is exact at the interval level

Let the two circle direction planes H_A,H_B in R³ be distinct, and let l be a unit direction along their common line. Take in each plane a unit transverse direction w_A,w_B perpendicular to l. The three vectors l,w_A,w_B are linearly independent: the latter two lie in l-perp and are not parallel because the planes are distinct. Thus the map from a possible ball center c to its three scalar coordinates \(c\cdot l,c\cdot w_A,c\cdot w_B\) is invertible.

For each circle site, its open strictly nearest angular sector (relative to its own center) projects onto the l-coordinate as (o·l,infinity), (minus infinity,o·l), or all R, according as the open sector lies in the strict positive semiplane, the strict negative semiplane, or crosses their boundary line into both sides. This follows directly from positive scaling of all nonzero angular directions; a sector crossing signs also has a direction with zero l component in its interior. The cases in which a boundary ray lies on the divider belong to the appropriate one-sided category. Each such projected interval is exactly attained.

Because the two transverse center coordinates can be chosen independently at any shared l-coordinate, a pair of strictly nearest labels exists exactly when these two intervals intersect. Thus for \(o_A\cdot l<o_B\cdot l\) the only impossible nearest pairs are A-negative x B-positive; for equality both opposite-sign rectangles are impossible; and for reverse order swap the signs. Under the well-spread heptagon assumptions each one-sided sign category has at least two labels, as proved in proof.md. Consequently the maximum number of possible nearest label pairs in nonparallel planes is 49−4=45. The same bound applies to actual isolated two-point ball traces.

This interval criterion by itself is not sufficient for actual ball traces: the two selected distances must both be below every excluded distance. The explicit certificate in section 4 attains the bound even with this additional requirement.

## 2. Three direction planes sharing a line force ten losses

Suppose three well-spread seven-site circles have direction planes all containing a common nonzero line direction l (they need not be parallel). Reorder the groups temporarily so their circle center l-coordinates obey \(o_A\cdot l\le o_B\cdot l\le o_C\cdot l\). In B, at most two nearest sectors cross the two sign-divider rays, so at least five of its seven labels are sign-rigid, meaning \(|B_-|+|B_+|\ge5\). In A and C each sign category has size at least two by proof.md.

The forbidden AB pair rectangle \(A_-\times B_+\) and forbidden BC pair rectangle \(B_-\times C_+\) exclude disjoint request sets from any complete Latin square: their B-label sets are disjoint, and each pair belongs to exactly one request. Their combined size is at least
\[
 |A_-||B_+|+|B_-||C_+|\ge2(|B_-|+|B_+|)\ge10.
\]
Therefore at most **39** requests are possible. This holds for any Latin square, no intercalate hypothesis needed, and remains true in cases of equal center projections. If any two direction planes are parallel, the separate stronger 29 (or regular 26) restriction in addendum-parallel.md applies. The common-line bound is especially useful for three distinct direction planes (their normals then span a two-dimensional subspace).

## 3. Structural exact two-circle pair criterion via complementary lifted planes

For two nonparallel circle planes, take their actual intersection as the x-axis and coordinates in each plane (x,y_A) and (x,y_B) with unit transverse directions. Write the physical centers in these coordinates as (a,s_A), (b,s_B), radii r_A,r_B. Assume a!=b. Lift spatial points p to (p,||p||²) in R4. Each circle lifts into its own affine two-plane, because on that circle squared norm equals the affine function
\[
2a x+2s_A y_A+r_A²-a²-s_A²
\]
and the analogous function in the other group.

Their direction subspaces are complementary in R4: a shared direction would project spatially to a multiple of the x-direction, and its lifted fourth coordinate would have to be both 2a and 2b times that scalar, so it is zero. The lifts' affine planes intersect in exactly one point O projecting to (x_0,0,0) on their common physical line, where
\[
x_0=\frac{r_B²-b²-s_B²-r_A²+a²+s_A²}{2(a-b)}.
\]
This follows by equating the two lifted affine heights on the common x-line. Relative to O use independent planar coordinates on the two lifted planes. Their vertex coordinate lists are the actual two planar circles translated relative to (x_0,0):
\[
v_{A,i}=(a-x_0+r_A\cos\theta_i,\ s_A+r_A\sin\theta_i)
\]
and the analogous \(v_{B,j}\).

For each planar vertex v_i let \(C_i=\{\xi:\xi\cdot(v_i-v_k)>0\text{ for all }k\ne i\}\) be its open strict normal cone. For s in {-1,0,1} define the (possibly empty, unbounded, or singleton) interval
\[
J_i^s=\{\xi_x:\xi\in C_i,\ \xi\cdot v_i=s\}.
\]
Convexity of this linear slice and projection implies it is indeed an interval with its natural endpoint openness.

Then for a<b, the two sites i,j are an exact isolated ball pair **if and only if** some s has both \(J_{A,i}^s,J_{B,j}^s\) nonempty and
\[
\sup J_{A,i}^s>\inf J_{B,j}^s.
\]
For a>b reverse the x comparison (equivalently exchange the groups).

To prove this, first note that any ball trace containing exactly two sites can be replaced by a sphere through those two sites strictly excluding the others. If the center c has unequal distances to the pair, take the segment from c to the farther point b; it crosses the perpendicular bisector at some c'. The new radius ||c'−b||=||c'−a|| satisfies \(r'+||c'-c||=||c-b||\). Thus the smaller closed ball is contained in the original ball (strictly inside when the original is open). Its sphere contains the desired pair and strictly excludes all other sites. If original distances were equal, use the original center and their distance as radius. Conversely a strict empty sphere through the pair gives an open ball trace by increasing radius slightly. This also works for closed-ball traces.

An actual empty sphere is exactly a strictly supporting affine functional on the lifted points with negative coefficient n_h on the squared-norm coordinate, tying the two selected points at its maximum. The restrictions of its linear part to the two complementary lifted direction planes are independently selectable \(\alpha,\beta\). Their x-coordinate coefficients satisfy
\[
\alpha_x=n_x+2a n_h,\qquad \beta_x=n_x+2b n_h,
\quad n_h=(\beta_x-\alpha_x)/(2(b-a)).
\]
The two selected points tie precisely when \(\alpha\cdot v_{A,i}=\beta\cdot v_{B,j}\), since O is shared. Strict support on the two groups is exactly membership in their open normal cones. If the common value is nonzero, positive rescaling normalizes it to s=+1 or -1; if zero, use s=0 directly. The sign \(n_h<0\) for a<b is equivalent to \(\alpha_x>\beta_x\). This is possible precisely under the stated interval test. Conversely independently selected restrictions determine a unique global linear functional by complementarity, with n_h<0 and a strict selected-pair tie. Scale its coefficient n_h to -1 to write an ordinary sphere power. Its two contacts give a nonnegative radius, strictly positive since the sites differ. A slightly larger open ball isolates the pair.

In the particularly simple subclass in which O lies strictly in the interiors of both planar polygons, all nonzero support directions have strictly positive support value, so only s=1 enters. Here J_i^1 is the interval of x-coordinates of the relative interior of the corresponding polar edge (or possibly its constant x value). Its finite endpoint coordinates are the normalized adjacent angular bisector normals \(e/\langle e,v_i\rangle\). Therefore the exact pair criterion reduces to comparing the maximum x endpoint for one polar edge to the minimum x endpoint for the other. This analytical criterion is independent of the dihedral angle between the planes, even though the actual sphere centers change with that angle. It provides a potentially useful further reduction for exact optimization over two regular circle groups. It does not by itself close the nonparallel regular-only extremum.

## 4. Actual rational sharp 45 witness

The following data specify two actual nonparallel well-spread circles and all but exactly four achievable endpoint pairs. Let D=10^7. Write parameters
\[
(a,s_A,b,s_B,r,t)
=(4578060,3575307,21659146,-4285656,9507281,12578951)/D.
\]
Set \(e=(e_x,e_y)=((1-t²)/(1+t²),2t/(1+t²))\), a rational unit vector used as the transverse direction of B in the yz-plane. For each A half-angle parameter u let \(c_u=(1-u²)/(1+u²)\), \(s_u=2u/(1+u²)\), and set its spatial point to \((a+c_u,s_A+s_u,0)\). For each B parameter v set \((b+r c_v,(s_B+r s_v)e_x,(s_B+r s_v)e_y)\). The two planar circle radii are 1 and r respectively; their plane directions are distinct because e_y is nonzero.

The respective seven half-angle parameters (in their circular order) are
\[
A:\ (-3348380,-2442199,2844256,9964268,36993743,-37696593,-11305242)/D,
\]
\[
B:\ (7572121,22466295,-171243297,-36028257,-9921977,-2798461,2544991)/D.
\]
The exact replay checks all consecutive unit-vector dot products >1/2 and positive oriented cross products, confirming every angular gap belongs to (0,pi/3) in the specified once-around circular ordering. It also checks exact unit norms and distinct actual sites.

Along the common x-axis, a<b. The exact two negative-side nearest sectors of A have labels {4,5}; the exact two positive-side sectors of B have labels {5,6}, with indices zero-based in the displayed lists. The four pairs in their product are impossible, by the strict center coordinate contradiction in section 1. Every other pair has a recorded rational center with denominator \(10^8\) in witness-nonparallel.json. The standalone exact replay computes the maximum selected squared distance and minimum outside squared distance at each such center, checks their positive difference (indeed greater than 3/100 for all forty-five centers), and takes squared radius at their midpoint. It verifies every actual squared-distance sign against all fourteen sites. Thus the complete count is exactly **45 true ball pair traces**, attaining the global nearest-based upper bound for arbitrary two well-spread circle groups in nonparallel spatial planes.

The centers were discovered numerically but only their exact rational power signs are used for the certificate. No regular-heptagon exactness claim is made for this witness; it is a well-spread but nonregular geometry. The pair table's four missing requests also agree with the independent complementary-plane polar interval criterion in section 3 (here O is outside both polygonal hulls even though it is inside both underlying disks, so the full signed interval criterion is needed). The replay also verifies 52 exact rational banks in total: 6 with O interior to both polygons, 2 mixed, 44 with O interior to neither, and one with O exactly at a site vertex. It compares every one of their 2,548 polar interval pair tests against an independent physical equal-distance sphere feasibility test by exact two-variable strict linear elimination; every complete table agrees, with 21,084 strictly positive empty-sphere outsider comparisons. The additional 39-request common-line bound concerns three circles and is an upper bound, not a claimed construction of 39 simultaneous Latin triples.
