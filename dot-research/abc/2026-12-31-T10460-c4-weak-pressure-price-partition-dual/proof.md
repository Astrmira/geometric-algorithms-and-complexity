# Dual shape-price characterization of the exact physical conic palette coefficient

## Result

For a fixed finite grouped conic atom collection on the C² positively curved oval of the full physical palette theorem, let X be its compact joint shape-index graph. For each group g write

    b_g(psi) = ∫ P_(g,s)(psi) ds

for the full true weak-marked weighted local pressure integral, defined for all continuous nonnegative shape costs psi on X. Let L be the exact weak-pressure transport coefficient

    L = min_{nu>=0} nu(X),
        ∫ psi d nu >= b_g(psi) for every g,psi>=0 continuous.

Then the following NO-GAP dual holds:

    L = sup {
        sum_g b_g(psi_g) :
        psi_g ∈ C(X), psi_g>=0, sum_g psi_g(x)<=1 for all x ∈ X
    }.                                                        (1)

If there is at least one group, the bound sum_g psi_g<=1 can equivalently be equality everywhere. Thus the coefficient can be viewed exactly as the optimum global SHAPE-PRICE PARTITION among scalar-pencil groups: each physical shape has total price one to distribute among groups, and each group pays its genuine local temporal covering pressure under its assigned shape prices. A shape cannot be independently charged full cost by several groups. This is not the marked subset-density LP (which is known to be strictly weaker). The dual need not be attained.

Further, let chi_(m,j) be any finite continuous partition of unity on X, of support diameters tending to zero with m. Restrict prices to

    psi_g(x) = sum_j a_(g,j) chi_(m,j)(x),
    a_(g,j)>=0,  sum_g a_(g,j)=1 for every j.

The finite-price-family maxima are attained and tend to L as the mesh goes to zero (if desired take a running maximum to obtain a nondecreasing lower sequence). Their objectives can in turn be approximated monotonically from below by the finite-block, soft-compatibility local optimizations of the previous lower theorem, with no needed continuity assumption on the *hard* macro s pressure. This gives a convergent variational lower scheme, not a claimed efficient algorithm or numerical solution.

## 1. Elementary pressure structure and uniform price modulus

At fixed g,s and finite integer block B, let A_B(psi) be the expectation of the true weak decorated cover minimum. For all nonnegative continuous costs it is positive homogeneous, monotone, and superadditive in the COST ARGUMENT:

    A_B(psi+phi)>=A_B(psi)+A_B(phi).

Indeed each particular cover's cost is linear in psi; its infimum over the same cover set is monotone and concave/positively homogeneous. Explicitly the cost of every cover under the sum is at least the two separate optimum costs summed. Taking expectations preserves these properties. The integer pressure P_s(psi)=lim_B A_B(psi)/B from the prior theorem inherits them, as does its integral b_g. In particular b_g is continuous on the bounded positive cone by the explicit estimate next.

The local pressure cut inequality with at most two universal weak endpoint shapes per cut gives, for every integer B>=1,

    0 <= P_s(psi)-A_B(psi)/B <= 2||psi||_infinity/B.          (2)

The expected contained interval count N_B is (B^5/15) w_g(s), with w_g bounded uniformly in s by the compact bounded-density origin law. Every optimal finite cover can be taken with at most N_B hits by assigning each interval to one hit then removing unused shapes. Thus if psi,phi have sup norm at most M, the finite-block minima differ pointwise by at most N_B ||psi-phi||: evaluate either cost on a minimizing cover for the other. Combining the two finite minima and (2) gives

    |P_s(psi)-P_s(phi)|
       <= 4M/B + C B^4 ||psi-phi||_infinity,                (3)

uniform in s, with C depending on the fixed group. For 0<d=||psi-phi||<=1, choose integer B of order d^(-1/5) (for M<=1); then the bound is C' d^(1/5). Hence on 0<=psi,phi<=1 the integrated b_g has a uniform Hölder modulus of exponent 1/5. This estimate does not presume a uniform count bound for arbitrary zero-price infinite-volume optimal policies; it uses fixed-block truncation before taking limits. For any other fixed M obtain the analogous uniform continuity. If d=0 the statement is immediate.

## 2. Strong duality with finitely many active tests, then compact exhaustion

Every admissible price list in (1) gives a lower bound immediately: for every feasible nu,

    sum_g b_g(psi_g) <= ∫ sum_g psi_g d nu <= nu(X).

Hence the supremum is no greater than L.

For the reverse, fix epsilon>0 with L-epsilon>=0 (otherwise the target lower bound is trivial). The set of finite positive measures on compact X with mass <=L-epsilon is weakly compact. None satisfies all the continuous-weight inequalities. The strictly violated test sets are relatively open (integration against a continuous function is weakly continuous), and they cover this compact set. Select a finite covering subfamily of tests j=1,...,m, with continuous psi_j>=0, group labels g_j and b_j=b_(g_j)(psi_j). Consequently the finite-constraint primal problem requiring just these tests has minimum L_m>L-epsilon. To see attainment, its feasible set is nonempty since the original primal has a finite feasible measure; a minimizing sequence is mass-bounded and the finite constraints are closed. If a measure of mass <=L-epsilon were feasible it would contradict the compact subcover. We need only that the vector (t,b_1,...,b_m) at t=L-epsilon is infeasible.

Here is a direct finite-dimensional cone dual instead of assuming an infinite-dimensional LP theorem. Set

    K = { (t,y) in R×R^m :
          there is a finite nu>=0 with nu(X)<=t,
          ∫ psi_j d nu >= y_j for all j }.

It is a convex cone, and closed: for a convergent sequence (t_n,y_n) in K choose witnesses nu_n with uniformly bounded masses (t_n is bounded), extract a weakly converging subsequence on compact X and pass the continuous test inequalities, obtaining a witness for the limit. The point (t,b) is outside K. Separate strictly from this closed convex cone in finite-dimensional Euclidean space; since K is a cone containing zero there is a nonzero linear functional taking values <=0 on K and >0 at (t,b). Write it as a·y-beta t. Because (0,y) belongs to K for every componentwise y<=0, necessarily a_j>=0; because (t,0) belongs for t>=0, beta>=0. Testing the unit point-mass witness at every x gives

    sum_j a_j psi_j(x) <= beta    for every x.

If beta=0 then original finite feasibility would imply sum_j a_j b_j<=0, contradicting strict positive separation at (t,b). Thus beta>0. Normalize it to one. Separation yields

    sum_j a_j b_j > t=L-epsilon,
    a_j>=0, sum_j a_j psi_j(x)<=1.                          (4)

Aggregate all tests belonging to the same group:

    Psi_g = sum_(j:g_j=g) a_j psi_j   (zero for empty group).

The Psi_g are continuous nonnegative and sum to at most one. By the superadditivity and positive homogeneity of b_g proved above,

    sum_g b_g(Psi_g) >= sum_j a_j b_j > L-epsilon.

As epsilon decreases to zero this proves (1). No dual attainment claim is needed. If at least one group exists, add the unused nonnegative continuous price 1-sum_g Psi_g to any one of them; its b_g can only increase by monotonicity, so requiring equality of the sum loses nothing.

## 3. Finite price nets and finite soft block evaluation

Choose finite continuous partitions of unity chi_(m,j) subordinate to arbitrarily fine finite open covers of the compact metric X, and select x_(m,j) from each nonempty support. Such partitions exist explicitly using normalized positive distances to the complements of a finite open cover (shrink covers or use distance-to-center bumps with positive summed denominator), with supports of diameters tending to zero. For any admissible continuous price list summing to one, take a_(g,j)=psi_g(x_(m,j)). These numbers are nonnegative and sum to one for every j. The reconstructed price tilde_psi_g=sum_j a_(g,j) chi_(m,j) uniformly approximates psi_g by its uniform continuity, since any x in an active support lies close to x_(m,j). All prices remain admissible. By (3), their objective tends to the original dual objective. The finite coefficient choice set is a product of compact simplices; the map from its coefficients to prices in sup norm is continuous, and (3) makes the objective continuous, so each finite maximum exists. It is bounded above by L by duality. Approximating any near-optimal continuous dual list and then sending its gap to zero shows the finite maxima converge to L. One need not presume that the optimal continuous weights all have a common modulus; the approximation is applied individually to a chosen near-optimal admissible finite list of continuous functions.

For evaluating a fixed finite set of price functions, use the soft local block optimization H^K_(s,B)(psi) from c4_continuous_weak_pressure_lower_final. It replaces exact shape compatibility by K times the continuous distances to the compact true weak graph and exact s relation, using the maximum mark penalty per assigned cluster. At each finite configuration it is no larger than the hard cover minimum, increases to it as K->infinity by compactness of finite partitions and shapes, and is bounded at fixed K,psi by the contained count times a fixed constant. At each fixed B, therefore,

    b_g^(B,K)(psi) := (1/B) ∫ E H^K_(s,B)(psi) ds
          ↑ (1/B) ∫ A_B(psi) ds   as K->infinity.

These integrals are well-defined: the soft cost is almost surely continuous on locally distinct-endpoint configurations including complete origin marks, its expectation varies continuously in macro s by the full marked local law and uniform count moments, and the hard limit is measurable by monotone convergence. For each fixed B the hard finite-block functional is Lipschitz in psi in sup norm with constant at most C_B by the same N_B bound; the soft version is too (its distance penalties are independent of psi, and choose at most N_B hits). Thus on a finite compact coefficient simplex the soft objective convergence at fixed B is uniform by monotone convergence of continuous functions to a continuous limit on a compact space (or prove directly a positive-gap compact subcover). Also (2) shows the hard B-block normalized integrated objective is within O(1/B) of the target b_g UNIFORMLY on 0<=psi<=1. Summing finitely many groups gives the analogous facts for the finite price optimization's maximum. Take B large then K large, or choose an increasing diagonal sequence and running supremum of the lower objectives. This converges to the finite price maximum. Together with fine partition mesh it gives a convergent sequence of variational lower computations. The scheme still involves expected finite marked Poisson configurations and exact continuous soft minimization, and no assertion is made of polynomial complexity, efficient integration or a certified numerical value for arbitrary input curve.

## Scope and dependencies

The exact physical coefficient theorem identifies L with the full n^(6/5) leading palette cost for a finite atom collection covering all positive atoms, or the countable supremum when there are infinitely many. The dual theorem applies to each finite LP; taking the supremum over finite collections gives its corresponding countable characterization by finite price lists on their own compact joint graphs. No infinite-index continuity or exchange of maxima is asserted.

Dependencies: c4_continuous_weak_pressure_lower_final (compact X, local weighted pressure/cut bound, soft costs and measurability, finite LP attainment); c4_full_physical_weak_pressure_transport_final (physical equality). The new result is the exact no-gap shape-price partition interpretation, its finite-dimensional price approximation and uniform local weight modulus.

## Native control

Standard-library exact Fraction vertex enumeration of independent finite primal and price-partition dual polytopes (two shape sites, two groups, two policy alternatives each) gives identical optima in 48 random banks; 396 feasible primal vertices and 11,407 feasible dual vertices checked, with 192 returned-primal certificate inequalities and 960 superadditivity identities. Replay python check.py -> MATCH 48 396 11407 192 960. These finite controls are distinct from the continuous cone separation proof above.
