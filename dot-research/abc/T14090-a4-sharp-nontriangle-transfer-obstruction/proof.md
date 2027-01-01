# A4 — sharp local obstruction to purely triangular angle adjustment on a real seven-gon

## 1. The restricted mechanism and theorem

The exact angle-structure formulation of continuous shaving on a generic convex polygon has all ear-boundary angles forced π/2. For every crossing strictly in K₂, exterior angles in its opposite cell sectors alternate x,1−x (units π). Set all these initially to 1/2. A K₂ cell of k corners then has signed mass k−4. Only triangular cells have negative initial mass. One natural proposed construction is therefore to change only crossings incident to at least one of those triangles, in order to repair them and preserve all other nonnegative masses. This would be a local repair scheme, not the full problem if unrestricted angles were allowed.

The following actual generic strictly convex 7-gon refutes that scheme even if the permitted triangular-incident angle changes can be arbitrary signed changes in their entire allowed range:

            (0,0), (75,2925), (148,7232), (156,7744),
            (228,14800), (310,23574), (343,30141).

It has 22 physical K₂ cells and 14 inner crossings; 3 triangular cells; 9 crossings incident to triangles and 5 other crossings. Every genuine feasible shaving angle structure on it must satisfy

             ∑_{inner crossings not incident to any triangle} |x_e−1/2| ≥ 1/2.

The lower bound is sharp, by an explicit actual angle allocation, giving integer shaving mass3 on three real cells. So movement in the nontriangular portion is necessary even in this small stock, not merely an artifact of a failed restricted numerical solver. This does not refute ordinary continuous shaving. Indeed the full ordinary problem is known for every convex seven-gon by the earlier theorem.

## 2. Exact cell certificate

Label the 14 inner crossings by the lexicographic original alternating quadruple traversal used in verify.py, and at each choose the first and third sectors in its cyclic ray order as the positive sectors. Let y_e=2(x_e−1/2)∈[−1,1] for that pair. In each incident cell its mass change from baseline is +y_e in positive sectors, −y_e in negative sectors. Thus all feasible assignments must satisfy

              ∑_{e incident to cell C} s_{C,e} y_e ≥ 4−k_C,        (1)

where s_{C,e}=+1 or −1 alternately. All other (boundary) crossing angles remain forced π/2. The signed switch column representation is exactly the earlier angle theorem, with no extra hidden constraints.

The native geometric cell traversal in verify.py enumerates actual rational crossing points, the complete chord graph and all its convex cells via exact cyclic order and directed face walks. Restrict to K₂ by exact centroid signs against the singleton ear chords. The 14 inner crossings and all sector IDs are then physically observed. The 3 triangular cells are IDs18,28,48; the relevant eight-cell certificate Y consists of traversal IDs

                         17,18,19,28,29,30,32,48.

These IDs identify actual cells of the specific deterministic traversal in the independent verifier, not invented combinatorial cell types. Their corner counts are 5,3,5,3,4,4,4,3, giving Σ_{C∈Y}(4−k_C)=1. Direct exact summation shows that each of the nine crossing columns incident to any triangle has coefficient

                          ∑_{C∈Y} s_{C,e}=0,

whereas the remaining five crossing column sums, in their recorded crossing order, are +1,−1,+1,−1,+1. This is an exhaustive integer incidence certificate; see verify.py for exact reconstruction from the seven coordinates. Summing (1) over these eight cells yields

                ∑_{e not incident to triangles} (±1)y_e ≥ 1.       (2)

If all those angles remain at 1/2 the left side vanishes. More generally (2) implies ∑|y_e|≥1 on those five crossings, hence the stated ∑|x_e−1/2|≥1/2. This holds even allowing signed changes of any magnitudes within the allowed interval for the nine triangle-incident variables. It is not limited to monotone triangle-fixing adjustments. In particular any angle correction approach based only on immediate triangle-incident switches is incomplete.

## 3. Sharp actual attainment

There is an allowed angle solution on this very stock with y_e in the full lexicographic traversal order

                         (1,1,1,0,0,0,0,0,0,0,0,0,0,1).

The five nontriangle-incident crossings are positions 1,3,5,7,12 in zero-based order, so ∑|y_e| over them is exactly1. verify.py computes every cell mass k_C−4+∑s y and checks it nonnegative, verifies total3, and then independently checks all 28 maximal chord-cap equalities by determinant signs at the actual rational centroids of all eligible physical cells. Exactly three cells have positive unit mass. Thus the angle assignment is feasible by direct physical cap verification, and can be rendered continuous by sufficiently small disks or integer by the three centroids. Its exact nontriangular movement is 1/2, proving the lower bound sharp.

## 4. Interpretation

The certificate is a dual obstruction to a highly natural *restricted* repair mechanism. It is not a counterexample to the full nonnegative angle structure, to the universal continuous conjecture, or to integer feasibility in small sizes. It demonstrates that a valid transport proof must sometimes adjust crossings that have no triangular corner at all, despite the negative baseline masses occurring only at triangles. The preceding no-adjacent-triangle local observation therefore cannot alone make a greedy repair algorithm complete.

All controls are standard-library arbitrary-precision integer and Fraction arithmetic. No optimization solver is needed in the frozen verifier. Its complete native replay gives 22 eligible cells,14 crossings,3 triangular cells,9 triangle-incident columns,5 other columns, eight-cell RHS1, nine column sums0 and five ±1 as above, sharp deviation1/2, 3 positive physical cells and 28 strict-cap equalities.
