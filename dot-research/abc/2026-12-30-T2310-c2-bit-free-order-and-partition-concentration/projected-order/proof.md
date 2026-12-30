# C2: projected-ball order entropy without numerical bit-depth

This replaces the height-bisection part of main note 102 (Projected ball order and crossing repeats) by rank-balanced cuts. The color-box separation conditions already assumed there are enough to control affine sign changes; no rational-coordinate bound or quantitative height separation is needed in this order step. This does not remove the separate precision dependence of the normalization/grouping argument in note 103.

## 1. Assumptions and result

There are M distinct columns (sets of stock labels) on N distinct spatial sites in coordinates (X,Z)∈R²×R. For each column I fix K marked labels, one per color g=1,...,K (repetition allowed). Suppose:

1. For each ordered distinct pair I,J, at most eta K colors of I have their marked labels in J.
2. For every color g, all column marks of that color have projections within distance epsilon of a common center q_g∈R². For any affine line in R², at most eta K color centers lie within distance rho of that line, where 0<epsilon<rho/4. The q_g are a multiset and the bound counts colors.
3. For any pair of distinct columns, their exclusive stock labels can be strictly separated by an affine plane in R³.

Take 0<eta<1/100. There is no bound on the coordinate magnitudes, precision, height gaps, or total height span in these assumptions. Actual distinct ball traces satisfy the third condition by subtracting their two power functions (exclusive labels give strict opposite signs, for either open or closed query convention).

For uniform column I and independent uniform color G, write P for the corresponding marked stock label. Then

  H₂(I | P,G) <= h₂(20 eta) ceil(log₂ M) + log₂ ceil(8/eta),     (1)

where H₂ and h₂ are Shannon and binary entropy in bits. In particular

  log₂ M <= [log₂ N + h₂(20 eta) + log₂ ceil(8/eta)]/[1-h₂(20 eta)].

So the group size is O_eta(N^{1/(1-h₂(20eta))}), and the exponent tends to one as eta→0. No numerical bit-depth factor appears.

## 2. Common vertical line and strict height order (metric-free)

Take a planar centerpoint o of the color centers q_g, counting multiplicity. Each closed halfplane through o contains at least K/3 centers; because a strip of radius rho around its boundary contains at most eta K centers, at least (1/3-eta)K centers lie more than rho from that boundary on its side. After shifting to a column's projected marks (at distance <rho/4 from those centers) and deleting any <=2eta K colors, there still exists a mark at distance >rho/2 on each respective side of every such line. Thus the convex hull of the remaining projected marks contains the common disk D(o,rho/2) (by the separating-line characterization of a convex hull). The integer deletion bounds are interpreted with floors; deleting fewer labels/colors only strengthens the conclusion.

For each column I, consider all convex hulls of its marked points after deleting at most eta K colors. Their vertical sections at X=o are nonempty compact intervals. Any two intervals intersect, because the union of their deletions removes at most 2eta K colors and still has projected convex hull covering o. Since these are finitely many intervals, their common intersection is nonempty. Choose any common height T_I, for example the largest lower endpoint. No arithmetic bound is needed.

For distinct I,J, delete from each its colors whose label belongs to the other column. The deletion is allowed by assumption 1. Strictly separate the two exclusive point sets as in assumption 3. A separating plane cannot be vertical, since both exclusive marked convex hulls have projections containing D. Hence it is the graph Z=A_{IJ}(X) of an affine function. The marked convex hulls after the allowed deletions contain (o,T_I),(o,T_J), respectively. They lie on strictly opposite sides of the graph at o. In particular T_I≠T_J. Order the columns by strictly increasing T_I and, for I<J, fix any such affine separator with I below and J above it.

For any I<J<K, the affine difference A_{JK}-A_{IJ} is strictly positive at every projected mark of J whose label is in neither I nor K. There are at most 2eta K exceptional colors. This affine difference is not identically zero because at least one such marked color exists.

## 3. Affine signs are constant on all but eta K color boxes

For any nonzero affine function U on the projection plane, if its zero set is empty, its sign is constant globally. Otherwise the zero set is an actual affine line. Any color center q_g whose closed epsilon-box/ball can meet or cross that zero line has distance <=epsilon<rho from it. By assumption 2 there are at most eta K such colors. Therefore for every other color, U has a fixed strict sign throughout that color's projection neighborhood.

Combining with Section 2: for I<J<K, the difference A_{JK}-A_{IJ} is positive throughout every color neighborhood except at most 3eta K colors (<=2eta K overlap exceptions, <=eta K line-crossing colors). No lower bound on |U(o)|, no gradient estimate, and no quantitative height gap is needed. This is the key replacement of numerical midpoint arguments.

## 4. Rank-balanced splitting and repeated-color contradiction

At a node of the rank-order tree with m>ceil(8/eta) consecutive columns, split this ordered list by count at its median. Choose the last two columns B<C on its left side and the first two D<E on its right. They are the four reference columns. Ignore these four references as potential endpoint draws (each side has enough columns).

Suppose two nonreference endpoint columns L on the left and R on the right mark the same stock label p at the same color g. Then L<B<C<D<E<R. If p is not in B or E, the two exterior separators give

  A_{LB}(X(p)) > Z(p) > A_{ER}(X(p)).

On the other hand, consider the four affine differences

  A_{BC}-A_{LB},  A_{CD}-A_{BC},  A_{DE}-A_{CD},  A_{ER}-A_{DE},

which correspond to triples (L,B,C), (B,C,D), (C,D,E), (D,E,R). Section 3 shows each difference is positive throughout its color neighborhood except at most 3eta K colors. If this color g passes all four tests, summing them gives A_{ER}(X(p))>A_{LB}(X(p)), a strict contradiction. The two middle exceptions depend only on the fixed references; the first depends on L and references, and the last on R and references.

This comparison uses **rank** rather than the distances of heights from a numerical cut. It works unchanged for arbitrarily tiny, huge, or nonrational heights.

## 5. Entropy count

Condition on a current node v in this tree. Since the original column is uniform, I is uniform among its columns and G remains independent uniform. Given v,G,P, draw a second column J independently from the posterior of I under that condition; the two draws have the same marginal distribution conditional on v,G,P, and after forgetting P their column-color marginals at v are both uniform and independent. Use J's median side to predict I's.

If their sides differ, one of the above exceptions must occur. The probability that either draw is one of the four ignored references is <=8/m<eta. A draw's marked label belongs to B or E with probability at most 2eta when it is not a reference, by the ordered overlap assumption; charging this to both draws costs at most 4eta (it would suffice to charge one). For either endpoint draw, the corresponding end-difference exception from Section 3 costs at most 3eta conditional on its column, hence at most 6eta across the two draws. The fixed middle-difference exceptional color sets cost at most 6eta. Altogether the error probability at a split is at most 17eta, in particular at most 20eta. The conditional prediction randomness is independent of the original side bit given v,G,P, so the entropy of that bit conditional on v,G,P is bounded by the binary entropy of the error (conditioning further on the predicted bit and then using concavity). The bound also holds averaged over nodes at any one level, where already stopped nodes contribute zero.

Stop when node size <=ceil(8/eta), then report the column's local index at a cost at most log₂ ceil(8/eta). Balanced rank splits have depth <=ceil(log₂ M), with no dependence on the numerical height values. Chain rule gives (1). Since I independent of G, H₂(I|G)=log₂ M, and H₂(P|G)<=log₂ N. Substituting (1) and ceil(log₂ M)<=log₂ M+1 yields the stated bound on M.

This removes precisely the bit-depth dependence from the order/counting step of main note 102. For note 103, the separate task of partitioning and normalizing arbitrary-precision ball traces so that their projections share such separated color neighborhoods with few codes remains unresolved. The result also does not automatically replace the nonuniform, conditional overlap-tail grouping arguments in 11-concentration; here I is uniform and pairwise color overlap is a uniform bound.

## 6. Independent controls

The companion replay checks exact rational layer columns with arbitrarily tiny height gaps and shared marks, robust rank-order separators and color-line separation, and the endpoint/middle sign-chain logic in representative rank splits. An implicit large balanced tree with disjoint per-column labels except a fixed shared color tests the conditional prediction entropy and split depth without materializing huge bit-height tables. It includes exact affine-sign stability tests at extremely small box radii. No general normalization claim is inferred from these controls.
