# The published upper degeneration is locally optimal even against finite same-chart splits

**New local physical statement.** In the double-collision regime of the published seven-site construction, nearby distinct-site configurations with the same indicated crossing owners, approaching the same labeled limiting locations and split directions, cannot improve its limiting g_circle ≈ 2.36550083843851. For sufficiently close physical configurations in this blow-up chart with positive splitting parameters, their g is in fact strictly larger than g_circle. This strengthens `c4-seven-upper-local-slack.md`, which only treated weak determinant slack changes at the exact five-location limit. It is not a global optimality statement: other collision regimes, other sign/owner patterns, and configurations outside this neighborhood are not excluded.

## 1. A physical chart

Normalize the first endpoint metric to I by a common affine change and the second to Q=[[1,B],[B,C]] by its immaterial positive scaling. Translate site 6 to the origin, use a rotation to put site 1 on the negative x axis, and scale the x coordinate of site 0 to −1. Near the published degeneration, choose the reflection sign with site 0 above the x axis. For the indicated split directions, write the resulting physical coordinates as

    P0=(-1,e), P1=(p,0), P2=(x,y), P3=(-a,-a m e),
    P4=(z,w), P5=(z+b,w+b d), P6=(0,0),

where e,a,b>0. We will show that the regular blow-up variable m stays near m_star=−p_star/(p_star+1), not simply assume a relation between the small split scales.

For the physical crossing 0136, its real determinant in metric Q divided by a has the exact expression, writing s=m e,

    −p [ (p+1)s + e(a+p)+2B(a−1)e s+C a e s²+C e² s ].

The two endpoint determinants have opposite strict signs in the source coloring. The determinant is affine in the metric coefficients, so at some interpolation of I and Q the displayed bracket vanishes. All interpolated B,C remain bounded in the near-source model. Along any physical sequence with p→p_star, a,e→0 and first split direction (-1,-s)→(-1,0), this identity gives

    m=s/e=−[a+p+2B(a−1)s+C a s²+C e s]/(p+1)
      → −p_star/(p_star+1).

Thus any such physical sequence in the stated owner pattern is eventually in the regular neighborhood of m_star. No assumption that e,a,b shrink at comparable rates is needed.

## 2. Regular divided determinants and slack coordinates

If both sites 3 and 6 occur in a four-row determinant, subtract row 6 from row 3 and divide by a>0. If both 4 and 5 occur, subtract row 4 from row 5 and divide by b>0. This produces exact polynomial rows

    P3 divided row = (−1,−m e,a(1+2B m e+C m² e²),0),
    P5 divided row = (1,d,2(z+Bw+(Bz+Cw)d)+b(1+2Bd+Cd²),0)

for metric Q, and the corresponding B=0,C=1 rows for I. Other rows are the ordinary physical (X,Y,Q(X,Y),1). In determinants containing only site 3 or only site 5, keep its ordinary actual physical row; no inappropriate derivative replacement is made. All divided signs coincide with physical signs for positive a,b and the polynomials extend regularly to e=a=b=0.

Define c1 through c5 as in `c4-seven-upper-local-slack.md` but with these exact finite rows:

    c1=Δ_0124(I), c2=Δ_0345(I), c3=Δ_2346(I),
    c4=−Δ_1245(Q), c5=−Δ_3456(Q).

All c_i≥0 are necessary for the given physical owners. The three other repeated rows and the separately treated crossing are omitted from the objective lower bound, so this is a relaxation of actual feasibility, not an assumption of their redundancy.

The positive dependent Jacobian already proved at the limiting root allows smooth local coordinates

    (x,z,w, m, e,a,b, c1,c2,c3,c4,c5),

with p,y,d,B,C solved through the five signed constraints. The objective F=(1+C)²/(C−B²) in these coordinates has the same five positive derivatives in c_i at the limiting root. It also has new partial derivatives in the *physical* perturbation parameters while holding those c_i, x,z,w,m fixed. Let J be the dependent Jacobian, lambda the five slack derivatives with J^T lambda=grad_dep F, and c_t the five-vector partial derivative of original constraints with respect to t in {e,a,b} before the dependent coordinates adjust. The chain rule gives

    derivative of F at fixed slacks with respect to t = − lambda^T c_t,

because the original F has no explicit e,a,b dependence. All three can be certified positive at the limiting root.

## 3. Exact arithmetic and local consequence

The standard-library rational interval checker `c4-seven-upper-finite-split-replay.py` retains the source root enclosure and the determinant calculations from the previous checker, but extends automatic differentiation to eight variables (five dependent plus e,a,b). It uses the exact finite divided rows above. The positive dependent Jacobian determinant and all five slack derivatives are rechecked; m_star is enclosed in [−1.19724311,−1.19724310]. The three exact outward derivative intervals are:

| Perturbation with slacks fixed | Derivative of F |
|---|---|
| e | [5.31060224, 5.31060227] |
| a | [1.17106788, 1.17106789] |
| b | [3.15233208, 3.15233209] |

Every bound is strictly positive. The exact JSON records the rational endpoints and the extra determinant derivative differences as secondary information; these extra rows are not needed for the proof.

By continuity, all eight partial derivatives in (e,a,b,c1,...,c5) remain strictly positive in a sufficiently small open product neighborhood around the limiting optimum. At any physical point in this neighborhood satisfying the stated crossing signs they are all nonnegative, and the split parameters are positive. Hold x,z,w,m fixed and lower the eight nonnegative coordinates to zero, along segments contained in the local inverse-coordinate chart. No claim is needed that intermediate inverse-chart points are themselves physical feasible realizations; only the differentiable objective and the signs of its derivatives on this neighborhood are used. The objective strictly decreases. At e=a=b=0 and c=0 the active locus was identified with the original three-parameter family in the previous proof, independently of m, and its objective is at least F_circle by the source theorem. Consequently F>F_circle for the original nearby distinct-site point, giving g>g_circle.

For full replay run `python3 c4-seven-upper-finite-split-replay.py` (standard library only). The earlier source-family equality identities and local active-manifold proof are in `c4-seven-upper-local-slack.md`. This excludes a concrete potential route to improving the known upper bound: independently altering the positive separation scales or the active sign slack near this particular degeneration will not help. A genuinely different geometric family or a nonlocal configuration is needed for such an improvement.
