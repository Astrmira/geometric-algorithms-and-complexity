# Eight-site two-metric geometry: forced rank-five lift signs, wall order, and exact area cross ratios

Consider a strict complete K8 two-coaxial-metric pair union as in C4, with no three sites collinear. (Collinear triple itself blocks the outer pair by convexity.) Use the seven exact orientation-atlas representatives and their crossing-graph colorings. The earlier rank-one projection theorem fixes, up to exchange of endpoint metrics, all signs of
        D_X(T)=det[X,Y,X²,1]_T,   D_Y(T)=det[X,Y,Y²,1]_T
for every four-label set T, in its ordered row convention. The two signs are opposite for a convex crossing quadruple, equal for a nonconvex quadruple. The genericity of distinct principal-coordinate projections in the previous divided-difference argument is not needed for these determinant signs: convex crossing strict opposite preferences give nonzero rank-one coefficients; a nonconvex quartet's interior site is a strict affine convex combination of the three noncollinear outer sites, so rank-one Jensen is strict in either coordinate (the three outer coordinate values cannot all be the same).

**New structural results.** All 56 five-label determinants of the true rank-five parabolic lift
                         D_5(T)=det[1,X,Y,X²,Y²]_T
have uniquely forced nonzero signs in each of the seven atlas classes. In particular **no five sites of a strict K8 two-coaxial-metric union can lie on any axis-aligned conic**, even a degenerate one. This holds for strict stocks with tied axis projections as well. Further, the signed wall thresholds of any two distinct four-label sets sharing a triple have strictly forced relative order, with more actual comparabilities than the old flip-event sandwich (no new extremal event candidates eliminated). Their differences satisfy an exact projective cross-ratio invariant using only true triangle areas, independently of metric axes. This gives a geometry-only lower constraint on contrast for each five-set with at least two positive and two negative walls. No new global numerical lower bound is claimed here; these are exact constraints for subsequent geometric optimization.

## 1. Mixed determinant identity

Let A(S)=det[1,X,Y]_S be the signed doubled area of an ordered noncollinear triple S. For any two distinct labels a,b outside S, affine elimination in the four/five-point lift matrix gives the exact Schur complement (or Desnanot–Jacobi) identity
  A(S) D_5(S,a,b)
     = D_X(S,a) D_Y(S,b) − D_X(S,b) D_Y(S,a).             (1)
Indeed eliminate the first three affine columns using the invertible 3×3 base on S. The remaining rank-one residuals x² and y² on rows a,b form the 2×2 Schur block. Each four-row determinant of [1,X,Y,X²] or [1,X,Y,Y²] equals A(S) times the corresponding residual; both determinants differ from the displayed D_X,D_Y by the same global minus sign, canceling in the product. The 5-row determinant equals A(S) times the 2×2 Schur determinant. This proves (1) without a metric fitting step.

For a fixed five-set T there are ten choices of S⊂T of size three, with a,b the remaining labels. The known rank-one signs determine the signs of both products on the right of (1). Whenever those signs are opposite, their difference has a forced nonzero sign regardless of magnitudes. Multiplying by the sign of A(S) and row permutation parity gives the forced sign of D_5 in the sorted T row order.

The exact finite atlas replay enumerates all these possibilities for every five-set in all seven classes. In every one of the 56 five-sets per class there is at least one triple giving opposite product signs; all triples that force a sign give the same sign. Thus the entire rank-five chirotope is determined and nonzero. An axis-aligned real conic through those five sites would give a nonzero vector in the nullspace of [1,X,Y,X²,Y²], contradicting this nonzero determinant. Rank-five Grassmann–Plücker sign tests also all pass in these seven classes, so this criterion itself does not eliminate any full orientation class.

## 2. Forced strict wall order

For any four-set Q define its signed wall root
                        τ_Q=−D_X(Q)/D_Y(Q).
It is strictly positive for each convex crossing quadruple (its true physical diagonal switch threshold), strictly negative for every nonconvex four-set. It is finite and nonzero; the definition is independent of row permutation. Reversing endpoint-axis roles reverses the corresponding positive root ordering by inversion.

Let P,Q share the ordered triple S, with P=S∪{a}, Q=S∪{b}. Dividing (1) gives
     τ_P−τ_Q = − A(S) D_5(S,a,b) /
                             [D_Y(S,a) D_Y(S,b)].        (2)
Every factor on the right is nonzero and its sign already known. Therefore these walls are always distinct, irrespective of any simultaneous switches of disjoint or differently-overlapping quadruples, and their strict order is determined by the actual orientation class and color choice. This holds without genericity of their threshold magnitudes. It is stronger than merely knowing the chronological actual matching flips, because it compares many unmatched walls directly.

Build the directed inequality graph on all 70 walls; include all orders (2) and the old negative/positive sign ordering. Its transitive closure is acyclic in every class; the numbers of ordered comparable pairs are respectively 1889, 1848, 1864, 1902, 1845, 1894, 1894. Restricting to positive walls, the respective direct shared-triple comparisons are 60,66,48,42,96,66,66. Closure gives 94,102,62,54,160,102,102 ordered pairs. For comparison the old exact flip-matching sandwich alone gave 61,67,45,39,78,60,60. Combining the new and old positive posets leaves exactly the displayed larger closures; the actual matching-event projection and extreme positive root candidates happen to be unchanged. This is an honest negative regarding pruning extremes, not a new event-order count claim.

The new rank-five condition is invariant under physical similarity and axis-sign changes (with their known determinant parities); the finite replay uses the same seven oriented representatives as the previous exact rank-one-order packet.

## 3. Exact projective cross ratios and a metric-independent lower constraint

In a given five-set T, index its five four-label subsets by their omitted labels. Write τ_i=τ_(T\{i}) and A_{ij}=A(T\{i,j}) (use any consistent order; below absolute values). Applying (2) and taking absolute values,
         |τ_i−τ_j| = |A_{ij}| |D_5(T)| /
                     ( |D_Y(T\{i})| |D_Y(T\{j})| ).
Therefore for four distinct omitted labels i,j,k,l the exact relation is
   |τ_i−τ_j| |τ_k−τ_l| / (|τ_i−τ_k| |τ_j−τ_l|)
               = |A_{ij} A_{kl}| / |A_{ik} A_{jl}|.       (3)
All denominators are nonzero. This expresses the wall cross ratio entirely by actual triangle areas (the quadratic lifts cancel). The right side is unchanged by any nondegenerate projective transformation of the sites that keeps them finite: triangle homogeneous determinants acquire a common factor and reciprocal coordinate chart factors once per label, which cancel in this ratio. Physical metric contrast itself is not projectively invariant; the wall cross-ratio relation (3) is a useful invariant constraint. It applies to all five-set walls, including the negative roots that are not physical positive metric switches.

Suppose within one five-set there are positive roots a=τ_i<b=τ_j and negative roots −d=τ_k<−c=τ_l<0. If actual complete cover uses contrast g, every positive root lies between its two physical metric coefficients and b/a<g² (strict). Define
                  X=(b−a)(d−c)/((b+c)(a+d)).
Then 0<X<1 and
                    1−X=(a+c)(b+d)/((b+c)(a+d))>a/b.
By (3), 1−X=|A_{il} A_{jk}|/|A_{jl} A_{ik}|. Thus the genuine physical contrast obeys the necessary strict, metric-axis-independent inequality
             g² > |A_{jl} A_{ik}| / |A_{il} A_{jk}|.      (4)
This is an actual area cross-ratio obstruction for every mixed five-set; it requires no nonlinear angle approximation. It can also be expressed linearly in logarithmic triangle-area magnitudes. For example one may combine it with the exact rank-three Plücker area relations and their AM-GM linear log bounds, though a preliminary such relaxation alone is too weak to beat the existing G8 lower. The constraint complements angular and physical-direction certificates rather than replacing them.

For the three previously verified rational stocks of classes 2,3,4, the best values of the square root of the right side in (4), numerically displayed only after exact comparison, are approximately 2.71884,3.37611,10.95685 respectively. In particular the last true stock has an area-only contrast obstruction larger than ten for that **specific stock**, not all possible stocks. Its actual contrast is still about 39.80147. The replay checks the exact inequality for these and every relevant mixed-label set.

## 4. Exact controls and boundaries of the result

The companion integer/rational replay regenerates every convex crossing and rank-one determinant sign from the actual seven orientation codes, every forced D_5 sign and consistency, every actual wall-order pair and closure, and the old unique matching sandwich for comparison. It independently verifies (1), (2), (3), (4) on all three complete physical rational upper-witness stocks, computing literal 3×3, 4×4 and 5×5 determinants rather than symbolic sign tables alone. It records the possible global axis-role exchange when matching the actual physical coordinates.

The physical replay checks 560 Schur identities, 560 difference identities, and 6,720 cross-ratio identities per stock; the counts of strictly mixed positive/negative bounds are 48, 42, and 96. All three literal coordinate banks match the chosen orientation and endpoint-axis convention without a swap.

The conclusion is necessary for every strict complete stock in this model. The equations need not stay nonzero in a limiting collision/degeneration, and do not by themselves classify all such limits or improve the verified global numerical lower bound of ten. Other exploratory higher divided-difference sign propagation and inverse monotone four-knot sign tests did not remove any additional existing projection-order candidate; they are not used as progress here.
