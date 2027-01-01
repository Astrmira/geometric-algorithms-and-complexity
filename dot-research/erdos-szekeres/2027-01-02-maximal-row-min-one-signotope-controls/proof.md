# Finite necessary-sign-table control for maximal-row min-cost-one conjecture

This is a finite exhaustive control only, not a general proof. The target checked is that the maximal abstract row scores under coordinatewise maximal legal E have regular mass <=D when every t>=1. The actual weighted conjecture would follow from this sufficient row property plus the already proved tail bound, but the sufficient property has not been established in general. Zero-cost counterexamples to it are already documented.

## Why the enumeration covers all relevant actual stocks
An x-ordered general-position point set determines signs χ(i,j,k) in {+,-} on increasing triples, where + means a cup triple. For four ordered points p<q<r<s, the signs in order χ(p,q,r),χ(p,q,s),χ(p,r,s),χ(q,r,s) have at most one sign change. To see this necessity, denote consecutive slopes a,b,c. If a<b<c all four signs are positive, and if a>b>c all are negative. In the remaining cases the extreme signs differ. For example if a<b and c<b, the first sign is positive and last negative. If the second is negative then the weighted average of b,c is below a, so c<a and hence c is below the weighted average of a,b; the third is negative as well. The reversed case is symmetric. This excludes all alternating returns and proves the condition. Furthermore χ(p,q,r)=χ(q,r,s)=- would be a four-point cap, so is forbidden.

The replay recursively appends the rightmost vertex, enumerating all signs on triples containing it by extending pair assignments. At each assignment it checks every newly completed quadruple for the one-change condition and the forbidden double-negative cap pattern. Existing quadruples remain checked from the previous stage. Thus it enumerates a superset of all actual GP/no-four-cap order types, without asking whether a particular sign table is stretchable. This use of a necessary-sign-table superset permits finite universal coverage at the tested sizes; it does not imply all enumerated tables can be realized.

For each sign table, exact integer edge-state dynamic programming computes longest cup/cap endpoint ranks, individual ranks and whether each edge begins a two-edge cap. For each enumerated cost list the full canonical minimal D recurrence is applied, then coordinatewise maximal E at that D by backward recurrence. The maximal numerical e,b scores of the separate maximal-row note are then computed from the edge-type implications. All scores are integers; regular mass is summed in exact dyadic integer units (largest tested cost five). The replay asserts regular mass <=D for every table.

## Counts and result
* n=3: 2 necessary sign tables (generation only).
* n=4: 7 (generation only).
* n=5: 39 sign tables times all 3^5 cost lists in {1,2,5}, giving 9,477 checks.
* n=6: 331 times 3^6, giving 241,299 checks.
* n=7: 4,184 times 3^7, giving 9,150,408 checks.
* n=8: 77,561 times all 2^8 cost lists in {1,2}, giving 19,855,616 checks.

Total 29,256,800 sign/cost tables, zero failures in the completed run. The replay includes additional explicit score-validity assertions and uses integer dyadic numerators in place of the original exactly representable binary fractions. No interpolation in n, no higher cost levels, and no complete stretchability enumeration is claimed. This is a reproducible finite check supporting the minimum-cost-one row conjecture, not evidence sufficient to call the original question solved.
