# Homogeneous all-cross-H blocks: exact two-module decomposition and reward-cover formula

Scope: actual common-(1,1,2) stock, A=a=3, fixed strict slope sectors L,M,H, all six directional bounds except b is the actual measured third rank. Let its x-order split into nonempty consecutive blocks R,B_1,...,B_m,T (m>=1). Every comparison between different blocks is H and each middle B_i is an H-antichain (no internal H comparison). This hypothesis concerns actual comparisons, not merely a graph template.

## 1. Local scores and exact spanning maxima

Inside R let h_R(u) be the longest outgoing H chain (edges) from u, lambda_R(u) the longest outgoing LM-only cup, ell_R(u)=1 if an outgoing L edge exists, otherwise zero. Set
```
S_R=max_u(h_R(u)+ell_R(u)),   P_R=max_u(h_R(u)+lambda_R(u)).
```
Inside T use the INCOMING H-chain rank q_T(w), and outgoing M-only/LM-only cap lengths M_T(w), LM_T(w). Set
```
S_T=max_w(q_T(w)+M_T(w)),    P_T=max_w(q_T(w)+LM_T(w)).
```
Every H-chain is a cap, by H-only cup<=1. For u in R and w in T, exactly
```
H(u,w)=h_R(u)+m+1+q_T(w).
```
A maximum chain uses one vertex of each middle H-antichain, an actual maximum H chain in R from u, and an actual maximum H chain in T to w. All crossings genuinely exist and H is transitive; no chain can use more than one vertex in any middle block. Any ordinary lower cup from u in R to z in T has exactly ONE H comparison crossing directly between R and T, as its last edge: two H edges in a cup are forbidden, and a lower LM slope cannot follow H in an increasing cup. Thus its earlier part is wholly LM in R, and the exact maximum lower cup length is lambda_R(u)+1 for EVERY z in T. LM cap tails from w in T are wholly in T. L-out at u and M-cap tails at w are likewise local.

Consequently the largest spanning rank/polygon values over u in R,w in T are
```
b_span=m+1+S_R+S_T,
chi_span=m+2+P_R+P_T.
```
The ordinary polygon equality uses the exact H-prefix+LM-tail+lower-cup decomposition: opposite strict sides of the common chord ensure the chosen upper/lower paths are disjoint internally. The rank equality uses the actual H+M cap with L-out marker; all terms attain their maxima by local paths and complete cross-H comparisons.

## 2. When every actual critical pair spans R and T

Assume S_R>=1, P_R>=2, S_T>=2 (and automatically P_T>=S_T). Each middle point has a later exterior H neighbor and an earlier exterior H predecessor. Its internal LM cup has length <=2 (otherwise append the exterior H to make four ordinary cup edges), and each within-middle LM cap has length <=2 (its final point has Hin=1 and alpha+Hin<=3). The M cap also <=2, and L-out<=1. These are genuine inherited direction ranks.

For a core pair starting in R and ending in B_i, the H length is h_R(u)+i; the rank maximum is at most i+S_R+2<=m+S_R+2<b_span. The polygon maximum is at most i+P_R+1+2<=m+P_R+3<chi_span. For a core starting in B_i and ending in T, the H length is m+1−i+q_T(w); its rank maximum is at most m+1−i+1+S_T<=m+1+S_T<b_span. Its polygon maximum is at most m+1−i+3+P_T<=m+3+P_T<chi_span. A core from B_i to B_j, i<j, has H length j−i, rank reward at most 3 and polygon reward at most 5, hence maxima at most m+2 and m+4 respectively, strictly below the spanning values. If both endpoints lie in one middle block there is no H edge, so the local maxima are <=3 and <=4. If both endpoints lie in R or both in T, all possible LM tails stay there; the local maxima are bounded by that block's fixed stock size, independent of m. Hence for sufficiently many middle blocks (or whenever these local maxima are separately checked strictly below the spanning values), the actual maxima equal b_span,chi_span, and every critical pair spans R,T.

Because lambda_R>=ell_R and LM_T>=M_T, P_R>=S_R and P_T>=S_T. In the tight case chi=b+2, the exact product equations imply
```
(P_R−S_R)+(P_T−S_T)=1.
```
This is an integer dichotomy: one module has difference one and the other zero. It is not a characterization of arbitrary nonhomogeneous stocks. When chi<b+2, the sum is zero under the same product hypotheses, and there is no polygon-critical obstruction at b+2.

## 3. Exact reward-cover factorization

Under Section 2 in the tight case define R_r={u:h_R(u)+ell_R(u)=S_R}, R_p={u:h_R(u)+lambda_R(u)=P_R}, T_r={w:q_T(w)+M_T(w)=S_T}, T_p={w:q_T(w)+LM_T(w)=P_T}. The actual original critical pair/kinds are EXACTLY the Cartesian products R_r×T_r (rank) and R_p×T_p (polygon). Any fixed maximizing local reward witness in either side can combine with ANY maximizing witness of the corresponding kind in the other side.

For a deletion E, reward-only killing ignores shortening of H chains, as in the preceding short-reward-cover definition. Deleting middle points cannot help these spanning rewards, since every maximizing lower cup crosses directly in one H edge and all its other vertices are in R while every LM/M tail stays in T. If an endpoint survives in each side, its original spanning rank reward is ell_R(u)+M_T(w), and its spanning polygon reward is lambda_R(u)+1+LM_T(w). On a substock retaining those endpoints the same formulas hold even if middle groups become empty (the direct cross-H comparison persists), with updated local rewards. Rewards are nonincreasing under deletion. The H score parts in the root/target lists remain their original fixed annotations, not recalculated.

Let r_r,r_p,r_rp be the minimum local deletion costs in R to kill, respectively, all R_r local rank rewards, all R_p local polygon rewards, or both lists, by deleting a root or lowering its own ell/LM cup value. Define t_r,t_p,t_rp in T analogously using M/LM tails, and allow any prescribed local permitted deletion sets if desired. Then the exact global minimum reward-only cover cost is
```
min(r_rp, t_rp, r_r+t_p, r_p+t_r).
```
Indeed for each kind, if any one of its original roots survives with maximal reward and any one original terminal survives with maximal reward, their pair survives with maximal reward, so that kind has NOT been covered. Hence covering a kind requires covering its entire root side OR its entire terminal side. The four combinations of these two choices give the displayed exhaustive formula; costs on opposite sides add because the physical vertices are disjoint. Conversely any such pair of local covers kills all obligations of the two complete products. This exact formula does not hold for arbitrary nonhomogeneous pair supports (those need the earlier witness hypergraph).

The terminal-cap-two rank-ideal theorem gives t_rp<=6 whenever S_T=P_T=2. Thus the full actual product in this entire parameter region has reward-only cover <=6, without any restriction on the number of active roots or endpoint matching in R. The theorem is not a blanket statement for S_T,P_T larger than two or for P_T−S_T=1.

## 4. Sufficient geometric construction condition (not arbitrary independent module feasibility)

The formula is already valid under the actual cross-H hypotheses. They can also be realized from separate finite strict planar stocks satisfying their local direction caps in a useful scoped manner. Use common rational slope thresholds l<h. Suppose every internal H slope of R exceeds a strict nonempty positive-H slope interval J⊂(h,infinity), and every internal H slope of T is below J (if either block has none, the corresponding restriction is vacuous). Each middle block has no internal H. Place the consecutive block centers at strictly x-increasing points on a strictly concave quadratic graph whose all center secants lie in J; this is possible for any finite number of centers by taking a shallow quadratic over a finite interval and a suitable linear term. Use sufficiently small positive isotropic copies of the specified local stocks, one at each center. All cross comparisons are H; any triple of distinct blocks is a strict cap by the center signs and small perturbation. A triple of two blocks with two points in one block is noncollinear by strict separation of that block's internal comparison slopes from J: internal LM slopes are below J; internal H slopes of R above J; internal H slopes of T below J; middles no H. When all three comparisons are H, its consecutive turn decreases (R internal H then exterior H, or exterior H then T internal H). Strict finite margins ensure a rational positive copy scale can be chosen. The construction has general position and true H-only cup<=1.

Assume also locally R has LM cup<=2, ordinary cup<=3, its actual alpha+Hin<=3, local M cap<=2 and L-cup<=1; T has ordinary cup<=3, LM cap<=2, M cap<=2 and L-cup<=1; each middle has LM cup<=2, LM cap<=2, M cap<=2 and L-cup<=1. The new ordinary cups crossing blocks have only one H comparison, so at most two earlier local LM edges and no later edges; ordinary cup<=3. The new H incoming comparison into every noninitial block leaves alpha+Hin<=3 by its LMcap<=2, while R unchanged. The L and M sector bounds remain local, since no cross comparison has those sectors. The remaining directional rank and convex maximum are the actual product calculations above. Thus this gives genuine all-size homogeneous constructions from such compatible local modules. It does not assert that arbitrary modules can always be affinely repaired to satisfy the strict H-slope interval separation; that is a substantive condition.

## 5. Native controls

The independent replay uses the earlier genuine integer-coordinate plain and hybrid equality H-separated stocks. It verifies every cross comparison as H and each middle block as H-antichain, independently computes the four local score maxima, the true six actual ranks and polygon maximum, and compares the COMPLETE recovered critical pair/kinds to the exact Cartesian products. It independently computes the four local minimum reward-cover combinations via the short-witness branching search and checks equality with the global reward cover on these actual stocks. The plain and hybrid equality examples have S_R=1,P_R=2,S_T=P_T=2. A separate explicit family checks the other difference branch: take R=((0,0),(1,100),(2,150)), T=((0,0),(1,10),(2,9),(3,−1)), fixed l=−5,h=0, and the same six-point M-only middle bank of local slopes in (−5,0). Put their centers on a strictly concave integer graph with cross slopes between 24 and 25 and large common scale, so R's internal H slopes 50,100 are above all cross slopes while T's internal H slopes <=10 are below. Actual scores S_R=P_R=2,S_T=2,P_T=3, b=m+5,chi=m+7; there is exactly one critical root of either kind and reward cover one. Thus both difference branches are independently actualized, not just arithmetic possibilities. No assertion is made that all possible product modules have the same cover cost.

Small six actual stocks; default twelve actual stocks, 684 critical pair/kinds checked, 2792 global witness-branch nodes and 6760 local nodes. All factorization equalities match exactly.
