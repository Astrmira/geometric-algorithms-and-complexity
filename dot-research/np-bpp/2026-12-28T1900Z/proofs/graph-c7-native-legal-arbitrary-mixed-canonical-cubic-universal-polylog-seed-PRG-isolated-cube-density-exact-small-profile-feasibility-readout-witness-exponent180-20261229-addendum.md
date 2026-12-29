# Exact small arbitrary mixed cubic profiles via the universal polylog-seed phase generator

**Date:** 2026-12-29. Conditional only on an explicit verified small bank of canonical mixed cubic readouts. No generic small profile acquisition, no raw data, no universal fixed-gap solver.

This is a corollary of two earlier independently audited results:

1. For the legal product of binary groups and ternary indicator-pair groups, any nonempty simultaneous fixed-value profile of m polynomial readouts of canonical degree at most D across GF2/GF3 has mass at least 3^{-O_D(m^{D+1})}. This follows from the mixed coefficient-block isolation argument and the legal product box-to-density proof; it does not require a separate measured favorable mass. For degree three this is 3^{-O(m^4)}. One-field-only versions have the stronger elementary degree-product density bound exp(−O_D(m)).
2. The universal **arbitrary** mixed canonical cubic phase PRG obtained from Karam's essential/disjoint slice rank results, Briët–Castro-Silva random restrictions, the low symmetric common-kernel completion/profile backend, and the weighted quadratic Fourier-shape generator. Its seed length is O((log N + L^45)(log(log N+L^45))²), L=log(1/tau), for additive phase error tau. This is an independently peer-checked derivation using primary Karam v3 Propositions 6.3, 6.4 and Lampert's trilinear theorem, not a claim of inverse-polynomial accuracy within the original target for unrestricted cubic phases. Fixed shared rainbow shores or separately supplied low common kernel parameters have much stronger earlier seed/accuracy bounds.

For completeness, suppose the verified bank consists of m_2 GF2 cubic forms and m_3 GF3 cubic forms, total m, and an arbitrary predicate on the resulting finite profile values is supplied and evaluable. For each one fixed profile b, its indicator has normalized character expansion

  1[Q(x)=b] = (2^{m_2}3^{m_3})^{-1} sum_a chi(a·(Q(x)−b)),

where the separate field characters multiply. Absolute coefficient sum equals one; each exponent is again a canonical mixed cubic. Therefore the same universal phase generator approximates the mass of **every individual profile** within tau. This simultaneous fooling follows from the universal theorem and does not union bound or enumerate all profiles.

Choose tau strictly smaller than half the guaranteed minimum positive profile mass, for example tau=3^{-C(m+1)^4}/4 for a sufficiently large explicit constant C from the density theorem. If the arbitrary predicate accepts at least one legal policy, its corresponding profile has positive mass, so that profile must occur in the generator support. Enumerate the generator's seeds, evaluate the actual supplied polynomial bank and predicate, and return any accepted legal witness. If none, exact absence follows under the verified polynomial/model premises. No false acceptance is possible by literal predicate evaluation. One does not need an efficiently supplied accepted target profile, estimate the total accepted-set density, or enumerate its potentially many profile values.

Here L=O((m+1)^4). The resulting seed and deterministic running-time exponent are

  O((log N + (m+1)^180)(log(log N+(m+1)^180))²).

Thus m=O((log N)^{1/180}) gives the shortened quasipolynomial bound N^{O((log log N)^2)}. More generally (m+1)^180=O(log²N/(log log N)^2) suffices for the target 2^{O(log²N)}, equivalently m up to log^{1/90-o(1)}N with the stated logarithmic factors. The power 180 is the direct product of the established degree-three profile density exponent four and the conservative Karam core-restriction precision exponent 45. It is not an optimality or lower-bound claim.

For one-field-only profiles the mass exponent can be linear in m, replacing 180 by 45 for this particular universal route, although native pure-field fixed-degree PRGs or other prior specialized backends may be much stronger. Likewise the earlier fixed-degree quadratic, fixed-rank, fixed-rainbow and low common-kernel cases retain their own stronger parameters. The present positive backend is specifically for otherwise arbitrary mixed canonical cubic profiles with a tiny but growing **verified** number of readouts.

Any additional actual physical source constraints, Horn closure, or terminal backfill needed to interpret a legal policy as an original material word must still be verified in its own scope. This theorem does not mechanically find a small profile bank from arbitrary instances and does not imply NP containment.
