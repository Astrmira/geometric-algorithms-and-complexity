# Spherical chord capacities, exact max-flow reduction, and genuine scale-separation phenomena

This is a structural reformulation and partial optimization of the now exact finite-rare clean-primary model at a0=1/2 (see reciprocal-half-finite-rare-spectral-transport-variational.md). The PSD block hides a unit-sphere geometry: rare-to-rare energy capacity is proportional to squared chord distance. It gives an exact max-flow/min-cut problem for fixed rare positions/resources. It also yields a new threshold theorem for arbitrarily many rare types (not merely two), and a true counterexample to a tempting stronger fixed-budget single-rare claim.

It does NOT resolve the global maximum over all finite sphere/resource stocks, nor the fully unrestricted coefficient conjecture. The threshold theorem pinpoints that any remaining counterexample must genuinely use small mesoscopic scales substantially separated from the best single-rare scale.

## 1. Exact spherical representation of the PSD model

Recall the finite-rare model's positive coefficient variables D,P_i,h_i,L_i,u_i,b_ij,x_ij (notation x_ij for signed transport, distinct from spherical coordinates below). Source objective G=Σu_i, ​resource m_i=P_i h_i and D+Σm_i=1. We may discard b_ii, setting it zero: it contributes no antisymmetric flow and subtracts a nonnegative diagonal from the PSD block, so zeroing only improves feasibility.

For D>0, P_i>0 normalize

    ξ_i=2h_i>0,  t_i=L_i/(C0 D P_i)−1,   β_ij=b_ij/(P_i P_j),
    C0=1/4.

By the block Schur complement, the true PSD constraint is exactly

    K=11ᵀ−β−t tᵀ−ξ ξᵀ ≽0.

Since β_ii=0, K_ii=1−t_i²−ξ_i²≥0. Thus find real vectors k_i with Gram K and define

    ω_i=(ξ_i,t_i,k_i).

These are UNIT vectors, with ξ_i>0. Their actual dot products satisfy

    ω_i·ω_j=1−β_ij,
    β_ij=1−ω_i·ω_j=||ω_i−ω_j||²/2.

Conversely ANY finite family of unit vectors with positive first coordinate ξ_i admits exactly such a K: take their remaining coordinates as k_i, define β=1−dot, and use that Gram. β≥0 automatically, t≥−1 automatically, h_i=ξ_i/2. For any positive resource weights m_i with D+Σm_i=1, recover P_i=m_i/h_i and L_i=C0 D P_i(1+t_i). The PSD block is then satisfied exactly. No hidden assumption that t and ξ fill the plane or that K must have rank0; arbitrary auxiliary dimensions are allowed.

Therefore the rare spectral geometry is exactly a positive-first-coordinate hemisphere of a unit sphere, and its transport density is squared chord distance. This is a stronger structural interpretation than treating the rare PSD inequalities independently.

## 2. Exact capacitated-flow formulation for fixed sphere stock

For each node i define source and sink capacities

    A_i = P_i h_i² = m_i ξ_i/2,
    B_i = 4 L_i = 2D m_i(1+t_i)/ξ_i.

The physical rare–rare transfer interval −b_ij h_j≤x_ij≤b_ij h_i is equivalent to directed flow capacities from i to j

    C_(i→j)=b_ij h_j = 2 m_i m_j β_ij/ξ_i.

The orientation matters: the source coordinate ξ_i is in the denominator. Indeed positive x_ij is transfer INTO i from j, bounded by the recipient's maximal positive primary deviation h_i. Each pair can carry net flow of either sign; two opposite directed flows can always be cancelled without violating any upper capacity.

The spectral model permits individual sink output g_i=u_i+Σ_j x_ij to be negative, while requiring g_i≤B_i; u_i∈[0,A_i]. At maximization of total u_i one may assume all g_i≥0 WITHOUT loss. To see this, take any feasible signed transfer and orient its nonzero net flows. At a node with g_i negative, supply extra external source amount −g_i and give it no sink output; at positive node use sink output g_i. The resulting finite directed flow has source supplies u_i plus these extra sources and sinks g_i>0, satisfying conservation. Decompose into paths from sources to sinks and directed cycles (or add a labeled supersource and supersink). Delete cycles and all paths originating at the extra negative-g sources. The remaining paths deliver exactly every original u_i source, use no larger edge/sink capacity, and leave all sink outputs nonnegative. This preserves Σu_i. Conversely an ordinary nonnegative sink network flow directly gives a feasible signed model by netting opposite directed edges.

Thus, for fixed sphere positions and resource weights, maximizing the exact finite-model objective equals ordinary finite-network max flow from a supersource with edges of capacities A_i, through directed rare edges C_ij, into a supersink with edges B_i. The exact min-cut formula is

    G_max= min_(S⊆[r]) [
              Σ_(i∉S) m_i ξ_i/2
             +Σ_(i∈S) 2D m_i(1+t_i)/ξ_i
             +Σ_(i∈S,j∉S) 2 m_i m_j(1−ω_i·ω_j)/ξ_i
          ].

Here S consists of rare vertices on the source side. This follows from the finite max-flow/min-cut theorem; all capacities nonnegative. Combine with the exact density and actual physical construction of the previous packet: any such finite sphere-stock max-flow objective can be approached by genuine finite-rare clean-primary physical banks (within the same fixed r), even if the model's sphere/flow point lies on a semidefinite boundary. At positive G, D>0 follows from the original block; D=0 yields no sink capacity.

This is an exact geometric max-flow reduction, still with the outer choice of weights, sphere stock and D unfixed.

## 3. Genuine failure of a pointwise-in-D single-reservoir upper

One rare type at a fixed low-budget fraction D∈(0,1/4] has max coefficient

    (1−D) sqrt(2D−4D²),

obtained by balancing single-node source ξ/2 and maximal sink 2D(1+sqrt(1−ξ²))/ξ. For D≥1/4 its maximum is (1−D)/2. The globally optimized one-rare value is L*≈0.39360016, attained at D*= (1−t*)/4 with t*=(sqrt17−3)/4.

It is tempting to assert the same fixed-D upper for many rare types. This is FALSE, even in a two-node circle stock, through genuine rare–rare flow. Here is one exact counterexample.

Choose

    D=1/100,     m_1=39/100,   m_2=3/5.
    (ξ_1,t_1)=(80/1601,1599/1601),
    (ξ_2,t_2)=(80/89,39/89).

Both points are exactly unit, with no auxiliary coordinates. They are rational stereographic circle points from parameters 1/40 and 5/8 respectively. Their squared chord half is β_12=73728/142489. The capacities are

    A_1=78/8005,    A_2=24/89,
    B_1=39/125,    B_2=12/625,
    C_(1→2)=269568/55625,
    C_(2→1)=269568/1000625.

All four cuts give respectively

    199062/712445,
    207/625,
    301923/55625,
    59706/200125.

The first, all-source cut, is strictly smallest. Thus all tail sources can be delivered and the exact coefficient value for this model stock is

    G=199062/712445 ≈0.2794068314.

For direct flow realization choose u_i=A_i, send A_2−B_2>0 from type2 to type1, retain B_2 as sink at type2 and use the remaining sink at type1. The exact cuts or direct inequalities show both capacities valid. The one-rare coefficient at the SAME D=1/100 has square 480249/25000000, far below G²=39625679844/507577878025. This failure is not a fair-only or unattainable covariance example: the previous density theorem preserves D exactly while making any feasible model strict (rational choices of ρ,η here), and the exact physical construction realizes coefficients approaching the displayed value with two genuinely distinct mesoscopic scales.

The following separate rational strict model also directly gives a physical coefficient lower at this SAME D, without needing a boundary approximation. Keep D=1/100 and m=(39/100,3/5), but use ξ=(1/20,9/10), t=(99/100,43/100), β_12=53/100, β_ii=0. Its normalized Schur Gram K has diagonals 87/5000,51/10000 and off-diagonal −7/10000, hence is positive definite. Choose u=(9/1000,13/50) and x_12=121/500 (transfer from type2 to type1). Then both source capacities are strict, its positive transfer capacity 2→1 is strictly larger, and g=(251/1000,9/500) lies strictly below respective sink capacities 2D m_i(1+t_i)/ξ_i. All strict-model hypotheses of the actual bank construction hold, yielding an explicit coefficient lower G=269/1000 at this same D. Thus the fixed-D separation persists even without any limiting degeneracy.

These examples do not beat the GLOBALLY optimized one-rare L*, but show that pointwise bounds in D cannot simply be imported from a single rare type. Internal high transfer can unlock real improvement for a different budget allocation. It is a concrete reason the global optimization is substantive.

## 4. A sharp threshold upper for arbitrary many rare types

We now give a new rigorous obstruction to beating the global single-rare optimum by nearby-scale multi-type constructions. It uses only the all-source and all-sink cuts, with a single exact algebraic factorization; thus arbitrary auxiliary sphere directions, arbitrary directed flows, arbitrary type counts and even fully connected rare graphs are allowed.

If D≥1/4, total source capacity≤(1−D)/2≤3/8<L*, so consider D∈(0,1/4). Let a>0 satisfy

    a²=2D/(1−2D),  0<a<1.
    z_i=ξ_i/(1+sqrt(1−ξ_i²)),  0<z_i≤1.

This z_i is the same stereographic coordinate of the maximal-t circle point with a given first coordinate: ξ_i=2 z_i/(1+z_i²), and maximal t_i=sqrt(1−ξ_i²)=(1−z_i²)/(1+z_i²). Therefore source and sink capacities per unit resource are bounded by

    A_i/m_i= z_i/(1+z_i²),
    B_i/m_i≤2D/z_i.

The two extreme cuts (all sources, all sinks) imply for α=(1−a²)/2∈[0,1]

    G_max ≤(1−α)Σ A_i+α Σ B_i
           ≤Σ m_i [ (1−α) z_i/(1+z_i²)+2Dα/z_i ].

The bracket F_α(z) has the exact rational identity

    F_α(z)−a/(1+a²)
        = −(z−a)² [a²+2az−1] /
                    [2 z(1+a²)(1+z²)].

Hence if every rare node satisfies the scale threshold

    z_i≥(1−a²)/(2a),                                    (Threshold)

then F_α(z_i)≤a/(1+a²)=sqrt(2D−4D²). Summing the actual resource masses yields

    G_max ≤(1−D) sqrt(2D−4D²) ≤ L*.

This proves the exact one-rare upper for the whole threshold-constrained sphere class, no bound on type count or hidden coordinates. For small D the threshold can exceed1, in which case the statement is vacuous; no hidden conclusion is drawn there. At the single-rare optimum D*, it cuts off substantially smaller rare margin scales, while allowing a whole neighborhood of the optimal scale and nearby heterogeneous types. Therefore any counterexample to the proposed global coefficient must have D<1/4 and at least one rare scale genuinely below its appropriate threshold; it cannot be produced by arbitrarily small perturbations of a homogeneous rare stock. In the fixed-D counterexample above one rare scale is far below threshold, as expected.

There is also an exact equality refinement. For a threshold-constrained finite model achieving the globally optimal G=L*, D must equal unique D*. Every positive resource node must attain equality in the displayed factorization (z_i=a or z_i=threshold) and in its sink bound wherever α>0, hence t_i maximal on that circle. Since α∈(0,1) and the actual min cut equals the convex combination, the all-source and all-sink cuts must each equal L*. At D*, threshold <a (equivalently a²>1/3, because t*<1/2). Any positive resource at the smaller threshold would lower the all-source average strictly below a/(1+a²), since z/(1+z²) strictly increasing on (0,1). Therefore every node has z_i=a and t_i maximal. Its hidden coordinates are zero, all sphere points coincide, all β pair capacities vanish. This proves single-scale rigidity in this threshold region at exact model optimality. It does not address approximate escape of tiny node masses outside the threshold.

## 5. Significance and conjectural boundary

The coupled PSD model is now a natural sphere geometry with a directed chord-distance transport network. The low-neighbor preference capacity (second coordinate t), rare-tail resource capacity (first coordinate ξ), and high–high transport capacity (sphere chord distance) all arise from the same covariance Gram. The fixed-budget counterexample shows the new transport is not vacuous. The threshold theorem rigorously protects the one-rare optimum against nearby rare-scale mixtures even with many arbitrary hidden sphere directions.

The full global sphere max-flow optimization remains open. In particular the above threshold does not exclude a distribution that includes small-scale mediator nodes and large reservoir nodes, potentially routing energy through several rare scales. Determining whether such a spherical transport network can exceed L* is a precise finite-dimensional version of the original conjecture within clean primaries. No numerical optimizer is treated as proof of the global bound.