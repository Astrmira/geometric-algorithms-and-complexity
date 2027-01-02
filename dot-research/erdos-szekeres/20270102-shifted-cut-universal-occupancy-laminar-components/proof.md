# Fractional universal-color occupancy profile and shifted composition; Q-minimum is not additive

## 1. Occupancy profiles

For a real parameter t>=0, augment A's actual K color palette by a pool of universal ordinary0-chain buckets of total occupancy capacity t. Universal means the eligibility rectangle is the entire stock. Fractionally this pool can be treated as a single bucket with capacity t; when t is an integer it is exactly equivalent to t universal colors of individual occupancy at most 1, by distributing the chain mass. Keep the ordinary fractional coverage constraints (mass >=1 at each root), and all original bucket caps 1.

Let F_A(t) minimize total used occupancy including the universal pool, and let Psi_A(t) minimize only the used occupancy in original buckets (universal occupancy is uncharged but limited by t). Empty chains are implicit. These are extended-real optima; they may initially be infeasible. The exact finite LP duals, for every w>=0 on roots and weighted ordinary0 chain rank H_w, are
  F_A(t) = sup_w [sum w − sum_{original b}(H_w(R_b)−1)_+ − t(H_w(A)−1)_+],
  Psi_A(t) = sup_w [sum w − sum_{original b}(H_w(R_b)−1)_+ − t H_w(A)].
These follow from the ordinary bucket dual cap penalties plus the universal bucket penalty, with chain costs respectively 1 and 0. They are nonincreasing convex piecewise-linear functions wherever finite, as value functions of finite LPs (or suprema of affine functions); F_A(0)=Psi_A(0) is the previous fractional usage optimum. F_A(t)>=g_F(A), the longest F0-chain size, since every ordinary0 chain contains at most one root of that fixed F0-chain. At t>=g_F(A), a usual minimum chain cover in the ordinary0 poset of exactly g_F(A) chains follows from Dilworth/Mirsky (ordinary0 antichains are F0 chains), using only the universal pool gives F_A(t)=g_F(A) and Psi_A(t)=0. In particular there is no assumption that F_A(0)=g_F(A).

## 2. Rigorous free-universal pool under a shifted join

Fix S=Shift(A,B;h) in role0 and Q=Q(A,h). By the exact staircase Hall theorem, for every nonempty subset of B local colors its eligible global neighbors exceed its cardinality by at least Q. Every old A-A color is universally eligible for all B roots and remains an actual global color. Write U_A for the number of these actual local A colors.

Suppose a fractional cover of A uses occupancy a in its local colors (and no provision is needed about other independently supplied universal colors, as long as those are not charged against actual local color caps). Choose s>=0 with
   a+s <= min{Q,U_A}.
The available residual capacity on A-A buckets is U_A−a, so reserve nonnegative amounts r_b<=1−t_b there with sum r_b=s; this is possible by the displayed bound. This reservation is not yet counted as used. Give every global bucket residual capacity 1−t_b−r_b, taking both quantities zero on non-A-A buckets. The sum of removed capacities is a+s<=Q. Hence every nonempty B subset retains neighbor capacity at least its cardinality. Capacitated Hall gives a transport with one-unit row supply per local B bucket, preserving eligibility and respecting the residual caps exactly as in the staircase packet.

Now take any B fractional cover with local bucket masses and an aggregate universal pool of cap s. Transport its local-color chain masses via the Hall plan; distribute its universal chain masses among the reserved A-A capacities r_b, which are all truly eligible for any B ordinary0 chain. All coverage masses are preserved. At each global bucket the used occupancy is bounded by t_b+r_b+(1−t_b−r_b)=1. Thus the universal distributions do not compete twice for the same physical bucket, even when two source colors map to that bucket fractionally. If B uses less than s universal occupancy, the unused reserved capacity stays unused. Therefore, for an optimal local-only profile choice of B,
   chi_frac(S) <= a+s+Psi_B(s),
and for a total-usage profile choice,
   chi_frac(S) <= a+F_B(s).
The latter is sharper when the reserved pool is partly unused. With integral A cover and integer s, reserve s literally unused A-A colors, use the ordinary (integral) Hall injection for local B colors, and assign B's universal-color chains to distinct reserved colors. No rounding from the fractional profile is asserted.

A recursive extension with an external universal pool t is equally valid. Split that external capacity into alpha+beta<=t. Take an optimal local-usage cover of A with external capacity alpha, so its actual local occupancy is a=Psi_A(alpha), and suppose a+s<=min{Q,U_A}. Allocate up to s A-A residual colors as above, and allow B the independently external beta capacity along with those s genuinely reserved A-A capacities. The separate external pools support ordinary0 chains in their own components, hence also in S. The Hall map only transports local B colors. This gives the rigorous upper bound
   Psi_S(t) <= Psi_A(alpha)+s+Psi_B(beta+s)
for every feasible choice. It is an upper-bound recurrence, not an equality claim. This optimization uses actual occupancy and can exploit unused universal A colors; it does not pretend that every component spends its whole Q budget.

## 3. Exact laminar ordinary0-component structure in the no-coherent class

Let G_0 have an edge for each ordinary0-comparable pair; its connected components are pairwise F0-ordinally ordered. Indeed two outside-component vertices are F0-comparable. For an ordinary0 edge x,y in one component and z outside, z cannot lie strictly between x,y in F0 order (transitivity would make x,y F0-comparable). Thus z is uniformly before or after both endpoints. Propagate along ordinary0-connected paths in each component, obtaining an ordinal sum with a increasing and c decreasing across ordered components.

In a no-coherent stock, for any x preceding a component C in F0 order, all d values of C are on the same side of d_x. Otherwise connectivity of C yields an ordinary0 edge y,z straddling d_x, say y ordinary0-before z so d_y>d_x>d_z. Then x is F0-before y,z, giving z→x ordinary1, x→y ordinary2, y→z ordinary0: a coherent cycle, contradiction. Consequently each later ordinary0 component has its entire d interval in one gap of all previous components. Their d intervals form a laminar family (a later interval cannot contain any earlier endpoint). Sequential decomposition of the ordered components is precisely repeated shifted joins along role0. Conversely given such an ordered sequence of components with the gap property and no coherent triples individually, there is no coherent triple spanning components: three distinct components use only colors 1 and 2; two roots in an earlier component and one later put the last a-index at the smallest c; one earlier and two later cannot have the earlier d between the latter two. This yields an exact characterization of no-coherence across the components.

The same argument applies locally to any x and its strict F0 upper cone: all successors below d_x and all successors above d_x are F0-cross-comparable. For a low/high cross pair an ordinary0 comparison would create the coherent cycle just displayed; other colors are exactly F0 comparability. In particular for any weights and any rectangle, the longest ordinary0 chain inside this upper cone is the maximum (not sum) of the two side-restricted weighted heights.

## 4. An actual GP obstruction to adding component Q minima

Even the laminar decomposition does not make Q itself additive. Use these eight actual zero-sum score triples:
  (-122500, 40000, 82500)
  (-102500, 60001, 42499)
  (-82500, 80004, 2496)
  (-62500, 9, 62491)
  (-42500, -59984, 102484)
  (117500, -79975, -37525)
  (137500, 100036, -237536)
  (157500, -139951, -17549)
All stage ranks distinct, all 56 planar triple determinants nonzero, and the normalized rank stock is ((0,4,6),(1,5,4),(2,6,3),(3,3,5),(4,2,7),(5,1,1),(6,7,0),(7,0,2)). It avoids both forbidden patterns and has exactly two ordinary0 connected components, labels 0..6 and singleton 7, F0-ordinally ordered. The singleton is in the d gap h=2 (two earlier roots below its d value). For the normalized seven-root component, the exact gap Q list (h=0..7) is 8,9,6,6,6,6,6,8. For the full stock (h=0..8) it is 8,9,9,7,7,7,6,6,8. Singleton Q=1. Therefore min_h Q(full)=6 < min_h Q(seven)+min_h Q(singleton)=7. This is a physical no-coherent counterexample to additive min-Q across ordinary0 components; it is not a fractional-usage or co-point count counterexample. It explains why a recursion must track actual occupancy/profile slack rather than pay each component its entire Q value.
