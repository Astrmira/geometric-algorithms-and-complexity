# C1: fixed (or shrinking-window) radius on a fixed generic tangent shape has linear nets

This is a sharp limitation on a different local scaling regime than the nonumbilic variable-radius universality result. It is an exact finite trace containment for sufficiently small common tangent scales, not merely a first-order approximation or a statement about balls with uniform margins.

## 1. Model and statement

Let f be the C² graph of a regular surface near o=0, written in principal tangent coordinates with zero first derivative:

  f(X,Y)=(kappa_1 X²+kappa_2 Y²)/2 + o(X²+Y²).

Fix a radius R>0 and a finite distinct planar stock P={(x_i,y_i)} of N>=4 labels. Fix the two quadratic lifts

  Q_sigma(x,y)=(1-sigma R kappa_1)x²+(1-sigma R kappa_2)y²,
  L_sigma(i)=(x_i,y_i,Q_sigma(x_i,y_i)),   sigma in {+1,-1}.

Assume both Q_sigma are nonzero polynomials, as always holds at a nonumbilic point. Suppose every four distinct labels in each lifted stock L_sigma are affinely independent. This is a generic finite condition: for any nonzero diagonal quadratic Q_sigma the four functions 1,x,y,Q_sigma are linearly independent, so the determinant on four freely chosen labels is a nonzero polynomial; the finite union of determinant zero sets has empty interior. Thus arbitrarily small generic perturbations of any finite planar stock achieve both conditions simultaneously. Every subset of at most four rows is then independent as well.

For epsilon>0 form the actual surface stock on the fixed tangent shape

  P_epsilon(i)=(epsilon x_i,epsilon y_i,f(epsilon x_i,epsilon y_i)).

An arbitrary *fixed* anisotropic affine scaling of P may be absorbed into P before this construction.

Let a(epsilon)>=0 tend to zero as epsilon tends to zero, and consider all genuine Euclidean balls whose radii r obey |r-R|<=a(epsilon), with unrestricted centers. The case a=0 is the exactly fixed radius. Then there exists epsilon_0>0 (depending on the fixed finite shape, surface, R, a) such that for every 0<epsilon<epsilon_0 **every actual ball trace** on P_epsilon is a halfspace trace on at least one of L_+,L_-. The statement holds for open or closed balls, including exact boundary contacts. The halfspace representative can always be chosen strict on the finite lifted stock.

Consequently, by taking the union of one linear-order strong k-net on each of the two three-dimensional lifted stocks, all these balls admit a strong net of O(N/k) labels, at every integer threshold k, with a universal geometric constant. This uses the classical linear strong epsilon-net bound for halfspaces in R³ (Matoušek, Seidel and Welzl, *How to Net a Lot with Little: Small Epsilon-Nets for Disks and Halfspaces*, SoCG 1990; corrected version linked on Matoušek's preprint page https://kam.mff.cuni.cz/~matousek/oldpaps.html). For N<=3 the trivial full stock has the same O(N/k) bound.

## 2. Proof, including signs at vanishing leading margins

Suppose the asserted containment fails for arbitrarily small epsilon. Choose a sequence epsilon_l->0, actual query centers c_l=(u_l,v_l,T_l) and radii r_l->R, such that their traces are not among the union of the two halfspace families. Since the number of stock label subsets is finite, pass to a subsequence on which the offending trace A is fixed. Empty and full traces are halfspace traces, so A has both a hit and a nonhit.

The stock coordinates and norms are O(epsilon_l), uniformly in the fixed finite labels. A hit and a nonhit imply

  r_l-O(epsilon_l) <= ||c_l|| <= r_l+O(epsilon_l)

by the triangle inequality, for either convention. Thus the centers stay bounded and every limiting center has norm R.

Suppress the l subscripts. Put t=||c||²-r² and c_t=(u,v). The actual inside power is negative for open hits, nonpositive for closed hits. Along all fixed labels its expansion is

  D_i = t - 2epsilon (u x_i+v y_i)
          + epsilon² [(1-T kappa_1)x_i²+(1-T kappa_2)y_i²]
          + o(epsilon²).

The error is uniform over the finite shape because the centers are bounded. The f² term is O(epsilon^4), and the C² Taylor error is o(epsilon²).

Set s=max(|t|,epsilon ||c_t||,epsilon²)>0. Pass to a further subsequence.

**Case I:** s/epsilon² tends to infinity. Divide by s. The quadratic and remainder terms disappear. The normalized t and epsilon c_t coefficients are bounded, and at least one of their magnitude measures is one eventually; take a further convergent subsequence so their limiting affine polynomial A0(x,y) is nonzero. View it as a halfspace test on either fixed lift (with zero coefficient of Q).

**Case II:** s/epsilon² stays bounded. Now t=O(epsilon²), c_t=O(epsilon), and a limiting center of norm R must be (0,0,sigma R) for one sigma. Divide by epsilon² and take limits of the bounded normalized constant and tangential coefficients. The test tends to

  Q_sigma(x,y) + L x + M y + C.

It is nonzero because Q_sigma is nonzero. This is a nonzero halfspace test on the fixed lift L_sigma.

In either case the limiting test, denoted F on the relevant lift, has at most three zero labels because any four rows [1,x,y,Q_sigma] are independent. At every nonzero label its limiting sign agrees with the actual repeated trace A for all sufficiently large l. At the at most three zero labels the actual sign may be arbitrary or genuinely zero: no positive margin assumption was made. Their lift rows are linearly independent, so choose an affine function G on that lifted stock taking prescribed values -1 at the zero labels in A and +1 at the remaining zero labels. Then F+delta G, for a sufficiently small delta>0, has the desired strict sign at every zero label and retains all nonzero signs. It represents exactly A as a strict halfspace on that lift, contradiction.

This is a compactness proof of exact simultaneous containment over the continuum of query centers and over all radii in the shrinking window. We did not approximate each ball by a separate perturbation of the stock.

## 3. Variations and contrast with local universality

A finite set of distinct limiting radii gives at most two lifts per radius and thus O(mN/k) strong marks when m is fixed; impose the corresponding finite set of genericity determinants. The same proof works for any C² local chart with tangent coordinates epsilon P+o(epsilon²) and the indicated second-order normal graph jet. No such chart generalization is needed for the exact graph formulation.

The preceding nonumbilic local universality theorem uses a common but query-table-dependent tangent anisotropy, then holds the normal center values T_j near (and potentially on both sides of) the focal distance while epsilon tends to zero. Its resulting radii converge to those various T_j, not all to a common limit. Even though their range can be arbitrarily small for each construction, shrinking that range simultaneously to zero at a fixed generic tangent shape falls under this *linear* theorem. There is no contradiction with the monograph's fixed-unit-radius full-log lower examples: those stocks vary their shapes and anisotropy jointly with the delicate query and surface scales, and the theorem here does not promise an epsilon_0 uniform over all possible tangent stocks or over changing N.

The result requires both nonzero Q_sigma (or excludes a fully second-order umbilic cancellation) and the generic fixed tangent-shape determinants. For nongeneric shapes the limiting test can vanish at many labels and higher-order signs can matter; no unrestricted statement for them is claimed. It also does not say fixed-radius balls on *all* small patches have linear nets uniformly when the shape itself can change with epsilon. This quantifier distinction is essential.

The companion replay independently enumerates exact finite halfspace traces on both lifts by central arrangement extreme-ray certificates, generates real fixed-radius and shrinking-window balls in both near-normal and large tangential center regimes, and checks literal trace containment. It includes queries deliberately giving three zero labels in the limiting quadratic test, so the boundary-sign completion step is exercised rather than avoided by a fixed strict margin.

A particularly useful negative finite-scale control emerged: on the near-umbilic graph with kappa_1=1, kappa_2=1-2^-48 and R=1, at the relatively large common scale epsilon=2^-48, twelve query/convention checks give true masks outside both fixed lift families (including exact radius R, not only the shrinking window). The exact centers, radii and representative masks are saved. At epsilon=2^-80 and 2^-160 every tested query in that same shape was contained. All queries on the other three models at the tested scales were contained. This is fully consistent with the sufficiently-small-scale theorem and independently demonstrates why its epsilon_0 cannot be replaced by an arbitrary absolute small scale lacking curvature/shape conditioning.
