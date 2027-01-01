# The irreducible four-root center/outer cycle: disjoint prism superadditivity for arbitrary anti-blocking children

**Status: proved for one exact genuine four-root three-color macro, the class 000102222111, which is the unique four-root all-three-role class without a nontrivial one-way module.** The classification is a separate complete finite exact result. Here we establish actual positive-count and continuous anti-blocking volume superadditivity for arbitrary children in this irreducible macro. We do not claim all four-root or all larger three-color macros.

## 1. The actual template and its exact parent operator

There are three outer roots indexed by i∈{0,1,2}; all classes viewed from outer i to any other root, outer or center, equal i. The center views outer i in class σ(i)=i+1 modulo 3 (its inverse cycle is equivalent). Set τ(i)=i+2 modulo 3. This occurs in a genuine pair-generic tropical stock: for instance the four roots (4,4,0),(5,0,0),(6,3,0),(9,5,0) have the described type, with one global role permutation if needed. All three omitted roles occur, and the finite class census verifies no nontrivial one-way module.

At outer i place an arbitrary finite downward set D_i⊂Z_{≥0}³; at center an arbitrary such set K. Each set contains the origin; empty sets can be replaced by that singleton without affecting positive counts and it does not restrict any feasible parent contribution. Write S_i=D_i∩{x_i=0}, the outer plane downset, and A_i=|S_i^+|, with positivity restricted to its two plane coordinates. Let w_ij be its extent in coordinate j≠i, and a_i the extent of K in coordinate i. In the continuous version all four children are compact anti-blocking convex bodies and A_i denotes ordinary planar area.

For J⊂{0,1,2}, define
  U_J = (Σ_{i∈J} S_i) + (K ∩ {x_{σ(i)}=0 for all i∈J}).
In particular U_empty=K. Put U_0=⋃_J U_J, using the subscript 0 to denote the full central-and-face union, not the empty index set. The full parent is
  U=U_0 ∪ D_0 ∪ D_1 ∪ D_2.
Indeed whenever any outer child i is selected together with another child, its own coordinate i is forbidden. If the center is selected together with outer J, its coordinates σ(J) are forbidden. Any combination of outer faces without the center is included by choosing the center's zero vector; any solitary outer is included as D_i. Conversely all displayed combinations meet precisely the face restrictions of this class matrix. This is the exact feasible-count operator for actual tropical substitution.

Let X_{−i}=⋃_{J⊂{0,1,2} minus {i}} U_J, i.e. the same union with S_i absent. These sets, U_0 and every constituent term are nonnegative downward sets (of integer points, or compact real sets). Write
  W_i = max_{x∈X_{−i}} x_i = max_{x∈U_0} x_i.
The equality holds because S_i itself contributes zero to coordinate i, and dropping this summand from any witness only relaxes the center restriction and preserves coordinate i. These maxima exist, including when zero.

The following stronger inequality will prove the theorem:
  |U_0^+| ≥ |K^+| + Σ_i A_i W_i.                  (1)
In the continuous case replace the positive counts by three-dimensional volumes and W_i by the corresponding real extents.

## 2. Construct the three prisms

For each own-axis t with 1≤t≤W_i (continuous 0<t≤W_i), define
  h_i(t)=max {x_{τ(i)} : x∈X_{−i}, x_i=t}.
The fiber is nonempty because the union is downward and reaches W_i. The max is attained. By downward closure there is an actual witness point (x_i=t,x_{σ(i)}=0,x_{τ(i)}=h_i(t)) in X_{−i}; choose a summand representation in one of its U_J with i absent. Since every summand is nonnegative, the zero coordinate σ(i) forces that coordinate to vanish in **every** summand, in particular in the center term. Hence we may add an arbitrary vector of S_i to that witness: select J∪{i}, imposing exactly the already satisfied additional center restriction x_{σ(i)}=0, and keep all previous S_j summands. None of these restrictions affects another outer's S_j, because its outgoing class is constant j. This gives a true point of U_0, not merely a bound on its projections.

Define P_i as the set of all points obtained in this way using S_i with both plane coordinates positive, at every positive t:
  x_i=t,  (x_{σ(i)}, x_{τ(i)}−h_i(t)) ∈ S_i^+ .
It lies in U_0^+. For every such point x_{τ(i)}>h_i(x_i), so it is outside X_{−i}, and in particular outside K. For each t its plane fiber is a translation of S_i^+, giving |P_i|=A_i W_i. If W_i=0 or A_i=0 the prism is empty in the counting measure; in the continuous version it contributes zero volume even if boundary pieces remain. The continuous h_i is a measurable nonincreasing function of t (indeed attained maxima of compact downsets), hence this prism is measurable; by Fubini its volume is A_i W_i. We deliberately exclude zero plane-coordinate boundaries to obtain the strict inequalities needed for pair disjointness.

## 3. A cyclic exact disjointness theorem

Consider any pair of distinct prism labels. By the three-cycle, write them as i,j=σ(i), with k=τ(i)=σ(j). Suppose, for contradiction, x∈P_i∩P_j. Membership in P_i implies that x_j is a positive coordinate of some vector of S_i, so x_j≤w_ij. We claim
  h_j(x_j)=H:=max(a_i,w_ki).                       (2)
Here τ(j)=i, so h_j maximizes coordinate i in X_{−j} at coordinate j=x_j. In this union S_j is absent; of the remaining outer summands only S_k can contribute coordinate i, because S_i sits in x_i=0. However if S_k is included the center's coordinate σ(k)=i is forbidden. Thus the combined contribution in i can never exceed max(a_i,w_ki), rather than their sum. To attain a_i, use S_i's pure j-axis vector of magnitude x_j and K's pure i-axis vector of magnitude a_i. They are compatible: selecting S_i forbids center coordinate j, not i. To attain w_ki, use that same S_i pure j-axis vector and S_k's pure i-axis vector of magnitude w_ki, with zero center. Both constructions meet the required x_j precisely. Even zero extents are valid with the origin as vector. This proves (2).

Membership in P_j now writes its two nontrivial coordinates as
  x_i = H+u, x_k=v,     where (u,v)∈S_j^+ in its (i,k) coordinates.
We show h_i(x_i)≥v. If H=a_i, take the S_j vector (u,v) together with the center pure i-axis vector of magnitude a_i. Including S_j forbids center coordinate σ(j)=k, not i, so this sum is allowed in X_{−i}, and has x_i=H+u and x_k=v. If H=w_ki, use the S_j vector plus the S_k pure i-axis vector of magnitude w_ki, and zero center; this sum is also allowed in X_{−i}. In a tie either case works. Therefore h_i(x_i)≥v=x_k. But P_i requires x_k>h_i(x_i), contradiction.

This proves all three prisms pairwise disjoint, since every unordered label pair can be oriented along σ. The argument works for all positive lattice points and all positive real coordinates without genericity or perturbation of the downsets. Combined with their disjointness from K and inclusion in U_0, it proves (1). In fact the same witness reasoning also gives the exact total extents
  W_i=w_{σ(i),i}+max(a_i,w_{τ(i),i}),
but this closed width formula is not needed for the injection: S_{σ(i)} may be selected along with either of the two competing axis providers.

## 4. Pay the outer multiplicity and finish

Let C_i={x≥0: x_{−i}∈S_i} be the downward infinite cylinder along own axis i. Each D_i⊂C_i. Every pair intersection C_i∩C_j is contained in M=S_0+S_1+S_2: the two coordinate-plane projections of a point in that intersection lie in S_i,S_j, and their sum dominates the original point coordinatewise (the shared coordinate is doubled). M is downward and is contained in U_0 by selecting all three outer faces with zero center.

Therefore outside U_0 the outer child sets are mutually disjoint, and their positive counts there are paid exactly once by U. Inside U_0 each outer D_i has positive count at most A_i W_i by its plane projection and the U_0 extent in coordinate i. The bound (1) pays these three upper bounds together with all of K. Adding the outer portions outside U_0 yields the full exact inequality
  |U^+| ≥ |K^+| + Σ_i |D_i^+|.
For continuous compact anti-blocking convex children the same argument uses Lebesgue measures: Fubini for the three prism volumes, pair disjointness with strict positive coordinates, the cylinder containment bound, and disjoint outer portions. Coordinate-plane boundaries are null. Thus Vol_3(U)≥Vol_3(K)+Σ Vol_3(D_i). No convexity of the union U itself is needed.

This is a genuinely larger primitive than the ternary all-one and all-two operations: the center has three distinct outgoing roles and the macro's one-way-module lattice is trivial. It enlarges the class of exact actual-count-preserving substitution hierarchies by this four-root node. The other four four-root all-three-role two-way primes and unrestricted arbitrary macro superadditivity remain separate questions.

## 5. Independent exact controls

Run node check.js and compare control.json. It independently recomputes every full four-child face union, the central-and-face U_0 union, the three omitted-outer unions X_{−i}, and all exact maxima/projection extents. For all inputs it checks the stronger budget (1) and the full parent count/volume comparison, including the exact cylinder-intersection count A_i W_i and the closed W_i formula. For small inputs it explicitly enumerates all translated prism lattice points, verifying positive membership in U_0, exclusion from X_{−i} and K, exact prism cardinalities, and mutual disjointness. It separately checks the extremal projected height h_j=w formula in every relevant column and all outside-U_0 disjointness/parent multiplicity. The wide rational-polyrectilinear controls use exact coordinate-breakpoint volume sums; they are not approximate real feasibility tests.

All 103,500 complete controls pass: 2,500 small pointwise controls, 100,000 further integer downset families, 1,000 wide rational-volume families; 640 degenerate cases. They include 3,242,879 actual distinct prism points/disjointness checks, 99,592 projection witnesses, 45,580 height identities, 310,500 extent and 310,500 cylinder comparisons, 103,500 exact face-union identities and 1,226,253 outside-U_0 disjointness tests. The stronger budget (1) has 31 exact equalities; the minimal full surplus in these controls is 18. All integer products in the chosen range are within the exact-safe numeric range, and the mathematical argument holds for all dimensions of the child supports and every finite size irrespective of the controls.
