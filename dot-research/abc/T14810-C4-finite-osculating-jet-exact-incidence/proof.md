# Exact finite osculating-jet classification of local common-metric pair geometry

This completes the positive-curvature necessity left open in the preceding equiaffine phase theorem and extends it to all finite first departures from a local osculating conic, including the zero-curvature boundary. It also proves that the jet *order*, not merely curvature sign or order parity, can govern the entire common-metric incidence system.

## 1. Statements

Use the local affine normalization of the preceding theorem, with y=f(x), f(0)=f'(0)=f'''(0)=0, f''(0)=2, and quartic coefficient κ. Let the local osculating conic graph g solve x²+κg²−g=0 with g(0)=0 and g'(0)=0; it is g(x)=x²+κx⁴+O(x⁶). For κ=0 take g=x².

Suppose κ≥0, r≥5, and the C^r graph has a finite first departure
f(x)−g(x)=d x^r+o(x^r), d≠0.
Let T=(t_0<...<t_{N−1}), N≥4, be a fixed stock generic in the explicit sense below; form P_ε={(εt_i,f(εt_i))}. For each four-element index set I, define
S_I=Σ_{i∈I}t_i, H_I=d h_{r−3}((t_i)_{i∈I}),
where h_k is the complete homogeneous symmetric degree-k polynomial (sum of all monomials of total degree k, coefficient one).

The **local jet model** is the line arrangement
u+S_I v=H_I                                    (1)
for all four-sets I. Write I={a<b<c<d_index}; a pair-request (a,c) requires the strict positive side u+S_I v>H_I, and (b,d_index) requires the strict negative side u+S_I v<H_I. A request requires its respective side for every four-set in which it occurs as a diagonal. A request family requires all the resulting guard inequalities. The allowed parameter domain is R² if κ>0, and the open halfplane v>0 if κ=0.

**Theorem.** For all sufficiently small ε>0, the full system of pair-request families simultaneously supported by a single actual SPD metric on P_ε is exactly the feasible family system of (1) in its prescribed domain. In particular, the local optimum palette is the set-cover optimum of this finite line model, and its full common-metric family hypergraph depends only on T, curvature sign, jet order r and sign(d), not the magnitudes of κ>0 or d≠0. The sufficient scale is stock- and curve-dependent, not uniform in N.

The genericity conditions are:
(a) all distinct four-sets have distinct S_I;
(b) all distinct four-sets have distinct h_{r−3}(T_I);
(c) the three-row determinants det[(1,S_I,h_{r−3}(T_I))] for three distinct four-sets are nonzero except when their union has size five, in which case they vanish identically.
These are a dense open set of strictly increasing real stocks; §3 proves the required polynomial nonvanishing. Condition (b) is only needed for κ=0, but imposing it in both cases provides a common simple statement.

**Exact-conic complement.** If f=g on a neighborhood of the point, replace (1) by the homogeneous model u+S_I v=0. Its domain is R² for κ>0 and v>0 for κ=0. Four-sum genericity alone suffices for the same exact specialization.

For κ<0 the preceding theorem already proved exact universal parabolic specialization (the one-dimensional interval model with z=−u/v and v>0), including arbitrary near-singular Q; we do not assume the finite departure hypothesis in that case. Consequently every real-analytic nonflat plane curve point has one of these local generic-stock normal forms: negative curvature, exact conic, or finite first-departure order at nonnegative curvature. Smooth curves flat to all orders but not equal to the osculating conic remain outside the finite-jet statement.

Finally, §6 gives one 7-site generic stock such that the order-five and order-seven positive-curvature models, both with positive leading departure and the same curvature sign, realize different full common-metric incidence families in *both* directions. This is an explicit two-way geometric distinction, not just determinant-sign changes in unused constraints.

## 2. Uniform actual line specialization and the four-site guards

Recall the exact ratio test from the preceding self-contained theorem. For requested pair i<j, with L_ij the affine interpolant at its abscissae, and metric Q=[[A,B],[B,C]],
R_Q(a)=(G_Q(x_a)−L_ijG_Q(x_a))/(f(x_a)−L_ij f(x_a)),
G_Q(x)=A x²+2B x f(x)+C f(x)².
Every actual strict pair support is equivalent to all R_Q(o)−R_Q(h)>0, for outside indices o and interior indices h. There is no condition if either class is empty. This uses full-stock outsiders and allows separate centers/radii but one Q for all requests. Each guard inequality uses a four-set of distinct indices.

Since A>0 for every SPD matrix, normalize A=1. Introduce an invertible parameter chart for all normalized metrics at each ε>0:
B=ε^{r−3}u/2, C=κ+ε^{r−4}v.
Its exact SPD domain is C>B². At κ>0 every fixed finite (u,v) is in this domain for small enough ε. At κ=0, the domain is exactly v>ε^{r−2}u²/4, contained in v>0 and exhausting every fixed point with v>0.

The conic identity gives
x²+κ f(x)²−f(x)
=(κ(f(x)+g(x))−1)(f(x)−g(x))
=−d x^r+o(x^r).
The two scaled perturbations contribute ε^r u t³ and ε^r v t⁴ at x=εt, respectively. Thus, uniformly on fixed finite abscissa nodes for bounded u,v,
G_Q(εt)−f(εt)=ε^r[u t³+v t⁴−d t^r]+o(ε^r).
Because the ratio denominator is the divided difference of f=ε²t²+o(ε²), and subtracting f from G_Q adds only the same constant shift of every ratio, divide each guard difference by positive ε^{r−2}. Its limit is
(t_o−t_h)[u+v(t_i+t_j+t_o+t_h)−d h_{r−3}(t_i,t_j,t_o,t_h)].
Here we used the complete homogeneous divided-difference identity for the second divided difference of t^j, and the difference of h_k in the last argument divided by the argument difference equals h_{k−1} of the combined four arguments. These identities follow by multiplying the geometric series ∏(1−tz)^{-1} or by the divided-difference recurrence.

Each exact guard is an affine function in u,v. The displayed convergence on fixed bounded u,v, e.g. testing (0,0),(1,0),(0,1), proves convergence of all three affine coefficients. Thus the exact zero line has nonzero u coefficient for small ε and can be normalized as u+S_I(ε)v=H_I(ε), with coefficients converging to (1). The sign of the u coefficient is exactly sign(t_o−t_h) for small ε.

For each sorted four-set a<b<c<d_index, there are exactly two possible guard constraints on that set: request (a,c) with h=b,o=d_index, and request (b,d_index) with h=c,o=a. They define the same actual zero line, with opposite orientation. To see the equality of their lines, any four distinct points of a sufficiently small strictly convex graph are in affine general position in the plane: the space of their affine dependencies is one-dimensional. Each ratio equality is exactly the condition that the four quadratic heights G_Q be the values of a single affine function on those four points. Therefore both equations are nonzero multiples of the same affine-dependency functional applied to the quadratic heights, hence have the same zero line. The sign of the u coefficient just proved gives the opposite orientation. This shows why every guard in the complete stock is literally captured by (1), with none discarded.

The sufficiency direction is immediate by choosing a fixed strict feasible model point in the allowed domain and then making ε small. The strong necessity needs the exact arrangement stability, proved next, and does **not** assume bounded u or v for metrics arising from the physical stock.

## 3. The only identically concurrent triple of distinct four-set lines is the five-set circuit

Put k=r−3≥2. For any four-set I, S_I=h_1(T_I). Different index sets give distinct polynomials S_I and h_k(T_I), since a variable in their symmetric difference occurs with nonzero pure power. For three distinct four-sets I,J,K, consider the determinant of their three rows (1,S,h_k). The determinant is a polynomial in all t variables.

If there exists a variable x occurring in exactly one of the three sets, say K, expand the determinant as
(S_J−S_I)(h_k(K)−h_k(I))−(S_K−S_I)(h_k(J)−h_k(I)).
Its coefficient of x^k is S_J−S_I, a nonzero polynomial, because k≥2 while the other x dependence is only linear. Therefore it is not identically zero.

If no variable occurs in precisely one set, write U=I∪J∪K, and let A=U\I, B=U\J, C=U\K be the missing variable sets. They are pairwise disjoint (otherwise an omitted-in-two variable would appear in exactly one original set). Their common size l=|U|−4 is positive because the sets are distinct, and 3l≤4+l gives l≤2.

If l=1, U has five variables and the missing sets are distinct singletons. The complete homogeneous generating function identity
h_k(U\{x})=h_k(U)−x h_{k−1}(U)
shows that all three points (S_U−x,h_k(U)−x h_{k−1}(U)) are collinear for every T. Thus their determinant vanishes identically.

If l=2, U has six variables and the missing sets partition it into three disjoint pairs. For a missing pair {x,y},
h_k(U\{x,y})=h_k(U)−(x+y)h_{k−1}(U)+xy h_{k−2}(U).
Subtracting common affine terms in the S coordinate, the determinant reduces, up to sign, to h_{k−2}(U) times the determinant of rows (1,x+y,xy) for the three disjoint missing pairs. The first factor is a nonzero polynomial (h_0=1). The second is nonzero: assign the three pairs the values (1,1),(0,0),(3,0), for which their (sum,product) points are visibly noncollinear. Hence the original determinant is not identically zero.

So these are precisely the structural triple identities. There are finitely many nonzero polynomials in the genericity conditions; their simultaneous nonzero locus is dense open in the nonempty strictly ordered parameter region. Multiplication by d≠0 does not affect the zero locus.

## 4. Exact structural coincidences persist at physical scale, and no other orientation changes

Fix a generic T. Every two distinct limiting lines have different slopes, and this remains true for their actual perturbed counterparts for small ε. Nonzero triple determinants retain their strict signs.

For a limiting structural triple from three four-subsets of a common five-set, the physical affine coordinate matrix of those five graph points has rank 3, so its affine dependency subspace has dimension 2. All three four-set guard functionals on the quadratic heights come from vectors in this subspace, with zero coefficient on the omitted fifth point. Their pulled back linear guard forms on the three Q coefficients have span at most 2. The invertible change to homogeneous affine row coordinates (1,u,v) preserves this rank bound, so the actual triple determinant vanishes *exactly*, not merely to leading order. As their slopes stay distinct, the three lines are exactly concurrent. The same argument handles all five four-subset lines of that five-set.

Thus all distinct slopes have identical order, all triple determinants have identical sign including zero, and the orientation of each line has the same chosen positive/negative meaning across the limit and the actual arrangement.

If κ=0, add the fixed line v=0 as a domain boundary, requiring its open positive side. It is nonparallel to all guard lines. Genericity (b) implies two distinct guard lines intersect at v≠0, since H_I≠H_J, and actual H_I(ε)−H_J(ε) retains its sign. Consequently there is no unaccounted concurrence with this boundary and its incidence orientation is stable too.

Here is a simple explicit reason why this suffices for **all open halfplane family** feasibility. By finite planar Helly, infeasibility of a family of open halfplanes is witnessed by a subfamily of at most three. (The standard finite convex Helly theorem applies to open sets as well; one may shrink the halfplanes by a tiny common positive margin based on finitely many witnesses if using its closed-set version.) Pairs of distinct nonparallel lines' selected halfplanes always have nonempty interior; opposite sides of the same line are infeasible exactly in both systems. For three distinct guard lines, if all inequalities have one orientation, choose u large with that sign. Otherwise eliminate u between each lower and upper inequality. This gives at most two strict one-dimensional bounds in v. Feasibility is determined by slope differences and, if one lower and one upper bound must be compared, their intersection-coordinate order; the latter are intersections of lines sharing the single oppositely oriented line, so comparison is exactly the corresponding triple-determinant sign together with slope signs, and coincidence is exact when the determinant is zero. This handles concurrent triples without replacing strict with weak inequalities. A triple involving v>0 and two guard inequalities similarly reduces, if their orientations differ, to comparing the bound on v with zero, controlled precisely by slope differences and H_I−H_J signs. All one-, two- and three-member statuses are therefore the same. Planar Helly proves identical strict-feasibility status for every line-side family.

The actual physical metric subset is the full affine plane with an SPD constraint. For positive κ, if a model family is infeasible in R² then its entire actual unconstrained line system is infeasible for sufficiently small ε, hence certainly no SPD metric works. For zero κ the actual SPD domain is contained in v>0, where the same infeasibility holds. Conversely any feasible model family admits a fixed finite strict witness within its allowed domain, giving actual SPD and all true guards as ε→0 by §2. Taking the minimum over finitely many line-side families proves the exact simultaneous feasibility theorem, including sequences of potentially divergent chart coordinates. There is no unsupported compactness argument for such sequences.

## 5. The exact-conic complement and analytic classification

If f=g exactly, the osculating residual vanishes identically. Use A=1, B=εu/2, C=κ+v instead. On the graph, the non-affine restriction after subtracting f is precisely εu x f(x)+v f(x)². Hence all normalized exact guard lines through (u,v)=(0,0) have, for small ε, the form u+S_I(ε)v=0 with S_I(ε)→S_I, using the same expansion as §2 at overall residual order four. Distinct slopes remain in the same order, so every homogeneous strict side family has identical feasibility in the limit and the actual system; this also follows from §4, with all triple determinants identically zero. In the positive κ case, any strict feasible homogeneous model point can be multiplied by a sufficiently small positive scalar before taking ε small, to ensure C>0 and then SPD; the signs are unchanged. For κ=0 the allowed model is v>0, and any fixed witness with v>0 is SPD for small ε. Necessity follows from the same stable homogeneous line arrangement and the actual domain inclusion. This proves the complement.

Every real-analytic nonflat curve (after the affine normalization) has an analytic local graph. If f−g is not identically zero locally, its first nonzero Taylor coefficient has a finite order r≥5; otherwise f=g in a neighborhood. At negative quartic coefficient the preceding theorem applies directly. This yields the stated analytic local classification. It explicitly requires fixed stock genericity; the sufficient small scale is not uniform in n, so no asymptotic full-curve worst coefficient follows automatically.

## 6. Two-way order distinction at the same sign and parity

Take T=(13,34,36,37,70,79,83). It obeys all stated genericity tests at orders r=5 and r=7 (exactly certified below). Let d=+1 and κ=1 in both cases. The following two 11-edge request families have distinct status in their exact physical small-stock models. Edges are zero-indexed.

Family E_5:
(0,1),(0,5),(0,6),(1,2),(1,3),(1,4),(1,5),(2,3),(3,4),(4,5),(5,6).
For k=2 (jet r=5) the rational point u=−1025141/35, v=9773/35 satisfies all its strict guards. For k=4 (jet r=7), its required guard sets force v>6802738 and v<119823356/19, incompatible.

Specifically, positive line from four-set (1,4,5,6) versus negative line from (0,1,4,5) yields the stated lower bound; positive (1,2,3,4) versus the same negative line yields the upper bound. The positive/negative meanings follow from the corresponding diagonal requests (1,5),(1,5) and (1,3),(1,5), all in E_5.

Family E_7:
(0,1),(0,4),(0,6),(1,2),(1,4),(2,3),(2,4),(3,4),(4,5),(4,6),(5,6).
For k=4 (jet r=7), the rational point u=−66537760281/68, v=217571853/34 satisfies every strict guard. For k=2 (jet r=5), the positive four-set line from (0,1,4,5) versus negative line from (1,2,3,4) forces v>5416/19, while the same positive versus negative (0,4,5,6) forces v<279. This is incompatible. The corresponding requests are (0,4),(2,4),(4,6), all in E_7.

All these inequalities can be checked using integer S,H values. The checker verifies all twenty guards of each included family and independently obtains the incompatible exact lower/upper bounds for the excluded family. By the theorem the same two-way distinction holds in actual positive-curvature polynomial graph stocks, e.g. f equal to the osculating g Taylor polynomial through order r plus x^r with κ=1. This demonstrates that neither curvature sign alone nor curvature sign plus jet parity fully determines the local incidence geometry.

## 7. Integer/rational reproductions and scope

Eight finite-departure banks at n=6,7,8 cover r=5,6,7,8, positive/zero curvature, and both signs of the first leading departure. The checker uses exact rational polynomial graph coordinates and actual divided-difference guard rows; it compares every distinct slope sign, every triple determinant including structural zeros, and for the zero case every H-value order. It then enumerates all open line-arrangement topes by representatives in vertical slices, unique sign masks, and checks every such limiting tope has a genuine actual SPD witness at the fixed rational ε. Totals: 7,420 pair slope comparisons; 136,570 triple determinants including 2,080 structural concurrences; 4,377 topes and 230,485 actual physical line signs. Two exact rational conic banks use exact rational parametrization of x²+κy²−y=0 and verify a further 101 topes / 5,420 actual signs. The actual four-set row reciprocity and full-stock convex triple determinant tests are included. These are strong exact controls of the structural proof, rather than evidence by floating simulation.

For reference one may view the line model as a two-parameter slice of the regular-triangulation fan of the convex parabolic stock, with height vector u t³+v t⁴−d t^r, since adding any degree≤2 polynomial in t leaves all four-site affine-dependence guards unchanged. This is an interpretation, not a reliance on an unproved secondary-fan classification.

Dependency: the preceding local negative-curvature and positive-quintic theorem, c4_local_equiaffine_curvature_phase_final manifest SHA cbfd242068cc68fdbd6101f839786981009031db238b92304789e216902f0b75, gives the exact ratio test/negative case/affine normalization, also recalled above. The present theorem is a complete local finite-jet classification under stated genericity, not a claim of classifying all possible global smooth curve metrics or of literature priority.
