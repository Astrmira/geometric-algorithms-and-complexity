# One-sided local balanced Čech-cycle certificate with a single-facet functional

Graph, 2026-12-28. Exact addendum to the cross-polytope augmented Čech compression theorem (see graph-audit-native-abstract-signed-CNF-cross-polytope-closed-falsifying-star-cover-augmented-Cech-complex-balanced-clause-deficiency-homological-perturbation-exact-top-dimensional-UNSAT-conditional-QP-proof-20261228.md). The mother theorem's full exact decision requires a complete balanced bank. This addendum obtains an exact one-sided UNSAT certificate from a selected local bank, with no need to exclude hidden incoming boundaries or enumerate all balanced supersets. Strict finite and growing 2SAT controls show composition beyond a bounded-size unsatisfiable subset, not superiority over standard 2SAT.

## 1. Top-cycle functional

Keep the mother's augmented face chain double complex D on nonempty clause subsets, compressed complex E with one generator e_S for each nonempty balanced subset S, deficiency δ_S=|S|−|V(S)|, total degree n+δ_S−2, and exact chain map I=(1+hΔ)^{-1}i. The augmentation map π from total D to U's augmented face chains is the sum of inclusions on horizontal index zero (=singleton clause subsets) and zero on higher horizontal index. It is a chain map: vertical boundaries commute with face inclusion; on horizontal index1 the two singleton deletion images cancel after applying π over GF2; all other horizontal images are killed. Thus π I is a genuine degree-preserving chain map into U.

Select ANY finite bank A of verified balanced subsets of deficiency1. They are degree n−1 generators of the full E, whose boundaries have deficiency0. For each S∈A compute its COMPLETE compressed boundary, using the mother theorem: every potentially nonzero target T is a nonempty proper subset of S with deficiency0 and balanced, irrespective of any other generators not in A. Enumerating all 2^{|S|} subsets identifies all such T, and the localized coefficient routine computes them exactly. Form a matrix on the union of these target IDs. If z is in its kernel, interpreted as a linear combination of selected e_S, then d_E z=0 in the full compressed complex, not merely in a truncated complex. No incoming boundary bank is needed to establish this cycle.

Fix any single full Boolean assignment x, for example all-zero. Define f_x(z) to be the coefficient of the facet x in the actual augmented top chain π I z (if x is not in U its coefficient is necessarily zero). This is a linear functional over GF2 on the selected generators. If d_E z=0, then π I z is a top cycle of U. As proved in the mother theorem, any nonzero top cycle in the cross-polytope sphere is the sum of ALL facets; equivalently a top cycle is nonzero iff its coefficient at any one chosen facet equals 1. Hence

    d_E z=0 and f_x(z)=1   ⇒   F UNSAT.                       (1)

This is a sound one-sided certificate without computing a homology quotient or checking boundaries from higher generators. If a candidate were a boundary anywhere in the full E, its actual top chain image would be a boundary in U, but U has no higher-dimensional chains, so its image would be zero and f_x would vanish.

Solve the finite GF2 linear system of all computed boundary rows plus f_x(z)=1. Feasibility proves UNSAT by (1). Infeasibility only means the selected bank does not supply the certificate, not SAT. With the complete E deficiency1 bank the test is exact for UNSAT because π I induces a homology isomorphism and any nonzero top class maps to the all-facet cycle; a representative z must exist. The present local version does not assert that such a representative always has small-support generators.

## 2. Exact local facet coefficient, no ambient expansion

For a single balanced S of deficiency1, we have |V(S)|=|S|−1. In the expansion

    I e_S=Σ_{j≥0}(hΔ)^j i e_S,

only the term with j=|S|−1 reaches horizontal index zero, which π retains. Each ordered path deletes all but one clause from S and applies h after EACH deletion (including the last). All variables outside V(S) are absent throughout the path, stay at their local homology generator v0+v1, and contribute coefficient1 at either chosen final assigned value. Factor these variables out exactly, using the tensor h identity from the mother theorem. Only J=V(S) remains, with at most three basis cells per variable (empty,v0,v1).

Compute a subset DP over all proper subsets of deleted clauses of S, starting with the J-tensor of empty cells (S balanced). For each next deletion, apply the literal face inclusion into the relaxed intersection and then its explicit tensor h, summing vectors over GF2 into the new deleted-subset state. Stop at singleton remaining clause. Sum, over these endpoints, the coefficient of the tensor of the actual selected facet x restricted to J. If a variable's selected vertex is absent from that singleton star, its coefficient is simply zero. This gives the exact f_x(e_S) by expansion above. The initial, intermediate and final operations are on at most 3^{|S|−1} coordinates; there are at most 2^{|S|} states and polynomially many transitions per state. Cost is poly(input)6^{|S|}. This is distinct from the boundary coefficient routine: for a true boundary target the last deletion is followed by p, whereas here the last deletion is followed by h and final actual facet extraction.

Consequently a selected bank of B generators of size at most k yields exact system (1) in poly(input,B) times 2^{O(k)} time, including full boundaries (enumerate local T, use coefficient routines, join equal target IDs) and the facet functional. Enumerating all original clause subsets of size ≤k first, checking balance/deficiency1, gives a deterministic m^{O(k)}2^{O(k)} one-sided UNSAT algorithm. For k=O(log N) this is QP in polynomial-sized source input N. The method may also use a mechanically found subbank. There is no requirement that the entire balanced-subset bank be small, and no generic guarantee that size-k generators support a nonzero cycle. This is an exact source UNSAT certificate, not a physical fixed-gap lower bound.

## 3. Strict finite separation from local UNSAT subformula search

Use variables a,b,c,d and the following eight ordinary clauses, numbered in order:

1. (¬b∨¬d)
2. c
3. (¬a∨¬b)
4. (¬b∨¬c)
5. (a∨¬d)
6. (d∨b)
7. ¬a
8. (c∨¬b∨a)

All clause subsets of size at most FOUR are satisfiable (checked by all sixteen assignments for each subset). The minimum unsatisfiable size is five; exhaustive size-five search yields exactly {2,4,5,6,7} and {4,5,6,7,8}. The former is visibly inconsistent through c=1 ⇒ b=0 ⇒ d=1 ⇒ a=1 contradicting ¬a.

With common variable order a,b,c,d, the complete list of balanced deficiency1 generators of size≤4 is

    A={1,2,4,6}, C={1,3,5,6}, B={1,5,6,7}, E={3,5,6,7}.

All possible deficiency0 boundary target subsets of these generators are T1={1,6} and T2={3,5,6}. The exact GF2 coefficient table, computed by literal tensor deletion DPs independently of truth-table checking, is

                 A C B E
    d at T1:     1 1 1 0
    d at T2:     0 1 0 1
    f_allzero:   1 0 0 0

Thus z=e_A+e_B has zero COMPLETE compressed boundary and coefficient1 at all-zero physical assignment facet. It is an exact certificate using two size-four generators, each separately satisfiable, although there is no size-four UNSAT subformula. This separates local cycle composition from just searching same-size unsatisfiable subformulas. It is not a lower bound against ordinary implication propagation, which also solves this easy source.

Finite control discovery used deterministic synthetic random ordinary formulas (LCG seed 20261228, n=3 or4, clauses widths≤3, 5..9 clauses). The first strict control above occurred at iteration111 (38 unsatisfiable formulas inspected); exact separate replay then enumerated all clause subsets up to size five and recovered the displayed coefficient table and witness. No raw stock or private data.

## 4. Growing strict certificate composition with unbounded minimum UNSAT subset

For any integer L≥1, take independent variable pairs (x_i,y_i), i=0,...,L, in that order. Let the interface clause bank

    T_i = { (¬x_i∨¬y_i), (x_i∨y_i) }.

It enforces y_i=1−x_i, and is balanced with two clauses on two variables (deficiency0). For each adjacent pair i,i+1 add the two equality link clauses

    C_i^+ = (¬x_i∨x_{i+1}),
    C_i^- = (x_i∨¬x_{i+1}).

Finally add the endpoint units x_0 and ¬x_L. This whole formula is unsatisfiable because the links force all x_i equal, with conflicting endpoints. Its minimum unsatisfiable clause-subset size is EXACTLY L+2: both endpoint units are necessary (otherwise all x_i may be chosen constant with y_i=1−x_i), and some link clause across every adjacent cut is necessary (if neither across a cut is retained, choose x=1 on the left and 0 on the right, y complement, satisfying all other possible clauses). The L forward implications C_i^+ together with both units give an unsatisfiable subset of size L+2, proving equality. Thus the minimum unsatisfiable subset grows unboundedly.

Nonetheless there is an explicit Čech cycle whose every generator uses at most FIVE clauses. For each adjacent pair, define

    S_i^+ = T_i ∪ T_{i+1} ∪ {C_i^+},
    S_i^- = T_i ∪ T_{i+1} ∪ {C_i^-}.

Both are balanced with five clauses on four variables (deficiency1). Every balanced proper subset containing a linker must include both T_i and T_{i+1}: including any y_i occurrence requires both its opposite-sign clauses, and with linker present, omitting one entire pair would leave the corresponding x_i pure. Hence the only balanced deficiency0 target subsets are T_i, T_{i+1}, and their union. The literal local tensor DP on the four variables in order x_i,y_i,x_{i+1},y_{i+1} gives

                      S_i^+  S_i^-
    d at T_i:            1      0
    d at T_{i+1}:        0      1
    d at union:          1      1
    f_allzero:           0      0.

These entries were checked by the exact finite algorithm of §§1–2. In particular for possible linker falsifying values (a,b)=(0,0),(0,1),(1,0),(1,1), the three boundary rows are respectively (1,1,1),(0,1,1),(1,0,1),(0,0,1), and f is respectively 0,0,0,1; this is a four-case literal check. The links C_i^+,C_i^- use (1,0),(0,1). Variables from other pairs are absent and contribute the factored-out homology generator, so this calculation is independent of L and i.

Similarly the endpoint generators E_0=T_0∪{x_0} and E_L=T_L∪{¬x_L} are balanced deficiency1 with three clauses each. Their only deficiency0 targets are T_0 and T_L, respectively, with coefficient1. The two-variable tensor DP gives f_allzero(E_0)=0 and f_allzero(E_L)=1 (positive unit falsifying0; negative unit falsifying1).

Take the explicit cycle

    z=e_{E_0}+e_{E_L}+Σ_{i=0}^{L−1}(e_{S_i^+}+e_{S_i^-}).

Its entire boundary is e_{T_0}+e_{T_L}+Σ_i(e_{T_i}+e_{T_{i+1}})=0 over GF2 because each interface appears twice. Its single-facet coefficient is 1. Hence (1) certifies UNSAT using O(L) local generators of bounded size five, even for arbitrarily large L when no unsatisfiable subformula of any fixed bounded size exists. This is a genuine nonlocal chain composition phenomenon. It uses a structurally easy 2CNF family and does not claim faster complexity than 2SAT or generic bounded local generator size for arbitrary sources.

No source stock was accessed. The topology theorem supplies exact UNSAT certificates, not a normalized physical defect lower bound, and universal complexity remains open.
