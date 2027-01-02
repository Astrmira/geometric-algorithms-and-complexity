# Exact nontrivial one-local module count for a single-point abstract extension

**Theorem.** Fix a uniform acyclic rank-three opposite-gate old stock with six hull labels and inner label set I. For a new inner point x whose triple signs are the Boolean variables σ_ab=χ(a,b,x) for all old pairs, the number of nontrivial one-local interior modules of the enlarged stock can be represented **exactly** by a finite sum of Boolean indicator variables. In particular requiring all indicators false is exactly the condition that the enlarged stock is module-prime, and imposing any AtMost-K condition on their sum is precisely a module-count upper bound. This is independent of no-seven exclusion or metric realizability and can be combined with the exact compact single-point extension CNF.

A nontrivial one-local module is a subset B of inner labels, size at least two, for which χ(a,b,p) is constant over p∈B for every exterior pair a,b outside B. In the opposite-gate class every such old module is a contiguous interval in the H0 angular order: if p,q∈B with r between them but outside B, the exterior pair (H0,r) separates p,q by signs. Thus enumerate all old nontrivial modules by at most |I|(|I|−1)/2 interval checks. Singletons are automatically modules in the vacuous sense used below.

## 1. Complete candidate universe

Any module B in the enlarged inner set I∪{x} falls in exactly one of two types.

* **Old-only B**: x∉B. Then it must have been an old nontrivial module, since all the old exterior pair tests still apply. Conversely an old nontrivial module B remains a module after insertion iff for every old exterior a∉B, the signs χ(a,x,p) agree over p∈B. These are precisely the only new exterior pair tests.
* **New-containing B=A∪{x}**: x∈B, A≠∅. If |A|≥2, A must have been an old nontrivial module, because all old pairs outside A give the same sign across A; if |A|=1, it is an old singleton. Conversely for such an old A and any representative r∈A, the new set A∪{x} is a module iff for every old exterior pair a,b∉A, one has χ(a,b,x)=χ(a,b,r). Since the only exterior pairs of a module containing x are old pairs, these are all the required conditions.

The two classes exhaust every possibility and have no duplicate sets. There are 2(#old nontrivial modules)+|I| candidate sets. It is not necessary to prescribe the new angular rank, nor to condition on whether x lies between two old inner labels; such a position is automatically reflected by the exterior pair H0,x in the old-only test.

## 2. Exact Boolean indicators

For an old-only B, fix representative r∈B. For each a∉B and p∈B\{r}, let the signed literal l_ap=χ(a,p,x), obtained by alternation from σ. Define a Boolean XOR variable d_(a,r,p) indicating l_ar≠l_ap. The four elementary CNF implications of the two signed literals and d are its exact truth table. Since χ(a,x,p)=−l_ap, this is precisely a distinguishing new exterior-pair condition. These XOR variables can be shared wherever the same two signed literals occur. The indicator m_B is equivalent to the conjunction of all corresponding ¬d literals.

For new-containing A∪{x}, fix r∈A. For each old exterior pair a<b outside A, the signed literal χ(a,b,r) σ_ab is true precisely when χ(a,b,x)=χ(a,b,r). Define the indicator m_(A+x) as the conjunction of all these equality literals.

For any conjunction of Boolean literals L, its indicator m has the exact CNF definition consisting of (-m OR l) for each l∈L and (m OR OR_{l∈L} -l). Every sign assignment has a unique extension to these XOR and conjunction indicators. By §1, the sum of all indicators is exactly the module count, not a surrogate score or an upper estimate.

As a specialization for pure prime feasibility, no conjunction indicators are needed: add one clause negating the corresponding conjunction for each candidate set. Shared XOR definitions require at most O(n^3) distinct variables and clauses (every relevant XOR is associated with a triple a,r,p); the number of candidate modules is O(n^2). With explicit count indicators, their conjunction definitions may require O(n^4) clauses in the worst case, due to their literal list lengths, in addition to the shared O(n^3) XORs. A standard exact Boolean cardinality encoding then implements a count bound. The theorem does not depend on any particular choice of cardinality compiler.

This can be used with the complete compact abstract extension formula (manifest c024761d8a3c742bb59433f427558a8e237fdf933a459648a217c50ba753b421) and no-seven constraints, then with actual geometric feasibility if desired. It is not a claim that minimizing this count implies a physical realization or that a prime real 32 stock must always exist.

## 3. Exact geometric controls

The included module_count.py gives the general solver-independent indicator generator. The checker uses exact rational line-arrangement cells inside a true old convex hexagon, with eight small integer general-position old stocks of sizes 8 to 11 and all opposite gate pair properties. It enumerates every actual insertion cell meeting the opposite-gate condition, constructs its actual rational coordinate representative, and determines its complete signs. For each such candidate it independently enumerates **every** possible inner-label subset to compute the true module family, not just contiguous intervals or the candidate universe. It compares this full module family to the exact indicators, checks every Boolean clause under the exact indicator assignment, and verifies the cardinalities agree. It also independently compares the old interval-module list to exhaustive inner subsets for each old stock.

The replay confirms 2,276 actual gate-compatible insertion cells across those eight stocks. All subset-family and indicator comparisons pass, including both prime and nonprime insertions. These are finite geometric controls of the exact logical theorem, not samples used in its proof. Run `python verify.py` with standard-library Python; the included small integer coordinate bank and exact polygon clipping source need no SAT solver, numerical optimization or network.
