# C2: precision-free entropy obstruction for aligned and convexified projected carrier marks

This is an extension/corollary of the geometric separation order in main notes/102_projected_ball_order.md, which was used in the finite-bit sparse-incidence theorem 103. Its new feature is that with exact or robust convexified agreement of the projected carrier sets, the entropy argument can use balanced median cuts directly. It requires neither a finite-bit height bound nor a positive separation gap between consecutive heights. It applies to some genuinely nonconstant projected mark positions inside robust common cells, not only identical projections. The geometric carrier condition is substantive and is **not** asserted for all ordinary 3D ball families.

## 1. Abstract setup and result

Let a finite universe of N distinct physical points in R³ be given, and M distinct columns (subsets of that universe). Assume any two columns' exclusive points are strictly separated by an affine plane. This holds for any finite bank of distinct actual open or closed ball traces, allowing arbitrary radii and centers: first strictify each finite trace by a sufficiently small change of its radius, preserving membership, then the difference of its two sphere powers is affine and strictly separates their exclusive points. Mixed conventions are equally handled by this strictification.

Use a common affine coordinate system (X,Z), X in R², Z in R. Fix K common colors, a positive integer s, and real theta,gamma in (0,1]. For each column I specify disjoint support sets S_(I,g) within I of exactly s actual points for each color g=1,...,K. Fix nonempty convex projected carrier sets Q_g in R², the same for all columns. Assume:

(a) Removing any at most theta*s points from S_(I,g) leaves a projected convex hull containing Q_g.

(b) At least gamma*s actual support points in S_(I,g) have their projections in Q_g itself. Denote the set of such points by B_(I,g). These are eligible physical marks.

(c) For any distinct columns I,J, at most eta*K*s of the total support points of I belong to the actual column J. This holds in each ordered direction. We require eta>0 sufficiently small relative to theta,gamma, e.g. epsilon=16 eta (1/theta+1/gamma)<1/2.

Then, with an absolute convention for constants,

M <= C_eta (N/(gamma s))^(1/(1-h_2(epsilon))),                   (1)

where h_2 is binary entropy in base two. There is no bit-height, radius, coordinate-separation, general-position, or thickness assumption beyond (a)–(c). All carrier sets may even be collinear or zero-dimensional.

Exact aligned marks are the special case s=1, theta=1/2, gamma=1, each support consists of its one specified physical mark, and each Q_g is the single common projected coordinate q_g. In particular low overlapping exactly aligned mark tables have the precision-free bound M<=C_eta N^(1/(1-h_2(O(eta)))) even when their height differences decrease superexponentially. Taking eta arbitrarily small gives M<=N^(1+o(1)) on a sequence with overlap fractions tending to zero, provided the corresponding small-overlap hypotheses hold throughout.

A group version: different columns may be partitioned into groups J with different affine coordinates and carrier sets, provided the same K,s,theta,gamma,eta are valid within each group. Assume that given an actual eligible mark P and its color g, there are at most B possible groups J of a column that could give that mark/color. Then

M <= C_eta (NB/(gamma s))^(1/(1-h_2(epsilon))).                  (2)

The group-specific affine charts need not be rational or bounded in number globally; only the stated conditional bound B is used. The result does not assert that arbitrary ball columns can be partitioned into such robust groups with small B.

## 2. The common vertical line and strict height order

Choose any u_g in Q_g and let o be a planar centerpoint of the K representatives (as a multiset): every closed halfplane through o contains at least K/3 representatives. By the ordinary centerpoint theorem o belongs to the convex hull after deleting fewer than K/3 representatives, including cases on a line or coincident points. This robust hull fact also follows directly by separation.

For each column I write S_I for the disjoint union of its supports. Delete an arbitrary subset D from S_I with at most eta Ks elements. Even after a union of two such deletions, at most (2 eta/theta)K colors lose more than theta s points. Every other color's remaining projected support still contains Q_g by (a), hence u_g. For our small epsilon assumption 2 eta/theta<1/3. Thus the projected convex hull of the doubly depleted support contains o.

For any single deletion D of that size, the vertical line X=o cuts the actual convex hull of S_I minus D in a compact nonempty height interval. Any two such intervals intersect: the further depleted hull after both deletions has a point on that same vertical line, by the preceding observation. There are finitely many possible deletions, and intervals satisfy the one-dimensional Helly property. Hence all these height intervals have one common height, which we denote T_I.

For two distinct columns I,J, the exclusive supports S_I minus J and S_J minus I are obtained by allowed deletions via (c), so their convex hulls each contain the respective points (o,T_I),(o,T_J). Any strict affine separator of the exclusive point sets therefore cannot be vertical (a vertical separator would assign the same X=o to two different strict sides). In particular T_I differs from T_J. Write a chosen such separator as Z=A_(IJ)(X), an affine function. Order the columns by strictly increasing T_I, and always orient its notation so that if I<J then I-exclusive points are strictly below A_(IJ) and J-exclusive points strictly above.

For every triple I<J<L, the difference

A_(JL)(X)-A_(IJ)(X)

is strictly positive on projections of the support points of J exclusive of I and L. At most 2 eta Ks support points of J are deleted here. Consequently this affine difference is strictly positive on **all of Q_g** for all but at most (2 eta/theta)K colors, by (a). Strictness on the convex hull follows because finitely many positive vertex values have a positive minimum. We do not estimate any gradient or height gap.

## 3. One balanced cut: a shared mark cannot cross unless its color or endpoint is exceptional

For any ordered block of n columns with n exceeding L0=ceil(8/eta), cut into two nearly equal consecutive halves. Let B<C be the last two columns of the left half and D<E be the first two columns of the right half. These four reference columns are provisionally ignored; they exist since n>L0 is sufficiently large. Every other opposite-side pair can be denoted L<B<C<D<E<R. Suppose that both L and R give the same eligible actual mark p in the same color g. Its physical projection X(p) belongs to Q_g by (b), even though the projections of most other eligible marks of this color can differ.

Exclude the following exceptions:
- p belongs to B or E;
- the color-g support of B loses more than theta s points when excluding L and C, or the color-g support of E loses more than theta s points when excluding D and R.

Outside these exceptions, p belongs to the exclusive L side of the L,B separator and the exclusive R side of the E,R separator. Therefore

A_(LB)(X(p)) > Z(p) > A_(ER)(X(p)).

The good color-g supports in B and E, by the triple property of §2, respectively give

A_(BC)(X(p)) > A_(LB)(X(p)),
A_(ER)(X(p)) > A_(DE)(X(p)),

because these differences are positive on the entire common Q_g. It follows that the affine difference U=A_(DE)-A_(BC), independent of the endpoint pair L,R, is strictly negative at X(p).

On the other hand write

U=(A_(DE)-A_(CD))+(A_(CD)-A_(BC)).

The triple property for B,C,D and C,D,E shows that both summands are strictly positive on all of Q_g except at most (4 eta/theta)K **fixed colors** for this cut. If g is not one of them, U(X(p))>0, contradiction.

Thus a mark crossing the balanced cut must occur either at an ignored reference column, through one of the endpoint exceptions, or in this cut's fixed set of at most (4 eta/theta)K colors. There is no approximation step in this argument: X(p) lies in the actual common carrier Q_g, whose robust inclusion was the substantive condition (a). In the exact alignment case the same argument uses Q_g={q_g}. Unlike 102, we never need a gap between middle heights comparable to the interval's total width.

## 4. Entropy of the balanced tree

Build the above balanced binary tree on the ordered column list, stopping when a block has at most L0 columns. Its maximum depth is <=ceil(log_2 M) regardless of the numerical heights. In the following all entropies are in bits.

Choose I uniformly among the M columns and independently G uniformly among the K colors. Given (I,G), pick P uniformly from B_(I,G), the eligible actual marks. This randomness is useful even when a color has many possible projected mark positions. At any node in the tree, conditioned only on I belonging to that node, I is still uniform on the node and G independent and uniform. Given the additional observed variables P,G and node, sample independently another column I' from the same posterior distribution. Predict I's half-bit by the half-bit of I'. The unconditional marginal of each sample (column, color, mark) given node is the original sampling law. Hence endpoint exception probabilities can be counted separately for the two marginals, without an independence assertion about their supports.

If the predecessor and predictor bits differ, then one of the exceptions in §3 must occur for their common P,G, since their columns lie on opposite halves. Conditioned on the node, the probability of sampling any of the four ignored columns is <=4/n per marginal. For a nonignored column I, the probability that its selected mark belongs to a specified different reference column B is at most eta/gamma: sum the memberships in the actual column B over the K disjoint eligible mark sets and use their sizes >=gamma s together with (c). The analogous bound holds for E; only one relevant reference is needed per side in §3. Also for a fixed endpoint L the number of colors for which B's good-support condition fails is <=(2 eta/theta)K by the ordered overlap condition for B vs L,C. The same bound holds for R and E. Global bad colors from C,D occupy at most 4 eta/theta of the uniformly drawn G. Union bounding on the marginals gives error probability at most

8/n + 2 eta/gamma + 8 eta/theta <= epsilon =16 eta(1/theta+1/gamma).

Indeed n>L0>=8/eta and theta,gamma<=1. If the block has already stopped, assign a deterministic dummy bit and zero error. The predictor's additional randomness is independent of the true half-bit under the given conditioning, so conditional entropy of the true bit is at most the binary entropy of this error. More explicitly H(bit|P,G,node)=H(bit|P,G,node,prediction) and the bit is determined by prediction plus binary error; concavity of h_2 bounds the average by h_2(epsilon). This holds after averaging all nodes of a depth, since every nonstopped node has the uniform error bound.

Chain the successive half-bits until the leaf and then give the residual ordinal within the leaf. The next-node condition is exactly the preceding half-bit history; the leaf ordinal costs at most log_2 L0. We obtain

H(I|P,G) <= h_2(epsilon) ceil(log_2 M) + log_2 L0.               (3)

The identity H(I|G)=H(P|G)+H(I|P,G)-H(P|I,G), the independence of G, and the actual mark sizes supply

log_2 M <= log_2 N + H(I|P,G) - log_2(gamma s).

Use (3), absorb the ceiling term in an absolute constant and solve for log_2 M to get (1). The subtraction of log_2(gamma s) is why allowing many eligible marks per color strengthens the counting bound rather than weakening it.

For the group version J, condition first on its value. The same argument applies within that group's affine chart and support carriers, with the column count M_J. The averaged conditional entropy bound H(I|P,G,J) is at most h_2(epsilon) log_2 M+O_eta(1), because M_J<=M. Also H(J|P,G)<=log_2 B by the stated conditional count. Therefore (3) simply picks up log_2 B in the global chain, proving (2). All marks are still actual original points.

## 5. Geometric significance and scope

Main 102's bit dependence comes from two linked issues: projection agreement only approximate and the need to compare height gaps to projection errors at every dyadic cut. The aligned/convexified assumptions here remove that numerical dependence and let the order tree be balanced by actual column counts. In particular the result is precision-free even if the projection sets have degeneracy and all physical heights are arbitrarily close.

The convexified version allows positions to vary on a true common carrier region. Pairwise overlap controls how many colors lose too much of their supporting hull, and marks may occur at different arbitrary positions within each remaining common Q_g. A possible route to a broader C2 low-overlap inverse is to find such robust common carrier groups at multiscale, with small conditional group count B and enough support mass s. Nothing here proves that such groups always exist for free ball stocks, or that a short-bit arbitrary hard family has bounded B without additional structure. It is only a rigorous structural sufficient condition, and leaves the general C2 and all-threshold C1 questions open.

Independent finite native controls verify actual rational 3D balls with disjoint corner-and-interior support groups, true shared marks on neighboring balls, robustness of projected carrier hulls for every allowed deletion (via corner multiplicity), and the separator/order/exception inequalities across balanced cuts. They test the physical scope, not an empirical asymptotic entropy estimate.
