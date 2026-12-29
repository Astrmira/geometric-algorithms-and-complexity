# Upper-bound family: local optimality survives a larger eight-variable limiting model

**New restricted statement.** The existing construction's limiting value g_circle ≈ 2.36550083843851 is a local minimum not merely on its original three-parameter active family but on the eight-variable weak determinant model described below, near the same double-collision configuration. Moving any of the five active crossing determinant constraints into positive slack strictly increases the objective relative to the nearby all-active configuration with the three chosen free coordinates fixed. This is not a global minimum for the entire eight-variable model, nor a proof of local or global optimality among arbitrary seven distinct physical sites or arbitrary collision regimes.

The source is `paper/geometric-transversals/chapters/05-seven-upper.tex` and `05-seven-stationary.tex` in pinned main revision `80dc46c57f45624e42d1a6f0185a42f80b76d8f61edd7e2cd0a96cb76f49648e`. We use the established exact minimum of its three-parameter construction family, specified by the unique admissible root k of 116k⁴−648k³+360k²−92k+9=0. The contribution here is enlarging the local model, not finding a new optimum for that family.

## 1. A larger space with five independent slack variables

Normalize the Euclidean endpoint metric to I, translate the common location of sites 3 and 6 to the origin and scale the limiting site 0 to (−1,0). Write

    P0=(-1,0), P1=(p,0), P2=(x,y), P3=P6=(0,0),
    P4=P5=(z,w), direction P3-P6=(-1,0),
    direction P5-P4=(1,d), Q=[[1,B],[B,C]].

These eight variables (p,x,y,z,w,d,B,C) vary independently near the source limiting value; Q is positive definite. The positive rescaling of the two infinitesimal direction vectors does not change the signs of divided determinants. A row determinant Δ_q(Q) is the determinant of the four increasing-label rows (X,Y,Q(X,Y),1). If both sites 3 and 6 occur, replace row 3 by (−1,0,0,0). If both 4 and 5 occur, replace row 5 by (1,d,2 (z+Bw+(Bz+Cw)d),0). This is the actual first derivative of the split-site determinant at the common locations. Rows 0125,0456,2356 duplicate corresponding limiting inequalities in the source table, since these coalescent sites have equal locations. The separate crossing 0136 is higher order and its condition is omitted (a relaxation).

Consider the five **signed weak necessary constraints** c_i≥0 in the following fixed order:

    c1=Δ_0124(I),   c2=Δ_0345(I),   c3=Δ_2346(I),
    c4=−Δ_1245(Q),  c5=−Δ_3456(Q).

At the published limiting optimum all five vanish. The other determinant signs from the source are strict in the limiting configuration and remain so locally; dropping them would only enlarge the feasible set. The minimized objective is F=(g+g⁻¹)²=(1+C)²/(C−B²), monotonically increasing with g≥1.

## 2. The local equality locus is exactly the old family

Holding the three variables x,z,w free, use p,y,d,B,C as the five dependent variables. Below we certify that the five constraint differentials in the dependent variables are linearly independent at the root. The all-active locus c=0 can thus be viewed locally as a three-dimensional smooth graph.

Here it is also the source's three-parameter family. In detail c3=0 says

    (x²+y²)/y=(z²+w²)/w=L>0.

After rescaling all locations by 1/L, sites 2 and 4 are T(q), T(t) with T(s)=(s,1)/(1+s²), q=x/y, t=z/w. Site 0 is now (r,0) with r=−1/L and site 1 at (p_s,0). Since c1=0 the four sites r,p_s,T(q),T(t) are cocircular in I. Its circle equation through (r,0),(p_s,0) has x-linear coefficient −(r+p_s) and constant r p_s. Evaluating at T(q) and T(t), subtracting after multiplication by their positive denominators and using q≠t gives

    r+p_s=r p_s(q+t),   A=r(q+t)−1,   p_s=r/A.

Set omega=rt−1, k=r²+omega², M=A+k. Then A=M−k and M=r(q+r(1+t²)−t), matching the source. Strict domain inequalities hold in a neighborhood of the source parameters.

The c2=0 derivative condition says the split direction of site 5 is tangent to the I-circle through (r,0),0,T(t). Its normal at T(t), multiplied by 1+t², is (U,V) where

    U=2t−r(1+t²), V=1−t²+rt(1+t²).

Thus d=−U/V, with V>0 locally. The c5=0 condition in Q says the same split direction is tangent to the conic through the limiting origin with horizontal tangent there and through T(t). The conic can be written Q(X,Y)−βY=0. Its normal at T(t), multiplied by 1+t², is (2(t+B),C−t²), so B=−t+κU/2, C=t²+κV. Finally c4=0 fixes κ via the remaining linear equation in B,C. Its uniqueness follows also from the nonzero dependent Jacobian: the first three equality rows are independent of B,C, hence the bottom-right two-by-two block in B,C is invertible. Substitution of the source value κ=[M²−A(Z−M)]/[AM(1−M)], Z=1+k+2omega, solves both Q conditions. The companion symbolic identity script verifies all five rows vanish identically for free r,t,q, with exact symbolic rational simplification. Therefore every nearby c=0 point comes from the source family, not merely the reverse inclusion.

## 3. Exact certificate of positive derivatives into each slack

The interval checker specifies a rational bracket [2000725687015717/10^16, 2000725687015720/10^16] around the source's admissible root and checks the quartic's opposite endpoint signs. It encloses M, Z, omega, the site coordinates, derivative direction, and Q entries by rational arithmetic, including an integer square-root enclosure of r². It evaluates all four-row determinants by the permutation definition, with interval automatic differentiation in the five dependent variables. This does not use the numerical discovery or numerical matrix inversions.

Let J be the five-by-five dependent constraint Jacobian. The checker bounds its determinant in [0.12291858,0.12291859] and therefore proves nonsingularity. At the source optimum the derivative of F with respect to the slack c, holding x,z,w fixed, is the unique vector lambda satisfying J^T lambda=grad_dep F. Rational Cramer's-rule interval calculations give these exact outward bounds:

| Slack | derivative interval (decimal endpoints exact rationals) |
|---|---|
| c1 | [0.62138312,0.62138313] |
| c2 | [3.51620303,3.51620304] |
| c3 | [3.02413584,3.02413586] |
| c4 | [0.04975863,0.04975864] |
| c5 | [0.90782768,0.90782769] |

Each derivative is strictly positive. The inverse function theorem supplies local coordinates (x,z,w,c1,...,c5), and continuity preserves positivity of all five partial derivatives in a sufficiently small open product neighborhood. For any feasible nearby point, hold x,z,w fixed and decrease its nonnegative slack vector to zero within this neighborhood. Integrating the positive partial derivatives shows F(x,z,w,c)≥F(x,z,w,0), strictly if any slack is positive. The all-active point is in the old parameter family by section 2, so the source theorem implies F(x,z,w,0)≥F_circle. This proves the claimed local optimum on the enlarged eight-variable model.

Run `python3 c4-seven-upper-local-slack-replay.py` (standard library only) for the rational interval certificate. The exact symbolic family identities can separately be replayed with `python3 c4-seven-upper-local-identities.py` (SymPy). This also explains why simply freeing the five active sign inequalities may not improve the upper bound: each one has a strictly positive first-order price in the true enlarged limiting model. A different degeneration or a finite physical configuration outside the local limiting model is still possible.
