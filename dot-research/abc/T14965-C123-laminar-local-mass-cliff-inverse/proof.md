# Universal local mass-cliff inverse from laminar stock-size tiers

This establishes a simultaneous local hitting bound for arbitrary bounded-VC ranges and an arbitrary fixed finite collection of laminar hierarchies on the input labels. Its geometric consequence is that a true full-log-hard ball family, after discarding a small guard, cannot have significant hit mass locally isolated from the stock's nonhit mass, at ANY scale in a fixed dyadic grid. Together with the actual own-sphere carriers of 305 and the very thin shells of 306, it forces genuinely crowded microscopic portions of all remaining hard queries.

## 1. Statement in an arbitrary laminar family

Let X be a finite set of N labels, Ranges a range family of VC dimension at most a fixed v. Let L be a laminar family of subsets of X: two members are disjoint or one contains the other. Repeated equal subsets and the empty set can be ignored; there are only finitely many distinct subsets. Fix 0<p<=1.

There is a strong guard S subset X of size O_v(pN), capped at N, such that for EVERY range E missed by S and EVERY member Q of L, writing m_Q=|Q|,

    |E intersect Q| < C_v p^(-1) [1+ln(1+p m_Q)].                     (1)

The same S handles all Q, all E, and all sizes m_Q. For a union of a fixed number l of laminar families the bound on guard size may be multiplied by l (or one can use a common sample), and the same local inequality holds in each.

In particular for finite physical labels in R^d, take the family of traces of ordinary balls and affine halfspaces (open or closed) together. Its VC dimension is bounded depending only on d, by the square-norm affine lift for balls and the affine descriptions for halfspaces. Every fixed nested half-open dyadic grid induces a laminar family of stock-label subsets, even when grid boundaries contain stock points. Distinct repeated memberships at arbitrarily large or small scales cause no difficulty. Thus (1) applies to all cubes of one or finitely many such grids, with actual strong label selection.

## 2. One stock-size skeleton, with no physical-scale charge

For each integer j>=0 consider the tier of L consisting of the sets with

    2^j/p <= |Q| < 2^(j+1)/p.                                         (2)

Let A_j be its inclusion-maximal members. Each A_j is a disjoint family because L is laminar. Consequently

    sum_{A in A_j}|A| <= N,       |A_j| <= pN/2^j.                     (3)

Every member Q with |Q|>=1/p belongs to exactly one tier and lies in a maximal tier member A. That A contains Q and has |A|<2|Q|. This simple stock-mass tier construction is the reason an arbitrarily long unary physical grid chain contributes no uncontrolled number of repairs. If |Q|<1/p, the desired inequality is already trivial. No mass bound on a geometric covering cube is assumed.

## 3. A local VC sampling tail, proved for clarity

We give the elementary form used below. Let A have m labels and 0<p<=1/4. Let P_0 be an independent Bernoulli-p sample of the entire X, and write t=pm. For a sufficiently large constant K_v define

    h_m = K_v p^(-1)(1+ln(t)),     when t>=1.                           (4)

A bad event for A is that there is a range trace on A having at least h_m labels and disjoint from P_0. If h_m>m this event is empty. Otherwise, uniformly for t>=1,

    Pr(A is bad) <= C'_v t^(-3).                                      (5)

Here and below the h_m may be a noninteger threshold, interpreted literally by the integer count >=h_m.

To prove (5), take K_v sufficiently large that h_m>m for 1<=t<8. For t>=8 let s=floor(t/2), so s>=t/3. The sample count on A has binomial mean t, and the probability it is smaller than s is at most exp(-t/8) by the usual lower Chernoff bound. Conditional on the count being at least s, choose an independent uniform s-subset of P_0 intersect A. Its unconditional law under this event is uniform among s-subsets of A by permutation symmetry. A missed range for the full sample is missed by that subset. Moreover, the probability a uniform s-subset misses some heavy range is no greater than the corresponding probability for s independent uniform draws with replacement: fill the distinct labels of the independent draws with additional uniform labels from the complement to obtain size s, a symmetric and hence uniform subset containing all initial draws.

For independent draws use the elementary two-sample argument. Let epsilon=h_m/m<=1. Take s independent draws U and an independent sample V of s draws. If U fails, choose one fixed heavy trace it misses (there are only finitely many traces on the finite stock). The conditional probability that V has at least epsilon s/2 draws from this trace is at least 1/2 as soon as epsilon s is a sufficiently large constant, by the binomial lower tail. Here epsilon s >= p h_m/3, which has that property by (4).

Condition on the combined 2s draws and uniformly split their positions into two s-samples, which gives the same distribution. By the Sauer–Shelah lemma, the number of trace patterns on the positions is at most a constant depending on v times (2s+1)^v, since duplicate labels do not increase VC complexity. For any fixed pattern with at least epsilon s/2 hit positions, the probability all hit positions fall in V is at most 2^(-epsilon s/2) (or zero if there are more than s hit positions). This follows by exposing their assignments one at a time, the conditional chance of continuing to put hits in V being at most 1/2. The union bound and preceding factor 2 give a failure bound

    2 C_v'' (2s+1)^v exp(-epsilon s ln(2)/2).

Using epsilon s>=p h_m/3, s<=t/2 and (4), this is O_v(t^(-3)) on choosing K_v sufficiently large. The preliminary exp(-t/8) term is also O(t^(-3)). This proves (5) directly.

The same two-sample estimate proves the usual existence of a finite strong net for all traces of size at least h_m in A with cardinality

    O_v(min{m, 1+(m/h_m) ln(2+m/h_m)})=O_v(pm),                     (6)

if h_m<=m. Namely take sufficiently many independent draws of the displayed order, for which the two-sample failure probability is less than one, and use their support; if larger than m select all. The last bound follows by m/h_m=t/[K_v(1+ln t)] and t>=1. We use only existence, with output actual labels.

## 4. One common sample and sparse repairs across every tier

If p>1/4, take all labels at cost <=4pN; assume p<=1/4 otherwise. Choose one Bernoulli-p sample P_0. For every tier j and every A in A_j, if A is bad in the sense of section 3, add a local strong net of the type (6). If not bad add nothing. If h_m>m no repair is needed. These choices can be made deterministically on each finite A after seeing whether it is bad; no independence between bad events is required.

For the total repairs in a fixed tier, (3), (5), (6), and pm>=2^j imply the expectation is at most

    sum_{A in A_j} O_v(p|A|) C'_v (p|A|)^(-3)
        <= O_v(pN) 2^(-3j).

Summing over j costs O_v(pN); only finitely many tiers are nonempty. The initial sample has expectation pN. Therefore some outcome has total guard size O_v(pN), as claimed. Every A has all its h_m-heavy traces hit, by the sample if not bad and by the repair otherwise.

If a range E misses the final guard, then for every Q with m_Q>=1/p choose its tier ancestor A from section 2. Thus

    |E intersect Q| <= |E intersect A| < h_{|A|}
        <= K_v p^(-1)[1+ln(2p m_Q)]
        <= C_v p^(-1)[1+ln(1+p m_Q)].

For m_Q<1/p the right side dominates m_Q directly. This proves (1). Repeated identical geometric membership sets are represented once; if the input is a laminar family of physical-label cells with arbitrarily many levels, it is still finite as a family of distinct subsets of X. The one sample may be shared across any finite number of laminar families, with their repair expectation summed. No assumptions about distinctness of physical positions, radii, grid offsets, distribution, or coordinate bit complexity are involved.

## 5. Quantitative inverse for every remaining full-log-hard query

Let F be any family of actual k-heavy ranges on N physical labels with transversal number >=c R ln R, R=N/k tending to infinity, c>0. Use p=ell ln R/k where ell>0 is small enough (depending on c and the guard constant) that the guard from (1) costs <=c R ln R/4 and p<=1. This is possible because k>=c ln R. Remove all hit queries. The residual family still has minimum hitting size >=3c R ln R/4: combining its hitting set with the guard would hit the original family.

For every remaining query E and every dyadic cube Q (or member of an allowed laminar family), set h=|E intersect Q| and m=|P intersect Q|. Formula (1) gives the literal quantitative stock-crowding implication

    1+p m > exp(p h/C_v-1),                                         (7)
    m/h > [exp(p h/C_v-1)-1]/(p h),   whenever h>0.                  (8)

In particular if h>=alpha k, then pm>e^(-1)R^(alpha ell/C_v)-1. As alpha ln R tends to infinity, the right side of (8) is at least a constant times

    exp(c_1 alpha ln R)/(alpha ln R),

where c_1>0 depends only on ell and v. Indeed the function exp(x/C_v-1)/x is increasing for x>C_v, and subtracting 1 changes it by at most a factor two for all sufficiently large x. Here x=ph>=alpha ell ln R. Thus such a local cube contains overwhelmingly more TOTAL label mass than query-hit mass, not just more labels than k. For fixed alpha>0 it is a positive power of R divided by ln R. The excess labels are genuinely outside the actual query. This is a necessary property of every remaining hard query, not a statement limited to an average or a selected example.

## 6. Combine actual own-sphere carriers and local nonhit crowding

Specialize to ordinary 3D balls on distinct stocks and a family F as above. Use the guards of 305/306 with their costs chosen at most c R ln R/4 for the depth guard and o(R ln R) for the local carrier guard. Also use section 5's local mass guard with cost <=c R ln R/4, by independent small constants in p. Delete queries hit by their union. The residual true ball family still has transversal number Omega(R ln R). Fix 0<gamma<1/8 and put lambda=(ln R)^(-gamma). Fix delta>0 sufficiently small (or let it decay sufficiently slowly as in 306). Every residual query E=B intersect P of hit diameter D has at least 1-delta of its hits within the physical shell and own-sphere carrier cover from 305/306: O(log(2/delta)) true circle tubes width O(lambda D), same number radius-O(lambda D) degenerate point balls, and O(lambda^(-2)log(2/delta)) radius-O(lambda^2 D) exceptional balls.

Restrict to the normalized unit hit region. A circle tube of width O(lambda) there can be covered by O(1/lambda) actual radius-O(lambda) balls independently of the circle's center and radius (the bounded-region arc estimate from 302/304); degenerate regions already are balls. Each actual covering ball is covered by O_d(1) half-open dyadic cubes of side between its radius and twice its radius (enlarge the absolute constant at the endpoints). Therefore the 1-delta retained hits are covered by at most

    M <= C lambda^(-2) log(2/delta)                                 (9)

cubes of a SINGLE fixed ordinary nested grid, all of diameters O(lambda D); those for the small exceptional balls can have diameters O(lambda^2 D). No covering-cube mass upper bound is needed because (1) already controls all actual memberships.

Fix 0<eta<1/2. Among these covering cubes, discard any with fewer than eta k/M actual query-hit labels (if a larger integer M is used as a bound the same argument holds). At most eta k<=eta |E| extra hits are lost, by the union bound on removed cube hits; overlapping cubes only reduce the loss. Every nonempty retained cube has h>=alpha k with alpha=eta/M, so the entire crowding estimate (8) applies. Provided eta ln R/M tends to infinity, all these cubes have stock-label counts exceeding their actual query-hit counts by at least a factor

    c_2 exp(c_3 eta ln R/M)/(eta ln R/M).                             (10)

This follows from (8) and monotonicity as above; the constants depend only on the original hardness coefficient, dimensions and fixed guard constants. For fixed eta,delta>0 and lambda=(ln R)^(-gamma), one can use M bounded by C lambda^(-2) log(2/delta), so the factor is at least

    exp(Omega((ln R)^(1-2gamma))) / O((ln R)^(1-2gamma))

for large R. More generally eta,delta may shrink so slowly that eta lambda^2 ln R/log(2/delta) tends to infinity, with the compatible guard-cost conditions in 306. Thus at least 1-delta-eta of EVERY residual hard query's hit mass lies in microscopically small physical neighborhoods of its actual own-boundary carriers, and EVERY such retained cube contains exponentially more genuine nonhit stock mass than query-hit mass. Since any retained cube contains a hit and has diameter O(lambda D), every label in that cube is within O(lambda D) of a query hit, and all nonhit labels are genuinely outside the ball (possibly on the boundary if the query is open).

This is a geometric mass-cliff inverse at a concrete scale, uniform over an entire residual hard family. It shows that isolated small hard traces and merely sparse circle-tube occupancy cannot explain full-log hardness; their surroundings must contain far more outside stock labels at the stated resolution. The selected covering cubes depend on the particular query, while the guard controlling all of them was fixed independently. We do not assert disjointness between witnesses or that the surrounding labels are shared among different queries. No free C1 same-stock, C2 precision or C3 closure follows merely from this necessary condition.

## 7. Provenance and independent controls

The bounded-VC random-sampling ingredient is the classical two-sample argument, explicitly included above, together with a binomial lower-tail estimate. The new elementary combinational mechanism is the disjoint stock-mass-tier skeleton and one sparse alteration that avoids dependence on every physical-grid level. Its application gives the local mass-cliff inverse with exact actual physical hit counts. We make no priority claim concerning related local or hierarchical epsilon-net constructions, and no real indexing performance claim.

Independent controls check irregular laminar hierarchies (including repeated grid memberships), tier disjointness, maximal-tier containment for every member, the exact split-position probability estimate on small samples, exact actual ball and halfspace cube hit counts and algebra of the crowding inverse. Random-sample existence is analytic, not inferred from the controls.
