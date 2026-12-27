# Symmetric leaf mixed source: exact aggregate-slack quadratic identity, global concavity after 4/5 slack-impurity charge, and complete integral transportation rounding

2026-12-27. C3 sequel to symmetric leaf mixed cap2 exact weighted-coherence full-matching formulation. This is a genuine global degree-two transport rounding theorem with no source girth hypothesis and no terminal positive-curvature obstruction for the AUGMENTED objective. It is conditional on a measured low initial fractional objective plus slack impurity. In particular it does not prove that a low starting objective is mechanically attainable on every YES source.

## 1. Actual mixed gadget, full transportation face, and quadratic risk

Use the previously proved symmetric gadget replacing one balanced exact5 variable by seven actual variables v (root), q (positive internal), p1,p2,p3 (positive occurrence leaves), n1,n2 (negative occurrence leaves). Its original row incidences are ALL positive leaf literals (n leaves encode the minority/negative root literal). Add six actual implication rows p1->q, p2->q, q->v, p3->v, n1->not v, n2->not v. Weight q->v by 2, all other implications by 1. Actual full variable incidence matching is feasible by lifting any full original incidence matching. All row capacities are one. The previous theorem gives exact root decode and objective J: at any full integral matching, original transformed OR3 row false iff unmatched; actual selected literal truth bits determine all implication violations; weighted implication cost PLUS number of unmatched original rows dominates decoded original-source error, and the exact global minimum of this integral J equals original source optimum. This note is a rounding guarantee, not a polynomial global optimizer of J.

Let f be any rational full fractional incidence matching of the transformed actual graph. For each actual row r introduce the slack edge s_r=1-rho_r to the common auxiliary variable node of required mass m'-n'=m-n. All real variable masses and actual row masses are one in this extended transportation polytope, dummy mass is the indicated nonnegative integer. This is the standard exact slack transportation representation used by C7. All actual incidence/slack entries lie in [0,1]; an integral point is a full physical matching.

For each real variable use its actual affine bit-one marginal, i.e. sum of incident weights assigning a positive literal. In one gadget, denote the marginals by v,q,p1,p2,p3,n1,n2 (same letters as variables, values in [0,1]). A leaf has positive external incidence and negative outgoing implication only, so its outgoing implication row gets 1 minus its marginal from the leaf endpoint. Internal q has outgoing negative q->v and its two positive incoming links; root v has two positive incoming and two negative incoming consequent incidences.

Let s1,s2,sq,s3,sn1,sn2 be the actual slack weights on the six implication rows in the order above. Put

    A = s1+s2,
    B = sq+s3,
    C = sn1+sn2,
    P12 = p1+p2,
    N12 = n1+n2.

Actual variable and implication-row mass equations give the affine identities

    P12 = q+A,
    q+p3 = v+B,
    N12 = 1-v+C.                                            (1)

For example p1->q row has leaf endpoint weight 1-p1, slack s1 and q endpoint weight p1-s1; together with the second incoming row q's positive marginal is P12-A. The q outgoing row gets negative endpoint weight 1-q and hence v's positive consequent weight q-sq; combine its other positive row p3->v. The two n links analogously give v's negative mass 1-v=N12-C. All identities hold on the ENTIRE feasible extended transportation affine face, not merely on a canonical or implication-satisfied bit state.

Define the fractional surrogate J_ind(f) to be the sum of original-row vacancy weights (the sum of actual original row slack s_r) plus the weighted INDEPENDENT-BIT failure risks of the six implication rows of every gadget. For the gadget, that quadratic risk is

    R_g = P12(1-q)+(2q+p3)(1-v)+N12 v.

The q->v weight is 2; the negative root consequents fail when child and v are both true. This is not claimed to equal expected cost under an arbitrary dependent matching decomposition. But at an integral f every bit marginal is an actual bit, each original source row's false indicator equals its actual vacancy (all-positive occurrence leaves only), and all implication risk terms equal actual weighted physical violations. Thus J_ind at integral f is exactly J.

## 2. Exact negative curvature except for aggregate slack changes

Substitute (1) into R_g:

    R_g = (q+A)(1-q)+(q+v+B)(1-v)+(1-v+C)v
        = 2q+2v - q^2 - q v -2 v^2
          + A - A q + B - B v + C v.                         (2)

Take any real direction in the extended transportation affine hull. Write u=delta q, w=delta v, a=delta A, b=delta B, c=delta C. The coefficient of t^2 in R_g(f+t d) is EXACTLY

    Q = -u^2 - u w - 2w^2 - a u + (c-b)w.                  (3)

In particular fixing the three aggregate actual slack changes a=b=c=0 gives strict negative curvature on nonzero (u,w), and zero when both vanish. This is a special structural identity of the actual symmetric leaf gadget, not a generic source Hessian assumption.

Complete the square. The negative quadratic matrix on (u,w) is M=[[1,1/2],[1/2,2]], with determinant 7/4>0 and inverse [[8/7,-2/7],[-2/7,4/7]]. Let z=c-b. Maximizing (3) over arbitrary real u,w gives

    Q <= (1/4)(-a,z) M^{-1} (-a,z)^T
       = (2a^2+z^2+a z)/7.                                  (4)

This upper bound is valid regardless of additional feasible-direction constraints, since the maximum was over all real u,w.

Write X^2=(delta s1)^2+(delta s2)^2 and Y^2=(delta sq)^2+(delta s3)^2+(delta sn1)^2+(delta sn2)^2. By Cauchy, |a|<=sqrt(2) X and |z|<=2Y. Hence

    2a^2+z^2+a z <= 4 X^2+4Y^2+2 sqrt(2) XY
                     <= (4+sqrt(2))(X^2+Y^2).

Combining with (4),

    Q <= [(4+sqrt(2))/7] sum_(six actual links e) (delta s_e)^2
      < (4/5) sum_e (delta s_e)^2,                            (5)

where the strict coefficient inequality is exact: sqrt(2)<8/5, hence 4+sqrt(2)<28/5. If all slack changes vanish the inequality is read nonstrict, Q<=0.

## 3. Add the actual slack impurity and obtain global concavity

Define

    Phi(f)=J_ind(f) + (4/5) sum_(all actual implication rows e) s_e(1-s_e).    (6)

No impurity term is needed on original width-three row slacks. The vacancy part of J_ind is linear, with no curvature. In each gadget the t^2 coefficient from the added term is -(4/5)sum_e(delta s_e)^2, so (5) shows the sum is nonpositive for EVERY feasible real direction, not only one particular alternating cycle, support tangent, or discrete matching difference. Since Phi is a degree-two polynomial on the transportation affine face, it is globally concave there. The nonnegative impurity quantity measures exactly fractional implication-row occupancies; all slacks are in [0,1]. At any INTEGRAL transportation point every slack is 0 or1, so this added term VANISHES and Phi(f)=J of its physical full matching word. We are not minimizing a different physical objective at integral endpoints.

This concavity gives a deterministic COMPLETE rounding procedure. If current positive support of the bipartite extended transportation graph contains a cycle, take a simple cycle, with its actual alternating signed edge direction d in {0,+1,-1}; it preserves all row, real variable and dummy sums. Consider maximal steps in the positive and negative directions before any edge of the cycle becomes negative. Both step lengths are strictly positive, and both endpoints are feasible on the same equalities, with support contained in the current support. At each endpoint at least one currently positive cycle edge is zero. Because the current point is a convex combination of these two endpoints (possibly asymmetric lengths), concavity of Phi guarantees at least one endpoint has Phi no larger than current. Compute both exact rational objective values, choose the smaller with a fixed deterministic tie convention. Thus every step shrinks the positive support by at least one edge, with nonincrease of Phi. No positive-definite-terminal exception remains, unlike generic unregularized symmetric cubic curvature compression.

After at most the initial number of positive edges, there are no cycles. The remaining extended support is a forest. All prescribed transportation vertex masses are integers (real variables and actual rows unit; dummy mass m-n). Eliminate leaves successively in each tree support component: the sole edge at a leaf equals its current integer residual vertex mass, subtract from the neighbor, and continue. Therefore all final edge weights are integers. Since actual row totals are one, every real and dummy incidence weight is zero or one. This is a genuine complete full integral matching, not only a low-rank fractional chart. Decode its actual matched literal bits and verify all original source rows via root gauges.

Complexity is deterministic polynomial: each graph cycle search, endpoint construction, and evaluation of the exact quadratic polynomial is polynomial in actual incidences and rational bit length. The alternate cycle direction uses only +/-1. If the current feasible edges have common denominator D, both maximal steps equal current edge weights with that denominator; new weights keep denominator D. Thus no repeated bit-size explosion and no auxiliary approximate eigenvector are needed. Initial rational common denominator has polynomial bit length (product of input denominators suffices). Every support shrinks strictly, so the number of iterations is at most the initial actual extended edge count. All objective comparisons are exact.

Consequently the returned genuine original root word obeys

    U_src <= J(final integral matching)
          = Phi(final)
          <= J_ind(f_initial) + (4/5) sum_imp s_e(1-s_e).      (7)

This is a true full rounding guarantee conditional only on the measured starting value, with no source girth requirement, no small terminal rank, and no known target. It solves the rounding problem for a sufficiently low-risk, low-impurity fractional matching, not the problem of acquiring one on arbitrary YES.

A simple refinement can charge fewer slack terms on a known fixed-face phase coordinate: if q has zero derivative on the current affine face, then (3) is -2w^2+(c-b)w <= (c-b)^2/8 <= (1/2)sum over the other four slacks of (delta s)^2. If v is fixed, then (3) is -u^2-au <= a^2/4 <= (1/2)sum over the first two slacks. If both q,v are fixed, no curvature correction in that gadget is needed. The full coefficient 4/5 on all six slacks in (6) avoids any adaptive classification. One may determine fixed coordinates exactly on a support face and freeze the corresponding weaker correction there; the proof applies on that face. This is optional, not a generic guarantee of small impurity.

## 4. What the actual low-impurity condition means, and explicit limitations

If all implication slack coordinates are already integral (each either zero or one), then their affine feasible directions on that support face vanish: a zero edge is outside positive support; a unit slack is fixed by its actual row mass. Thus the unaugmented quadratic J_ind is concave on that face by (3), and the same complete cycle rounding incurs no extra impurity charge. More generally (7) pays only the actual aggregate fractional slack impurity, not all unmatched implication rows. An integral unmatched implication row can still be true and incurs zero regularizer; it contributes to J only if its actual literals fail. This distinction is essential.

A possible acquisition goal is J_ind(f_initial)+(4/5)sum s(1-s) below the desired fixed source error. The lemma proves that this is sufficient, but does NOT prove any such acquisition for every satisfiable source. Minimizing this concave objective over the full transport is not a convex minimization problem; its integral minimum equals the original hard objective, as earlier proved. It is inappropriate to infer a tractable optimizer from concavity plus an easy arbitrary vertex rounding direction.

For example the naive uniform fractional construction illustrates a genuine scale issue. Put every external leaf incidence at 1/3, saturating all original width-three rows. Assign each leaf's outgoing implication edge its remaining 2/3, assign q endpoint 1/4 on each p1,p2 link, q outgoing edge 1/2; give root positive consequent weights 1/3 on q link and 1/6 on p3 link, root negative consequent weights 1/4 each on n1,n2 links. Every variable/row mass is feasible by using dummy slack, q=v=1/2, all leaf marginals 1/3, and six implication slacks are four 1/12 and two 1/6. Their sum is 2/3 per gadget, the required total m-n across all gadgets. Original vacancy zero. The convex common-threshold LINK HINGE risk max(0,child-parent-literal) is ZERO on this transport for EVERY source, including NO. Hence that marginal-cut LP alone cannot yield a universal near-word theorem; it ignores whether the coherent threshold bits extend to actual global matching.

For the independent-risk objective used here, this same uniform point instead has R_g=4/3 and sum_imp s(1-s)=7/12 per gadget, so Phi=4/3+7/15=9/5 per original variable, a trivial bound compared with m/n=5/3. There is no claim that the concavity correction rescues this particular initialization. The point illustrates the need for actual low measured independent implication risk and nearly integral slack occupancy, or a stronger covariance-aware acquisition.

One can replace the independent rounding evaluation by a genuinely coupled local/whole matching distribution with its exact expected implication risk, but the quadratic concavity proof above specifically concerns the displayed actual affine-marginal product surrogate. It does not silently transfer to arbitrary estimated correlations or to the other quartic circulation objectives.

## 5. Scope

This closes the FULL deterministic transport rounding step for the specific symmetric-leaf weighted quadratic coherence surrogate, via an explicit 4/5 actual slack penalty that vanishes at all integral matchings. It applies with globally varying occupancies and no source girth assumption. The missing step is acquiring a sufficiently low objective/low fractional slack impurity on arbitrary YES sources. No general minimization of matching plus submodular bit-cut costs, no universal small error, no NP inclusion, and no empirical raw result are claimed. Independent audit requested.
