# A GP-consistent abstract 12-hole target after five old-seed sign changes, and an exact obstruction to realizing it by moving any one site

This is not a twelve-hole physical witness. The new real 13-hole stock is the literal endpoint in the preceding joint-neutral package, obtained from the original real 13-hole stock by the two finite basis flips [1,2,6,9,11] and [2,6,8,9,11]. It has h=4, e=87, 209 true triples and 13 safe five-sets. The original stock's radius-four barrier already proves that any physical improvement must have at least five changed sorted rank-five basis signs relative to it.

Run the radius-three necessary GP repair around the NEW real endpoint, on its now-96 distinct triples inside old safe-five subsets. There are 45,015 specified four-contact candidates, 45,315 repair branches and 15 different terminal-before-expansion supports. Among them there is one abstract improving support of size three:

    {0,1,4,7,10}, {0,1,4,7,13}, {0,1,4,9,10}.

Reverse these three finite basis signs of the new stock, leave every other sign (including all affine signs) unchanged. The complete abstract sign table satisfies all 680,680 three-term Grassmann–Plücker relations, checked by the exact replay, and its ball-contact reconstruction gains exactly one triple {0,1,8} while losing none. The old safe-five {0,1,8,11,15} is no longer safe, so there are 12 remaining abstract safe five-subsets and 210 abstract triples. Relative to the original seed these are five basis flips in total, beyond the radius-four barrier. This is only a necessary-condition-compliant abstract sign row, not a claim of physical realizability.

**The new exact geometry result:** There is no real affine/spherical general-position stock realizing this prescribed three-flip row by moving only ONE of the sixteen sites from the new physical stock and keeping the other fifteen coordinates fixed.

Proof. All three flipped determinants are linear in any one lifted row and depend only on the five labels in their basis. Consequently a site whose coordinate changes must belong to the intersection of all three changed basis sets, namely {0,1,4}. Otherwise at least one required changed sign remains its old nonzero value. It suffices to exclude movers 0,1,4.

### Inversion linearizes necessary sign constraints

Fix a pole p among the other two common labels and translate its actual coordinate to the origin. For any original site j≠p write d_j=x_j−x_p and Q_j=(||d_j||²,d_j), a homogeneous representation of q_j=d_j/||d_j||² after inversion. All first coordinates are strictly positive. The original north label maps to Q_16=(1,0,0,0). For any sorted five-basis K containing the pole, subtracting the pole's lifted row and expanding that row leaves the determinant of the four rows (d_j,||d_j||²). Moving the norm-square column to the first position has fixed parity; dividing each finite row by its positive ||d_j||² changes no sign. Thus the original lifted determinant and the affine inversion-chart determinant differ only by a fixed basis permutation sign. In particular desired SIGN CHANGES correspond exactly under this chart, even if the mover passes from near the pole to far away (it cannot collide with the pole in GP). For north rows the same expansion gives (0,0,0,1), whose rearrangement is (1,0,0,0).

For a fixed pole and mover m, take every original five-basis K containing p and m, including those with north. The other three fixed chart labels T=K\\{p,m} define a plane. Let the homogeneous row of the moving inverted point be (1,y), and let c=(c0,c1,c2,c3) be the cofactor vector from the three fixed rows Q_j, so

    det([ (1,y); Q_a; Q_b; Q_c ]) = c0+c1 y1+c2 y2+c3 y3.

The plane's required strict side is determined by the old sign at y=q_m, reversed if K is one of the three target flips. Multiplying c by this desired sign yields a necessary strict linear inequality B + A·y > 0. Positive homogeneous factors of the old mover ensure its exact sign may be taken using Q_m itself. We need not assume sufficiency of these 455 pole-containing halfspaces: an infeasible subsystem is enough to refute one-mover realization.

### Exact four-plane Farkas contradictions

For each mover 0,1,4 (and two redundant controls with alternate poles), the certificates.json file identifies four such required basis inequalities. Compute their exact signed coefficients from the actual fixed seed chart rows using 3×3 cofactor determinants. For four normal vectors A_i∈Z³, take signed cofactor weights of their 4×3 matrix: w_i=(-1)^i det(A rows except i), reverse the common sign if needed. The replay confirms every w_i is positive, and the vector sum ∑_i w_i A_i is exactly zero in all three coordinates, while ∑_i w_i B_i is strictly NEGATIVE. These four strict inequalities cannot simultaneously hold at any real y: summing their positively weighted left sides gives a strictly negative constant, while summing the strict right sides requires a positive value. This is a literal BigInt Farkas contradiction, not a numerical infeasibility report.

The three required mover certificates, displayed by their ORIGINAL 5-basis labels, are:

* mover 0, pole 1: {0,1,2,13,14}, {0,1,4,7,10}, {0,1,4,11,14}, {0,1,4,8,15}.
* mover 1, pole 0: {0,1,4,7,10}, {0,1,5,8,14}, {0,1,6,10,14}, {0,1,4,8,15}.
* mover 4, pole 0: {0,1,4,6,12}, {0,1,4,7,10}, {0,3,4,6,12}, {0,4,7,11,14}.

Two alternate-pole certificates (mover 0 or 1 with pole 4) also replay exactly. All five have strictly negative constant sums; no near-zero sign evaluation is involved. The numerical halfspace projection at mover 4 pole 1 did not discover a four-plane certificate, and we make no assertion about that particular relaxation, since mover 4 is already excluded using pole 0.

Combining the three certified movers with the shared-label necessity proves that attaining this specific abstract sign target from the real new seed must move at least TWO sites. It does not rule out arbitrary joint coordinate movement, or an improved physical stock with a different sign support, and does not prove the abstract row unrealizable in general.

## Replay and discovery scope

Run node target-replay.js stock.json to independently reconstruct the exact seed chirotope and strict triples, then flip the three indicated signs and test every GP relation and abstract contact trace. It reports the gained/lost triples and all 12 remaining abstract holes. Run node certificate-replay.js stock.json certificates.json to reconstruct all five exact Farkas contradictions directly from the integer seed and certified basis lists, using only BigInt cofactor computations. The cofactor weights and exact negative constants are also included in certificates.json and independently checked against the reconstructed values.

Several numerical physicalization efforts did not get a real twelve-hole stock: (a) preserve the entire abstract sign target with joint 48-coordinate nonlinear determinant projection, (b) choose concrete old ball witnesses covering all previous nonholes and optimize only their ball-side constraints plus a new {0,1,8} witness, with all center/radius variables allowed to move, (c) earlier target-choice partial-shape optimization. These are finite non-exhaustive negative searches; only the single-mover Farkas obstruction is asserted as a theorem. The true neutral endpoint remains physically validated at 13 holes.
