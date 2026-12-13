# C5: Certified exclusion of five neighborhoods for extending the original sharp fifteen-point sample

Repository base 9a45d80e. Let P be the specific fifteen integer points in [note 39 §7](../../../notes/39_three_point_ball_extremals.md) (the variable POINTS in experiments/three_point_balls/lower.py). Five explicit neighborhoods cannot contain a fifteenth-to-sixteenth extension that raises the 3-point strong-net number to 12. Specifically, if q is a new point within L∞ distance 1/2000 of any of p₅, p₉, p₁₀, p₁₁ or p₁₃, then the actual new 16-point sample satisfies τ₃≤11. The result holds throughout the neighborhoods, not just for chosen directions or simulated placements. It neither establishes the universal H₁₆=11 nor excludes other extensions of the same fifteen points.

Two facts do the work: complete exact **ordinary bounded ball traces** are accessible by the existing four-point witness construction under explicit general position, and exact small perturbations of one point stabilize those tables. Notes 39 and 57 previously treated this code's catalogues only as lower witnesses and used separate blockers for each continuous upper.

## 1. Completeness of four-point sphere witnesses, for every exact trace size

Assume a finite sample P spans R³, no four points are coplanar, and no five are cospherical. For a nonempty proper subset T⊂P realized by a bounded open ball, first shrink its radius slightly so that all inside and outside signs are strict. Its order cell of prospective centers is the full-dimensional polyhedron

    C = {c : ||c−p||² ≤ ||c−q||² for every p∈T, q∈P∖T}.

The inequalities are affine in c. Their normal vectors {p−q} span R³: cross differences span all pairwise differences by taking differences of two cross differences with a shared endpoint. Thus C has no lineality (a line would be perpendicular to every normal). A nonempty pointed polyhedron has a vertex; one direct proof is to minimize the sum of its signed inward normal forms, which is strictly increasing on every nonzero recession direction and hence has a bounded sublevel set, and then take a vertex of the minimum face. At a vertex three cross equalities have independent normals.

All active cross equalities tie distances at the *same* common cutoff: after sorting, the largest distance within T is at most the smallest distance outside, and any active cross equality makes both these endpoints equal. The tied sites span the three independent differences and therefore include at least four sites. With no five cospherical there are exactly four, and the radius is positive. The corresponding unique four-point sphere strictly contains only T members and its boundary contains the remaining T members along with possibly excluded sites. Conversely, for any such four-point sphere, each choice of which boundary points belong to the trace can be strictly realized by interpolating a tiny affine term on the four affinely independent boundary sites. The quadratic remains a sphere polynomial with positive leading squared-norm coefficient; nonempty negative traces ensure positive radius. This is exactly the algebra in lower.py. Therefore this generator **exhausts** all finite nonempty proper open-ball traces under the stated hypotheses, regardless of whether the center cell is bounded. Empty and full traces can be handled by convention and are irrelevant here. This proof is about arbitrary-radius balls, not fixed radii or empty boundary contacts.

## 2. A local physical clone obstruction

Call F independent if it contains no actual full 3-point trace. Suppose it is a 4-set in P, contains a point p, and for all r∈F∖{p} the 2-set {p,r} is not a full ball trace of P. Consider adding a distinct q close enough to p that the replacement sample (P∖{p})∪{q} has the same order-cell witness table under relabeling q↔p. Then F∪{q} is independent in the augmented full sample. Any purported triple falls into one of these cases:

* All three points are old: restricting back to P gives an impossible trace contained in F.
* It includes p and q: restricting back to P would give an impossible pair {p,r}.
* It includes q but not p: restrict instead to the replacement sample, then use its unchanged catalogue to get the impossible old triple {p,r,s}⊂F.

If a bounded open ball with ≥3 sample sites misses the complement of that 5-set, first shrink it slightly to make all nonmembers strictly outside while preserving every hit. Then move the center generically in a sufficiently small neighborhood, preserving the strict inequalities, and move the radius between the third and fourth nearest distances (or retain the perturbed radius if there are exactly three hits). This would yield a forbidden exact triple inside the 5-set. Thus its complement is a genuine strong net of size 11 for the 16-point sample.

## 3. Certified neighborhoods around the five listed sites

The replay verifies all 4×4 affine determinants and all 5×5 squared-norm lift determinants are nonzero integers on the original sample. These signs determine all strict in/out relations to four-point spheres, so also the entire trace catalogue by Section 1. There are 82 full pair traces, 178 full triple traces, and 198 independent four-sets. The following old four-sets put the displayed sites into Section 2 (indices are zero-based in notes/39).

| Site | Original coordinates | Independent F with all three required pair exclusions | Certified L∞ replacement radius |
|---|---|---|---:|
| 5 | (4,−16,5) | {0,5,10,11} | 5/598 |
| 9 | (5,7,7) | {4,6,9,13} | 2/925 |
| 10 | (−35,25,−16) | {0,5,10,14} | 5/58 |
| 11 | (15,6,12) | {1,4,5,11} | 573/1126144 |
| 13 | (23,−9,−35) | {1,5,11,13} | 565/32137 |

To get a uniform rational radius, for every determinant D involving the moving row use its exact signed cofactors cₓ,cᵧ,c_z and (when present) c_q for the squared norm. At L∞ displacement r≤1, its absolute change is bounded by

    r[ Σ_j |c_j+2p_j c_q| + 3|c_q| ],

with c_q=0 for affine determinants. This is cofactor linearity in the row and the direct expansion of ||p+δ||². The reported radius is the minimum of one and |D|/(2 max{1, bracket}) over all relevant determinants. Hence the original determinant signs stay strict throughout the *closed* rational box; Section 1 then gives the identical catalogue. No floating tolerance, sampled direction, or non-enumerated ball is assumed away.

Replay: python -B check.py <repo-root>. Existing lower.py supplies the literal integer four-point open balls and the 15 sites; the new checker rechecks actual traces, computes all determinant sign-stability radii, and verifies each finite omission witness. The test asserts every one of the five radii is ≥1/2000. The global H₁₆ question remains open.
