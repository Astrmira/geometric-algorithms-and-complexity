# Seven distinct owners in a pure-axis sibling bank: sharp counterexample

The bound seven for pure shared suffix from pure-suffix-owner-bound.md is sharp already at L=4, D=2, t=2. Thus local per-sibling-bank capacity six cannot be a universal proof, even for uniform t, actual planar general position, and a single pure horizontal tail bit.

Use x_i=i, i=0,…,7, and y=(-5,0,2,3,30,35,70,300). Capacities E=(1,2,2,2,3,3,3,4), F=(3,2,2,2,1,1,1,0). These are exact integers; all 56 triples are noncollinear, all 28 pair caps and all individual chain caps are legal under exact BigInt slope ordering. Reverse scan gives the following complete core families:

| i | full words |
|---|---|
| 0 | 0001 |
| 1 | 0011 |
| 2 | 0101 |
| 3 | 1001 |
| 4 | 1011, 0111 |
| 5 | 1101 |
| 6 | 1110 |
| 7 | 1111 |

Thus all eight prefix-three words at suffix 1 are occupied by seven distinct points. The neighboring suffix-0 bank has one point, so this is not a counterexample to the weighted bound: n=8≤3⋅2²=12. It directly disproves the proposed isolated sibling-bank capacity 6. This example was found by a geometric construction rather than a random search: the first three weight-one points are a two-edge cap, then the two weight-two points are a cup with much higher slopes to the right auxiliary point; the intermediate slope ordering lets the weight-one points consume the common H suffix before their cap is processed. The external all-H point is rightmost and leaves the scan unchanged.

The exact native control checks pair and individual chain capacities, GP, disjoint full families and all eight occupancies; replay node seven-owner-counterexample.js and compare seven-owner-counterexample.json.

## Additional necessary witness inequality

For an arbitrary legal D=2 table, whenever X_j has reached a below its initial E_j, trace its last decrement and those of the subsequent vertices to a terminal h. This gives a cup j→…→h with ℓ≥1 edges, E_h=a+ℓ, whose initial slope lies at least as early in the descending scan as this decrement. Prepending any selected cup of length u from i to j whose last slope is strictly smaller than that first witness slope yields U_i,h≥u+ℓ. Since C_i,h≥1, legality implies a≥u−F_i+2. This works with actual intermediate points not belonging to the selected bank.

For shared pure suffix 1^r, prefix length 3, and selected weight-two point i before a weight-one point j, there cannot be another selected weight-one/two point k between them. Since F_i=1, i,k,j is a cup of length two. By the relative prefix-weight lemma, the event k→j is in the prefix of j; it cannot itself change X_j, so a=X_j≤1 is achieved earlier by a nonempty witness. The necessary inequality would demand a≥2−1+2=3. Thus among selected weight-one/two points their horizontal order is increasing weight except possibly a single adjacent swap of the last weight-one/first weight-two point. This is a genuine constraint but does not preclude the displayed seven-owner bank.
