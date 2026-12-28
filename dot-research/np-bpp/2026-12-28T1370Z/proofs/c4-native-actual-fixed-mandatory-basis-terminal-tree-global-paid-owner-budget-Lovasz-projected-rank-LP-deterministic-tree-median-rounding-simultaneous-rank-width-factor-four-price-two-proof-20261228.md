# Fix the terminal tree, optimize the globally paid owner set, and round every normal cut at once

Companion to the fixed mandatory basis ghost cut theorem (C4, immediately preceding). This resolves its major paid-union limitation **on a supplied terminal tree**. Independent optimal cut witnesses may pay different rows and charge a large union, even when the SAME tree admits one cheap global paid set. A polynomial rational linear program using projected rank Lovasz extensions, followed by an exact tree median rounding, instead finds a globally paid set of price at most twice the hidden comparator and width at most four times its rank width. No good tree or small comparator guaranteed in general. The actual physical odd-chart output follows from the prior exact normal-functional tree gluing theorem. New pure represented-space controls, no raw input or lift.

## 1. Mandatory basis and exact cross-projection rank

As before let owner groups i have subspaces E_i of V over GF(q), V their span, d=dim V, owner prices p_i>=0 rational. Fix any basis B=(b1,...,bd); one distinct ghost terminal per basis vector, no owner price. A supplied subcubic tree T has those ghosts as its labeled leaves. Owners may be placed at ANY vertex of T, or globally paid and omitted. Multiple owners at one vertex are allowed. The original owner objective (exact factors or costs) is not changed by placement.

An edge splits B into S and complement T_B; write V_S=span S and V_T=span T_B, so V=V_S direct sum V_T. Let pi_S,pi_T denote the exact coordinate projections in that basis. For any owner placement, ignore globally paid owners, call I_L,I_R the actual groups placed on each shore. The total retained shore spans are
  U_L = V_S + span E_i (i in I_L) = V_S direct sum span pi_T(E_i) (i in I_L),
  U_R = V_T + span E_i (i in I_R) = V_T direct sum span pi_S(E_i) (i in I_R).
Indeed each projection is obtained by subtracting the basis-shore component already in U_L or U_R. Their sum is V. Therefore the exact retained intersection rank is
  lambda_e = r_e^L(I_L) + r_e^R(I_R),
where r_e^L(J)=rank(span pi_T(E_i): i in J) and r_e^R(J)=rank(span pi_S(E_i): i in J). These are ordinary monotone submodular grouped rank functions on owner IDs (possibly zero on some owner). This identity depends on complete mandatory basis ghosts; no arbitrary paid-cut submodularity inferred.

## 2. Polynomial rational LP for one globally paid set

Introduce u_{iv}>=0 fractional mass of placing owner i at vertex v, and z_i>=0 global payment mass:
  sum_v u_{iv}+z_i=1.
On edge e let x_{ie}=sum_{v in left shore}u_{iv}, y_{ie}=sum_{v in right shore}u_{iv}; x+y=1-z for each owner. These are linear nonnegative variables. If owner is globally paid integrally z=1, it contributes ZERO mass to both shores on every cut. Thus there is one paid price, NOT a sum of per-cut prices.

For nonnegative w in [0,1]^m and an integer submodular rank function r, use its Lovasz extension
  rhat(w)=integral_0^1 r({i:w_i>=s}) ds.
Endpoint tie of measure zero irrelevant. Equivalently sort w in nonincreasing order pi, let J_j prefix, and
  rhat(w)=sum_j w_{pi(j)} [r(J_j)-r(J_{j-1})]
          =max_{orders sigma} sum_j w_{sigma(j)} [r(K_j)-r(K_{j-1})].
For completeness the greedy prefix difference vector has nonnegative entries and obeys sum_{i in A} g_i<=r(A) for every A by diminishing returns (sum over A in prefix order, earlier full prefix contains earlier A). For any other such vector g, sorted summation by parts yields w*g<=the prefix formula. Every order's greedy vector belongs to that polymatroid, proving the max identity. Thus these are convex piecewise-linear functions, exact rational separation by sorting w and Gaussian ranks for prefix projections.

Choose width target t>=0. LP minimizes sum_i p_i z_i subject to the placement simplex constraints and for EVERY edge e
  rhat_e^L(x_e)+rhat_e^R(y_e)<=t.
For explicit linearization introduce two nonnegative epigraph variables per edge, all greedy-order linear inequalities for each, and bound their sum by t. Polynomial dimension O(m|V(T)|), coefficient bits polynomial (rank increments integer <=rank group, placement matrices 0/1, prices rational), exact rational separation as above. Ordinary rational LP with strong separation solves feasibility and optimum in polynomial bit complexity, no numerical oracle or randomized approximation needed. Epigraph variables may be bounded by d. All schema variables bounded; rational solution with polynomial bit lengths exists. Integrality here is NOT asserted.

Any hidden integral placement on THIS T with paid price <=eta and all retained cut ranks <=t gives a feasible LP by setting one u to 1 for retained owners or z=1 for paid and all other values 0. For these quantities Lovasz = actual rank. Therefore LP optimum <=eta. If LP infeasible, such a comparator on supplied T doesn't exist (not an exact NO for actual target).

## 3. Deterministic median rounding, global simultaneous guarantee

For each owner, pay it once if z_i>=1/2. Otherwise its total placement mass s_i=1-z_i>1/2. Root the tree at any vertex. Starting at root, follow the child whose descendant subtree placement mass for i is strictly greater than s_i/2, if such a child exists. At most one does. Stop at the first vertex with no such child. This is the mass median placement (ties stop rather than follow). Tree traversal or subtree sums computes it exactly.

For EVERY oriented downward edge, the median lies in its descendant side iff the owner's fractional mass on that side is strictly >s_i/2. Necessity follows from the edge actually being followed. For sufficiency each ancestor contains that same descendant mass, hence is also strictly above half, and the unique path is followed to it. For the complementary side, the median lies there iff its mass is at least half. Therefore whichever side receives this retained owner, its ORIGINAL unnormalized side mass is >=s_i/2>1/4. This statement holds for every row and edge simultaneously, including root and tie cases. It is not an independent randomized per-edge decision.

Fix edge e. Its actual retained left owners are contained in {i:x_{ie}>=1/4}; by monotonicity their projected rank <=r_e^L({x>=1/4}). For 0<s<=1/4 the threshold set of x contains that set. The Lovasz integral consequently gives r_e^L({x>=1/4})<=4 rhat_e^L(x). Analogous for right. Adding and using the EXACT projection identity proves
  actual lambda_e <=4 [rhat_e^L(x)+rhat_e^R(y)] <=4t
simultaneously on every edge. Each paid owner price p_i <=2 p_i z_i, so the new GLOBAL paid price <=2 sum p_i z_i <=2 eta. No union charge over depths or edges. The entire rounded placement is explicit. Price bound remains true for zero prices.

Tradeoff variant: threshold z_i>=theta for 0<theta<1, same exact median yields paid price <=eta/theta and rank width <=2t/(1-theta). Both rational constants directly verifiable. In particular the fixed tree theorem has no integer scaling of near budget into the width parameter; arbitrary rational prices/t are handled by the LP. It does not supply the tree.

## 4. Actual normal-functional physical solve

Use the prior fixed-basis ghost proof's exact local rank and gluing. The mandatory basis spans full V; recompute every rounded retained W_e by Gaussian. At each internal vertex, all local owner normal spans lie in the sum of its <=3 incident W_e: express each local normal in the basis-shore coordinates and subtract the other shores. At a terminal add its one basis ghost line. Thus local bag rank <=3 max_e dim W_e+1 <=12t+1 (use integer actual rank). The span of bags on any edge shore is the true shore span; functionals agreeing on exact W_e glue to a global one by Gaussian. Exact additive factor DP on at most q^{12t+1} local profiles, polynomial factors, yields global optimal retained objective and actual backfill. For d<=1 enumerate directly; no tree required.

For physical B2, use true affine GF2 odd chart: each physical row's indicator of count3 depends on a span E_i of rank <=2, including true offsets. Use one actual row per owner or exact same-span owner groups, prices p_i=m_i actual number of physical rows represented, no duplicated ownership. An exact target is feasible for retained rows under ANY placement. If the exact retained system is feasible, reconstruct a full actual odd word whose count-three count Q3<=R=sum of paid physical owner counts. All original rows checked. In a cubic square inventory W=N/3+2Q3/3. Delete arbitrary W-floor(N/3) selected bits to obtain legal D<=2Q3+(N mod 3). With hidden supplied-tree width t and global price eta, this gives R<=2eta and D<=4eta+(N mod3) on YES, actual verified. Thus if this measured/hidden comparator ensures D below the promise gap, solve the fixed-gap promise on that class in poly(input)*2^{O(t)}. Infeasible retained exact constraints certify exact NO; if no near witness and comparator not guaranteed, UNKNOWN. Using nonphysical prices affects only price bound, not physical R; compute true R separately. No generic low t, eta or good terminal tree.

The earlier individual-cut SFM ghost method acquires an integer-width terminal tree efficiently given its own measured parameter. Its returned tree can be treated as a candidate for THIS stronger LP, but a small maximum of the per-cut minimum scores does NOT prove a globally cheap LP. Conversely a hidden paid normal-span tree plus placement of all basis ghosts at retained owner leaves gives a suitable terminal tree comparator, but still must acquire it. The new theorem fixes global payment on a given tree, not simultaneous unknown-tree acquisition.

## 5. Strict pure caterpillar control: why global paid LP differs from individually optimal cuts

Take V=GF2^d, d>=7, mandatory coordinate B. One soft rank-one group g=span(e1+...+ed), price3, and d-1 soft lines l_i=span(e_i+e_{i+1}), price1 each. Use a rooted caterpillar terminal tree whose nontrivial non-singleton downward cuts are prefixes {e1,...,ek}, k=2,...,d-1. All terminal cuts otherwise singleton; prefix k=d-1 has singleton complementary shore. Take previous individual-cut rank multiplier a=2.

For an internal prefix k=2,...,d-2, exactly g and l_k cross the basis partition. Their projections on EACH shore are independent (all-ones on >=2 coordinates vs one coordinate). If both kept, their contributions to r^L+r^R are >=2 regardless of placement; this is attained by assigning noncrossing groups wholly to their own side. Paying l_k only gives rank1, score 2+1=3; keeping both minimum score4; paying g only score2+3=5; paying both score4. Paying another positive-price group cannot reduce the two required projected directions and only adds cost. So every cut minimizer pays exactly l_k, independent of tie-breaking. Union of these individual cut payments has price d-3. For singleton cuts (including prefix k=d-1), putting all straddlers on the opposite shore has exact projected rank1 and no payment; score2. Paying to get rank0 requires at least paying g price3, so minimum score2 and no payment. Thus the old canonical min-cut union price is exactly d-3, unbounded despite the following constant comparator.

Globally pay only g, price3. Place every l_i at an INTERNAL vertex on the unique path joining its adjacent leaves (the least common ancestor is one). Any cut separating neither pair member keeps its path entirely on their side, so no wrong-shore projection; for an internal prefix only one l_i straddles and contributes rank1. On a singleton cut all straddling l_i are placed opposite the leaf, their projections onto its coordinate line jointly rank1. This is an integral comparator of true retained width1.

In fact the new global LP with t=1 has OPTIMUM EXACTLY 3 for d>=7. At each internal prefix, on either shore the two straddling projected lines g and l_k are independent. The rank Lovasz threshold integral of a set with these independent lines is at least the sum of their respective fractional placement masses. The width constraint thus implies
  2-z_g-z_{l_k}<=1, or z_g+z_{l_k}>=1.
Sum over d-3 internal prefixes: objective >=3 z_g+(d-3)(1-z_g), minimized uniquely in z_g at 1 since d-3>3. Our integral comparator attains price3. All other positive-price z vanish at optimum, and rounding pays precisely g, price3, width <=4 (the exhibited integral comparator itself width1; a rounded arbitrary optimal fractional placement need not be that comparator). Thus individual-cut min union pays linearly many distinct groups on the SAME fixed tree, while LP's globally paid owner set is optimal constant. Pure represented subspaces; not an actual physical carrier or solver superiority claim (the full retained width with g may also be small).

## 6. Integer rounding caution and replay

One cannot evade the integer width scaling needed by the earlier branchwidth oracle through rounding its values upward. Take six mandatory independent coordinates, three disjoint soft rank-one lines e1+e2,e3+e4,e5+e6, prices 1,8,8 and rank multiplier a=10. Different pairs decompose directly, each straddling pair optimally pays its price (<10), every unstraddled pair costs zero. For S={e1,e3}, U={e1,e5}, the exact per-cut scores of S,U,S cap U,S cup U are 9,9,1,17. Ceil(F/a) is 1,1,1,2, violating submodularity. The new supplied-tree LP avoids that operation entirely.

Companion `c4-synthetic-fixed-terminal-tree-global-paid-rank-Lovasz-median-fractional-rounding-caterpillar-independent-cut-union-obstruction-replay-20261228.js`: three pure caterpillar dimensions 7,9,12, exact enumeration of ALL ternary assignments of crossing lines at every cut (uncrossed lines can be assigned wholly to their own shore without increasing rank/payment), all minimal paid sets checked. Certifies analytic global LP lower bound and exhibited exact comparator; full LP solver itself not reimplemented. Also two fixed independent fractional placement controls (denominator20), all edges verify threshold membership and actual rank <=4 times exact numerator of each Lovasz term; payment and actual profile checks. No actual inventory, no retuned stock.

{
  "controls": [
    {
      "d": 7,
      "evals": 198,
      "prefix": 4,
      "singleton": 8,
      "independentPaidCount": 4,
      "independentPaidPrice": 4,
      "globalLP": 3,
      "medianPaidPrice": 3,
      "globalWidth": 1
    },
    {
      "d": 9,
      "evals": 270,
      "prefix": 6,
      "singleton": 10,
      "independentPaidCount": 6,
      "independentPaidPrice": 6,
      "globalLP": 3,
      "medianPaidPrice": 3,
      "globalWidth": 1
    },
    {
      "d": 12,
      "evals": 378,
      "prefix": 9,
      "singleton": 13,
      "independentPaidCount": 9,
      "independentPaidPrice": 9,
      "globalLP": 3,
      "medianPaidPrice": 3,
      "globalWidth": 1
    }
  ],
  "frac": [
    {
      "d": 4,
      "D": 20,
      "paid": [
        1,
        2
      ],
      "actualPaid": 3,
      "budgetNumer": 86,
      "maxFractionalWidthNumer": 40,
      "maxRoundedWidth": 3,
      "checks": 36
    },
    {
      "d": 5,
      "D": 20,
      "paid": [
        1,
        6
      ],
      "actualPaid": 2,
      "budgetNumer": 81,
      "maxFractionalWidthNumer": 41,
      "maxRoundedWidth": 4,
      "checks": 56
    }
  ],
  "ceil": {
    "a": 10,
    "p": [
      1,
      8,
      8
    ],
    "exact": [
      9,
      9,
      1,
      17
    ],
    "ceil": [
      1,
      1,
      1,
      2
    ]
  }
}
