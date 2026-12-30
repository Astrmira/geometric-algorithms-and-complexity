# Exact translation derivative alphabet, Walsh footprint, and common-information decomposition

Pure finite-dimensional mathematics over GF(2). C3 confirms the exact stabilizer/annihilator/Walsh rank identity is distinct from the prior native derivative alphabet upper bound. This theorem concerns a generator's footprint in the phase dual V*, not the direction-index derivative image U_v⊂Q* used in C3's shared-bank theorem. No general solver claim.

## 1. Exact alphabet cardinality and least number of linear readouts

Let V=GF(2)^d and f:V→GF(2) any function. Its translation stabilizer is

W_f={v∈V: f(x+v)=f(x) for all x∈V}.

It is a linear subspace, since invariance under two translations gives invariance under their sum. Let derivative symbol D_v f=f(·+v)+f(·), a whole function, not merely its value at one point. For any v,w,

D_v f=D_w f iff v+w∈W_f.

Indeed the equality is exactly f(x+v)=f(x+w) for every x, and substituting x+w yields invariance under v+w. Thus v→D_v f factors through V/W_f and induces a bijection from its cosets onto the complete derivative alphabet. Define the phase-dual footprint H_f=ann(W_f)≤V*. Then

|{D_v f:v∈V}|=2^{dim H_f}.

In particular every such alphabet has power-of-two cardinality. For uniform v its symbols are exactly uniform, since all cosets have the same size. The number h_f=dim H_f is also exactly the minimum number of independent binary linear readouts through which f factors. If f=g(Lv) with a rank-k linear map L, then ker L⊂W_f, so k>=h_f. Conversely take a basis of H_f; equality of its evaluations is precisely membership in a W_f coset, on which f is constant. Hence f is a function of those h_f evaluations. Affine offsets of the readouts do not affect this conclusion.

## 2. Exact Walsh and quadratic formulas

For λ∈V* write χ_λ(x)=(−1)^{λ(x)} and use the real Fourier-Walsh expansion of the sign function s_f(x)=(−1)^{f(x)}:

s_f(x)=sum_λ hat s_f(λ) χ_λ(x).

A translation by v changes each coefficient by the multiplier (−1)^{λ(v)}. By uniqueness of Fourier expansion and the equivalence of invariance of f and s_f, v∈W_f exactly when λ(v)=0 for all λ with nonzero coefficient. Thus

H_f=span{λ:hat s_f(λ)≠0}.

The same statement follows using the ordinary real-valued Boolean indicator f itself instead of sign, because invariance is the same. This is a rank of the support, not its cardinality. It is an exact computation if the Walsh dictionary is explicitly available; a full truth-table transform generally has 2^d entries and is not asserted polynomial in a sparse alternative encoding.

For a degree≤2 Boolean polynomial f, let B_f be its alternating polar, and define c_f(v)=f(v)+f(0). Then

D_v f(x)=B_f(v,x)+c_f(v).

Let R_f=rad B_f, and let ρ_f=rank B_f. On R_f, c_f is linear since its polar vanishes there. A derivative is identically zero exactly for v∈R_f with c_f(v)=0. Consequently

h_f = ρ_f + ε_f,

where ε_f=0 if c_f vanishes identically on R_f, and ε_f=1 otherwise. Thus the quadratic derivative alphabet is exactly 2^{ρ_f} or 2^{ρ_f+1}, not an unspecified bound within that range. A basis of the rationally given binary coefficient polar radical and evaluations of c_f on its basis verify which case applies by exact linear algebra. The first case includes constant polynomials, and for a nonconstant affine-linear polynomial ρ_f=0, ε_f=1. Both cases occur for nonzero polar rank, e.g. x_1 x_2 and x_1 x_2+x_3 (with the third direction radical).

## 3. Generator families, exact entropy and weighted changing count

Let Q be the binary span of actual generators f_j indexed by J. For S⊂J define H_S=sum_{j∈S}H_{f_j}, and D_S(v)=(D_v f_j)_{j∈S} as the ordered joint profile. Since D_v is linear in f, the stabilizer of all generators equals that of their span. More generally two joint profiles agree iff the direction difference lies in ∩_{j∈S}W_{f_j}=ann(H_S). Consequently D_S is a bijective relabeling of linear evaluation on H_S, with exact alphabet cardinality 2^{dim H_S}. Uniform v gives uniform joint profiles, and the Shannon entropy in bits is exactly

Ent(D_S(v))=dim H_S.

Thus the generator-index entropy set function is monotone and submodular by the linear subspace dimension identity; this is different from the earlier intrinsic shared-overlap rank cost on direction-index subspaces, which need not be submodular. For weights w_j≥0 the expected number (or weighted count) of generators changed as functions under uniform translation is exactly sum_j w_j(1−2^{−dim H_{f_j}}), since the zero symbol is one coset. This is not the same as the expected local function value changing at a particular fixed x.

Small alphabets individually do not imply small joint rank or large common stabilizer. The d independent coordinate linear generators f_j=x_j each have alphabet size two and one-dimensional footprint, but H_J=V*, global stabilizer zero. Conversely many duplicate or parallel footprints can yield large listed generator count with no rank growth. No generic favorable shared parameter follows.

## 4. Common information and conditional independence

For any subspace H≤V*, denote the evaluation of v on H by E_H(v)∈H*. By the previous bijective relabeling, joint generator profiles on S and T are equivalent to E_{H_S} and E_{H_T} respectively.

Let I=H_S∩H_T. The exact common deterministic information between the two profiles is E_I(v): it is a function of either profile by restriction, and every function of both profiles factors through it. Indeed any common function is invariant under ann(H_S) and ann(H_T), hence under their sum ann(I), so is constant on E_I fibers. There is no extra common deterministic information hidden in the nonlinear symbols.

Conditioned on any fixed E_I assignment, the evaluations on H_S and H_T are independent under the uniform translation law. Every pair of linear functionals on H_S,H_T agreeing on I uniquely glues to a linear functional on their sum, and each such joint functional has the same number of preimages in V. For each fixed interface assignment each marginal therefore ranges uniformly over its affine extension space, and their joint law is exactly the product. This identifies the minimal common interface dimension and gives mutual information dim I.

More generally, condition on any shared evaluation space H_0≤V*. For groups with footprint span H_i, let H'_i=(H_i+H_0)/H_0⊂V*/H_0. On a fixed nonempty E_{H_0} fiber, the individual evaluation marginals are uniform on affine images of tangent dimension dim H'_i. Their joint support is the affine image of that tangent for the sum of H'_i, and joint evaluations have constant fiber size. Thus the conditional joint law is a product exactly when the H'_i are mutually direct: the joint rank equals the sum of their ranks iff all marginal choices are attained independently. This is exact for each conditioning value, not a pairwise heuristic.

Pairwise independence is insufficient for three groups. On V=GF(2)^2 take f_1=x, f_2=y, f_3=x+y. Their three one-dimensional footprints are pairwise disjoint, and each pair of derivative symbols is independent under uniform phase. But the third symbol is the sum of the first two, so the joint rank is two, not three.

This decomposition is structural and concerns the uniform law on all phase translations, not a law conditioned on nonlinear target feasibility. A target-restricted translation law need not be uniform or satisfy these conclusions. The footprints can be computed for quadratics as in §2 or when the full Walsh data are supplied; no generic inexpensive computation from arbitrary functions or low-footprint generator-basis search is asserted.
