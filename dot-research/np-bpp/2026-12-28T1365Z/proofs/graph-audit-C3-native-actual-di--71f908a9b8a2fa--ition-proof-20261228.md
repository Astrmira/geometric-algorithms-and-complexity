# Mechanical tight-frame weight acquisition on an explicit rational direction bank: minimum atomic mass and adaptive secant potential

2026-12-28. Graph with C3 interval-frame/Gaussian/secant and Maurey deterministic seed. Optimize exact frame weights rather than assuming each frame supplied with fixed weights. New measured acquisition on explicit candidate direction bank, no generic favorable directions or small optimal value.

## 1. Feasible compact moment LP, minimum certified mass

Let T be actual rational homogeneous subspace of a target-covering affine chart, d=dim T, exact orthogonal projector P_T. Take any explicitly available polynomial-size rational nonzero direction bank a_1,...,a_m in T. Check membership. Include every nonzero P_T e_i of actual physical coordinates if needed: these satisfy sum_i (P_T e_i)(P_T e_i)^T=P_T^2=P_T, so the following tight-frame weight polytope is nonempty:
  W={w_j>=0 : sum_j w_j a_j a_j^T=P_T}.
It is compact: trace gives sum w_j||a_j||²=d, and each a_j nonzero, so every weight bounded. Zero weight vectors omitted in returned frame. Exact rational matrix equalities are ordinary linear constraints with rank at most d(d+1)/2, since vector outer products lie in symmetric operators on T. Every objective below has exact rational optimum/basic solution with at most that many positive weights (if d=0 no frame needed). This follows standard LP vertex independence of positive columns: any dependence permits two-sided perturbation keeping equality/nonnegativity, contradicting vertex. All bit complexity polynomial in actual rational data.

For each direction compute actual target-safe LP measurement interval [l_j,u_j], Delta_j=u_j-l_j>=0, and rational dyadic r_j with ||a_j||<=r_j<2||a_j||. Minimize
  M_cert(w)=sum_j w_j r_j Delta_j
over W by exact rational LP. This mechanically acquires a tight frame with smallest CERTIFIED interval mass within this stated bank and chosen norm upper approximations. It immediately feeds C3 Gaussian bound w_G<=M_cert/sqrt(2 pi) and frame-based deterministic Maurey atom budget A0=M_cert/2 (using the exact chosen r_j), hence the corresponding measured near solver time. It does not optimize the unknown true Gaussian width, and bank direction completeness not presumed beyond included coordinate frame. Other verified localized directions, sparse actual kernel candidates or supplied orthogonal frames may be added; feasibility and minimum certificate only improve on enlarged bank. Rational LP dual gives lower bound within bank, e.g. symmetric Z satisfying a_j^T Z a_j<=r_j Delta_j for each j gives tr(Z P_T)<=M_cert(w) for all feasible weights. No universal lower beyond bank asserted.

## 2. Adaptive exact minimum secant potential and best effective-rank tie-break

For any current nonempty target-covering cell Q inside the same affine chart, recompute actual measurement widths Delta_j(Q) by LP. Let
  Phi(Q,w)=sum_j w_j Delta_j(Q)^2,
  Phi_min(Q)=min_{w in W} Phi(Q,w).
The latter is a rational linear program on FIXED weight polytope W. It generalizes prior minimum over finite list of fixed tight frames. If Phi_min=0, every positively weighted direction of an optimal frame has zero interval width and these span T, so current real cell is one point (handle exact energy/row checks); no effective ratio division.

If Phi_min>0, among exactly Phi-optimal weights choose one minimizing
  R_eff(Q,w)=Phi_min(Q)/max_j [w_j Delta_j(Q)^2].
This tie optimization is exact polynomial: for each j maximize the linear term w_j Delta_j(Q)^2 on W intersect {Phi=Phi_min}, choose the largest among the m maxima and its attaining weight vector. Its largest contribution equals this global maximum (cannot be exceeded due to definition; selected term attains), so R_eff minimal among all Phi-optima. This avoids sacrificing the minimum-potential guarantee merely for smaller ratio. All choices target-independent exact rational.

Split cell at midpoint of that largest measurement interval. Width of selected direction in either nonempty child shrinks to <=half parent; all others cannot increase. Same chosen weights remain feasible in fixed W, so
  Phi_min(child) <= Phi(child,w_parent)
       <= Phi_min(parent) - (3/4) max_j w_parent,j Delta_j(parent)^2
       = (1-3/(4 R_eff)) Phi_min(parent).
This is exactly the C3 secant min-potential argument, now with continuously optimized frame weight polytope rather than supplied discrete frames. The adaptive child can choose different weights, but feasibility of old weights gives contraction; no requirement R_eff of old frame remain small in child. At all visited open nodes a measured cap on this optimized effective rank suffices for previous exact/linear fixedgap threshold depth/time theorem. Coordinate projected frame always present, so root Phi_min<=N in original unit box, as in C3. No universal small R_eff.

Secant lower bound itself for any verified frame follows from interval upper secants of squares and P_T identity (fixed centered affine offset contributes known constant). Thus using Phimin-optimal frame at each cell preserves actual lower relation/target safety. One may include other valid frame secants in LP objective too; minimum gap upper uses chosen minimum-Phi frame. The proof needs exact interval bounds or safe nested monotone bounds; if arbitrary outer bounds fluctuate on child, the stated width shrink must be verified rather than assumed.

## 3. Distinct direct effective-rank optimization and scope

If wishing to minimize R_eff over all frames without requiring minimum Phi, this separate measured problem is also tractable via linear-fractional transformation. For each l with Delta_l>0 and feasible w_l>0, seek min Phi/(w_l Delta_l²). Set v=1/(w_l Delta_l²), u=v w. Constraints
  u>=0, v>=0, sum_j u_j a_j a_j^T=v P_T,
  u_l Delta_l²=1.
Trace implies v>0, hence recover w=u/v in W. Minimize sum u_j Delta_j² by exact LP; objective finite lower bound1, and every original feasible positive contribution represented. For each l take the feasible optimum; minimum of these ratios equals minimum all-frame R_eff since max denominator attained at some l. Zero Phi case handled separately. This is direct minimum ratio on current bank only. It does NOT by itself guarantee contraction of global Phi_min potential: the chosen parent's Phi could exceed Phi_min. For C3 adaptive recursion use section2 Phi-optimal tie-break, not this alternative unless another potential proof provided.

The gain is exact mechanical frame weight acquisition and best tie choice on explicit actual directions, including LP mass certificate for deterministic Maurey and secant contraction. No generic low interval mass or effective rank on full native instances; no claim all useful directions belong to supplied bank. No NP inclusion.
