# Gap-pressure clipped criterion is equivalent to a fractional bucket-usage LP

## 1. Fractional usage problem and its exact dual

Fix any nonempty three-order rank stock A and one gap h in its d order. Let the actual compatible color buckets be the distinct opposite pairs in E_1(A)×E_2(A) satisfying D<=E. Bucket b has eligibility rectangle R_b={a>=A_b,c<=C_b}, and its permitted nonempty sets are ordinary0 chains in R_b. For every such finite chain C introduce lambda_{b,C}>=0. The fractional bucket-usage optimum is

minimize  sum_{b,C} lambda_{b,C}
subject to
  sum_{C} lambda_{b,C} <= 1 for each b,
  sum_{b,C containing x} lambda_{b,C} >= 1 for each root x.

The objective is expected occupied buckets (empty mass is implicit). A feasible vector has bounded objective. Its linear programming dual, with w_x>=0 for coverage and z_b>=0 for bucket usage, is maximize sum_x w_x−sum_b z_b subject to sum_{x∈C} w_x−z_b<=1 for each permitted C. Minimizing each z_b at fixed w gives exactly
  z_b=(H_w(R_b)−1)_+,
where H_w is the maximum total w of an ordinary0 chain inside R_b, including the empty chain of weight zero. By finite-dimensional LP duality, a fractional cover of total usage <=Q(A,h) exists iff
  sum_x w_x−sum_b(H_w(R_b)−1)_+ <= Q(A,h)     for every real w_x>=0.
If the primal is infeasible, the dual is unbounded above (dual feasibility at zero is immediate), so this equivalence includes infeasibility. This is not assuming integral cover or LP rounding.

## 2. Positive integer microchain expansion preserves the exact gap pressure

Assign to each old root x a positive integer length l_x. Replace x by a cluster of l_x roots of consecutive ranks in every coordinate, maintaining all old macro orders. Within each cluster arrange a and c in increasing order, d in decreasing order. This is an ordinary-role-0 chain internally; every relative order with an outside root is inherited from the macro pair. There is no unanimous pair; within clusters ordinary color is 0. If A avoids coherent rainbows, so does the expanded stock: a triangle with three distinct macros inherits the old colors; a triangle with exactly two macros has both cross edges of the same color and cannot be a rainbow; a triangle in one macro has color0. For actual zero-sum plane stocks this rank expansion is realizable by sufficiently tiny strict ordinary0 microchains; the proof below is ordinal.

Any ordinary1 or ordinary2 chain in the expanded stock uses at most one root per macro since (c,d) and (d,a) are oppositely ordered within a cluster. For any independent input/output thresholds in those two roles, a macro is included in the corresponding rank problem iff it contributes at least one root to the rectangle. In role1, c>=C and d<=D select nested suffixes of the microchain order, so inclusion is equivalent to c_max>=C and d_min<=D simultaneously. Hence the entire cumulative rank table is the old table evaluated with those macro extremal thresholds. All critical role1 arc endpoints occur at c_max for the input macro and d_min for the output macro, with the same old mixed-difference pairings. In role2, d>=E and a<=A select nested prefixes, so inclusion is d_max>=E and a_min<=A; its critical endpoints occur at d_max and a_min, likewise preserving exact old pairings. The two banks therefore correspond bijectively to the old banks. Compatibility D_min<=E_max in the expanded d order is equivalent to the macro D<=E (including equality in one macro). For any such opposite pair, its global eligibility rectangle a>=a_min of the output macro, c<=c_max of the input macro contains each boundary macro in full, and contains all or no roots of every other macro according to the old rectangle. Ordinary0 chains project to macro ordinary0 chains; within any selected macro they can take all l_x microchain roots. Thus their exact rectangle height is H_l(R_b).

Choose the expanded d gap h' separating precisely the same low and high macros, not splitting a cluster. The gap pressure Q_{u,v} was defined from the union of low-side and high-side cumulative rank rectangles and the gap rectangle. For each such cut function G,H (role1 output d prefixes and role2 input d suffixes) with no other threshold, a macro contributes one eligible representative iff its minimum d is at most the prefix cutoff, or its maximum d is at least the suffix cutoff. At a cut lying within the d interval of a cluster, both cumulative functions include that macro, exactly as at its old d rank. At a cut between distinct clusters, both functions equal those at the corresponding old inter-macro gap. At the boundaries all inclusive equalities are preserved. The whole set of cumulative pairs (G_A,H_A,G_L,H_L,G_R,H_R) over the relevant cuts therefore has exactly the same values as before, possibly repeated (with thresholds in the same gap also yielding existing boundary states). The low/high macro partition is unchanged. The rank rectangles defining Q_{u,v} agree for every positive integer u,v; so
  Q_{u,v}(A_expanded,h')=Q_{u,v}(A,h)
and likewise the minimum Q is unchanged. This is a simultaneous statement for all u,v, not an approximation or a comparison of only global role heights.

Finally the exact clipped mixed-difference pressure of the expanded stock with clip level m is
  C_m(A_expanded)=sum_b (H_l(R_b)−m)_+,
from the preserved two opposite banks and the full-macro rectangle inclusion just proved.

## 3. Equivalence over the no-coherent class

Suppose the unit one-stock clipped criterion
  C_m(P)+m Q(P,h)>=|P|
holds for every no-coherent rank stock P, every d gap and every integer m>=1. Fix no-coherent A and positive rational weights w_x=l_x/m with positive integers l_x,m. Use the expansion of §2. It remains in the no-coherent class, and the asserted criterion at level m gives
  sum_b(m H_w(R_b)−m)_+ + m Q(A,h) >= m sum_x w_x.
Divide by m. This is exactly the dual inequality of §1 for the rational weights. For arbitrary nonnegative real weights choose a sequence of strictly positive rational vectors converging coordinatewise, including weights approaching zero. The bank and Q are fixed on A; each H_w is a continuous maximum over finitely many linear chain weights, so the inequality passes to the limit. No clone of length zero is required. Therefore every A in the class admits a fractional bucket cover of total expected used buckets at most Q(A,h).

Conversely assume every A in the class and every gap has such a fractional cover. Substitute w_x=1/m in the LP dual inequality. Then H_w=H_0/m for the unweighted ordinary0 rank in every rectangle, and multiplying by m yields exactly C_m(A)+mQ>=|A|. Thus the *universal* clipped criterion and *universal* fractional Q-budget property are equivalent in this class. The same argument works abstractly for any hereditary rank class closed under these ordinary0 microchain expansions. Neither universal assertion is proved here. Combined with the prior shifted Hall theorem, the budget interpretation gives a rigorous composition target rather than an unjustified rounding step.
