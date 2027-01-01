# C2: remove height precision from the projected-mark entropy lemma via zero-line crossings

This strengthens main notes/102_projected_ball_order.md and is different from the convexified-support theorem in packet 225. **The near-alignment hypothesis of 102 itself suffices for a precision-free entropy bound.** The original gradient estimates and dyadic height cuts are unnecessary: whenever an affine difference is positive at its reference mark but nonpositive at a shared mark of the same color, its zero line crosses that color's small projected carrier. Endpoint-dependent zero lines can be charged by the endpoint marginal distribution. This enables balanced median cuts in numerical height order regardless of height gaps and coordinate precision.

## 1. Statement

Let a universe of N labeled physical points in R³ and M distinct columns (subsets) be given such that any two columns' exclusive point sets are strictly separated by some affine plane. Actual finite banks of ball traces have this property after strictifying each trace individually by a sufficiently small radius change; the power difference is affine and strictly separates exclusive points. All arguments below are valid for any such separable columns, with no metric assumption or bit bound.

Fix K marked positions per column, one physical marked point per color g=1,...,K, and a single affine coordinate chart (X,Z) with X in R². Assume:

(a) For any distinct columns I,J, at most eta K marks of I lie in the actual column J. This holds for both ordered directions.

(b) There are K fixed nonempty convex projected carriers C_g in R², with the projection of every g-colored mark of every column belonging to C_g.

(c) Any affine line in R² intersects at most eta K of the carriers C_g.

Take 0<eta<1/40, and say epsilon=20 eta<1/2. All mark points within a column may be assumed distinct, but counting positions with multiplicity also works if assumption (a) counts positions. Then for I uniform among columns, G independent uniform among colors, and P the corresponding actual mark, the conditional entropy satisfies

H(I|P,G) <= h_2(epsilon) ceil(log_2 M) + O_eta(1).               (1)

Consequently

M <= C_eta N^(1/(1-h_2(epsilon))).                             (2)

If columns are partitioned into groups J, with suitable common chart and carriers inside each group, and given a physical mark P and color G there are at most B possible group identities, then the same argument yields

M <= C_eta (NB)^(1/(1-h_2(epsilon))).                          (3)

The common eta and K are fixed within the statement. Constants do not depend on coordinate ranges or numerical separation. The carrier shapes need not be small disks, but the line-stabbing bound (c) is essential to this proof.

In particular this applies directly to main 102's near-alignment condition: take C_g the disk of radius F^(-60) around its shared projected mark center q_g. The condition that any affine line's F^(-12) neighborhood contains at most eta K of the q_g implies (c), for sufficiently large F. We no longer need 102's bit-height assumption. At exact alignment without line-stabbing sparsity, packet 225's different convexified-carrier argument still applies (singleton projected carriers). Both are scoped entropy statements, not a general free-C2 result.

## 2. Common vertical line and height order without numerical margins

Choose any representative q_g in C_g for each color and take a planar centerpoint o of their multiset. Every closed halfplane whose boundary passes through o contains at least K/3 representatives. For any such boundary line, at most eta K carriers intersect it by (c). Every other carrier lies strictly in one of its open halfplanes because it is convex and disjoint from the line. Thus, on either side, at least (1/3-eta)K colors have all their projected mark positions strictly in that side, uniformly over all columns.

Deleting up to 2 eta K marks from a column therefore leaves a projected convex hull containing o (indeed with a point on each strict side of every line through o, since eta<1/40). For each column I, consider the vertical height intervals of its marked-point convex hull after any deletion of at most eta K marks, intersected with the line X=o. The intervals are compact and nonempty, and pairwise intersect because the union of two such deletions still leaves a hull whose projection contains o. They have a common height T_I. This is the same one-dimensional Helly argument as 102, but no radius of a common projected disk or arithmetic bit bound is needed.

For any two distinct columns the marked points exclusive of the other are obtained by an allowed deletion in each column by (a). Their convex hulls contain (o,T_I),(o,T_J), respectively, and are strictly separated by a plane. Thus the plane cannot be vertical, and the two heights differ. Write it as Z=A_(IJ)(X), an affine function. Order columns by increasing T_I, so for I<J their exclusive points are respectively strictly below and above A_(IJ). Choose and fix one separator per ordered pair. For every triple I<J<L, the difference

D_(I,J,L)=A_(JL)-A_(IJ)

is strictly positive at the projections of J's marked points exclusive of I and L. In particular it is positive at J's reference mark in all colors except at most 2 eta K. This difference cannot be identically zero, because that good color set is nonempty. If its affine function is nonconstant, denote its zero line by ell_(I,J,L). If it is constant, it must be positive, and we simply declare its line-exception set empty.

The following simple observation is the new point: if an affine difference is positive at the projection of one mark of color g but nonpositive at another projection of the same color g, its zero line intersects C_g, since the entire connecting segment lies in the convex carrier. Therefore any such sign discrepancy is confined to the at most eta K colors whose carriers hit that difference's zero line. This requires no lower bound on the positive value or gradient, nor on distance between numerical column heights, and remains valid for a line depending on a fixed endpoint column (we account for that endpoint's marginal below).

## 3. Balanced cut and crossing-repeat obstruction

Use a balanced binary tree of consecutive intervals in the strict height order, stopping if the number of columns is at most L0=ceil(8/eta). For a nonstopped block, split into two nearly equal halves, and let B<C be the last two columns of its left half and D<E the first two columns of its right half. Ignore these four reference columns temporarily.

Consider two other opposite-half columns L<B<C<D<E<R that admit the same actual marked point p at the same color g. The following exceptions may occur:

- p belongs to B or E;
- the B mark of color g belongs to L or C, or the E mark belongs to D or R;
- C's g mark belongs to B or D, or D's g mark belongs to C or E;
- C_g intersects a zero line of one of the four affine functions
  A_(BC)-A_(LB), A_(ER)-A_(DE), A_(CD)-A_(BC), A_(DE)-A_(CD).

Every mentioned affine function is a triple difference which is nonzero as in §2; constant positive functions are excluded from the zero-line exception lists. The first two zero-line exceptions depend on L or R; the latter two are fixed for the cut.

If none occurs, exclusivity of p in the L,B and E,R comparisons gives

A_(LB)(X(p)) > Z(p) > A_(ER)(X(p)).

Each of the four triple differences is positive at its middle column's color-g mark, whose projection lies in C_g. Because its zero line does not intersect C_g, convexity implies it is positive everywhere on C_g (or it is the constant positive case). Hence it is positive at X(p). The first two yield

A_(BC)(X(p)) > A_(LB)(X(p)) > Z(p) > A_(ER)(X(p)) > A_(DE)(X(p)),

while the last two give

A_(DE)(X(p)) > A_(CD)(X(p)) > A_(BC)(X(p)).

Contradiction. Thus any crossing repeat necessarily falls into at least one of the stated exceptions.

This replaces 102's use of a cut gap, error in affine values proportional to gradients, and a fixed U-line comparison. Charging line intersections of the individual triple differences is sufficient. Endpoint-specific zero lines pose no problem: for each fixed L or R they determine at most eta K bad colors independently of G. This independence is used only in marginal probability, not in a conditional distribution after observing the repeated mark.

## 4. Entropy comparison

Condition on any current tree node with n>L0 columns. The actual original random I is uniform in that block, and G independent uniform; P is its deterministic actual mark. Given the node,P,G, sample an independent column I' from the same posterior. Predict the half-bit of I by that of I'. Both marginals, conditioned on the node but before fixing P,G, agree with the original sampling law. We may therefore bound their endpoint exceptions separately, and use the fixed color exceptions directly.

If the two bits differ, the observed same point/color is a crossing repeat as in §3. Count its exceptions as follows:

- The four ignored reference columns have probability at most 4/n per marginal, hence 8/n overall.
- Given a specific nonignored left endpoint L, by (a) its marks belonging to B account for at most eta K colors. The analogous event for a right endpoint R and E has the same bound. We may charge at most eta per marginal.
- The B marks belonging to L or C occupy at most 2 eta K colors for a fixed L, and E marks belonging to D or R at most 2 eta K for a fixed R. Charge 2 eta per marginal.
- The two endpoint-specific line-intersection events each occupy at most eta K colors for the corresponding fixed endpoint, by (c). Charge eta per marginal.
- The middle C,D overlap-mark exceptions occupy at most 4 eta K fixed colors, and the last two zero-line exceptions at most 2 eta K fixed colors. Together they cost at most 6 eta.

Thus prediction error at this node is at most 8/n+8 eta+6 eta <=15 eta <=epsilon. Every estimate concerns the marginal law in the node; conditioning on P,G is needed only to define the independent predictor, and never assumed to leave G uniform. Because the sampled predictor bit is independent of the true bit under this conditioning, binary conditional entropy is at most h_2(epsilon) after averaging the error indicator. At already stopped nodes use deterministic dummy bits. The tree depth is at most ceil(log_2 M) regardless of the T values; at each depth average over its nodes (the preceding bits determine the node) and apply the same bound. The leaf-local ordinal costs at most log_2 L0. This proves (1).

As I and G are independent, log_2 M=H(I|G)<=H(P|G)+H(I|P,G)<=log_2 N+H(I|P,G). Solve using (1) to get (2). Within each group J, the same conditional argument applies to a uniform I in that group and gives at most h_2(epsilon) log_2 M+O_eta(1) after averaging J. Since H(J|P,G)<=log_2 B, the global chain adds log_2 B and gives (3).

## 5. Scope and relation to the original geometric problem

The precision-free conclusion holds for **all groups meeting the original near-projection-and-dispersion assumptions of main 102**, not just for the exact aligned case. The line-sparsity requirement absorbs the sign discrepancy itself, rather than a bound on the discrepancy's numerical size. In particular it allows arbitrary hierarchically tiny column-height gaps.

However main 103's separate geometric reduction of arbitrary low-overlap small-bit balls to marked projection groups still uses finite coordinate bit length to bound its localization levels and conditional group counts. Our replacement of the final entropy lemma removes that particular height-precision use; it does not automatically remove those earlier reduction hypotheses. To derive a general unrestricted-precision low-overlap theorem one would still need a precision-free grouping argument with subpolynomial conditional mark type B, or a different way to combine many geometric localization scales. No claim about that unresolved step or free C2 is made here.

The native test constructs actual rational 3D ball columns with genuinely varying same-color projected positions in tiny disks centered at a parabolic stock, whose line-stabbing sparsity has an exact determinant bound. It also independently tests affine zero-line crossing inequalities from marks in those disks and their color incidence counts, with exact integer arithmetic. These finite controls do not estimate asymptotic net constants.
