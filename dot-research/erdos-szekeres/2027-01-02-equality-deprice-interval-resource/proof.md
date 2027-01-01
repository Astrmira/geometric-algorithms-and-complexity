# Exact price-decrement interval resource and Hall certificate on an equality table

Scope: Fix an actual GP stock Q on which the weighted path-dual inequality is known for **all nonnegative integer prices**. In particular this holds for every proper stock under a hypothetical smallest-stock violation argument (not assumed universally). Let its given integer prices t_i>=0 form an equality table: S=sum_i w_i=D+1, where w_i=2^(-t_i) and D=D(Q,t). Use n labels with **zero-based x index i**. The following structures are exact. They do not prove unrestricted ES or universal equality saturation.

## Tight positive labels and intervals

Every positive-price label lies on some optimal path: if it did not, reducing its price by one would leave the integer maximum D unchanged (all paths selecting it had net at most D-1) while increasing S, violating the assumed valid inequality on this stock.

Define canonical prefix E_i, F_i=D+t_i-E_i and connector slack

    sigma_ij=E_j-E_i+t_i-H_ij+1 >=0  (i<j),
    sigma_source(i)=E_i-u_i >=0,
    sigma_sink(i)=D-E_i+t_i-v_i >=0.

A paid path has net D minus its total slack (by telescoping). For positive labels the tight path property gives F_i precisely the canonical maximal suffix score with u_i and t_i omitted; E_i is already the analogous prefix score. Both obey E_i<=i, F_i<=n-1-i for such labels: all rank witnesses in these partial paths have disjoint x intervals, raw prefix/suffix length at most their available stock-point counts, and nonnegative costs only lower scores. E_i<=i also for zero-price labels even if not tight.

Put L=n-1-D=sum_i(1-w_i), a nonnegative integer. Define a_i=i-E_i and a half-open integral interval

    I_i=[a_i,a_i+t_i).

For positive labels, a_i>=0 and
a_i+t_i=i-E_i+t_i = i+F_i-D <=L.
Thus every nonempty interval lies within [0,L]. Zero-price labels have length-zero intervals, which may have their coordinate a_i outside [0,L]; they will still be retained in the proof below. Adjacent labels have H_{i,i+1}=2, so a_{i+1}<=a_i+t_i. Also a_0=0, and a_{n-1}+t_{n-1}>=L by the sink slack (v_last=0). Consequently all unit layers 0,...,L-1 are covered by at least one positive interval: traverse the intervals in x order with intermediate jumps, every jump nonforward by the neighbor inequality, so to travel from zero to at least L one must cross each layer along a positive interval. This coverage is a weak structural constraint, not a weighted layer equality.

## Any subset of layers gives a controlled simultaneous cost reduction

For an arbitrary subset R of unit layers {0,...,L-1}, define integer prices

    t'_i=t_i - |I_i intersect R|,

where intersection cardinality means layers indexed by integer left endpoints. Then

    D(Q,t') <= D+|R|.                                    (1)

Proof. Fix any nonempty old path J in x order, with all its labels (including any zero-price labels). Traverse the real line along each interval I_i from its left endpoint a_i to its right endpoint e_i=a_i+t_i, then jump to the next selected label's a_j. An interval of length zero is just a stationary visit, so this traversal works for those labels even outside [0,L]. Each backward jump length is (e_i-a_j)_+. Since

    sigma_ij=(j-i-H_ij+1)+(e_i-a_j),

and j-i-H_ij+1>=0 (two endpoint chains use internally disjoint stock points in their shared x interval), the backward length is <=sigma_ij. For each layer r use crossing of its midpoint r+1/2. The signed number of all crossings through this midpoint is 1, 0, or -1 (indicator of final point to its right minus initial point to its right). Every interval move is forward or stationary; intermediate jumps may be either direction. Thus the number of interval crossings of this layer is at most one plus the number of backward jumps crossing it (forward jumps can only reduce the allowed count). Sum over r in R. Each backward jump crosses at most its integer length many chosen midpoints, hence total interval crossings <=|R|+sum_connector sigma. The total price decrease along J is exactly this number. Its old net score is D-(sum_connector sigma + source/sink slack); therefore its new net score is at most D+|R|. Empty path remains zero. This proves (1), with no assumption that all visited labels are positive or tight.

By the assumed weighted inequality for the *new* prices and S=D+1, every R satisfies the interval resource inequality

    G(R):=sum_i w_i(2^(|I_i intersect R|)-1) <= |R|.      (2)

At the full set R all prices drop to zero, the new weighted mass is n and D(Q,0)=n-1 because the full path attains the raw universal upper bound. Directly G(full)=sum_i(1-w_i)=L. The entire family of inequalities is therefore saturated globally. Singleton R gives at most one mass of active intervals per layer; for binary prices (every positive interval length one) G is additive, and full equality forces **every** layer's mass exactly one.

### Atomic Hall interpretation

For every positive label i, make one atom of weight w_i for every nonempty subset A of its t_i layers. Its allowed recipients are exactly the layers in A. For R, total weight of atoms wholly contained in R is exactly G(R). Thus (2) is equivalent to existence of a fractional assignment of these atoms to their allowed layers, each layer capacity one. Indeed any subset of atoms has neighbor set R containing all their supports, so their total weight <=G(R)<=|R|, the precise fractional Hall/mincut conditions. Conversely restrict any such assignment to atoms contained in R. Total atom mass L equals total capacity, so all layer loads are one. Multiplying capacities by 2^T (T=max t_i) makes all masses integral; a finite integral maxflow gives an exact assignment of dyadic micro-units. This does not require assigning each unsplit atom to a single layer; fractional splitting is allowed.

## Tight antichains (conditional exact box)

At equality under the same stock-validity assumption, take any probability cap vector x in [0,1/2]^n with x_i in [w_i/2,w_i] for positive-price labels and x_i=1/2 for zero-price labels. Then h(x_i)=w_i+t_i x_i, by the dyadic linear pieces of main path_dual.md (also for t=0 at x=1/2). The already established equivalence between weighted validity on this stock and path-dual probability bound gives a distribution with selected marginals p_i<=x_i and expected raw L>=sum h(x_i)-1=D+sum t_i x_i. On every path L-sum selected price<=D; hence expectation is also <=D+sum t_i p_i<=D+sum t_i x_i. Equality throughout forces support on the optimal paths, and exactly p_i=x_i for all positive labels. Thus the whole independent box of positive marginals is achievable on the tight path DAG while zero labels have cap 1/2. In particular choosing x_i=w_i gives every antichain of positive labels in zero-slack reachability weight <=1. This is an upper bound, not a proof there exists antichain of weight one.

Conversely if a positive antichain has mass exactly one, lowering each of its prices by one gives a new equality table at D+1. Indeed no zero-slack path connects two antichain labels, so consecutive visits to m selected antichain labels require at least m-1 positive connector slack, and any path's net rises by at most one. The known stock-validity and mass gain one force new D=D+1. This suffices to recurse on prices *if such an antichain exists*, but existence in general equality tables is open in this packet. The binary insertion-saturation theorem uses a different incomparable-pair argument and a special 5-point endpoint base.

## Actual example: singleton layer exactness does not persist beyond binary prices

Take eight true integer planar GP points

    (0,0),(1,4),(2,5),(3,5),(4,32),(5,32),(6,33),(7,256)

and all prices t_i=2. They are the high-slope chain of four groups of sizes 1,3,3,1 (the middle groups respectively strict cap/cup). Canonical E=(0,1,1,1,2,2,2,3), F=(3,2,2,2,1,1,1,0), equal to the true u,v vectors. The actual D=1, S=8/4=2, so equality. Validity of the weighted inequality on this stock follows here for every price vector with max<=4 by the known result; alternatively all inequalities (2) for this particular table are independently checked directly, so the example requires no assumption on general validity for the stock.

There are six layers. The intervals are

    [0,2),[0,2),[1,3),[2,4),[2,4),[3,5),[4,6),[4,6).

Their singleton masses are respectively 1/2,3/4,3/4,3/4,3/4,1/2; every layer is strictly below one. All 64 possible layer subsets satisfy (2), with full G=6; the tight subset masks in binary numbering r=0 as least significant bit are {0,12,14,15,28,30,31,60,62,63}. Therefore the interval resource and Hall equality alone cannot imply some singleton layer saturation for general prices, even on real GP equality stock. Nevertheless the actual zero-slack reachability poset has a weight-one antichain {0,1,2,4}, not captured by any single layer. This distinction is essential: the example refutes a layer-only proof, not the general antichain idea.

## Exact controls

The independent verifier computes actual ranks, prefix/suffix conditions, interval bounds and nonforward adjacent jumps, all layer subsets up to the specified finite bank sizes, deprice maximum on all old labels, and exact Hall assignment of atom micro-units. It tests the stated actual example and tight subset masks. For additional equality-bank controls only the resulting in-range prices (all at most four) are used; the theorem itself assumes validity for the prices actually changed. No finite computations replace the signed-crossing or Hall proof.
