# Main seven-safe-five stock: disjoint Radon pools with local GP saturation force at least 24 uniform sign changes

## Statement

Fix the sixteen rational Euclidean sites supplied in input.json, and lift them to the homogeneous S³ rows with an additional fixed north-pole label 16. This is the published main seven-safe-five stock, not an arbitrary sixteen-site configuration. The 6188 oriented five-row determinants are all nonzero and establish the base sign table. Its exact ordinary ball trace catalogue has exactly seven safe five-masks
17419, 4291, 3220, 2480, 3248, 28992, 47168.

For any other uniformly affine-general-position lifted seventeen-label realization (with the same ordinary-ball meaning of label 16 as pole), if it contains a strict three-trace within every one of these seven base-safe masks, then its oriented rank-five minor sign table differs in **at least 24 entries** from the base table (also after a global negation of all signs). In particular any uniformly general-position ordinary ball stock with no safe five and these labels must have sign distance at least 24 from this fixed stock. This is a necessary sign-distance statement, not a sufficient condition, coordinate-distance lower bound, or proof of free $H(16,3)$.

We use the previously certified 21 lower bound from seven disjoint determinant pools, then increase three of their local minima using genuine Grassmann–Plücker consistency. The original 21 bound still holds with final zeros counted as changes; the new 24 bound is stated only for uniform rank-five final signs.

## Base circuits

For a six-label set $W=(w_0,\ldots,w_5)$, the signed cofactors $r_i=(-1)^i\det R_{W\setminus\{w_i\}}$ give a nonzero full-support homogeneous dependence. A strict cap selecting labels of a triple $T$ and excluding all other labels and pole cannot exist when $T\cap W$ is either the positive or negative support of this dependence: taking that choice of sign, the sum of the strictly positive signed affine evaluations weighted by the dependence cannot equal zero. Positive homogeneous row denominators preserve affine signs. Thus, if all six corresponding minor signs remain unchanged in the final realization, the aligned original circuit persists and prevents the trace. (The actual magnitudes need not persist.) It suffices for the final sign set to hit each aligned-base circuit.

The finite data contain, for each of the seven masks $H$, all ten triples $T\subset H$ and a list of $q_H$ base-aligned circuits with mutually disjoint sets of six determinant indices within this triple. Every such circuit lies in that mask's determinant pool; all seven pools are pairwise disjoint, although the circuit sets for distinct alternative triples within a single pool may overlap arbitrarily. Hence realizing any triple in $H$ forces at least $q_H$ sign changes in its pool. The seven values (in the order used by pack.json) are $2,3,3,4,3,4,2$ with sum 21.

## Increase by one in three specific pools

The supplied enlarged pools still include all previous packed determinant indices and are pairwise disjoint. Their sizes are 62,201,111,163,197,202,69, for a total of 1005 distinct minor indices.

For an improved pool $H$ of quota $q=q_H$, suppose a final realization contains any fixed $T\subset H$ and exactly $q$ sign changes inside that pool. It must change at least one entry in each of the $q$ pairwise disjoint packed circuits for $T$. Therefore every one of them is hit exactly once, and **no other entry in this pool changes**. Thus there are exactly $6^q$ possibilities within the pool, a Cartesian product of the six choices in each packed circuit. These are not candidates for the whole sign table; all external signs may be anything.

For each local saturated choice $D$, independently reconstruct the set of every original $T$-aligned six-label circuit all of whose determinant indices belong to the enlarged pool. If one such circuit is unhit by $D$, it remains an obstruction in *any* exterior completion. Otherwise check every rank-five short Grassmann–Plücker relation whose six determinant entries are all within the same pool. For a common three-label set $S$ and four other distinct labels $a<b<c<d$, the three products, with their alternating signs, satisfy
\[
p_{Sab}p_{Scd}-p_{Sac}p_{Sbd}+p_{Sad}p_{Sbc}=0.
\]
All individual minor indices in the code use sorted labels. Sorting the inserted pairs with the common $S$ incurs the same total parity in each of the three product terms, so the identity is unchanged up to a common sign. In uniform signs the three signed terms cannot all have the same sign. Check the sign terms after the prescribed local flips, still with no exterior dependency. If all three coincide, this local choice cannot be part of any real uniform rank-five determinant table.

The exact replay independently verifies every one of the local alternatives for the three improved pools:
- $H=17419$, $q=3$: 2160 choices across ten triples, 1452 refuted by unhit Radon circuits and 708 by a same-pool GP sign violation.
- $H=47168$, $q=3$: 2160 choices, 360 by Radon and 1800 by GP.
- $H=28992$, $q=4$: 12960 choices, 7164 by Radon and 5796 by GP.

Thus each of these pools must spend at least $q+1$ changes. The other four keep their original quotas. The pairwise disjoint total increases from 21 to 24.

The theorem holds even if sign distance is measured after choosing either global orientation of the final signs, since a global sign negation does not change a signed circuit partition up to reversal, and does not change any GP product.

## Independent complete replay

The verifier does not run or rely upon the pool-discovery heuristic. It reads only the original exact rational stock, the previous exact circuit packs, and the explicit enlarged pools, regenerating all determinant, circuit and short GP data.

It recomputes the 6188 exact integer minor values, all 12376 six-label signed homogeneous dependencies (2722 of size split 2/4 and 9654 of split 3/3), checking all 61880 corresponding kernel equations literally. It enumerates all 680680 short rank-five GP relations, keeping 284 whose six indices are all within one of the seven pools, and verifies their exact integer three-product identities and base sign consistency. It then checks the packed base-aligned witnesses, disjointness, all ten target choices per hole, and all 17280 saturated local alternatives as above.

An initial greedy pool search considered orders of the seven pools and tried to refute each local saturated choice by adding the fewest new indices from currently unowned indices; the final certificate was obtained in order trial one. No claim of optimality of 24 is made, and the independent verifier is exhaustive for this certificate regardless of the discovery search's success or failure on other orders.

Any physically realizable non-uniform final stock might be handled by separate perturbation considerations, but this packet makes no additional degenerate-distance claim beyond the original 21.
