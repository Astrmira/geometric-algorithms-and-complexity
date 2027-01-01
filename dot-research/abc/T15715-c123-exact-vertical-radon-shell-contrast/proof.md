# Exact vertical-Radon duality for the strongest possible ball-shell contrast

## Definitions and full theorem

Let P be a finite set of distinct points in R^d (d>=1), E a nonempty proper subset, O=P\E. The actual question is dimension d=3; theorem dimension-independent.

A normalized positive-leading power of a true ball is q(x)=s||x||²+a·x+c with s>0, radius positive after dividing by s. Define for a ball trace with q(p)<=0 for all p∈E and q(p)>0 for all p∈O,
   depth d_E(q)=max_{p∈E}(-q(p)) >=0,
   gap g_O(q)=min_{p∈O} q(p) >0,
   contrast g_O(q)/d_E(q), with value +infinity if d_E(q)=0.
Let T(E) be the supremum of this contrast over all such actual balls, defined to be 0 if none. Positive powers are scale-invariant for contrast. The same supremum results if all E signs required strictly negative (take infinitesimal negative shift when outside gap positive, and allow limiting +infinity). Open traces with any outside labels tied on boundary can be strictified by a small positive shift, but the contrast definition itself uses positive outside gaps.

Write phi(p)=(1,p_1,...,p_d,||p||²) in R^(d+2), and e=(0,...,0,1) (last coordinate). Then

    T(E) = inf { sum_{p∈E} max(0,-a_p) :
                  sum_{p∈E} a_p phi(p) − sum_{u∈O} b_u phi(u) = mu e,
                  b_u >=0, sum_{u∈O} b_u=1, mu>=0 } .                 (1)

Infimum of empty feasible family means +infinity. The signed E coefficients a_p are unconstrained except through equality (so sum a_p=1 by first coordinate). Equivalently minimize (sum |a_p|−1)/2. This is an exact negative-affine-mass quantity of a vertical relation between an exterior convex combination and a signed interior combination of lifted point rows.

If finite, the infimum is attained and there is an optimal relation using at most d+3 nonzero variables among nonnegative positive/negative E parts, exterior weights, and mu; in particular at most d+3 actual labels (at most 6 in ordinary R³). Consequently T(E) is determined exactly by some substock S⊂P of at most d+3 labels, with at least one E label and at least one O label: T(E∩S, S)=T(E,P). For infinite T, this finite-certificate conclusion is not asserted (one can instead produce the positive support described below).

Moreover:
  T(E)=+infinity iff E is the exact contact label set of an empty Euclidean sphere (positive radius except singleton handled separately), or a proper supporting affine hyperplane of the original point hull.
  T(E)=0 iff E has no actual ball representation with positive outside gap.
  A finite positive T(E) is the precise best contrast, not merely an estimate, and every such value can be approached by genuine positive-radius ordinary balls with all E signs strictly negative.

This theorem needs no precision, genericity, coordinate conditioning, bounded radius, or regularity assumptions. It identifies the exact local-to-global obstruction behind the rational thin shell correction in 333.

## 1. LP primal and equality to actual-ball supremum

Allow a temporary coefficient vector z∈R^(d+2) with last coefficient z_last>=0, interpreting q_z(p)=phi(p)·z (including affine forms at leading zero). Consider the linear program

  maximize t∈R
  subject to  q_z(p)<=0 and -q_z(p)<=1  for all p∈E,
              -q_z(u)+t<=0             for all u∈O,
              -z_last<=0.

It is always feasible (z=0,t=0), so optimum t_*∈[0,+infinity]. For any actual q with depth>0, scale it by 1/depth and get a feasible vector with t=contrast. If depth=0, scaling q arbitrarily gives unbounded t. Thus T(E)<=t_* under the stated convention.

Conversely take any feasible z,t with t>0. If needed make actual ordinary ball and make E signs strict by this common perturbation: choose B0>max_{p∈P}||p||², B0>0, and h(x)=eta(||x||²−B0), eta=1/(2B0). Then -1/2<=h(p)<0 for every p∈P and h has strictly positive quadratic coefficient. For 0<lambda<1 define
   q_lambda=(1-lambda)q_z+lambda h.
It has leading coefficient >0, lies in [-1,0) on E, and outside values ≥(1-lambda)t-lambda/2>0 for sufficiently small lambda. Completing square after dividing by its positive leading coefficient gives actual positive-radius ball, because at least one point has strictly negative power. Its depth is <=1, hence contrast >=(1-lambda)t-lambda/2 -> t. Applies whether or not z initially had positive leading coefficient or was an attainable optimizer. Thus for every positive achievable t, T(E)>=t, so T(E)=t_*. If t_*=0, equality follows from the first bound and T>=0. If LP unbounded, apply same perturbation separately along arbitrary large t, obtaining infinite supremum. No fictitious affine/exterior sphere remains in the final ball approximation.

## 2. Dual exact negative mass

Assign nonnegative multipliers alpha_p to q_z(p)<=0, beta_p to -q_z(p)<=1, b_u to -q_z(u)+t<=0, mu to -z_last<=0. Dual constraints for free z and t are
   sum_E (alpha_p-beta_p) phi(p) − sum_O b_u phi(u) − mu e = 0,
   sum_O b_u=1,
   alpha,beta,b,mu>=0,
and objective min sum_E beta_p. With a_p=alpha_p-beta_p, for any a_p the best nonnegative decomposition is alpha=max(a,0), beta=max(-a,0). Thus dual exactly (1). Finite-dimensional linear programming strong duality: primal always feasible; if dual feasible then both finite optima attained and equal; if dual infeasible then primal unbounded (or equivalently by Farkas argument below). The equality including infinity follows. Direct consistency check: for any actual q, applying the relation gives
  sum_E a_p q(p) = sum_O b_u q(u) + mu z_last >= g_O(q);
  left <= d_E(q) sum_E max(0,-a_p) since q(E) lies in [-d_E,0].
Thus every feasible relation is an explicit upper certificate for ANY ball witness of this trace, not just an optimizer. The LP shows exact sharpness.

A useful converse to ordinary Radon impossibility: if dual optimum zero, the E coefficients can be chosen nonnegative, giving a vertical domination relation of exact convex combinations. This rules out a strictly separated ordinary ball trace. If dual finite positive, at least some negative affine mass unavoidable and determines precisely its realizable shell contrast. Because of first coordinate, sum a=1 and objective=(||a||_1−1)/2.

## 3. Sparse exact witness and substock invariance

Regard dual as Mx=b with x>=0, where M has d+3 rows: the d+2 coordinate equations, plus outside normalization. Its columns are:
   alpha_p: (phi(p),0), beta_p:(-phi(p),0),
   b_u:(-phi(u),1), mu:(-e,0).
Right-hand-side is (0,...,0,1). Objective nonnegative, zero-cost except beta variables.

Take an optimal solution with minimum number of positive variables (among finitely many possible supports one exists because optimum attained). If its positive columns were dependent, a nonzero null vector supported there could be added with either small positive or negative coefficient without violating nonnegativity or equality. Since both local directions feasible and solution optimal, objective must be flat on that null vector. Move in whichever direction can hit zero of some positive variable at a finite step (one exists for any nonzero vector), preserving optimum and nonnegativity until first zero. Contradiction. Thus its positive columns independent; at most d+3 positive variables. In particular no E label needs both alpha and beta positive; useful to interpret signed weights.

The outside normalization forces some positive b_u thus at least one outside label. First-coordinate equation sum a=1 forces at least one positive alpha on E thus at least one inside label. Let S contain exactly the labels used by positive variables, excluding mu. Restrict the stock/trace to S. The same optimal dual relation feasible on this subproblem gives T(E∩S,S)<=T(E,P). Conversely any original primal feasible z,t remains feasible after removing labels, so T(E∩S,S)>=T(E,P). Equality as claimed. This applies to zero and any finite positive contrast. In particular a universal upper bound on contrast for a large stock trace has a witness on at most six original labels in R³, independent of N.

## 4. Infinite contrast equals true support parents

If no feasible dual relation, Farkas's lemma for Mx=b, x>=0 yields y=(w,eta)∈R^(d+3) with M^T y>=0 and b·y=eta<0. The alpha/beta columns force phi(p)·w=0 for p∈E. The outside columns imply -phi(u)·w+eta>=0, so phi(u)·w<=eta<0 for u∈O. Last column gives -w_last>=0. Negate w to obtain z with
   q_z(E)=0, q_z(O)>=-eta>0, z_last>=0.                              (2)
This is an exact support with positive gap, not merely a limit. If z_last>0, after scaling it's a true empty ordinary sphere contact set. If two or more distinct E labels, radius necessarily positive. If singleton, even a zero-radius witness can be replaced by a sufficiently small positive-radius sphere tangent at its single label and avoiding all other labels. If z_last=0, q_z is affine nonconstant (q_z(E)=0 and proper O positive), and E is exactly original hull contact set in its supporting hyperplane. Conversely any (2) is incompatible with a feasible dual by evaluation (or directly scale q_z in primal, which permits leading zero) and yields arbitrarily large actual contrast via Section1. Thus infinite contrast iff these supports.

For leading-zero noncospherical support plane, 333 shows concrete ordinary 3D balls of diverging radius whose trace is exactly E and whose contrast tends to infinity. This is not a sphere at infinity being counted as an actual ball; all approximation witnesses have strictly positive leading coefficient and radius.

## 5. Rational certificate bound, and a tiny physical example

In dimension3, if all coordinates rational with numerator/denominator <=2^B (B>=1), the finite optimum has a representation using at most six independent columns, rational exact coefficients, and magnitude 2^O(B). For explicit rough bound, for each label column multiply by D_p=product of squared denominators<=2^(6B) to make integer column (including its last 0 or 1). The mu column already integer. Entries bounded by M=2^(10B). For independent r<=6 used columns choose r independent equations, solve square integer minor K for rescaled unknowns (original weight = D_p times unknown). RHS entries 0 or1. Cramer's rule, det integer nonzero, gives each rescaled coordinate <=r! M^(r−1) (expanding along RHS column). Original coordinate <=720 M^6, and objective sum at most 6 such weights, hence T(E)<=4320 M^6<=2^(73B). This coarse finite bound is independent of N and not intended sharper than 333's direct 2^(63B) contrast sufficiency condition. Any finite positive T also rational with O(B) numerator/denominator bit size, from constant-dimension determinants (same bound denominator before multiplying label scaling). The relation itself is an exact local rational certificate.

As concrete finite positive example in any d>=1, take four distinct collinear labels at coordinates 0,1,2,3 on x-axis, E={0,1,2}, O={3}. Ordinary q=x²−2x (plus the squares of other coordinates off axis) gives E powers (0,-1,0), outside gap 3, contrast3. The dual relation
   phi(0) − 3 phi(1) + 3 phi(2) = phi(3)
holds exactly (constant,moment,squared moment), mu=0, negative mass3. Thus T=3 exactly, and strict q witnesses approach 3. For P={0,1,2}, E={0,2}, O={1}, (phi(0)+phi(2))/2−phi(1)=e, nonnegative E coefficients, negative mass0, no ball trace. For a proper exposed plane containing noncospherical E (e.g. 3 collinear plus a noncollinear point, with outside all on one side), T=+infinity but no empty sphere has those exact contacts; the actual finite balls approximate arbitrary contrast.

## 6. Relation to C1/C2 and previous work

The key new statement is an exact local negative-affine-mass formula for the maximum relative shell contrast of any given real ball trace, with at most d+3-label certificates and exact infinite-contrast classification. It does not say typical traces have large contrast, nor does it produce an unrestricted strong-net bound. Together with 331–333, it converts the question whether a high-threshold hard ball bank can all have huge thin-shell contrast into local vertical Radon certificates and their finite precision limits. On rational stocks, once contrast exceeds the explicit cutoff in 333, traces fall in the proper exact-contact/plane architecture. On arbitrary real stocks the exact maximum T may be extremely large finite, and our argument makes no uniform bound in that case. Original free C1/C2 remain open.

One might compare the d+3 limit to classical convex certificates/Radon/Helly/LP basis dimension. No priority claim for linear-program duality or Carathéodory itself; the particular geometric objective, true-ball perturbation equivalence, and negative coefficient mass formula are the content here.
