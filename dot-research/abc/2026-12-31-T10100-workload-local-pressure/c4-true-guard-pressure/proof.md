# Exact weighted marked pressure for correlated true conic guard windows

## Result

Let a fixed finite collection of genuine conic atoms have a common necessary scalar SPD shape index, in any of the established canonical/common calibrations on a compact real sum domain or circle (including opposite-sign hyperbolas sharing diagonal ratio). For each of n iid original trials, its retained label i and parameter u on its atom has subprobability density f_i(u), bounded on fixed compact parameter support. Different atom labels are disjoint outcomes up to null intersections. The rest of the trial law may be arbitrary and ignored by these retained windows. In particular this setup covers the true retained substock on a fixed C² positively curved oval with an arclength-comparable law.

Take genuine guarded nonadjacent interior retained pair windows W=V_p+V_q, using the FULL actual retained nearest guards on each side in that atom (line or circle), not an origin-restricted substock. Assign each such pair an allowed nonempty color subset S of a fixed finite color set [k], according only to its endpoint origin (atom label i and two canonical endpoint parameters x,y). The origin classification is symmetric in x,y and constant on the cells of a finite rectangular partition of each atom's parameter pair domain; a class may also be omitted. Let D_(i,S) denote the union of cells assigned mark S, with boundaries of measure zero for endpoint draws. A colored hitting point in the common scalar index may serve any request whose open window contains it and whose mark permits its color.

Set M=n^(6/5) and for each nonempty S define the continuous marked intensity profile

    w_S(s)=sum_i integral f_i(x)^3 f_i(s-x)^3
                                      1_D_(i,S)(x,s-x) dx,

using ordinary or cyclic convolution as appropriate. Let a_j(s) be continuous nonnegative color weights on the compact scalar domain. Write T_n for the infimum weighted colored hitting cost to cover all marked retained windows wholly in a fixed compact index interval J (whole line support hull or whole circle allowed); in the constant-weight case it is an attained minimum. Then

    T_n/M -> integral_J P_(w(s))(a(s)) ds                    (1)

in probability and in every fixed positive moment power, where P_w(a) is the exact finite-color weighted marked Poisson interval pressure constructed in c4_weighted_mark_pressure_capacity_final. Here no random independence of overlapping actual pair windows is assumed. This is an actual correlated guarded-stock transfer of the local marked covering pressure, not just a point-process analogy.

In particular the pressure for a physical multi-atom scalar-index family may be genuinely larger than every mark-subset packing bound, if the full physical selector geometry enforces these color distinctions. Applying (1) to that geometry requires a separate physical upper/lower construction; one cannot assume arbitrary mark colors are actual shape constraints.

## 1. Local joint mark-process convergence

Let h=1/M. In the block [s0,s0+Lh] with fixed L>0, use the scaled start v and length ell of each actual narrow open Voronoi sum window. The complete previous factorial-moment proof for bounded retained densities (c4_line_conic_renewal_single_atom_constant_final, drawn from T9335 uniform circle renewal) shows convergence of this contained interval process, for an original Poisson n trial count, to a homogeneous Poisson process with intensity (4/3)(f_i³*f_i³)(s0) ell³ dv d ell in a single atom. The marked modification is precisely the same as §3 of c4_marked_shape_transport_lower_final, now keeping the mark identity rather than summing it:

* For each leading matching-separated term of the mixed factorial moments, the two inserted center densities carry their origin indicators, while all four guard densities remain f_i. A finite rectangular partition reduces those factors to products of bounded integrable one-coordinate densities with cell indicators. The same uniform L¹ translation bound as in the full factorial proof applies, giving the new mark factor integral f_i³(x) f_i³(s0-x) 1_D_(i,S)(x,s0-x) dx.
* The nonmatching repeated-site, guard-cluster and sum-rank upper bounds remain unchanged, since the mark indicators only decrease the terms. Mark labels are deterministic functions of pair origins; distinct pairs counted in mixed factorial terms are still distinct unordered identities, just as before.
* The surviving mixed factorial moments for different disjoint mark sets factor into products of the respective limiting intensities. Thus the joint process of all finitely many marks is a Poisson process with independent Poisson sub-processes for each mark, of intensities (4/3)w_(i,S)(s0) ell³ dv d ell. This remains true when origin marks come from the same atom; no finite-n mark independence was assumed.
* The different atoms are independent after Poissonizing the original labeled trials, so superposition for the common scalar index adds their mark intensities. The resulting joint limiting mark process is the exact independent-mark model of the previous weighted pressure theorem, parameters w_S(s0).

These convergence statements are uniform in s0 in the compact scalar index domain by the earlier factorial proof. Each w_S is continuous, as a finite sum of convolutions of bounded integrable functions with one-dimensional cell indicators. Local total interval count has uniformly bounded first and second moments for fixed L (and all fixed positive moment orders by factorial moments).

The finite local colored cover with constant weights a has a continuous functional of the finite interval configuration at almost every limiting marked Poisson configuration: all starts and ends distinct and off block boundaries almost surely, so under sufficiently small perturbations that preserve endpoint ordering and marks, the collection of possible elementary endpoint-cell color memberships is unchanged. The exact finite colored minimum depends only on that incidence data; it is thus locally constant (for fixed weights). Its absolute value is at most a_max times the local number of intervals (one colored point per interval), so bounded local second moments give uniform integrability. The same continuity in weights, uniformly bounded when a varies over compact sets, comes from the finite count bound. Consequently for Poisson n,

    E C_(n,s0,L) - E C_L(w(s0),a(s0)) ->0

uniformly in s0; C_L on the right is the exact finite-block weighted colored cover in the homogeneous limiting marked process. On the physical scaled block, continuous weights varying with index s differ uniformly from a(s0) by omega_a(Lh). Using at most local total interval count points in a near-optimal cover (delete redundancy) bounds the expected error by that modulus times the uniform local mean, so the same statement holds for varying physical weights and the local infimum instead of possibly unattained minimum. Measurability of such open-interval weighted infima follows by rational position approximation, as in the previous pressure theorem.

## 2. Fixed-block mean transfer from Poisson to actual fixed-size iid stocks

Partition J into deterministic full blocks of length Lh (cyclically cut if required), with a shorter bounded-number remainder. Let Z_n be the sum of the local minimum weighted colored costs of only those actual windows wholly contained in their respective full blocks. Let U_n be the count of all those contained marked pair windows (not the optimal cover count).

Both Z_n and U_n are inclusion-monotone under adding retained sites, as follows. The same previous guarded nonadjacent interior pair remains guarded nonadjacent, its true Voronoi windows shrink, its mark stays unchanged because it depends only on its endpoints, and if it was wholly contained in a block it remains there. Any cover of the new stock's contained windows is therefore also a cover of all prior contained windows at no greater cost. Omitted-origin cases do not change because origin markers fixed. The number of such distinct pair requests cannot decrease either. Absent/nonselected trial outcomes do nothing.

Couple fixed n trials between Poisson trial counts of means (1-delta)n and (1+delta)n in a common iid trial sequence. The deterministic pair count bound N² also bounds U and Z/a_max, so exponential Poisson tails make failure contributions negligible after normalization. Keep h=n^-6/5 and the same deterministic partition; the local factorial matching prefactor for those Poisson intensities is multiplied by (1±delta)^6, and all error arguments stay uniform in s0. Thus for the Poisson comparison block sum, expected weighted cost divided by M converges, for fixed L, to

    (1/L) integral_J E C_L((1±delta)^6 w(s), a(s)) ds.

Use joint continuity of finite-block pressure parameters (and bounded block count) and let delta->0. The fixed-size stock has therefore

    E Z_n/M -> (1/L) integral_J E C_L(w(s), a(s)) ds.         (2)

The same comparison for U_n, using the local factorial first moment, gives E U_n=O_L(M), and any shorter remainder block expected demand count O_L(1). All these assertions are for fixed L and n->infinity, and no uniform-in-growing-L claim is needed.

## 3. Deletion variance for actual marked weighted coverage

This is the main new transfer detail. It is not valid to assume the number of affected important requests under a site deletion is bounded by some optimum packing when a general colored cover is reoptimized; instead use ALL contained critical demands, whose mean is O_L(M).

For any realized distinct retained stock, every guarded pair window depends on at most six original sites (its selected endpoints and their two immediate each-side retained neighbors). If remove a site not among those six, the pair stays guarded and nonadjacent with exactly the same retained window, same origin mark, hence still in the original block if it was there. Fix an original trial site r and let A_r be the number of original contained marked requests (in U_n) whose dependency sets include r. Any feasible contained-block cover for the deleted stock can be augmented by at most one allowed-colored point for each of those original affected requests to cover the original stock's contained-block demands. With variable weights use arbitrarily near-optimal covers and then let the errors vanish. Thus the nonnegative deletion loss satisfies

    Delta_r = Z(P)-Z(P minus r) <= a_max A_r.

Each original contained request has at most six dependency sites, so sum_r A_r<=6 U_n. For one site r, the only potential selected endpoints of a request that can be affected are r itself or one of its two immediate retained-order neighbors (within its atom); each endpoint has at most n possible partners. Hence A_r<=3n. An absent or unselected trial has A_r=0. These inequalities hold for any chosen partition and do not presuppose how optimal color choices respond to the deletion. Note that a single window is counted in at most one full block (an open interval of positive length cannot be contained in two adjacent blocks).

It follows deterministically

    sum_r Delta_r² <= 18 a_max² n U_n.

For replacement of one original iid trial, compare both stock configurations to their common deletion stock. Both deletion losses are nonnegative by monotonicity, so squared replacement difference is at most the sum of their two squared deletion losses. Efron-Stein and exchangeability give

    Var Z_n <= sum_r E Delta_r²
            <= 18 a_max² n E U_n
            = O_L(n M) = o(M²),

since M=n^(6/5). Thus (2) also holds in probability at each fixed L. This proof works with multiple retained atoms and nonconstant continuous weights; finite-n interblock independence is NOT needed.

## 4. From fixed blocks to the full marked weighted index cost

The full cost T_n for marked windows wholly in J is at least Z_n: a colored hitter for an interval wholly inside one full block must belong to that block (open boundaries), and cannot hit a wholly contained interval of another block. Conversely combine arbitrarily near-optimal full-block and remainder colored cover policies, place one point of EVERY color at each interior partition cut, and if using the entire circle place one of each at the initial cut as needed. An interval wholly in J but not contained in one block/remainder crosses some cut in its strict interior, so those points cover it regardless of mark. (A window merely ending or starting at a cut belongs to one side if it does not straddle any other cut; open endpoints cause no extra crossing demand.) Thus T_n is bounded above by Z_n plus the remainder cost and the cut color costs. The latter divided by M are at most |J|(sum_j sup_J a_j)/L+o(1) for fixed L, and the remainder cost divided by M tends to zero in probability and mean by its O_L(1) count bound.

Write P_(w,L)(a)=E C_L(w,a)/L. By (2) and the variance step, for every fixed L the limiting normalized full cost lies between integral_J P_(w(s),L)(a(s)) ds and that integral plus O(1/L), in probability. The exact weighted local pressure theorem gives 0<=P_w(a)-P_(w,L)(a)<=sum_j a_j/L uniformly. Letting L->infinity proves (1) in probability.

For all positive moments, choose a fixed higher order u>=1. The uncolored union window hitting number is bounded by the sum of individual atom uncolored hitting numbers, each having O(M) norm at every fixed order by the full previous density renewal theorem. At every uncolored hit point one may place all k colors, with cost <=sum_j sup_J a_j, giving a true marked color cover. This bounds T_n/M in every fixed L^u norm and yields uniform integrability of any smaller positive power; convergence in probability therefore implies all stated moment convergences. This also avoids any assumption of a positive lower bound on weights.

## 5. Scope and physical use

This is a true-stock marked index theorem: all local guarded demand correlations are fully retained, marked mixed factorial moments have the rigorous matching/cluster proof, and the variance uses total critical demand counts rather than pretending the colored optimum obeys the same packing deletion combinatorics. It does not itself identify allowable physical shape colors; those require structural full-outsider geometry. For example if a fixed physical common-index family has two disjoint genuine sign-restricted atom families and a third family allowing either of two shape branches, then this theorem and the earlier stochastic obstruction give a real new pressure mechanism beyond subset-marked measure LP. Proving such an exact physical realization is a distinct geometry problem.

Native controls: exact rational retained stocks of three atoms, marked by deterministic endpoint origins, genuine nearest guards/Voronoi sum windows, fixed block partitions, exact elementary-cell colored weighted cover. Checker verifies 350 banks, 5,780 deletions with nonnegative deletion loss bounded by affected-window cost, 350 summed dependency-loss bounds, 350 block cut bounds and 350 monotone insertions. Replay python check.py -> MATCH 350 5780 350 350 350. Analytical proof above controls fixed-size convergence; finite random banks are independent combinatorial controls, not statistical claims about asymptotic constants.

Dependencies: c4_line_conic_renewal_single_atom_constant_final/proof.md (full local factorial/renewal and moment upper), c4_common_index_multi_atom_exact_constant_final/proof.md (common scalar superposition), c4_marked_shape_transport_lower_final/proof.md (marked origin rectangular factorial transfer), c4_weighted_mark_pressure_capacity_final/proof.md (weighted local pressure and uniform block approximation).
