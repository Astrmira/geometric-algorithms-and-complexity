# Exact local color-capacity region from weighted marked-interval pressure, plus inhomogeneous homogenization

## Result

This is a general theorem for independent marked Poisson interval families on one scalar index, extending the previous three-mark LP counterexample. It supplies the correct local convex capacity object rather than the insufficient subset-packing rates. It is an abstract interval theorem, not an assertion that these local capacities alone suffice for simultaneous transverse conic shape families.

Fix a finite color set [k]. For every nonempty S subset of [k], let an independent homogeneous Poisson process of open intervals of mark S have intensity

    (4/3) w_S ell³ dv d ell, ell>0, w_S>=0,

where v is start, ell is length; at least one intensity may be positive. A point has one color; it can hit an interval only strictly inside it and if its color belongs to the interval's allowable set S. On [0,L] require coverage of all intervals wholly contained in this block. For nonnegative weights a=(a_1,...,a_k), let C_L(w,a) be the minimum sum of costs a_j of the selected colored points.

1. There is a deterministic weighted pressure P_w(a) such that C_L(w,a)/L converges to it in probability and in all fixed positive moment powers. For every fixed B>0,

    P_(w,B)(a) := E C_B(w,a)/B <= P_w(a)
         <= P_(w,B)(a) + (sum_j a_j)/B.                       (1)

Consequently the limit is jointly continuous in the finite intensity vector w and nonnegative a, including zero coordinates; it is nondecreasing in each w_S and a_j, positively homogeneous and concave in a, and

    P_(c w)(a) = c^(1/5) P_w(a) for c>=0.                    (2)

2. Say x in R_+^k is an achievable upper color-rate vector if, for every eps>0, the probability that there exists a true colored cover with at most (x_j+eps)L points of each color j tends to one. Then the ENTIRE achievable region is exactly the closed convex upward set

    K(w) = {x>=0 : a dot x >= P_w(a) for EVERY a>=0}.          (3)

This is a necessity AND sufficiency theorem: no hidden local tradeoff remains after all weighted true pressures. It contrasts with the strictly insufficient LP obtained using all uncolored packing rates of mark subsets. Weighted pressure encodes those constraints and additional local conflicts such as the exclusive-gap flexible obstruction.

3. Inhomogeneous version: on a compact interval domain J take independent marked Poisson interval processes of physical start s, length ell with intensity

    (4/3) h^(-5) w_S(s) ell³ ds d ell,

where the w_S are continuous nonnegative on J, h->0. Demand all marked intervals wholly contained in J, with point of color j at s costing a_j(s) continuous nonnegative. Let C_h be the infimum of weighted colored cover costs (a minimum need not be attained for variable weights on open intervals). Then

    h C_h -> integral_J P_(w(s))(a(s)) ds                   (4)

in probability and in every fixed positive moment power. Local finite-color pressure thus homogenizes exactly along one foliation. This is a convenient calibrated microscopic ingredient for a future transport across transverse shape-index maps, but no such global coupling theorem is claimed here.

## 1. Finite covers, exact block inequalities, and weighted pressure

On a finite block the number N of wholly contained intervals is finite a.s., Poisson with mean B⁵/15 times the sum of its intensity parameters. An ordinary finite colored cover always exists (use one allowed-colored point per interval). Every cover can delete unused or redundant points until inclusion-minimal. Each remaining point has a witness interval served by that point and no other; these witnesses are distinct among the points, so count <=N. Consequently minimum weighted cost under nonnegative a is attained by a cover with <=N points, even if some colors cost zero.

For formal finiteness and measurability, sort all interval endpoints and use the elementary open cells between consecutive distinct endpoints. Any finite chosen point useful for at least one demanded open interval can be moved to a cell midpoint preserving membership in every previously hit interval (if on an endpoint, strict membership in all hit intervals allows a sufficiently small move on either side first). Thus finitely many candidate pairs of elementary cell and color suffice. No duplicate of one candidate is necessary. The smallest weighted cost over a finite bank of subsets is attained and measurable in the finite interval configuration. The same applies to its possible finite color-count vectors. This also handles endpoint coincidences; random continuous endpoint coordinates coincide with probability zero.

Partition [0,L] into full blocks length B plus a remainder. The wholly contained interval processes in these blocks are independent restrictions of the original Poisson process, identically distributed in full blocks. Points for one contained interval cannot serve a contained open interval in another block. For any nonnegative a this gives the lower

    sum full blocks C_B^(j)(w,a) <= C_L(w,a).

For the upper combine optimum covers inside all blocks and remainder, and put one point of EVERY color at each block cut. Every crossing interval contains at least one such cut in its open interior (deterministic cut endpoints have probability zero; indeed intervals not wholly contained must straddle some cut strictly). Hence

    C_L(w,a) <= sum full blocks C_B^(j)(w,a)
                 + C_remainder(w,a) + (#cuts) sum_j a_j.

This is a deterministic inequality on the interval configurations, not an independence approximation for crossing intervals. The remainder cost is bounded by max(a_j) times a Poisson variable with mean bounded for fixed B. Taking expectations and dividing by L gives liminf and limsup within the interval in (1) for every B. B arbitrarily large proves equality of liminf/limsup, defining P_w(a). The same block inequalities, iid block average LLN and large fixed B imply convergence in probability to P_w(a). Uniform integrability of arbitrary fixed normalized moment powers follows using B=1 upper and finite moments of unit-block counts (Minkowski for a higher moment>=1); thus all moments in part 1.

The function is nondecreasing in each intensity parameter by thinning coupling and nonnegative cover costs, and nondecreasing in weights. At finite block, minimum cost is an infimum of linear functions of a, hence concave and positively homogeneous in nonnegative weights; limits preserve these properties.

For joint continuity, fix B. Changing a to a' changes an optimum cost by at most N ||a-a'||_infty because either optimum may be chosen with <=N points. Couple different intensity vectors w,w' using the coordinatewise minimum shared process plus independent added intervals for each difference. Adding one interval can increase weighted optimum by at most max_j a_j (put one allowed-color point), never decrease it. Thus the change in expectation (fixed a) is bounded by max(a_j) (B⁵/15) sum_S |w_S-w'_S|. These bounds prove joint continuity of P_(w,B) in all nonnegative parameters, including zeros, on finite-dimensional compact sets. By (1) convergence P_(w,B)->P_w as B->infinity is uniform on compact sets (even all w for bounded a), so P_w(a) is jointly continuous. This avoids assuming a positive lower bound on any color weight.

For c>0, rescale coordinates (start,length) by factor c^(1/5). The Jacobian times the cubic length factor changes c w_S to w_S exactly. Hence C_L(cw,a) is distributed as C_(c^(1/5)L)(w,a); cost weights unchanged. Dividing by L yields (2); c=0 trivial.

## 2. Finite-block expected randomized count polytopes

For a realized finite interval block W, let V(W) be the finite set of color-count vectors in N^k of covers using at most its number N of intervals worth of selected colored points from the elementary cell candidates. Every cover count vector dominates some element of V(W) componentwise by deleting redundancy and shifting useful points without changing their colors (duplicate candidates may be deleted). The set is nonempty even if the block is empty (then vector zero). It is a finite combinatorial, measurable function of the random interval configuration, by the endpoint-cell construction above.

The possible exact finite sets V(W) form a countable family of states V_r because all are finite subsets of N^k. Let p_r be the probabilities of those states for a block of length B, and let M_r=max_(v in V_r) ||v||_1; whenever W is in state r, M_r<=N(W), so sum_r p_r M_r<=E N(W)<infinity. Define

    H_B(w) = { (1/B) sum_r p_r v_r :
                        v_r in conv(V_r) for each r }.

This is exactly the set of expected block-normalized color-count vectors achievable by selecting a randomized finite cover for the realized interval configuration (with independent auxiliary randomness allowed). For each state choose a mixture of the finitely many vectors in V_r giving v_r; on that state choose a corresponding feasible elementary-cell cover deterministically, e.g. lexicographically among feasible candidate banks for that vector. Conversely any randomized strategy choosing one of these finite vectors has its state conditional expected vector in conv(V_r). The definition is clear even with countably infinite states and probabilities zero. All choices can be made measurably since each stock has a finite ordered candidate bank and the state vector is finite integer data.

The set H_B is convex and compact. Convexity comes from coordinatewise convex mixtures. For compactness, each factor conv(V_r) is compact finite-dimensional. From any sequence of choices take a diagonal subsequence converging in every state factor (countably many); the uniform tail bound sum_r p_r M_r<infinity then implies convergence of their expectation vectors to one of the same form. Since the expectation vectors are uniformly bounded, this proves compactness. No functional-analytic selection theorem is needed.

Set

    K_B(w) = H_B(w) + R_+^k,

a nonempty closed convex upward set. Closedness follows because H_B compact and R_+^k closed (take convergent sum sequence and subsequence of its compact component). For every nonnegative a its minimum support value is exactly

    inf_(x in K_B) a dot x = P_(w,B)(a).

Indeed one minimizes a dot v_r independently in each finite state, with value the conditional exact minimum weighted cover cost (determined by the finite count-vector state), and adding nonnegative slack does not lower nonnegative cost. Every x in K_B must satisfy all such inequalities. Conversely if x>=0 is outside this closed convex set, finite-dimensional strict separation of a point from a nonempty closed convex set gives some separating vector a with a dot x < inf_(y in K_B) a dot y. Because K_B is upward, a cannot have a negative component (then inf=-infinity). Thus a>=0 and this is exactly one violated weighted-pressure inequality. We conclude

    K_B(w) = {x>=0 : a dot x >= P_(w,B)(a) for all a>=0}.      (5)

This is full finite-block expected randomized capacity; the all-subset uncolored packing inequalities need not recover it.

## 3. Asymptotic achievable region: sufficiency is actual block policies

Define K(w) by the right-hand side of (3). By (1) and (5),

    K(w) = intersection_(positive integer B) K_B(w).

The forward inclusion uses P_(w,B)(a)<=P_w(a). The reverse takes B->infinity using (1) for every fixed a. In particular K(w) is closed convex upward, and nonempty: e.g. assign each mark a fixed allowed color, cover the union at each color separately, and use ordinary one-color pressure or unit-block constructive cover to see some finite constant rate vector is feasible. Alternatively the block strategy below for any B and its achievable vector gives a finite x satisfying the necessary inequalities.

Necessity for the claimed achievable rates follows directly from weighted optimal pressure. If a dot x<P_w(a) for some a>=0, choose eps sufficiently small with a dot (x+eps 1)<P_w(a). The weighted optimum normalized converges in probability to a greater value, so probability that any cover satisfies all count caps (x+eps 1)L tends to zero, not one.

For sufficiency take x in K(w) and arbitrary eps>0, and choose a positive integer B with 1/B<eps/2. Since x in K_B(w), choose a randomized single-block cover policy with expected normalized vector y in H_B(w), y<=x componentwise. Repeat that policy independently on iid full B-blocks of [0,L], using independent randomness and interval states. Their iid color-count vectors have finite mean (indeed bounded in norm by the Poisson N block). Their sum divided by L converges in probability to y by the ordinary vector LLN. On the remainder use separate per-interval covering cost vector at most N_remainder, negligible upon division by L. Add one point of every color per cut; its rate in each coordinate is <=1/B. As in §1 this covers every crossing interval. Therefore with probability tending to one the policy produces a true cover whose normalized color counts are <= x+eps 1. Randomizing the policy is only a constructive existence proof: the probability (over stock and auxiliary randomness) of this event is no larger than the probability over stocks that SOME feasible cover meets those caps, so the latter indeed tends to one. This proves (3).

A useful consequence is that no local nonconvex tradeoff survives the large interval scale: block mixing exactly convexifies it, with vanishing interface cost. Thus a correct local capacity object for a shape-index foliation is its full weighted marked-cover pressure, not just packing pressure. This statement on one scalar line does not guarantee that different foliations can simultaneously realize their chosen local policies using one common global shape inventory. That is a distinct transverse matching/homogenization question.

## 4. Inhomogeneous law

Let the compact domain J have length D (ordinary interval; a circle version follows by one cut costing at most one of each color). For h>0 and physical start s, length ell, the declared intensity transforms in a block of size Bh to scaled coordinates v=(s-s0)/h, u=ell/h as (4/3) w_S(s0+h v) u³ dv du. This is precisely the homogeneous local intensity with parameter changing continuously over a block. Partition J into full blocks of size Bh plus a shorter remainder, B fixed. Consider the infimum cover cost of marked intervals wholly contained in each block with cost vector a(s) as given; those costs are independent across disjoint blocks although not identical.

Let w_* and a_* be uniform bounds on their finite nonnegative coordinate maxima. For fixed B, compare each full block's true local process to the homogeneous process with parameters w(s0), a(s0) at its left endpoint. Couple each intensity pointwise by a common minimum intensity. Uniform continuity of w over J implies the expected number of differing contained intervals in scaled block <= (B⁵/15) sum_S omega_w(Bh), tending uniformly to zero at fixed B; here omega denotes a uniform modulus of continuity (the integral over start and length is the fixed B block triangle). Using one extra allowed point per differing interval bounds expected cost change by a_* times this number. Changing weights uniformly by at most omega_a(Bh) changes infimum cost by at most that times the number of intervals of the coupled stock: delete redundancy from arbitrarily near-optimal covers to use <=N points. The infimum is measurable, since each strict finite cover can be approximated within its open membership constraints by rational positions and costs are continuous. Thus the expectation of each true local block cost differs uniformly by o_h(1), at fixed B, from E C_B(w(s0),a(s0)). These means are continuous in the block location by the finite-block joint continuity established above. Their second moments are uniformly bounded for fixed B because each can be covered with <=N points, with N Poisson mean bounded by w_* times the fixed block-volume factor.

Multiplying by h and summing block expectations therefore yields

    h sum E C_local(block) -> (1/B) integral_J E C_B(w(s),a(s)) ds.

The same convergence holds in probability for the sum of actual block optimum costs: they are independent and uniformly bounded in second moment for fixed B, and the normalized variance is h² O(1/h)=O(h). The remainder, scaled, is negligible by its fixed-B dominated Poisson moments. A full global cover costs at least the sum of block optima and at most that sum plus the remainder and one point of each color per interior cut, by exactly the deterministic cover inequalities of §1 even with variable weights, using arbitrarily near-optimal block covers and then taking their errors to zero. The scaled cost of those cut points has limsup <=D(sum_j sup_J a_j)/B. Therefore for every large fixed B, the normalized random full cost lies in probability between the displayed limiting integral of P_(w(s),B)(a(s)) and that integral plus at most this O(1/B). Uniform bound (1) and B->infinity give (4) in probability. Uniform higher moment bounds follow with B=1 using independent or merely Minkowski-bounded Poisson total counts in each unit scaled block plus cut points; normalize by h, sum O(1/h) uniformly bounded higher-moment costs, and obtain bounded normalized higher moments. Thus (4) also holds in every fixed averaged moment power via uniform integrability.

This proof only used continuous bounded macro intensities and weights, including zero values; it adds no assumption of strictly positive marks, stationarity in the macroscopic coordinate or independence of crossing intervals. The independent-Poisson microprocess itself remains the model assumption. Adapting to a true conic-origin window stock would require the joint marked factorial local limit and an appropriate weighted replacement/deletion concentration; the latter may be more delicate than uncolored packing concentration because optimizing colored positions can respond nonlocally. We do not claim that transfer here.

## Native arithmetic controls

Standard-library Fraction checker enumerates exact elementary-cell colored-cover Pareto frontiers on 700 finite interval families (2 or 3 colors), compares their support values against independent weighted cover recurrence for 4,200 nonnegative rational weight vectors (including zero costs), verifies 4,200 block cut inequalities and 4,200 one-extra-interval monotonic/increment bounds. Replay python check.py -> MATCH 700 4200 4200 4200. The infinite convex capacity and weighted inhomogeneous homogenization proofs are analytical, not empirical.

Dependencies: c4_three_mark_pressure_lp_obstruction_final/proof.md (two-color finite-block cut and strictly insufficient subset LP); c4_line_conic_renewal_single_atom_constant_final/proof.md (original one-color pressure as a special case). 
