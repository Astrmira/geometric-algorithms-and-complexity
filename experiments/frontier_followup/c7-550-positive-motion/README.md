# Robust C7 movement barrier at the strict 550-trace reference

The known 550-trace reference layout required changing at least 25 labeled coordinates to complete all 621 prescribed strict three-site balls. This packet gives an **explicit positive simultaneous-motion threshold**: at least 25 labels must move by more than the dyadic distance in CHECK.txt, in infinity norm in carrier units. Other labels can move arbitrarily, and all balls can be completely reassigned. This is not an upper bound on arbitrary layouts, an impossibility of completing the instance, or a new 551-trace construction.

Reuse the exact weighted 47-blocker packing of total 73/3 with per-label capacity 1, but now check that every retained support remains an obstruction under a common positive perturbation. For each five-label support in the reference, translate by one **fixed old anchor** and write P_i for the resulting positions in carrier units. Let c_i be the signed affine cofactors (each is a 3×3 determinant after subtracting one of the four retained rows), with overall sign chosen to match inside coefficients positive and outside negative. The exact checks establish all c_i≠0 with that sign, sum c_i=0, sum c_i P_i=0, and positive strict lifted gap L=Σ c_i||P_i||². If a strict ball realized the desired membership on this support, then multiplying each strict signed ball inequality by the positive absolute cofactor and summing would give a quantity with sign opposite to L, a contradiction.

For perturbations of each included site by at most epsilon in infinity norm (epsilon<=2^-60), each entry of the row-subtracted 3×3 volume changes by at most 2 epsilon. If the old volume matrix is A, bound the magnitude of determinant change by epsilon times
```
 B_i=2 sum(abs(2x2 minors of A)) + 8·2^-60 sum(abs(A_entries)) + 48·2^-120 .
```
The first term is the exact linear derivative absolute norm under this box. For the quadratic term each fixed old entry belongs to two permutations and has at most 4 epsilon² from the other two entries; the cubic term has six permutations of three perturbations of size at most 2 epsilon. For the perturbed lifted gap, a direct product bound gives
```
 |delta L| <= epsilon sum_i [ B_i Σ_k (|P_i,k|+1)^2 +
                              |c_i| Σ_k (2|P_i,k|+1) ].
```
The checker imposes twice a safety margin in both the cofactor and lifted-gap sign tests, entirely with fractions. In a complete new realization every support must therefore contain a label moved beyond the printed threshold, regardless of all positions outside that five-label support. Fractional packing duality says any such labels have cardinality at least ceil(73/3)=25.

Reproduce the site coordinates with the included exact 550 reference generator (the script emits only its labeled site row); the original reference and 47-support roster were already certified in the 550 construction and deletion-relaxation packets. Run `node export.cjs | diff - SITES.json` and `python -B check.py | diff - CHECK.txt`. This replay does not use numerically bounded ball centers, a geometric LP solver, or any branch/site cut restricting how the final balls are chosen.
