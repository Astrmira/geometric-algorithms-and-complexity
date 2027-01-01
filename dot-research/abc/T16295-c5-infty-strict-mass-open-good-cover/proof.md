# Countable mass-open good covers for strict support thickenings

## Main theorem

For every totally bounded metric space X (not necessarily complete, Polish, compact, or finite-dimensional), every r>0, and either the strict Vietoris–Rips or strict Čech convention, the natural maps

  |K(X;r)| → T_fin(X;r) → T(X;r)

are homotopy equivalences. Here K is the abstract simplicial complex, T is the corresponding p=∞ metric thickening of all Radon probabilities on X itself in the weak topology, and T_fin its finite-support part. For Čech, use the same strict radius parameter r in the complex and thickening. Both maps are the actual canonical barycentric-probability map and inclusion, respectively. At r≤0, all strict spaces are empty under the original convention. The maps commute with forward scale inclusions.

The proof in fact applies to any downward-hereditary support family with a countable inner open cover palette as defined below. It also gives a finite-support version for every bounded separable metric space and arbitrary open Vietoris cover, without total boundedness or finite covering dimension.

## 1. Abstract mass-open cover lemma

Let X be a bounded metric space. A nonempty Radon probability support is called admissible if it belongs to a fixed downward-hereditary family of closed subsets of X. Assume every Dirac is admissible. Write T for all admissible probabilities and F=T∩P_fin(X), with their weak topology (metrized by W_1). Assume there is a countable family of nonempty open sets W_i in X, i≥1, such that

(i) closure_X(W_i) is admissible for each i;
(ii) for every μ∈T, supp_X(μ) is contained in some W_i.

Finite family allowed, and the analogous statement restricted to F only requires (ii) for finite support. Fix positive ε_i with sum_i ε_i<1, for example ε_i=2^{−i−1}. Define

  V_i = {μ∈T : μ(W_i)>1−ε_i}.

These are open in T: for each open W, μ↦μ(W) is weakly lower semicontinuous, as seen by the increasing bounded continuous functions min(1,n dist(x,X\W)) (if W=X use the constant 1). Since Radon supports have full mass on the separable totally bounded spaces used below, (ii) gives a cover. More generally Radon inner regularity suffices for support full mass in metric spaces: any compact subset of the open zero-neighborhood union is covered by finitely many measure-zero open neighborhoods, hence has measure zero; use inner regularity.

For a finite nonempty index set I, let W_I=∩_{i∈I}W_i and V_I=∩_{i∈I}V_i. If μ∈V_I, then

  μ(W_I) ≥1−∑_{i∈I} [1−μ(W_i)] > 1−∑_{i∈I} ε_i >0.

Conversely if x_I∈W_I, δ_{x_I}∈V_I∩F. Thus the two covers {V_i} of T and {V_i∩F} of F have exactly the same nerve, canonically the open-set nerve of {W_i}.

Every nonempty V_I is contractible, and the contraction restricts to V_I∩F. Fix x_I∈W_I. Define ψ(x)=min(1,dist(x,X\W_I)), or ψ≡1 if W_I=X. It is continuous bounded, positive exactly on the open set W_I. Let

  R_I(μ)= ψ μ / ∫ψ dμ.

The denominator is strictly positive because μ(W_I)>0. The weighted probability is Radon, e.g. from inner regularity and bounded continuous density, and depends weakly continuously on μ since integrating a bounded continuous test f gives (∫fψ dμ)/(∫ψ dμ). It gives mass one to W_I and therefore to each W_i in I. Its support lies in supp μ∩closure_X W_I. In particular the two-stage homotopy

  μ → R_I(μ) → δ_{x_I}

by linear mixing is valid. On the first stage, the support stays inside supp μ, hence admissible by downward heredity; on the second, the support is inside closure_X W_I⊂closure_X W_i for every i∈I, again admissible by (i) and heredity. Every V_i condition persists in both stages because μ(W_i) is linear under mixtures, and the two new endpoints have mass one. Both stages are jointly weakly continuous by linearity of bounded-test integrals (equivalently finite-p Wasserstein topology since X bounded). If μ is finite-support, both stages remain finite. This proves common good covers.

Metric spaces have numerable open covers (a locally finite partition of unity subordinate to any open cover). The classical numerable good-cover nerve theorem applies and gives actual homotopy equivalences from T and F to |N|, the common nerve, not only weak homotopy equivalences. For explicit naturality, select a locally finite partition of unity on T subordinate to {V_i}; its restriction to F is subordinate to the restricted cover. The associated two nerve maps (finite nonzero coordinates at each point) are homotopy equivalences and commute with F→T. Consequently that inclusion is itself a homotopy equivalence. No dimension bound or ANR assertion is required.

## 2. The countable palette exists for each strict ∞ metric thickening

Let X be totally bounded and let D⊂X be a countable dense set (union of finite ε-nets). Consider all finite unions of open balls centered at D with positive rational radii. This is countable. For VR retain each nonempty union whose closure in X has diameter strictly <r; for Čech retain each nonempty union whose closure in X lies in some closed ball of radius strictly <r with center in X. Each is admissible by construction.

For VR, take any nonempty admissible support S with diam(S)<r. Choose δ>0 with diam(S)+6δ<r. Total boundedness gives a finite δ-net for S with centers in S (by shrinking a covering net if necessary). For each such center s choose d∈D with d(s,d)<δ/2, and rational radius q with 3δ/2<q<2δ. The finite union W covers S; every point in its closure is distance <3δ from some net point in S, since finite closure equals the union of closures and distance to a ball's center is at most its radius. Therefore its closure has diameter at most diam(S)+6δ<r. This proves (ii).

For Čech, rad(S)<r means there exists an actual center c∈X and number a<r with sup_{s∈S} d(c,s)≤a (no attained minimizer is needed). Take δ>0 with a+3δ<r and the same construction. Closure W lies in the closed ball centered at c of radius a+3δ<r.

All closures are in X, not its completion. No compactness of S or attained center is presumed. Strict margin and total boundedness supply the *finite* union even if S is not complete. These arguments also cover all finite simplices in the associated abstract complexes. Dirac admissibility and nonempty family are automatic for r>0 and X nonempty. All empty cases are immediate.

Thus the common good-cover lemma proves the actual finite-support inclusion equivalence for both full p∞ branches.

## 3. Abstract complex and the natural barycentric map

Let K=K(X;r). For each retained W_i, the full simplicial complex K_i on vertex set W_i is a subcomplex of K. Every finite simplex of K lies within some W_i by the same strict-margin argument (or apply the argument to its uniform atomic probability). So {K_i} covers K as subcomplexes. Every nonempty finite intersection is the full simplex on W_I, hence contractible. The nerve theorem for simplicial subcomplex covers (arbitrary CW simplicial complexes, no local finiteness restriction) gives |K|≃|N| for the same nerve.

For completeness, the natural barycentric map j:|K|→F is itself a homotopy equivalence. It is continuous because it is continuous on each simplex in the weak realization topology. Here is a standard carrier argument that does not presuppose an abstract-to-metric equivalence theorem. For each nonempty simplex I of N choose x_I∈W_I. The nerve-lemma inverse a:|sd N|→|K| sends the barycenter vertex I to x_I and extends simplicially. It is well-defined: for a chain I_1⊂...⊂I_m all chosen vertices belong to each W_i for i∈I_1. It is a homotopy equivalence by the usual subcomplex nerve construction. One direct proof chooses for every simplex σ of K some index i(σ) with σ⊂W_{i(σ)}, and defines b:|sd K|→|N| by these indices. The straight carrier argument proves a and b inverse up to homotopy. On a subdivided K-simplex chain σ_1⊂...⊂σ_m with chosen index set J, both a b and identity are carried by ∪_{i∈J}|K_i|, contractible because these full simplices all contain every vertex of σ_1, and the carriers are nested under passage to faces. On a subdivided N-chain I_1⊂...⊂I_m, both b a and identity lie in the closed simplicial star of I_1, itself contractible, with nesting under faces. For b a, every face of the image simplex has vertices in all W_i (i∈I_1); the chosen b indices for a subchain share the smallest nonempty face, so their union with I_1 lies in N. This verifies the carrier inclusions. The elementary carrier lemma constructs the homotopies skeleton by skeleton, using the contractibility of each carrier.

Let g:F→|N| be the partition-of-unity nerve equivalence from §1. On each subdivided N-simplex chain with minimum I_1, j a is supported entirely in W_I1, so belongs to every V_i for i∈I_1. The positive indices J of g(j a) therefore have J∪I_1 a simplex of N. Both g j a and the identity are carried by the closed star of I_1; the same nested carrier homotopy gives g j a≃id. Since g and a are homotopy equivalences, so is j. The canonical maps j and inclusion commute with filtration inclusions, so this is a natural objectwise homotopy-category equivalence (and an actual natural transformation with objectwise equivalences, i.e. zero homotopy interleaving in the usual sense).

## 4. Broader finite-support Vietoris covers

If X is only bounded separable and W is any open cover, let K be the Vietoris complex built by finite sets lying in a common W∈W, and F its finite-support metric thickening. Replace the palette by finite unions of countable-basis balls whose closure in X is contained in at least one W from the given cover. Every finite subset inside an open W can be covered by such a finite union by choosing individually sufficiently small balls whose closures stay inside W. The same proof with support family restricted to finite sets and all R_I support finite gives |K|→F a homotopy equivalence. No dimension/completeness restriction is needed in this bounded case. The all-Radon extension for arbitrary W requires a countable inner palette covering each admitted support, which is automatic in §2 but not asserted in unrestricted arbitrary-cover situations. Closed scale families are not covered by the strict-margin argument.

## 5. Exact external-question scope and precedents

Adams, Mémoli, Moy, Wang, *The persistent topology of optimal transport based metric thickenings*, Algebraic & Geometric Topology 24:1 (2024), 393–447, DOI 10.2140/agt.2024.24.393, preprint https://arxiv.org/pdf/2109.15061, §9 questions 1 and 2 (PDF p.48, viewer index47). Q1 concerns the strict ∞ all-Radon VR/Čech spaces versus abstract complexes for totally bounded X; Q2 additionally asks finite-support comparison, for every p. Explicit support diameter/radius definitions and weak topology are §3.1–3.2, PDF pp.15–18. Our theorem settles Q1 in both families and Q2 in both p=∞ families. Together with the preceding open-probability-subspace theorem it settles both VR/Čech Q2 branches for every p∈[1,∞]. The arbitrary controlled-invariant branch is a different question, not inferred from this support-hereditary proof.

Adams, Karassev, Virk, *Vietoris thickenings and complexes of manifolds are homotopy equivalent*, arXiv:2512.23108, https://arxiv.org/pdf/2512.23108, Theorem3.1 and Corollary3.2 (PDF pp.5–7) prove the natural equivalence for finite-dimensional Polish X and uniformly bounded open Vietoris covers, with finitely supported probabilities as defined in §2.5. Their proof uses countable-dimensional ANR and a prior weak homotopy equivalence. The present argument in the totally bounded case allows arbitrary dimension, incomplete spaces, and all Radon probabilities. Its bounded separable finite-support result also has no finite-dimensional/Polish hypothesis. The results overlap on their covered spaces; no claim of priority or exhaustive literature search is made.

This is an analytic/topological proof, not a computation or claim about closed thickenings. It does not concern the original finite 3D H(16,3) ball-trace open problem.
