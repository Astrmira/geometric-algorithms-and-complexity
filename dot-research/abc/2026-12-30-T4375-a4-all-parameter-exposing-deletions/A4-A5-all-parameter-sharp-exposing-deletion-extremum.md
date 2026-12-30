# A4/A5: sharp rank-sensitive count of every small minimal exposing deletion in any slope dimension

This independently extends the preceding planar all-order minimal-deletion boundary-compression result. It establishes the exact extremum, for ALL pairs of parameters, not only the previous endpoints t=1 and t=s.

## Theorem

Let d≥1. For a finite family of open affine halfspaces in R^d, let F be the inclusion-minimal deletion sets that leave a nonempty intersection. Suppose the minimum cardinality of a deletion set is t, where 1≤t≤s. Then

    |{T∈F: |T|≤s}| ≤ 1 + C(s+d,d) − C(s−t+d,d).       (1)

The right-hand side is EXACTLY attainable for every d,s,t. The sharp example is genuine generic (d+1)-dimensional point geometry, under the score functions f_p(u)=z_p−u·proj(p), where p is the distinguished point to expose and u∈R^d the downward-cap slope. Genericity can include every d+1 projected sites affinely independent and every d+2 physical sites affinely independent.

In the actual A4 dimension d=2 this means the previous refined bound
1+t(s+2)−t(t+1)/2 is sharp for every 1≤t≤s, not only two special endpoints.

## Upper bound

The ordered exterior-basis proof in the planar packet works without changes in principle. Shrink each open affine halfspace inward to a closed one and intersect with one common sufficiently large cube Q, preserving the entire nerve by choosing one strict witness for each of finitely many feasible subfamilies before shrinking. The compact feasible polytopes C_T for distinct minimal deletion sets T are pairwise disjoint. Let T0 have minimum size t; choose q generically in the interior of C_T0 and Q, so the squared distances v_T=dist(q,C_T)^2 are distinct for all minimal deletion sets of size≤s. Such a choice exists because squared distance functions to disjoint compact convex sets cannot agree on an open set: equality there forces identical gradients and identical nearest points. v_T0=0.

The unique nearest point x_T is certified by a subset of ≤d retained halfspace labels B_T, with cube inequalities free. Indeed q−x_T is a conic combination of at most d active outward normals by conic Carathéodory in R^d; that combination proves optimality from only those halfspaces and Q. In particular v_T>v_U implies B_T∩U≠∅, whereas B_T∩T=∅. Order T by decreasing v_T. Give every original and distinct private padding label a distinct moment-curve vector in R^{s+d}. Pad each B_T to size d and each T to s with disjoint private padding, and take their exterior products b_T and e_T in Λ^d and Λ^s. Then b_T∧e_U is zero for T earlier than U, with nonzero diagonal. The b_T are linearly independent.

Because T0 is last, every other b_T contains a factor from span V0 of the t vectors assigned to T0. The dimension of their containing exterior subspace is C(s+d,d)−C(s+d−t,d): extend a basis of V0 to an ordinary basis of R^{s+d} and count d-subsets meeting the first t basis vectors. Adding the exceptional T0 proves (1). If the family is already feasible, t=0 and F={∅}, consistent with the formula.

This argument in fact only uses d-dimensional LP-type basis size and a geometric strictly separating objective on maximal feasible subfamilies; no claim is made for arbitrary rank-(d+1) blocker hypergraphs.

## Sharp construction

Fix d,s,t as in the theorem. In slope space take d groups of s lower constraints and one group of t upper constraints:

    A_{j,i}: u_j>i,       j=1,…,d, i=1,…,s;
    C_l: Σ_j u_j < (d−1)s+l−1/4,       l=1,…,t.

These are true affine score comparisons with p=(0,…,0); physical projected coordinates are minus the slope coefficients and height the constant coefficient, e.g. A_{j,i} has projection −4 e_j, height −4i; C_l has projection (4,…,4), height 4((d−1)s+l)−1.

T0 deleting all C is a minimal deletion of size t: u_j=s+1 satisfies every A and violates every C, and restoring any C_l is impossible together with all strongest A_{j,s}, because ds≥(d−1)s+l. The latter d+1 retained inequalities have a positive contradiction margin of at least 1/4.

For each c=0,…,t−1 and every weak composition a_1+…+a_d=s−c into d nonnegative parts, delete exactly the c smallest C indices and the a_j largest A_{j,i} indices from each group j. This is a deletion set of size s. With ε=1/(8d), the strict slope u_j=s−a_j+ε realizes exactly the specified signs. Its sum is (d−1)s+c+1/8, between the C_c and C_{c+1} thresholds where present. Each retained/deleted A sign is also strict.

Each of these size-s deletions is inclusion-minimal. If any deleted A_{j,i} is restored, all other A groups have a retained member (because a_j>0 and Σa≤s), the restored A threshold is at least s−a_j+1 and the other strongest thresholds are at least s−a_h. Their sum is at least (d−1)s+c+1, incompatible by margin 1/4 with the retained C_{c+1}. If any deleted C_l is restored, c>0 so all A groups have a retained member, their strongest thresholds sum to at least (d−1)s+c, and l≤c; again the margin is ≥1/4. Restoring any one label is impossible, hence no proper subset is an exposing deletion set.

No exposure after fewer than t deletions is possible. All d+1 groups then retain a constraint; if the deletion counts are a_1,…,a_d,c with sum≤t−1≤s−1, the strongest retained A thresholds sum to at least ds−Σa_j≥(d−1)s+c+1, whereas a retained C_l has l≤c+1. Contradiction by the same margin.

All the positive contradiction margins here are robust even against unbounded slope directions: a blocking subsystem contains one A normal from each coordinate direction and one C normal in the opposite all-ones direction. These d+1 normals admit a strictly positive dependence (one of each); the associated sum of inequality constants is at most −1/4. Under sufficiently small continuous perturbation the normalized positive kernel dependence and strict negative constant sum persist, certifying infeasibility everywhere in R^d. There are only finitely many required blockers and finitely many strict witness points, so an open neighborhood of coefficients preserves every claim. Choosing a generic physical perturbation in that neighborhood also achieves the asserted affine general-position conditions, because their forbidden determinants are finitely many nonzero polynomials on the unrestricted coefficient space. In particular the initially repeated projected A_j sites are not an imposed degeneracy.

The number of exhibited minimal deletions of size≤s is
    1+Σ_{c=0}^{t−1} C(s−c+d−1,d−1)
    = 1+C(s+d,d)−C(s−t+d,d),
so the bound is exact. Their union has ds+t labels (each A group appears fully in a composition at c=0, and all C labels occur in T0). This is a lower bound example for the union, NOT a proof that ds+t always bounds the union.

## Higher-dimensional boundary compression

For simple generic arrangements, the last-restoration proof also extends. Fix T0. Every other inclusion-minimal T appears with its exact strict-other signs on a boundary hyperplane of some restored b∈T0\T. In R^d choose generic endpoints in the two open cells so the connecting segment has distinct crossing times; codimension-two boundary intersections can be avoided. Its T is inclusion-minimal in the (d−1)-dimensional restricted open halfspaces, because a smaller pattern there could be perturbed inward into H_b while retaining strict others. Thus if U_d(s) denotes the universal maximum union size of inclusion-minimal deletions of size≤s in simple generic d-dimensional arrangements, the same proof yields U_1(s)≤2s and U_d(s)≤s(1+U_{d−1}(s)), hence

    U_d(s) ≤ 2s^d + Σ_{j=1}^{d−1}s^j.

If the original minimum rank is t, replace the outside factor s by t, giving t(1+U_{d−1}(s)). This union bound remains distinct from (1), whose sharpness is fully proved. No all-stock A4 pair-depth constant or higher-dimensional generic union optimality is inferred.

## Independent exact controls

A deterministic integer-coefficient replay below enumerates actual strict arrangement cells via d-fold vertex sectors, verifies every composition witness exactly, checks all possible strict blocking subsystems by their positive cofactor dependence (rather than assuming bounded-coordinate perturbation suffices), and compares the sharp count. Complete compact coordinate banks are provided. The argument above does not depend on finite computation.

Default exact replay: {"asserts":142894,"banks":68,"physicalGP":89535,"projectedGP":35579,"vertices":9572,"cellPatterns":13889,"compositionWitnesses":796,"sharpBlockers":1412,"oneRestoreChecks":3843,"subsets":0}. Ranges d=1,…,5, all t≤s≤6/7/4/3/2 respectively. Data output compact JSON. Each physical site is (−A_1,…,−A_d,C) from its stored comparison row.
