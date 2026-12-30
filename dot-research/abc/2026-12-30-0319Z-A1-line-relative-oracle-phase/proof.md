# A1. Exact one-dimensional threshold for the hidden-query relative-distance oracle

## Model and relation to chapter 15

Let P be a finite one-dimensional stock, covering a bounded convex interval Omega to distance h>0, with pair separation at least a h, where 0<a<=1. A hidden query q belongs to Omega. Known site geometry is exact. A relative call at a site returns any scalar S satisfying |S-r|<=epsilon r for its true distance r; the errors may depend on history. Exact calls return true scalar distances. The nearest-site tie rule is fixed and known. We ask for the worst-case hard cap on the number of exact calls for zero-error nearest-site retrieval, allowing unlimited relative calls. Unlike the logarithmic-noisy-call hierarchy, this question permits reading every site once relatively; no bound on number of relative calls is claimed. Chapter 15, theorem oracle-break in paper/geometric-transversals/chapters/15-noise.tex, stated the h-separated 1D cap one for 0<epsilon<=1/100. The threshold is actually exact throughout the domain.

## Theorem

For epsilon=0 the cap is zero. For 0<epsilon<1, the cap is one in precisely these regimes:
- 0<a<=1/2 and epsilon<a;
- 1/2<a<=1 and epsilon<=1/2.

In all remaining regimes the cap is two. In particular with actual h separation (a=1), epsilon=1/2 remains on the one-call side, and epsilon>1/2 requires two in the worst case. The result is about a worst-case cap over stocks and histories satisfying the assumptions, not every particular stock.

## Upper bound and the closed half-error endpoint

Scale h to 1. A singleton needs no calls. For n>=2, one relative read at every site defines the compatible query set
```
C={q in Omega : |q-p_i| in [S_i/(1+epsilon), S_i/(1-epsilon)] for all i}.
```
It is a finite union of closed intervals (possibly singleton components). The actual q belongs to it. Write rho=(1+epsilon)/(1-epsilon). Two distinct compatible queries must, at each site, have positive distances in ratio at most rho, or both zero. We will find an extreme site such that any two compatible queries agreeing on its exact distance have the same preferred nearest-site label. One exact call there then suffices.

At the left endpoint p_0 of P, such a pair must be p_0-r, p_0+r for r>0. Its left query has p_0 as unique nearest site and is distance r from it, so r<=1 by coverage. Let d be the gap to the next site; d>=a. If the two queries have different nearest labels, necessarily r>=d/2. At that next site their distances are d+r and |d-r|. At r=d compatibility is impossible (zero versus positive). If d/2<=r<d the ratio is at least 3, with equality just at r=d/2. If d<r<=1, the ratio is
```
(r+d)/(r-d) >= (1+d)/(1-d) >= (1+a)/(1-a),
```
where this branch is available only for d<1. The same argument holds with reflected orientation at the right endpoint. Hence for epsilon<min(a,1/2) no extreme-site ambiguity can change the label at all. This proves the first open regimes.

Now epsilon=1/2 and a>1/2, so rho=3. The second branch is still impossible. The only remaining ambiguity at either endpoint is a midpoint tie with its adjacent site, r=d/2. If n=2, choose the endpoint preferred by the fixed tie rule at the unique midpoint; its two reflected queries never differ in the required label. If n>=3, let D be the distance between the two extremes, and d_L,d_R their respective neighboring gaps. Suppose both endpoints are potentially ambiguous under the same relative transcript. Normalize left to 0 and right to D. Then C contains -d_L/2,d_L/2 and D-d_R/2,D+d_R/2. Comparing the left site's distances at -d_L/2 and D+d_R/2, and the right site's at D+d_R/2 and -d_L/2, yields
```
2D+d_R <= 3d_L,    2D+d_L <= 3d_R.
```
Summing gives 2D<=d_L+d_R, impossible because D>=d_L+d_R>0. Thus at least one endpoint is unambiguous for the nearest label. It can be identified using C: reflect its intervals across the endpoint, intersect, and test the radii for label-changing reflections (here only one midpoint radius). This proves the closed epsilon=1/2 case without assuming all queries are tie-free. For rho below 3 no tie ambiguity was possible.

In every regime two exact calls always suffice at distinct sites: subtract their squared distances to solve uniquely for q on the line. At epsilon=0 the relative reads already give exact distances. For every epsilon>0 there is no universally zero-call method: two sites 0,1 with h=1, queries 1/2±epsilon/4 in [0,1] have opposite unique nearest sites yet admit the same relative replies for both sites. Relative responses may be held fixed for every adaptive call.

## Sharp lower bound for the two-call regimes

Again h=1. Use two sites 0,d and region [-1,d+1], with d<=1 and d>=a. Pick r>d/2, r<=1, r!=d, and the four queries
```
-r, r, d-r, d+r.
```
All lie in the region, which is covered to distance one and meets the prescribed separation. There is a common relative transcript for all four queries exactly when the largest and smallest of the positive distances {r, d+r, |d-r|} have ratio at most rho. At either probed site, the two queries reflected around it give the exact same distance r but have distinct unique nearest sites. Therefore no algorithm using at most one exact call can distinguish all four, even with unlimited adaptively chosen relative reads (give the fixed common replies). This also excludes randomized zero-error algorithms with hard cap one: on the finite four-element test bank, probability-one correctness would imply a common full-measure set of random seeds succeeding for all four, impossible.

For 0<a<=1/2 and epsilon>=a, take d=a, r=1. The ratio is (1+a)/(1-a)<=rho, including equality epsilon=a. All winners are unique, even at a=1/2. This proves the first two-call regime. For 1/2<a<=1 and epsilon>1/2, take d=1 and any r in (1/2,epsilon], e.g. r=(1/2+epsilon)/2. The ratio is (1+r)/(1-r)<=rho. This proves the second. The coverage and separation are unchanged and every exact ambiguity still gives two unique winners. Notice why the endpoint behavior differs: the distant-reflection case r>d has its hard example with strict nearest labels at equality; the near-reflection threshold r=d/2 gives only a tie at equality and can be resolved by choosing the appropriate endpoint.

## Exact controls

The replay computes C by closed rational interval intersections, then tests endpoint-reflection ambiguity directly with the fixed tie ranks. It covers 15 upper regimes using 5,016 compatible relative transcripts on two-to-five-site stocks, with shuffled deterministic tie orders and varying distances/gaps, including 96 deliberately constructed midpoint-reflection transcript cases at the closed epsilon=1/2 threshold. There were 46 cases with one ambiguous endpoint, none with both. The compatibility sets had up to two interval components. It also checks ten four-query hard controls, including epsilon=a at a=1/2, epsilon just above 1/2 at a=1, and a=epsilon=2^-128, with all common relative compatibility inequalities, exact paired-distance equality and different unique winners. Four additional two-query zero-call lower controls include epsilon=2^-128. These are exact BigInt arithmetic controls; the full theorem is analytical, not a numerical phase claim.

Files: A1-line-relative-oracle-exact-threshold-replay.js, A1-line-relative-oracle-exact-threshold-data.json. Run under Node and compare parsed JSON.
