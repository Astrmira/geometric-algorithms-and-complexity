# Global single-reference rank-three GP equivalence and cubic mixed completion for the six-hull opposite-gate solver

## 1. General fixed-reference characterization

Let χ be a uniform alternating rank-three sign table on any number of labels. Fix one reference label r. For each pivot p≠r and each pair i,j outside {p,r}, define the normalized pair sign

    τ_p(i,j) = χ(p,r,i) χ(p,r,j) χ(p,i,j).

Then χ satisfies all uniform rank-three three-term GP sign identities **if and only if** for every such p the τ_p comparisons are a transitive tournament, equivalently for every triple a,b,c outside {p,r},

    not (τ_p(a,b) = τ_p(b,c) = -τ_p(a,c)).

The rank-two contraction at p proves necessity: reorient each ray by its sign against the reference ray r, and the normalized signs are exactly the order of rays in the positive open semicircle. Conversely the no-three-cycle condition gives a strict total order, and by placing these reoriented rays at increasing angles in (0,π) with reference ray r at angle zero, the complete rank-two table at p is represented. Thus every GP identity with pivot p holds, whether or not it includes r. For any five-set containing r, all its other four pivot relations hold. The exact five-label duality redundancy lemma proved in the preceding compact extension equivalence theorem (manifest c024761d8a3c742bb59433f427558a8e237fdf933a459648a217c50ba753b421) implies the fifth relation with pivot r. This exhausts the full uniform rank-three signed GP system. Acyclicity remains a separate alternating four-circuit condition.

This characterization replaces general shared-pivot GP product comparisons by transitive normalized rank-two tournaments. If signs are Boolean variables, define each needed τ product with a shared exact parity auxiliary and forbid its two possible three-cycles by two ternary clauses. The identity holds for abstract nonstretchable sign tables as well as actual stocks.

## 2. Precisely missing layer in the existing gate encoding

In the six-hull opposite-gate encoding use H0 as the reference r. The H0 angular order of the inner labels I_0<I_1<... is prescribed, and H3 has opposite pair signs. The existing one-center chord types and exact pair_joint compatibility table ensure that every restriction consisting of the six hull labels and at most two distinct inner labels is a valid uniform acyclic rank-three table. Thus every GP condition in a reference-containing 5-set with at most two inners is already satisfied. The existing pure-inner four-point signotope condition is exactly normalized transitivity for reference-containing 5-sets consisting of H0 and four inners: in their increasing inner order, the four sorted triple orientation signs must have no alternating three-subsequence. This equivalence is independently verified for all sixteen possible four-sign patterns. It also excludes positive alternating four-circuits of all inner labels.

There remain only reference-containing five-label sets

    {H0, h, I_i, I_j, I_k},  1≤h≤5, i<j<k,

with exactly three inners and one additional hull label. For every such set add the normalized three-cycle exclusion at each of its four non-H0 pivots. Every reference-containing five-set is then covered, so by §1 all uniform GP identities on the entire mixed hull/inner stock hold.

For full acyclicity, four-sets with at most two inners are already covered by the exact pair table, and all-inner four-sets by signotope. A four-set containing H0 and three inners is automatically acyclic because its H0 pair signs all have the prescribed positive forward sign. The remaining four-sets {h,I_i,I_j,I_k}, h≠H0, obtain the two exact clauses forbidding all four alternating circuit signs equal. Thus this mixed augmentation completes the **entire uniform rank-three GP and acyclicity system** relative to those precise existing baseline semantic restrictions. It does not automatically add physical realizability or any missing no-seven condition.

## 3. Exact compatibility with the existing semantic variable map

The standalone compile_gp.py function accepts the existing variable key→DIMACS id dictionary and inner count, adds only new shared parity auxiliaries with key mixed-gp-product, and generates the mixed clauses. It does not require re-generating the large original CNF. The semantic sign-literal mapping is exact:

* All sorted hull triples have sign +.
* A sorted hull pair with one inner has its existing nine-diagonal chord bit, or fixed hull-support sign on an adjacent/wrap pair.
* A sorted hull-plus-two-inners triple uses H0=+, H3=−, H1/H2 equal to the first two maskbit variables, and H4/H5 equal to the negatives of the last two maskbit variables.
* A sorted all-inner triple is the existing chi bit. Alternation is applied for any other order.

Normalized τ products cancel repeated variables and fixed signs, then share a parity auxiliary by the remaining sorted variable set. Every two/three-variable product equivalence is obtained by its complete Boolean truth table. Three-cycle and acyclicity clauses are exact, with tautologies safely discarded. There are O(m^2) product auxiliaries and O(m^3) added clauses for m inners because the only remaining sets use three inners and one fixed-choice non-H0 hull label. The original pure-inner signotope and two-inner compatibility assumptions are essential for this compressed **mixed-only** completion; without them additional constraints would be needed.

For m=27 the deterministic semantic-only mapping yields 2,457 new product variables and 135,486 clauses. The recorded SHA of the sidecar under this synthetic base mapping is in stats.txt. Different baseline variable ids can change literal ordering/hash but not the underlying valid constraints. To integrate with an existing complete CNF and its vars.json, run:

    python append_gp.py original.cnf new.cnf

The script streams the original clauses, updates the header, appends the new clause layer, and writes the corresponding new variable mapping without overwriting the input.

## 4. Independent finite equivalence controls

Run python verify.py. It independently reconstructs all 26 valid one-center types, all seven gate-compatible pair masks, and the exact original 712 allowed ordered two-center type/mask combinations by direct full small GP/acyclic tests. It then exhaustively enumerates every ordered three-inner signature whose three pair restrictions pass that pair table, and both signs of its inner triple. For each of 65,308 such candidates it compares every semantic triple literal to the direct sign table, evaluates every compiled mixed clause with exact parity-auxiliary values, and independently evaluates all direct full GP relations on every five-set containing all three inners and two arbitrary hull labels (not merely H0), plus all relevant acyclic four-circuits. The two predicates agree in every case: 28,360 pass the entire mixed rank-three/acyclic system and 36,948 fail it. Thus pairwise physical/order-type compatibility alone leaves many invalid mixed three-inner tables, which this exact layer excludes.

The checker also independently verifies the pure-inner signotope row-transitivity equivalence for all 16 signs, validates the complete semantic sign mapping and all mixed clauses on the newly certified actual integer full-prime real32 stock, and regenerates the full n=27 semantic-only clause/hash control. No free27 solver UNSAT or complete ES(7) upper bound is claimed by this packet. It supplies a general exact rank-three completion for the existing relaxation and an implementable sidecar to facilitate that separate global solve.
