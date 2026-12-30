# Exact minimum-cost mandatory union of matching edge orbits by invariant Hall deficiency and vertex-orbit knapsack

NAV addendum, 2026-12-28. Extends the immediately preceding actual matching face symmetry proof: instead of testing each single orbit for mandatory intersection, mechanically find a cheapest union of whole edge orbits meeting EVERY matching of the desired size. The parameter is the number of vertex orbits on the smaller-orbit shore, acquired by marked bounded-degree GI. A union with several orbits is a target/odd-count-covering branching witness, NOT authorization to force one arbitrary member orbit. Costs here are costs of selecting orbit representatives for a branch bank; the union is not a set of paid physical row owners, and its selection does not itself delete those edges from the output. No generic small orbit count or mandatory branch width claimed.

Mother:
B2-native-actual-restricted-colored-matching-face-bounded-degree-isomorphism-mandatory-edge-orbit-force-odd-color-objective-spectrum-preservation-rainbow-target-stabilizer-orbit-branch-strict-expanded-Latin-K33-cubic-completion-proof-NAV-C3-C7-20261228.md.
The theorem below works for a general bipartite matching graph with a verified vertex/edge permutation group preserving shores; its application to the actual cubic native colored setting uses the mother's marked ordinary bounded-degree GI reduction and actual color-count symmetry.

## 1. Residual setup and objective-preserving covering branches

Let G be the CURRENT allowed actual material graph, with original color U rows as in the mother. Fix a desired size s and disjoint forced actual edge set F; every current matching must contain F. Remove the endpoints of F and all residual edges touching those endpoints and let G_0=(L_0,R_0,E_0) be the residual bipartite graph. Let r=s-|F|. The residual matching can have size exactly r iff max size ν(G_0)≥r. First check this by ordinary matching. If r<0 or forced disjointness/allowedness failed, current family is invalid/empty. If ν(G_0)<r, the current family is already empty and the empty union is a trivial certificate (do not branch); if r=0 the empty residual matching avoids every edge union, so no mandatory union exists. Henceforth assume 1≤r≤ν(G_0).

Let Γ be a verified group of automorphisms of the CURRENT allowed colored incidence graph preserving L/R/U/material classes and the forced set F (pointwise or setwise). Its induced action on G_0 preserves shores, and permutes actual color IDs. The mother gives a polynomial marked bounded-degree isomorphism test for whether two specified vertices/edges are in the same orbit, no need enumerate Γ. More generally any explicitly verified subgroup suffices; the acquired optimum in this proof is relative to its orbit partition. If any other matching resource constraints are imposed they must also be Γ-invariant, not presumed.

A union D of residual edge orbits is mandatory when every residual size-r matching intersects D. Equivalent exact test is

    ν(G_0 - D) < r.                                    (1.1)

If D consists of orbits O_1,...,O_k, choose one representative e_i in each. Every full current size-s matching M intersects one of these O_i in a material f. Some Γ automorphism sends f to e_i while preserving F and current allowed graph; its image of M is a feasible full size-s matching containing F and e_i, with identical odd-color COUNT (the actual color counts are permuted). Thus the list of k branches forcing these representatives is **objective-spectrum-covering**: the union of all their attainable odd-count values is exactly the previous attainable set. Every exact rainbow target is also covered, because the all-one color parity vector is fixed by all color permutations. If k=1 the orbit can be forced as in the mother. For k>1 all branches must be considered unless other target-safe rules prove otherwise. Imposing a specific color's sibling forbid is a SEPARATE exact-rainbow condition in the mother, not part of this odd-count spectrum theorem.

## 2. Invariant Hall deficiency witness

Write vertex orbits on the two shores as A_1,...,A_p and B_1,...,B_q, with positive integer sizes a_i=|A_i|, b_j=|B_j|. Each residual edge orbit has endpoints in a specific A_i,B_j: all its images remain in these vertex orbits. It touches EVERY vertex of each of its endpoint orbits, because for one edge in the orbit and any given orbit vertex there is a group element sending its relevant endpoint to that vertex, and the edge image stays in that orbit. This holds for any action, not just full automorphism group.

For completeness for any finite bipartite graph H on shores L_0,R_0, put f_H(S)=|S|-|N_H(S)| for S⊂L_0. Then

    ν(H)=|L_0| - max_S f_H(S).                          (2.1)

Every matching covers at most |N(S)| of S plus |L_0\S|, giving the upper bound. If δ=max f_H≥0, add δ fresh universal right dummy vertices linked to every left vertex. For every nonempty S its new neighbor count is |N(S)|+δ≥|S|. Hall gives a left-saturating matching in the augmented graph; dropping at most δ dummy edges proves the reverse inequality. The empty set vacuously satisfies Hall. This works even for unequal shores and nonperfect target size.

If H is invariant under Γ, there is a maximizing S that is a union of left vertex orbits. Indeed |N_H(S)| is submodular: N(S∪T)=N(S)∪N(T) and N(S∩T)⊂N(S)∩N(T), which gives the cardinality inequality. Therefore f_H is supermodular. If S,T both attain the maximum δ, the sum of deficiencies for their union and intersection is at least 2δ and each is at most δ, so both attain δ. Every Γ translate of a maximizing S also maximizes (Γ preserves H and shore labels). The union of the finitely many translates is a maximizing, Γ-invariant set, hence a union of vertex orbits. No enumeration of all those translates is necessary in the algorithm; this is an existence proof of an invariant Hall witness.

For H=G_0-D with D a union of edge orbits, H is Γ-invariant. If ν(H)<r, then (2.1) supplies the invariant max set S=∪_{i∈I} A_i with

    |S|-|N_H(S)| ≥ |L_0|-r+1.                           (2.2)

Its neighbor set is also invariant, hence N_H(S)=∪_{j∈J}B_j. Equivalently

    b(J) := Σ_{j∈J} b_j ≤ a(I) - (|L_0|-r) - 1.        (2.3)

All EDGE ORBITS of the original residual G_0 joining any A_i with i∈I to B_j with j∉J must belong to D: if one remained, it touches every vertex of B_j, contradicting the neighbor set. Conversely, given any I,J satisfying (2.3), deleting all original edge orbits between I and complement J ensures N_H(S)⊂∪_{j∈J}B_j; deficiency is at least |L_0|-r+1, so ν(H)<r. This proves a precise equivalence for existence of a mandatory edge-orbit union, including edge orbits with distinct material IDs on the same pair of vertex orbits.

## 3. Exact minimum nonnegative orbit-cost union

Assign each residual edge orbit O a specified nonnegative rational cost w_O (unit cost gives smallest branching count). Define

    c_ij = Σ_{O with endpoints in A_i,B_j} w_O.

For arbitrary weights on actual edge IDs one may first sum them over each orbit if that is the desired cost convention; here the requested costs are orbit-level. The algorithm minimizes Σ_{O⊂D} w_O, not number of individual edges in the union. Nonnegativity is necessary for the argument dropping irrelevant deletions.

By §2, for every mandatory D there exist invariant I,J satisfying (2.3) and containing the cross-ORBIT bundle D_{I,J} of all original orbits from I to complement J as a subset of D. This bundle alone is mandatory and has no greater cost. Conversely every feasible I,J gives a mandatory D_{I,J}. Thus

    OPT = min_{I⊂[p], J⊂[q]: b(J)≤a(I)-(|L_0|-r)-1}
                   Σ_{i∈I, j∉J} c_ij.                 (3.1)

No arbitrary relaxed graph cut or fractional cost is substituted. For fixed I, set capacity K_I=a(I)-(|L_0|-r)-1. If K_I<0 skip; otherwise cap at |R_0| if larger. Give right orbit B_j integral weight b_j and nonnegative value

    v_j(I)=Σ_{i∈I} c_ij.

Then minimizing the cost in (3.1) for this I is exactly

    Σ_j v_j(I) - max_{J:Σ_{j∈J} b_j≤K_I} Σ_{j∈J}v_j(I).

This is an ordinary 0/1 knapsack with capacities and weights at most the actual vertex count. Dynamic program best[j,k] (maximum value among subsets of the first j right orbits with capacity k), or exact-used-weight version, returns the exact optimum and a witness J in O(q |R_0|) states. Values are rational sums of original nonnegative rational weights; exact arithmetic bit cost is polynomial in their input bit lengths and number of orbit terms (using common denominator or exact rational addition/comparison). No pseudo-polynomial dependence on binary large costs. Enumerating the p left-orbit subsets and running this DP yields an exact optimizer and explicit union of genuine material orbits in

    2^p poly(N, cost bit size)

time, including actual orbit acquisition by marked bounded-degree GI for the fixed-degree native incidence scope. Symmetrically exchange shores, use threshold |R_0|-r in (2.3), and obtain 2^q poly time, same optimum by the symmetric Hall max matching formula. Choose the smaller number of vertex orbits. Polynomial if min(p,q)=O(log N); quasipolynomial if O(log²N). No universal favorable orbit count.

Always verify the actual resulting D by ordinary max matching on G_0-D to ensure ν<r, and check all material IDs/individual orbit costs. If preferred use unit costs to minimize the number of branches, or lexicographic secondary unit cost for exact tie-breaking when w_O rational and some zero costs occur. Arbitrary weights need not minimize cardinality; no hidden guarantee that low weighted cost implies few branches. For r≥1 removal of all residual edges is always mandatory, so feasible union exists (under initial nonempty family). For r=0 formula has all capacities negative (a(I)≤|L_0|), consistent with no mandatory union. If the family was initially empty, optimal cost zero by the empty union and no covering branch is asserted.

This gives a mechanical acquisition of the cheapest orbit branching bank for the actual fixed-cardinality objective. Run the §1 representative branching (not delete D from the selected solution), or force if unit cost1. Recompute the quotient and costs in each new branch/forced face if necessary. No generic bound on the succession of branch products; failure to find a small union is not NO.

## 4. Strict actual residual two-mode control

Use the previously constructed retained-face expanded K_{3,3} Latin-color gadgets (mother §4). Within one gadget choose an arbitrary midpoint actual edge in its mandatory orbit and force it. There are exactly two perfect completions, one rainbow and one monochrome, with full color odd counts 21 and 19. Let F additionally include all actual edges common to the two completions. These common edges are forced in this local family by definition; they can be mechanically obtained by ordinary matching allowed-edge/forced-edge feasibility, not using a known target. Both completions remain and every feasible matching includes F. Remove their endpoints. The residual graph on the remaining two macro left roots and two right roots, with the four variable macro paths of length five, is one EQUAL-SHORE 20-cycle (10 vertices per shore): every variable path switches selected versus unselected between the two completions, and all actual edges in other paths are common or incompatible with common F endpoints. Both residual PMs use 10 edges. Every residual edge is in exactly one of these two modes, and only these residual perfect matchings exist. Verify this directly; one can also trace the paths.

Take the verified automorphism subgroup of the original allowed gadget preserving F, induced on residual graph (or the current full permitted group). No edge orbit can intersect both residual modes: if an actual automorphism mapped an edge of one into the other, the image of the unique full matching using that edge would necessarily be the other full matching, but odd-color counts 21 vs 19 differ. Thus every edge orbit lies entirely in one mode. Every single orbit is avoidable by the opposite mode, so none is mandatory; any union containing at least one orbit of each mode is mandatory. The exact minimum unit orbit-cost bundle is therefore 2, and for any nonnegative orbit weights the minimum cost is the cheapest orbit in the first mode plus the cheapest orbit in the second. Branching two representatives covers both different actual odd-count values; target-only rainbow choice is a separate action. This is a strict reduction from branching over all 20 actual residual edges, and a case where the single-orbit force scan correctly cannot progress. It is an easy local symmetry control, not a generic algorithm lower bound.

## 5. Exact finite relabeled controls including unequal shores and size s

Companion:
B2-native-actual-matching-mandatory-orbit-union-Hall-vertex-orbit-knapsack-expanded-K33-residual-cycle-exact-control-NAV-20261228.js.

It reuses the fixed analytic proper completion of mother m=3,6,12 and m=3 with deficient K2,2, then independently scrambles all three row labels and edge order as before. For each actual expanded K33 component the parser discovers roots/paths, literally verifies automorphisms under all 3!×3! root permutations and color maps, chooses its arbitrary mandatory midpoint orbit representative, enumerates its two actual PM completions, fixes their common edges, and verifies residual 20-cycle degrees/connectivity. It verifies the subgroup preserving the actual common forced set, computes residual vertex/edge orbits by explicit permutation images, and checks each edge orbit belongs to one objective mode. It solves (3.1) with the integer-capacity knapsack DP, for both unit orbit costs and nonuniform costs w_O=1+min(material ID in O) mod 11 (after relabeling). Returned union is verified by actual residual maximum matching; every individual orbit is separately verified avoidable via a residual perfect matching. Weighted optimum is independently compared with the cheapest orbit in each of the two explicit modes.

All 24 K33 component checks (3+6+12+3) PASS. Each has verified residual symmetry subgroup order 2, 5 left, 5 right vertex orbits and 10 edge orbits. Unit optimum always 2. For the weighted instances all costs agree with the independent min-mode-sum; weighted selected union always consists of two orbits and ordinary maximum residual matching after deleting it is 8<10 (we do not incorrectly assume the decrease must be exactly one). Deleting ANY one orbit leaves ν=10. The m=3 first case's weighted optima across its three components are 9,5,4, the m=6 cases 7,3,4,6,4,9, and m=12 cases 9,2,3,2,4,3,5,2,5,2,3,7. The m=3 plus defect cases 4,7,5. All preceding actual target/near output row verifications remain as in the mother (exact YES controls D0 and deficient allowed-face optimum D6, not original allword NO).

Two additional fixed abstract symmetric graph arithmetic controls compare BOTH shore-orbit knapsack formulas against exhaustive all edge-orbit deletion subsets, for every target size including zero and impossible sizes, with specified nonnegative integer costs including possible zeros. They are small finite mathematical controls, not unrelated raw inventory sampling:

- L/R sizes 4/4, involutions swapping two vertex pairs on each shore, six genuine edge orbits, maximum matching 4. Exact minimum cost by size s=0,1,2,3,4,5 is [no bundle,21,21,6,6,0 (already impossible)].
- L/R sizes 3/4, left permutation swapping a pair and fixing one, right swaps two pairs, four edge orbits, maximum matching 3. Exact minimum cost by size s=0,1,2,3,4 is [no bundle,18,10,5,0 (already impossible)].

Both verify the strict -1 capacity in (2.3), arbitrary size r, unequal shore formula, symmetry of enumerating either shore, and empty/zero cardinality cases. Literal finite verifier computes ordinary augmenting matching for every deletion subset in these abstract controls. These do not replace the analytic Hall proof.

## 6. Audit and scope

C7 conceptual FULL PASS: supermodular Hall deficiency, invariant maximal union, neighbor orbit closure, exact cross-orbit deletion necessity/sufficiency, rational nonnegative cost dropping, knapsack capacity, smaller-side symmetry, forced/zero/empty cases, and representative coverage. Strict residual mode construction independently exact finite replay above. The earlier NAV mandatory-orbit statement and bounded-degree GI source apply; no new group-generation claim. Costs measure a selected orbit branch bank, not physical defect paid owners. No general small orbit-quotient size, branch width, favorable symmetry, or universal NP inclusion established.
