# An isolated five-site wall flips exactly four synchronized contracted Radon stars

## Setup

Use the contracted Radon tensor T_A(B) from the companion global-radon-contraction theorem: for any three original labels A in a convex affine-general-position four-dimensional lift, T_A(B) indicates origin containment of three outside vectors after quotient by aff A. Equivalently it is the disjoint sum of the six-label 3+3 circuit ell(A,B) and the three possible 2+4 contractions r(A minus {a}, B union {a}). Let w_A=sum_B T_A(B), and let R2 count all six-label circuits of type 2+4.

Consider a continuous physical motion of n convex lifted vertices, in general position on either side of one isolated wall at which exactly one five-label affine determinant, for J, vanishes and crosses sign. Assume the five wall labels have affine rank four in homogeneous coordinates (every four independent); all other five-label signs stay fixed. The wall has a unique five-label Radon partition E|T of sizes 2 and 3: a singleton side would contradict its vertex being exposed. Ordinary Euclidean points in R^3 via their norm lifts or inverse stereographic S^3 charts satisfy this convexity condition. The theorem concerns the signed contracted tensor, not ordinary chart-boundedness of every trace.

## 1. Exactly four affected rows, each an entire star

The oriented pair signs in a rank-two row A are, up to a common orientation convention, the signs of ordered five-row determinants on A followed by the two outside labels. For an outside triple B=(i,j,x), origin containment is equivalent to the three cyclic pair determinant signs all agreeing. Thus only rows A subset J can have any altered entries. In such a row the only pair determinant crossing is on the pair {i,j}=J minus A.

At the wall these two projected vectors are nonzero and collinear, since the wall five labels are dependent but every four are independent. Project the wall affine circuit equation by aff A. If its (nonzero) coefficients on i,j have the same sign, the two projected vectors are antiparallel. If their signs differ, the projected vectors are parallel in the same direction. For any outside x not in J its determinant with either vector is nonzero at the wall by isolation of J. In the antiparallel case the other two cyclic signs, of (j,x) and (x,i), are equal and do not change. Flipping the (i,j) determinant therefore toggles T_A({i,j,x}) for every such x. In the parallel case those other cyclic signs are opposite and do not change, so T_A({i,j,x}) stays zero. Every entry not containing the crossing pair is unchanged.

There are exactly four same-sign complement pairs in the wall circuit, namely the pair E and the three pairs within T. Hence the only changed rows are

    A=T, and A=E union {t} for each t in T.

In each changed row the entire star of its complement pair J minus A, with every one of the n-5 outside third labels, is toggled. Thus exactly 4(n-5) entries change in the entire contracted tensor. In particular a sixteen-site isolated wall changes exactly 44 entries, occupying four rows, not ten independent rows.

## 2. Synchronized pattern and global increment

For each outside x, the unique six-label dependence on J union {x} has at the wall coefficient of x zero and its other coefficients proportional to the wall five-label circuit. All other relevant minors are nonzero, so on the two sides of the wall the coefficient sign of x flips relative to the signs on J, which remain in the partition E|T.

If x joins the pair side, the circuit is the 3+3 partition (E union {x})|T. Its contracted entries among the four changing rows are 1 in the T row and 0 in all three E+t rows. If x joins the triple side, the circuit is 2+4 E|(T union {x}); its entries are 0 in the T row and 1 in each of the three E+t rows, by the exact tensor decomposition.

Therefore the three changing E+t star indicators are identical to one another and complementary, with the common third label x, to the T star. All four toggle synchronously across the wall. Write Delta=w_T(after)-w_T(before). Then

    w_{E+t}(after)-w_{E+t}(before) = -Delta   (each t in T),
    R2(after)-R2(before) = -Delta,
    total row weight change = -2 Delta = 2 change R2.

The weight Delta is (n-5)-2b, where b is the number of initially occupied entries in the toggled T star. In particular for n=16 all four changes are odd integers.

For a differentiable transverse wall path the absolute increment |Delta| also equals the absolute difference between the numbers of other vertices on the two open sides of the wall hyperplane. To see this, let f be a nonzero affine form vanishing on the five wall vertices at t=0. Normalize the six-label dependence for J plus x continuously so its coefficients on J tend to a common fixed wall circuit lambda and the coefficient of x tends to zero. Evaluating f gives

    c_x(t) f(p_x(t)) = - sum_{j in J} c_j(t) f(p_j(t)).

Its first-order right side is -t sum lambda_j f(p'_j(0)), the same leading term for every outside x. This sum is nonzero by transversality of the rank-four determinant: the right null vector gives f, the left null vector gives lambda, and the determinant derivative is their adjugate contraction with the row derivative. Thus the sign of c_x on either side, relative to the J partition, depends only on the sign of f(p_x(0)), and the two populations exchange their circuit types across the wall. In the special supporting-wall case all other vertices lie on one side, so all star entries exchange their occupancy simultaneously and |Delta|=n-5. For a nonsupporting wall both populations are present.

## 3. Vertex-wise conservation law (not limited to motions)

For each original label i let

    W_i = sum_{A containing i, |A|=3} w_A,
    D_i = sum_{E containing i, |E|=2} number of 2+4 Radon partners of E.

Then every convex affine-GP stock satisfies the exact identity

    W_i = binom(n-1,5) + 3 D_i.

Each six-label circuit involving i contributes a baseline one to W_i. If that circuit has type 3+3, just the triple side containing i is counted. If type 2+4 and i is on the four-side, just the row E+i counts. If i is on the two-side, all four rows E+a count, adding three to the baseline. This proves the identity by incidence. Therefore W_i is congruent to binom(n-1,5) modulo 3 on every such stock, and summing over i recovers the global tensor sum identity.

Across one isolated wall the synchronized row law gives a more explicit change: for i in T, the T row and its own E+i row cancel, and for i in E all three E+t rows contribute -Delta. Thus the W_i change is exactly -3 Delta for the two labels in E and zero for all other labels. This agrees with the independent D_i incidence count. For n=16 the fixed baseline is binom(15,5)=3003. The row face-depth ballot formula of the companion theorem can be substituted rowwise into each W_i, giving a vertex-local depth budget, not just the total budget.

## 4. Six actual ordinary physical controls

Construct five distinct rational unit-sphere sites in ordinary R^3 by inverse stereographic coordinates of S²; choose them so every four are noncoplanar. Add rational outer stock points, either all strictly beyond their unit sphere (supporting wall) or with both inside and outside points (nonsupporting). At t=0 the only cospherical five-set is the designated J. In each case move one of its labels radially by p_j(t)=(1+t)p_j, holding all others fixed, choosing both pair-side and triple-side moving labels across the control bank.

The spatial four-determinants are affine polynomials of t and norm-lift five-determinants quadratic polynomials because only one row moves. Exact values at t=0,+1,-1 recover every coefficient. For every other determinant with nonzero constant term, choose one rational epsilon>0 such that the nonconstant coefficients' absolute contribution on [-epsilon,epsilon] is less than half the constant magnitude. For the wall determinant itself the coefficient of t is nonzero and its quadratic contribution is smaller than half its linear contribution. Thus there is precisely the advertised isolated transverse wall throughout the interval. Independently reconstruct the literal physical integer-scaled stocks at both endpoints, recompute all determinants, and compare with these polynomial evaluations. No other five sign or four orientation changes.

Six paths are given at n=8,12,16, with one supporting and one mixed-side nonsupporting control per size. Their rational epsilons are 1/100 or 1/1000. In every one the exact six-label Radon circuit catalogue and independent ordered quotient determinant construction agree on every contracted row entry at both endpoints. Check literally all changed entries against the four expected stars, verify their synchronized/complementary indicators for every outside third label, and check the local W_i/D_i identities and increments. Supporting paths have R2 increments +3,-7,+11 respectively, while mixed paths have +1,-1,+1. The exact full row SHA at both endpoints, all physical integer coordinates, and transformed row weights are supplied. Across the six paths there are 15202 exact wall polynomial controls, 716800 complete row-entry comparisons at twelve physical endpoint stocks, and precisely 168 changed entries, all in the prescribed stars. These examples prove the concrete scope of the wall formula; neither they nor the local depth identity close free H(16,3).
