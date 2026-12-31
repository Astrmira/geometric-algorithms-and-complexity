# Additive HJ tetrahedron obstruction in an entire neighborhood of a generic straight additive grid (n≥4)

This is a stronger geometric obstruction than merely lack of a first-order certificate, but it is restricted to the additive coordinate architecture. It rules out ALL sufficiently close proper additive tetrahedron stocks near a generic straight additive baseline, including arbitrary infinitesimal orders and nonanalytic paths. It does not rule out additive stocks far away from such baselines, nor any nonadditive perturbation or arbitrary HJ tetrahedron embedding.

## Statement and reference geometry

Use the additive model P_w=Σ_i A_i(w_i) with four digit vectors A_i(t)∈R³ per coordinate i. Normalize common straight digit locations r_0=0<r_1<r_2<r_3=1. Let the reference data be A_i^0(t)=a_i+r_t v_i, where v_i∈R³. Assume n≥4 and:
- every triple of v_i is linearly independent;
- for every four-element coordinate set I, its total V_I=Σ_{i∈I}v_i is not in span(v_i,v_j) for any distinct i,j∈I.

These are finite generic open conditions (in particular each v_i nonzero). There exists an ordinary Euclidean neighborhood of the reference array A_i^0(t) containing NO additive array for which all named HJ tetrahedra are nondegenerate and proper. The underlying reference straight stock need not be globally proper for this obstruction; it uses only all-equal shared stars and these nondegenerate local direction conditions. If desired, choose a generic linear Cartesian projection ensuring all straight segment pairs are proper as in the separate straight-grid packet.

## 1. Normalize arbitrary near-reference arrays by their own endpoints

Suppose otherwise there is a sequence of proper tetrahedron additive arrays A_i^k(t) tending to A_i^0(t). Let a_i^k=A_i^k(0), v_i^k=A_i^k(3)−A_i^k(0); then v_i^k→v_i. For each middle digit a∈{1,2}, define its reference scalar parameter

    ρ_a^k = ((A_1^k(a)−a_1^k)·v_1^k) / ||v_1^k||²,

with ρ_0=0,ρ_3=1. For sufficiently large k, these four scalar positions are strictly ordered because they tend to r_t. Define errors

    E_{i,a}^k = A_i^k(a)−a_i^k−ρ_a^k v_i^k.

The endpoint errors vanish identically. By construction, E_{1,a}^k·v_1^k=0. Define δ_k=max_{i,a=1,2} ||E_{i,a}^k||. It tends to zero, and is positive for every proper stock: if every E vanished, all masked tetrahedra would lie on their reference straight lines. Pass to a subsequence with normalized errors converging, E_{i,a}^k/δ_k→e_{i,a}. Finitely many vectors are bounded in norm by 1 and the maximum is always 1, so at least one limit vector has norm 1. Also e_{1,a}·v_1=0.

We will prove all these limits zero, contradiction. This reference normalization automatically removes any drift in translations, directions, and the common digit parameters, and avoids assumptions on differentiability, analytic expansions, or comparable perturbation orders.

## 2. Shared-star sign rigidity for balanced errors

Fix a middle digit a and use its all-equal word p=a^n. For any nonempty variable mask B write V_B^k=Σ_{i∈B}v_i^k and E_B^k=Σ_{i∈B} E_{i,a}^k, with limits V_B,e_B after the normalization. The actual two endpoint rays of its named tetrahedron from the shared point are

    −ρ_a^k V_B^k − E_B^k,
    (1−ρ_a^k) V_B^k − E_B^k.

The positive weighted combination (weights 1−ρ_a^k and ρ_a^k, sum 1) of those two endpoint differences is exactly −E_B^k.

Take disjoint nonempty masks B,C with independent V_B,V_C, and D=B∪C. The three reference directions V_B^k,V_C^k,V_D^k=V_B^k+V_C^k are pairwise independent and coplanar for large k. Let n₀^k be the unit normal to this plane, tending to some fixed n₀ proportional to V_B×V_C. Every pair of their actual tetrahedra meets only at the shared label p by properness. Thus each pair admits a strict unit separating normal through p. For completeness, translated tangent cones at p are finitely generated pointed cones (the tetrahedra nondegenerate); disjointness except p means the cones have no common nonzero vector. A nonnegative dependence among signed rays from the two cones would either lie within one pointed cone (impossible) or give a nonzero common vector. Hence zero is outside the compact convex hull of those signed rays, and strict separation gives the claimed normal.

For a separator n_k of any pair of these masks, the two opposite reference endpoint rays plus errors O(δ_k) imply that its dot product with each reference line direction is O(δ_k). The reference directions are uniformly independent near their fixed limits and the parameters ρ_a^k,1−ρ_a^k are bounded below positively. Thus the unit normal is of the form ±n₀^k+O(δ_k), with the O(δ_k) bound in Euclidean norm. For the oriented two actual tetrahedra, the weighted balanced endpoint differences −E_B^k and −E_C^k must have strictly opposite signs when dotted with this normal. If the projected limits n₀·e_B,n₀·e_C have the SAME nonzero sign, this is impossible for large k, regardless of the separator's orientation: n_k·E_B^k/δ_k is within o(1) of ±n₀·e_B, and likewise for C. The same argument applies to the two other mask pairs, all with common reference plane.

Since E_D^k=E_B^k+E_C^k, put u=n₀·e_B, v=n₀·e_C, so n₀·e_D=u+v. No two of u,v,u+v may share a strict nonzero sign. This is possible ONLY if u+v=0: if u,v have the same strict sign they already fail; if opposite and their sum nonzero, it shares the sign of the larger-magnitude one; if one zero and the other nonzero, the sum repeats that other sign. Thus

    (V_B×V_C) · (e_B+e_C) = 0.                (1)

This conclusion is obtained for every such disjoint pair, and needs only the proper shared stars at the chosen middle digit. The errors at the other middle digit can be handled independently.

## 3. Exact linear rigidity on four coordinates

Fix a four-element set I. Temporarily abbreviate e_i=e_{i,a}, V=Σ_{i∈I}v_i and E=Σ_{i∈I}e_i. All constraints used below satisfy the required pair-direction independence by the generic hypotheses.

For each triple J⊂I, apply (1) to each singleton i∈J and complementary pair J\{i}. It gives e_J=Σ_{j∈J}e_j in each plane span(v_i, V_J−v_i)=span(v_i,V_J), where V_J=Σ_{j∈J}v_j. Since the three v_i in J are independent, any two of these planes intersect precisely in the line spanned by V_J (which is nonzero and outside either pair span). Therefore e_J=α_J V_J for some scalar α_J.

Apply the same singleton-versus-rest constraints to I itself; they give E∈span(v_i,V) for each i. Our hypothesis V not in any pair span implies two such planes are distinct and intersect exactly along span V. Hence E=α V. For each omitted index i define α_i=α_{I\{i}}. The triple result then gives

    E−e_i=α_i(V−v_i),
    e_i=α_i v_i + (α−α_i)V.                (2)

For each pair i,j⊂I, use (1) for their singleton masks. This gives e_i+e_j∈span(v_i,v_j). In (2) their sum differs from α_i v_i+α_j v_j by (2α−α_i−α_j)V. Since V is outside that pair's span, 2α=α_i+α_j for every pair. Comparing pairs forces all α_i equal, then equal to α. Consequently e_i=α v_i for all four indices.

For n>4, apply this result on all four-element coordinate sets. Their overlap and nonzero v_i force a common α across the entire coordinate set (for example start with the first four and then use the first three plus each additional coordinate). For the chosen middle digit a, e_{1,a}·v_1=0 from normalization, while e_{1,a}=α v_1. Thus α=0 and every e_{i,a}=0. Do the argument for a=1 and a=2. This contradicts their normalized maximum norm 1, proving the neighborhood obstruction.

## Consequences and scope

In the additive-coordinate architecture, any exact proper HJ(4,n) construction for n≥4 must stay outside some full open neighborhood of every generic same-digit straight additive baseline. In particular one cannot fix generic directions and common r_t, then hope that increasingly subtle finite-jet additive bending alone supplies a higher-order solution: no additive perturbation through ANY order can approach that baseline. This is a genuine local nonexistence theorem, not only a low-order margin limitation. It follows via a normalized-error subsequence, no semialgebraic curve selection needed.

The obstruction does not contradict our explicit fully additive HJ(4,2) proper stock; the four-coordinate rigidity is essential. For n3 the corresponding linear system has more nontrivial directions (e.g. rank5 on nine scalar variables with three independent v_i, nullity4; the common scale is not the entire kernel). The actual full HJ(4,3) 61-tetrahedron solution is not asserted additive. For n4 the present result rules out a whole class of natural low-dimensional search seeds; it does not rule out additive proper stocks elsewhere, nonadditive higher-order lifting of straight stocks, or other geometric constructions.

## Independent exact linear controls

The checker forms every equation (1) for all disjoint nonempty masks, using integer directions and direct modular elimination (prime 1,000,003, products under the exact integer range). It tests a fixed direction sequence in n2...6 and 504 distinct generic quartets V=(e1,e2,e3,(a,b,c)) with all required determinants nonzero, each a,b,c within −5...5. Fixed ranks are 1,5,11,14,17 (nullities 5,4,1,1,1). Every generic quartet's nullity is exactly1. Each matrix has the obvious real common-scale null vector, and a modular rank lower bound 11 combined with that real upper bound certifies exact rational rank. The 504 quartets total 12,600 equation rows and 395,158 modular element operations. The analytic proof above holds for every real generic quartet, independently of the finite controls. The checker verifies only the linear rigidity system, not any physical search success.
