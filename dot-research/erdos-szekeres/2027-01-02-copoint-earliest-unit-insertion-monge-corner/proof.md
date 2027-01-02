# Strict earliest-unit insertion from the top Monge support corner

This is a proved positive local compensation theorem for the exact shifted-height formula of the preceding packet. General weighted preservation of all old volume was refuted there; the theorem here gives a sharp-scope usable lower bound, including all unit roots.

## Weighted support representation

Use old macro B, stage orders and role0 suffix/prefix longest-chain table L_0(A,C). Allow arbitrary nonnegative role0 weights, and fixed nonnegative integer role1/2 weights. Extend the row/column boundary by L_0(n,C)=0 and L_0(A,-1)=0. Let

  lambda_(a,c) = L_0(a,c)-L_0(a+1,c)-L_0(a,c-1)+L_0(a+1,c-1).

These numbers are nonnegative. For a self-contained verification, use the planar monotone grid DAG of the two stage permutations, with horizontal/vertical moves of weight 0 and a match diagonal of weight equal to its ground root's role0 width. L_0(A,C) is the longest path from (A,0) to (n,C+1). Two optimal paths with start rows A<A' and end columns C<C' meet by boundary interlacing of their endpoints; diagonal moves are parallel and cannot cross without a vertex. Swapping tails produces two crossed-endpoint paths of unchanged total weight. This gives L_0(A,C)+L_0(A',C')<=L_0(A,C')+L_0(A',C), hence the displayed mixed difference is nonnegative. The argument works for arbitrary real nonnegative weights. Telescoping gives exactly

  L_0(A,C)=sum_{a>=A,c<=C} lambda_(a,c).
  M=L_0(0,n-1)=sum lambda.

This is the weighted version of the known semi-local LCS Monge support mechanism (earlier sparse oracle; cf. Tiskin, arXiv:0707.3619), applied here to a new geometric local insertion estimate.

Assume M>0. Let
  A* = min{a: some lambda_(a,c)>0},
  C* = max{c: some lambda_(a,c)>0},
  rho = min( sum_c lambda_(A*,c), sum_a lambda_(a,C*) ).

Then rho>0. To achieve the full role0 chain width M, the threshold rectangle must contain *all* positive support atoms, so L_0(A,C)=M iff A<=A* and C>=C*. For thresholds with A>A*, the loss is at least the whole first extreme row mass. For C<C*, the loss is at least the whole last extreme column mass.

## Exact local positive lower bound

Insert a new root p which is strictly first in stage0, strictly last in stage1, and lies in an arbitrary middle stage2 gap b of B. Give p widths (w,u,v), u,v positive integers. Let H be the old positive pair-cell height table, G_b the old fixed-gap table including zero pair coordinates, and Delta_b the shifted-maximum gain defined in the preceding exact formula.

Put
  P_b = L_1(C*,b-1) for b>0, or 0 at b=0;
  Q_b = L_2(b,A*) for b<n, or 0 at b=n.

These are precisely the largest role1/role2 capacities jointly compatible with a full-M role0 chain at the fixed gap. Indeed the full-M condition requires C>=C*, A<=A*, and the best permissive partner thresholds are C*,A*. Choosing both partner chains independently at the gap and an M-chain in that threshold rectangle is valid.

Consider the u*v pair cells

  P_b < j <= P_b+u,
  Q_b < k <= Q_b+v.

At every such cell, G_b((j-u)_+,(k-v)_+)=M, because both reduced partner requirements are at most P_b,Q_b.

On the other hand the old height H(j,k) is at most M-rho. In any old compatible witness choose a shared stage2 cut at one old root index t. If t<b, a role1 requirement j>P_b cannot be achieved with C>=C*, since L_1(C*,t)<=L_1(C*,b-1)=P_b. Thus its role0 threshold C is <C*, and loses at least the entire extreme column mass. If t>=b, the role2 requirement k>Q_b cannot be achieved with A<=A*, since L_2(t,A*)<=L_2(b,A*)=Q_b. Thus A>A*, losing at least the extreme row mass. If the cell had no positive witness, H=0 also satisfies the bound. A shared cut at an old root always exists for nonempty positive partners; equal labels are allowed, and b is a strict inserted-label gap, so the two cases exhaust all old cuts including b=0,n.

Therefore each indicated cell gains at least rho in the shifted maximum, proving the quantitative theorem

  Delta_b(u,v) >= rho*u*v.

Combining with the already proved exact full volume change gives

  Vol D(B+p)-Vol D(B) >= u*v*[rho + max(0,w-M)].              (1)

In particular if w<=rho, the old full volume increases by at least the new product wuv. If all old role0 widths are integers, the nonzero support row/column masses are positive integers and hence rho>=1. Thus **every earliest antipodal root of role0 width 1 pays its own full product, for arbitrary positive integer other widths u,v and arbitrary old integer box macro B.** In the genuinely unit-root setting, its insertion strictly increases the direct positive count by at least 1. If B has M=0, all old positive bodies have zero volume and the new own box supplies wuv directly, so the unit insertion conclusion also holds.

This is deliberately narrower than the disproved all-w insertion claim. The old six-root weighted counter with w=M=4, Delta=3 is consistent. The estimate captures usable top-depth margin rather than assuming the shift gains at every height.

## Consequences for unit macro peeling

Cyclically relabeling stages gives the same theorem for any role r. A unit root that is first in stage r and last in stage r+1 can always be removed and subsequently restored with a strict increment of at least 1 in the direct positive count. Therefore any unit stock admitting a full recursive removal order by such roots satisfies N<=|D^+| by induction. This may be combined with another independently proved terminal substock bound. The theorem does not establish such a removal order for every stock.

In a minimum-size unit counter to N<=|D^+|, no root can simultaneously be first in any stage and last in the next cyclic stage: deleting it and invoking strict increment would retain a smaller counter. More generally no deletion can reduce the body cardinality at all, as established earlier. The new condition is a geometric sufficient rule for unavoidable increase, not a complete characterization of plateau stocks.

## Exact finite controls

The companion deterministic checker tests 1,600 true additive stocks n=1..16 with arbitrary independent integer role widths. It computes all weighted Monge mixed differences and extreme row/column masses. Across every middle gap and three (u,v) choices, 45,600 gap cases and 167,200 individual shifted-corner cells satisfy G=M and H<=M-rho exactly; it reconstructs 6,913 nonzero support atoms. The lower bound is tight in some controls (minimum slack 0). It independently constructs actual earliest-root integer coordinates and checks direct old/new volume for 1,320 cases with w=1. These are controls of the proved theorem, not its justification.
