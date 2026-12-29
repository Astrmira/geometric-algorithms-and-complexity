# Exact exponential raw sign cancellation on a connected balanced exact5 SAT family

This independent control identifies a strict limitation of the direct even-occurrence absolute matching sampler, even on satisfiable sources. It does not rule out block resummation or other expansions.

Use C7 notation P=2^{-n} sum_{sigma} product_r(c_r(sigma)+t(3-c_r(sigma))), where c_r is the number of true literals. The same even occurrence expansion after erasing signs equals A0=P for the all-positive signed version of the same unsigned incidence graph; this follows term by term by setting all literal signs positive. Thus A0≥2^{-n}3^m by the all-true assignment contribution.

Assume exact5, with each variable having 3 positive and 2 negative occurrences (or reverse, which a variable gauge normalizes). For every assignment total number of true occurrences is at most 3n. Since m=5n/3, average c_r≤9/5. AM-GM (all factors positive for t>0) gives
P ≤ ((9+6t)/5)^m.
Hence
A0/P ≥ exp(n[(5/3)log(3/(1.8+1.2t))−log2]).
For any fixed 0<t<(3·2^(−3/5)−1.8)/1.2, the exponent coefficient is strictly positive. In particular t=1/16 does so. This is independent of satisfiability, so raw root R cannot have universal quasipolynomial bound even on balanced satisfiable inputs. Variable sign flips do not change any even-incidence term sign. A new resummation or different representation is needed.

## Explicit infinite proper connected YES control

For every n=3b≥6 take variables indexed modulo n. For each of five layers, partition into consecutive triples starting at offset o_l∈[0,1,2,0,1], i.e. clause j has variables (3j+o_l+i) mod n for i=0,1,2. In each layer the sign of a variable depends on its residue mod3 according to the rows [110],[101],[011],[100],[011] respectively (1 positive). Each variable is in exactly one clause per layer, with exactly three positive and two negative occurrences; all rows contain a positive literal. All-true is a satisfying witness. For n≥6, distinct offsets mod3 have distinct triple scopes, while repeated offsets use distinct sign patterns, so no duplicate signed clause. Offsets0 and1 connect the ring of triple blocks. Every clause proper.

At t=1/16 enumerate every truth assignment by exact integer arithmetic, multiplying row factors 16c+(3−c). Common denominator 2^n16^m cancels. Results n=6,9,12,15: literal satisfying assignment counts 10,34,114,374; exact R approximations 61.6038,473.9551,3690.9036,28770.7896. All degree, uniqueness, connectedness, true-occurrence cap and integer-scaled lower bound verified. The analytic inequality, not these data, gives the asymptotic boundary.

Scope: the absolute sum A0 of the raw direct sign expansion. No implication for all matching-based, signed-contraction, block-resummed, or general SAT algorithms.
